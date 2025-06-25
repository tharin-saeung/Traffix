import React from 'react';
import { BiSolidCctv } from 'react-icons/bi';
import { getTranslatedIntersection } from '../data/dashboard-data';
import translations from '../i18n/translations';

interface InfoWindowContentProps {
  streetName: string;
  language: 'th' | 'en';
}

const InfoWindowContent: React.FC<InfoWindowContentProps> = ({ streetName, language }) => {
  return (
    <div style={{
      padding: '16px',
      color: '#333333',
      fontWeight: 600,
      minWidth: '200px',
      fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif",
      borderRadius: '12px'
    }}>
      <strong style={{
        fontSize: '18px',
        display: 'block',
        marginBottom: '8px',
        color: '#10B981'
      }}>
        {getTranslatedIntersection(streetName, language) || streetName}
      </strong>
      <div style={{
        color: '#555555',
        fontSize: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <BiSolidCctv size={16} color="#10B981" />
        <span>{translations.map.cctv[language]}</span>
      </div>
    </div>
  );
};

export default InfoWindowContent;
