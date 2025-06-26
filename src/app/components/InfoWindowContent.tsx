import React from 'react';
import { BiSolidCctv } from 'react-icons/bi';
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
  return (
    <div 
      data-street={streetName}
      style={{
        padding: '16px',
        color: '#333333',
        fontWeight: 600,
        minWidth: '250px',
        fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif",
        borderRadius: '12px'
      }}
    >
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
            <BiSolidCctv size={16} />
            <span>{language === 'th' ? 'เพิ่มกล้องวงจรปิด' : 'Add CCTV Camera'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default InfoWindowContent;
