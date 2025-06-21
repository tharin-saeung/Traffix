"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { Loader } from "@googlemaps/js-api-loader";

interface TrafficMapProps {
  apiKey: string;
  center?: google.maps.LatLngLiteral;
  zoom?: number;
  style?: React.CSSProperties;
  onStreetSelect?: (street: string) => void;
  selectedStreet?: string;
}

// Bangkok street coordinates for street selection
const BANGKOK_STREETS = [
  { name: "Sathon Road", lat: 13.7204, lng: 100.5196 },
  { name: "Silom Road", lat: 13.7244, lng: 100.5341 },
  { name: "Sukhumvit Road", lat: 13.7472, lng: 100.5597 },
  { name: "Phloenchit Road", lat: 13.7443, lng: 100.5460 },
  { name: "Ratchadamri Road", lat: 13.7424, lng: 100.5377 },
  { name: "Wireless Road", lat: 13.7417, lng: 100.5464 },
  { name: "Rama IV Road", lat: 13.7194, lng: 100.5286 },
  { name: "Charoen Krung Road", lat: 13.7276, lng: 100.5157 }
];

export default function TrafficMap({ 
  apiKey, 
  center = { lat: 13.7204, lng: 100.5196 }, 
  zoom = 15, 
  style,
  onStreetSelect,
  selectedStreet 
}: TrafficMapProps) {  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const userLocationMarkerRef = useRef<google.maps.Marker | null>(null);
  const activeInfoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Get user's current location
  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(coords);
        setLocationError(null);
        
        // Add marker for user location
        if (mapInstanceRef.current && userLocationMarkerRef.current) {
          userLocationMarkerRef.current.setPosition(coords);
        }
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError("Location access denied by user.");
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            setLocationError("Location request timed out.");
            break;
          default:
            setLocationError("An unknown error occurred.");
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 600000 // 10 minutes
      }
    );
  }, []);  // Pan to selected street with proper centering
  const panToStreet = useCallback((streetName: string) => {
    const street = BANGKOK_STREETS.find(s => s.name === streetName);
    if (street && mapInstanceRef.current) {
      const map = mapInstanceRef.current;
      // First set the center
      map.setCenter({ lat: street.lat, lng: street.lng });
      // Then set zoom with a small delay to ensure proper centering
      setTimeout(() => {
        map.setZoom(17);
        // Pan slightly to center the pin properly
        map.panTo({ lat: street.lat, lng: street.lng });
      }, 100);
    }
  }, []);

  useEffect(() => {
    if (selectedStreet) {
      panToStreet(selectedStreet);
    }
  }, [selectedStreet, panToStreet]);useEffect(() => {
    if (!mapRef.current) return;
    
    const loader = new Loader({
      apiKey,
      version: "weekly",
      libraries: ["visualization"]
    });
    
    let map: google.maps.Map;
    let trafficLayer: google.maps.TrafficLayer;
    
    loader.load().then(() => {
      if (!mapRef.current) return;
      
      map = new window.google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true,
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
        title: "Your Location",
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
      getCurrentLocation();
        // Add street markers with CCTV pin design
      BANGKOK_STREETS.forEach((street) => {        // Create custom pin with realistic surveillance camera icon
        const svgPin = `
          <svg width="36" height="44" viewBox="0 0 36 44" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.3"/>
              </filter>
            </defs>
            <!-- Pin base -->
            <path d="M18 0C8.059 0 0 8.059 0 18c0 10.941 18 26 18 26s18-15.059 18-26C36 8.059 27.941 0 18 0z" 
                  fill="#DC2626" stroke="#ffffff" stroke-width="2" filter="url(#shadow)"/>
            <!-- Surveillance camera body -->
            <g transform="translate(10, 8)">
              <!-- Camera mount -->
              <rect x="7" y="2" width="2" height="6" fill="white" rx="1"/>
              <!-- Main camera body -->
              <rect x="2" y="4" width="12" height="8" rx="2" fill="white" stroke="#DC2626" stroke-width="1"/>
              <!-- Camera lens -->
              <circle cx="8" cy="8" r="3" fill="#1F2937"/>
              <circle cx="8" cy="8" r="2" fill="#374151"/>
              <circle cx="8" cy="8" r="1" fill="#DC2626"/>
              <!-- Camera bracket -->
              <rect x="1" y="6" width="2" height="4" rx="1" fill="white" stroke="#DC2626" stroke-width="0.5"/>
              <rect x="13" y="6" width="2" height="4" rx="1" fill="white" stroke="#DC2626" stroke-width="0.5"/>
              <!-- LED indicator -->
              <circle cx="12" cy="6" r="0.8" fill="#10B981"/>
            </g>
          </svg>
        `;        const marker = new window.google.maps.Marker({
          position: { lat: street.lat, lng: street.lng },
          map: map,
          title: street.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgPin),
            scaledSize: new window.google.maps.Size(36, 44),
            anchor: new window.google.maps.Point(18, 44)
          },
          optimized: false // This helps with click responsiveness
        });
        
        const infoWindow = new window.google.maps.InfoWindow({
          content: `<div style="padding: 8px; color: #000000; font-weight: 600;"><strong>${street.name}</strong><br><span style="color: #666666; font-size: 12px;">CCTV Monitoring Point</span></div>`
        });        // Improved click handling for immediate response
        marker.addListener("click", () => {
          // Close any existing info windows
          if (activeInfoWindowRef.current) {
            activeInfoWindowRef.current.close();
          }
          
          // Open info window immediately
          infoWindow.open(map, marker);
          activeInfoWindowRef.current = infoWindow;
          
          // Center the map on this marker
          map.panTo(marker.getPosition()!);
          
          // Also trigger street selection
          if (onStreetSelect) {
            onStreetSelect(street.name);
          }
        });
      });
    }).catch((error) => {
      console.error("Error loading Google Maps:", error);
    });
    
    return () => {
      if (trafficLayer) trafficLayer.setMap(null);
      if (userLocationMarkerRef.current) userLocationMarkerRef.current.setMap(null);
    };
  }, [apiKey, center, zoom, getCurrentLocation, onStreetSelect]);

  // Update user location marker visibility
  useEffect(() => {
    if (userLocation && userLocationMarkerRef.current) {
      userLocationMarkerRef.current.setPosition(userLocation);
      userLocationMarkerRef.current.setVisible(true);
    }
  }, [userLocation]);  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div ref={mapRef} style={{ width: "100%", height: "100%", minHeight: 400, borderRadius: 12, ...style }} />
      
      {/* GPS Controls */}
      <div style={{ 
        position: "absolute", 
        top: "10px", 
        right: "10px", 
        display: "flex", 
        flexDirection: "column", 
        gap: "8px" 
      }}>
        <button
          onClick={getCurrentLocation}
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #e5e7eb",
            borderRadius: "8px",
            padding: "8px",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          title="Get Current Location"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            title="Go to My Location"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </button>
        )}
      </div>
      
      {/* Location Error Message */}
      {locationError && (
        <div style={{
          position: "absolute",
          bottom: "10px",
          left: "10px",
          backgroundColor: "#FEF2F2",
          color: "#B91C1C",
          padding: "8px 12px",
          borderRadius: "8px",
          fontSize: "12px",
          maxWidth: "200px",
          border: "1px solid #FECACA"
        }}>
          {locationError}
        </div>
      )}
    </div>
  );
}