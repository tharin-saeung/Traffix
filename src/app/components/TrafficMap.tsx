"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { useLanguage } from "../context/LanguageContext";
import translations from "../i18n/translations";
import { BiSolidCctv } from "react-icons/bi";
import { renderToString } from "react-dom/server";
import { BANGKOK_STREETS, getTranslatedIntersection, GOOGLE_MAPS_API_KEY } from "../data/dashboard-data";
import InfoWindowContent from "./InfoWindowContent";

interface TrafficMapProps {
  apiKey?: string;
  center?: google.maps.LatLngLiteral;
  zoom?: number;
  style?: React.CSSProperties;
  selectedStreet?: string;
  onAddCamera?: (intersectionName: string) => void;
}

// Define interface for enhanced marker
interface CCTVMarker extends google.maps.Marker {
  isCCTVMarker?: boolean;
  streetName?: string;
}

// Define custom overlay interface for street name labels
interface OverlayWithDiv extends google.maps.OverlayView {
  div?: HTMLDivElement;
}

export default function TrafficMap({ 
  apiKey = GOOGLE_MAPS_API_KEY, 
  center = { lat: 13.718, lng: 100.5206 }, 
  zoom = 14.9, 
  style,
  selectedStreet,
  onAddCamera
}: TrafficMapProps) {  
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const userLocationMarkerRef = useRef<google.maps.Marker | null>(null);
  const activeInfoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const markersRef = useRef<Map<string, google.maps.Marker>>(new Map());
  const [userLocation/*, setUserLocation*/] = useState<google.maps.LatLngLiteral | null>(null);
  const [locationError/*, setLocationError*/] = useState<string | null>(null);
  const { language } = useLanguage();
  
  // Function to pan map to default center with default zoom
  const panToCenter = useCallback(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.panTo(center);
      mapInstanceRef.current.setZoom(zoom);
    }
  }, [center, zoom]);
  
  // Get user's current location (DISABLED: Billing not enabled)
  // const getCurrentLocation = useCallback(() => {
  //   if (!navigator.geolocation) {
  //     setLocationError(translations.map.locationErrors.notSupported[language]);
  //     return;
  //   }

  //   navigator.geolocation.getCurrentPosition(
  //     (position) => {
  //       const coords = {
  //         lat: position.coords.latitude,
  //         lng: position.coords.longitude
  //       };
  //       setUserLocation(coords);
  //       setLocationError(null);
        
  //       // Add marker for user location
  //       if (mapInstanceRef.current && userLocationMarkerRef.current) {
  //         userLocationMarkerRef.current.setPosition(coords);
  //         userLocationMarkerRef.current.setVisible(true);
  //       }
  //     },
  //     (error) => {
  //       switch (error.code) {
  //         case error.PERMISSION_DENIED:
  //           setLocationError(translations.map.locationErrors.denied[language]);
  //           break;
  //         case error.POSITION_UNAVAILABLE:
  //           setLocationError(translations.map.locationErrors.unavailable[language]);
  //           break;
  //         case error.TIMEOUT:
  //           setLocationError(translations.map.locationErrors.timeout[language]);
  //           break;
  //         default:
  //           setLocationError(translations.map.locationErrors.unknown[language]);
  //           break;
  //       }
  //     },
  //     {
  //       enableHighAccuracy: true,
  //       timeout: 10000,
  //       maximumAge: 600000 // 10 minutes
  //     }
  //   );
  // }, [language]);
  
  // Pan to selected street with smooth animation
  const panToStreet = useCallback((streetName: string) => {
    const street = BANGKOK_STREETS.find(s => s.name === streetName);
    if (street && mapInstanceRef.current) {
      const map = mapInstanceRef.current;
      
      // Check if we're already at this location to avoid unnecessary panning
      const currentCenter = map.getCenter();
      if (currentCenter) {
        const currentLat = currentCenter.lat();
        const currentLng = currentCenter.lng();
        const distance = Math.sqrt(
          Math.pow(currentLat - street.lat, 2) + Math.pow(currentLng - street.lng, 2)
        );
        
        // Only pan if we're not already very close to the target
        if (distance > 0.001) {
          map.panTo({ lat: street.lat, lng: street.lng });
        }
      }
      
      // Only trigger the marker click if this is from street selector (not from marker click)
      // Add a small delay to prevent interference with ongoing panning
      setTimeout(() => {
        const marker = markersRef.current.get(streetName);
        if (marker) {
          // Simulate a click event on the marker
          window.google.maps.event.trigger(marker, 'click');
        }
      }, 100);
    }
  }, []);
  
  useEffect(() => {
    if (selectedStreet) {
      panToStreet(selectedStreet);
    }
  }, [selectedStreet, panToStreet]);
  
  useEffect(() => {
    if (!mapRef.current) return;
    
    const loader = new Loader({
      apiKey,
      version: "weekly",
      libraries: ["visualization"]
    });
    
    let map: google.maps.Map;
    let trafficLayer: google.maps.TrafficLayer;
    const streetOverlays: OverlayWithDiv[] = [];
    
    loader.load().then(() => {
      if (!mapRef.current) return;
      
      map = new window.google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true,
        gestureHandling: 'cooperative',
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ]
      });
      
      mapInstanceRef.current = map;
      
      // Add traffic layer
      trafficLayer = new window.google.maps.TrafficLayer();
      trafficLayer.setMap(map);
      
      // Create user location marker
      userLocationMarkerRef.current = new window.google.maps.Marker({
        map: map,
        title: translations.map.location[language],
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#4285F4",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
        visible: false
      });
      
      // Get user location on map load
      // getCurrentLocation();
      
      // Add street markers with CCTV pin design
      BANGKOK_STREETS.forEach((street) => {        // Create pin with BiSolidCctv icon
        // Render the React icon to a string for use in SVG
        const cctvIconString = renderToString(
          <BiSolidCctv size={18} color="#FFFFFF" />
        );
          const svgPin = `
          <svg width="48" height="56" viewBox="0 0 48 56" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.3"/>
              </filter>
            </defs>
            <!-- Pin base with padding to prevent cropping -->
            <path d="M24 6C14.059 6 6 14.059 6 24c0 10.941 18 26 18 26s18-15.059 18-26c0-9.941-8.059-18-18-18z" 
                  fill="#10B981" stroke="#ffffff" stroke-width="2" filter="url(#shadow)"/>
            <!-- CCTV Icon from BiSolidCctv -->
            <g transform="translate(15, 16)" fill="#FFFFFF">
              ${cctvIconString}
            </g>
          </svg>
        `;
        
        const marker = new window.google.maps.Marker({
          position: { lat: street.lat, lng: street.lng },
          map: map,
          title: getTranslatedIntersection(street.name, language) || street.name,          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgPin),
            scaledSize: new window.google.maps.Size(56, 64), // Adjusted size for better visibility
            anchor: new window.google.maps.Point(24, 50) // Adjusted anchor point
          },
          optimized: false, // This helps with click responsiveness
          zIndex: 999
        }) as CCTVMarker;
        
        // Add custom properties to identify this as a CCTV marker
        marker.isCCTVMarker = true;
        marker.streetName = street.name;
        
        // Store marker reference for programmatic access
        markersRef.current.set(street.name, marker);
          // Create street name label overlay for each pin
        const translatedName = getTranslatedIntersection(street.name, language) || street.name;
        
        // Create a permanent street name label overlay
        const labelOverlay = new window.google.maps.OverlayView() as OverlayWithDiv;
          labelOverlay.onAdd = function() {
          const div = document.createElement('div');
          div.style.position = 'absolute';
          div.style.backgroundColor = 'rgba(255, 255, 255, 0.92)';
          div.style.border = '1px solid rgba(0, 0, 0, 0.08)';
          div.style.borderRadius = '10px'; // More rounded rectangle
          div.style.padding = '4px 8px';
          div.style.fontSize = '14px';
          div.style.fontFamily = '"Sarabun", "Noto Sans Thai", sans-serif'; // Using Sarabun font
          div.style.fontWeight = '600';
          div.style.color = '#333333';
          div.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.15)';
          div.style.minWidth = '40px';
          div.style.textAlign = 'center';          div.style.transform = 'translate(-50%, 10px)';
          div.style.pointerEvents = 'auto'; // Make it clickable
          div.style.cursor = 'pointer'; // Show pointer cursor
          div.style.backdropFilter = 'blur(2px)'; // Modern blur effect for glass morphism
          (div.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = 'blur(2px)'; // Safari support
          div.style.transition = 'opacity 0.3s ease, transform 0.3s ease, background-color 0.2s ease'; // Add smooth transitions
          div.style.opacity = '0'; // Start invisible for animation
          div.innerHTML = translatedName;
          
          // Add click handler to the label div
          div.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent event bubbling
            
            // Verify the associated marker is a CCTV marker
            if (!marker.isCCTVMarker) {
              return;
            }
            
            // Close any existing info windows first
            if (activeInfoWindowRef.current) {
              try {
                activeInfoWindowRef.current.close();
              } catch (error) {
                console.error("Error closing previous info window:", error);
              }
            }
            
            // Set the active info window reference before opening it
            activeInfoWindowRef.current = infoWindow;
            
            // Open info window with proper error handling
            try {
              infoWindow.open({
                map,
                anchor: marker
              });
            } catch (error) {
              console.error("Error opening info window:", error);
              // Try alternative method if the object-based open fails
              try {
                infoWindow.open(map, marker);
              } catch (secondError) {
                console.error("Alternative info window opening also failed:", secondError);
              }
            }
            
          });
          
          // Add hover effects
          div.addEventListener('mouseenter', () => {
            div.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            div.style.transform = 'translate(-50%, 8px) scale(1.05)';
          });
          
          div.addEventListener('mouseleave', () => {
            div.style.backgroundColor = 'rgba(255, 255, 255, 0.92)';
            div.style.transform = 'translate(-50%, 10px) scale(1)';
          });
          
          // Animate in after a small delay
          setTimeout(() => {
            div.style.opacity = '1';
          }, 100);
          
          this.div = div;
          const panes = this.getPanes();
          if (panes && panes.overlayLayer) {
            panes.overlayLayer.appendChild(div);
          }
        };
          labelOverlay.draw = function() {
          // Make sure we have both a div and a valid projection
          if (!this.div) return;
          
          const overlayProjection = this.getProjection();
          // Check if projection is ready
          if (!overlayProjection) return;
          
          try {
            const position = overlayProjection.fromLatLngToDivPixel(marker.getPosition()!);
            
            if (position) {
              // Update position
              this.div.style.left = position.x + 'px';
              this.div.style.top = (position.y + 8) + 'px'; // Position right under the pin with more spacing
              
              // Update text content if language changed
              this.div.innerHTML = getTranslatedIntersection(street.name, language) || street.name;
              
              // Fade back in
              requestAnimationFrame(() => {
                if (this.div) {
                  this.div.style.opacity = '1';
                }
              });
            }
          } catch (error) {
            console.error('Error drawing overlay:', error);
          }
        };
        
        // Implement onRemove to prevent memory leaks
        labelOverlay.onRemove = function() {
          if (this.div) {
            if (this.div.parentNode) {
              this.div.parentNode.removeChild(this.div);
            }
            delete this.div;
          }
        };
        
        // Set map last to ensure all methods are defined before calling onAdd
        labelOverlay.setMap(map);
        streetOverlays.push(labelOverlay);        // Create info window for clicks
        // Create info window with interactive content
        const createInfoWindowContent = (streetName: string) => {
          return renderToString(
            <InfoWindowContent 
              streetName={streetName} 
              language={language}
              onAddCamera={() => {}} // This will be replaced with actual handler
            />
          );
        };

        const infoWindow = new window.google.maps.InfoWindow({
          content: createInfoWindowContent(street.name),
          disableAutoPan: false,
          pixelOffset: new window.google.maps.Size(0, -5)
        });

        // Add event listener for when the info window content is ready
        infoWindow.addListener('domready', () => {
          // Find the button using the data-street attribute
          const infoWindowElement = document.querySelector(`[data-street="${street.name}"]`);
          if (infoWindowElement) {
            const addCameraBtn = infoWindowElement.querySelector('button');
            if (addCameraBtn && onAddCamera) {
              // Remove any existing listeners
              addCameraBtn.replaceWith(addCameraBtn.cloneNode(true));
              const newBtn = infoWindowElement.querySelector('button');
              if (newBtn) {
                newBtn.addEventListener('click', (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onAddCamera(street.name);
                  // Close the info window after adding camera
                  infoWindow.close();
                  // Pan back to default center
                  panToCenter();
                });
              }
            }
          }
        });
        
                // Improved click handling for immediate response
        marker.addListener("click", (event: google.maps.MapMouseEvent) => {
          // Prevent event propagation to map
          if (event && event.stop) {
            event.stop();
          }
          
          // Verify this is our CCTV marker
          if (!marker.isCCTVMarker) {
            return;
          }
          
          // Close any existing info windows first
          if (activeInfoWindowRef.current) {
            try {
              activeInfoWindowRef.current.close();
            } catch (error) {
              console.error("Error closing existing info window:", error);
            }
          }
          
          // Set the active info window reference before opening it
          activeInfoWindowRef.current = infoWindow;
          
          // Open info window with proper error handling
          try {
            infoWindow.open({
              map,
              anchor: marker
            });
          } catch (error) {
            console.error("Error opening info window:", error);
            // Try alternative method if the object-based open fails
            try {
              infoWindow.open(map, marker);
            } catch (secondError) {
              console.error("Alternative info window opening also failed:", secondError);
            }
          }
          
          const markerPosition = marker.getPosition();
          if (markerPosition) {
            map.panTo(markerPosition);
          }
          
        });
      });      // Add global map click listener to prevent info windows from other map elements
      map.addListener('click', () => {
        // Close any open info windows when clicking on empty map areas
        if (activeInfoWindowRef.current) {
          try {
            activeInfoWindowRef.current.close();
            activeInfoWindowRef.current = null;
          } catch (error) {
            console.error("Error closing info window on map click:", error);
          }
        }
      });
      
      // Prevent default info windows from other Google Maps features
      map.set('clickableIcons', false);
      
      // Event handler to update all street labels when language changes
      map.addListener('idle', () => {
        // Force redraw of all overlays
        streetOverlays.forEach((overlay) => {
          try {
            if (overlay && overlay.draw && overlay.getMap()) {
              overlay.draw();
            }
          } catch (error) {
            console.error("Error redrawing overlay on idle:", error);
          }
        });
      });
    })
    .catch((error) => {
      console.error("Error loading Google Maps:", error);
    });
      return () => {
      // Clean up all map elements
      if (mapInstanceRef.current) {
        // Close any open info windows
        if (activeInfoWindowRef.current) {
          try {
            activeInfoWindowRef.current.close();
            activeInfoWindowRef.current = null;
          } catch (error) {
            console.error("Error closing info window during cleanup:", error);
          }
        }
        
        // Remove traffic layer
        if (trafficLayer) {
          try {
            trafficLayer.setMap(null);
          } catch (error) {
            console.error("Error removing traffic layer:", error);
          }
        }
        
        // Remove user location marker
        // if (userLocationMarkerRef.current) {
        //   try {
        //     userLocationMarkerRef.current.setMap(null);
        //     userLocationMarkerRef.current = null;
        //   } catch (error) {
        //     console.error("Error removing user location marker:", error);
        //   }
        // }
        
        // Remove all street overlays
        streetOverlays.forEach(overlay => {
          try {
            if (overlay) overlay.setMap(null);
          } catch (error) {
            console.error("Error removing street overlay:", error);
          }
        });
      }
    };
  }, [apiKey, center, zoom, /* getCurrentLocation*/ , language, onAddCamera, panToCenter]);

  // Update user location marker visibility
  // useEffect(() => {
  //   if (userLocation && userLocationMarkerRef.current) {
  //     userLocationMarkerRef.current.setPosition(userLocation);
  //     userLocationMarkerRef.current.setVisible(true);
  //   }
  // }, [userLocation]);
    // Effect to update marker titles and overlay labels when language changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      try {
        // Update marker titles for the new language
        markersRef.current.forEach((marker, streetName) => {
          const translatedTitle = getTranslatedIntersection(streetName, language) || streetName;
          marker.setTitle(translatedTitle);
        });
        
        // Simply trigger a gentle redraw of overlays without panning
        const map = mapInstanceRef.current;
        
        // Use Google Maps' built-in method to refresh overlays
        window.google?.maps?.event?.trigger(map, 'resize');
        
      } catch (error) {
        console.error("Error in language change effect:", error);
      }
    }
  }, [language]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div ref={mapRef} style={{ width: "100%", height: "100%", minHeight: 640, borderRadius: 12, ...style }} />
      
      {/* GPS Controls */}
      <div style={{ 
        position: "absolute", 
        top: "15px", 
        right: "15px", 
        display: "flex", 
        flexDirection: "column", 
        gap: "10px" 
      }}>
        <button
          // onClick={getCurrentLocation}
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #e5e7eb",
            borderRadius: "10px",
            padding: "12px",
            cursor: "pointer",
            boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          title={translations.map.getCurrentLocation[language]}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
          </svg>
        </button>
        
        {userLocation && (
          <button
            onClick={() => {
              if (mapInstanceRef.current && userLocation) {
                mapInstanceRef.current.panTo(userLocation);
                mapInstanceRef.current.setZoom(16);
              }
            }}
            style={{
              backgroundColor: "#10B981",
              color: "white",
              border: "none",
              borderRadius: "10px",
              padding: "12px",
              cursor: "pointer",
              boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            title={translations.map.goToMyLocation[language]}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </button>
        )}
      </div>
        {/* Location Error Message with Allow Permission Button */}
      {locationError && (
        <div style={{
          position: "absolute",
          bottom: "15px",
          left: "15px",
          backgroundColor: "rgba(255, 246, 246, 0.95)",
          color: "#B91C1C",
          padding: "16px 18px",
          borderRadius: "16px",
          fontSize: "14px",
          fontFamily: '"Sarabun", "Noto Sans Thai", sans-serif',
          fontWeight: "500",
          maxWidth: "320px",
          border: "1px solid rgba(252, 165, 165, 0.3)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          transition: "all 0.3s ease",
          animation: "fadeIn 0.5s ease-out",
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ 
              display: "flex", 
              alignItems: "flex-start", 
              gap: "10px" 
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" style={{ flexShrink: 0, marginTop: "2px" }}>
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <div style={{ lineHeight: "1.5" }}>{locationError}</div>
            </div>
            <button
              // onClick={getCurrentLocation}
              style={{
                backgroundColor: "#10B981",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "10px 14px",
                cursor: "pointer",
                fontWeight: 600,
                fontFamily: '"Sarabun", "Noto Sans Thai", sans-serif',
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                fontSize: "14px",
                boxShadow: "0 2px 6px rgba(16, 185, 129, 0.3)",
                transition: "all 0.2s ease",
              }}
              onMouseOver={(e) => { 
                e.currentTarget.style.backgroundColor = "#0EA271";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "#10B981";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
              </svg>
              {translations.map.allowLocation ? translations.map.allowLocation[language] : language === 'th' ? 'อนุญาตให้เข้าถึงตำแหน่ง' : 'Allow Location Access'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}