import React from 'react';
import { GoPlus } from "react-icons/go";
import { getTranslatedIntersection } from '../data/dashboard-data';
// import translations from '../i18n/translations';

interface InfoWindowContentProps {
  streetName: string;
  language: 'th' | 'en';
  onAddCamera?: (intersectionName: string) => void;
}

const InfoWindowContent: React.FC<InfoWindowContentProps> = ({ 
  streetName, 
  language, 
  onAddCamera
}) => {
  // Helper function to get mockup image path from street name
  const getMockupImagePath = (streetName: string) => {
    // Convert street name to match image filename format
    return `/${streetName}.png`;
  };

  const imagePath = getMockupImagePath(streetName);

  return (
    <div 
      data-street={streetName}
      style={{
        padding: '4px',
        color: '#333333',
        fontWeight: 600,
        minWidth: '250px',
        fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif",
        borderRadius: '12px'
      }}
    >
      {/* Mockup image */}
      <div style={{
        marginBottom: '12px',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#f3f4f6'
      }}>
        <img
          src={imagePath}
          alt={getTranslatedIntersection(streetName, language) || streetName}
          style={{
            width: '100%',
            height: '150px',
            objectFit: 'cover',
            display: 'block'
          }}
          onError={(e) => {
            // Hide image container if image fails to load
            const target = e.target as HTMLImageElement;
            const container = target.parentElement;
            if (container) {
              container.style.display = 'none';
            }
          }}
        />
      </div>
      
      <strong style={{
        fontSize: '18px',
        display: 'block',
        marginBottom: '12px',
        color: '#10B981'
      }}>
        {getTranslatedIntersection(streetName, language) || streetName}
      </strong>
      
      {/* Action buttons */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginTop: '12px'
      }}>
        {/* Add CCTV Camera button */}
        {onAddCamera && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddCamera(streetName);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              backgroundColor: '#10B981',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#059669';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#10B981';
            }}
          >
            <GoPlus size={24} className='-mb-0.5' />
            <span className='text-sm -mb-0.5'>{language === 'th' ? 'เพิ่มกล้องวงจรปิด' : 'Add CCTV Camera'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default InfoWindowContent;
