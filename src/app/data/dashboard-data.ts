"use client";
import translations from "../i18n/translations";

// Sathorn intersections from Wikipedia
// https://th.wikipedia.org/wiki/รายชื่อทางแยกในเขตสาทร
export const BANGKOK_STREETS = [
  { name: "North Sathon", lat: 13.7219, lng: 100.5297 },
  { name: "South Sathon", lat: 13.7219, lng: 100.5307 },
  { name: "Naradhiwas - Silom", lat: 13.7224, lng: 100.5302 },
  { name: "Naradhiwas - Chan", lat: 13.7214, lng: 100.5303 },
  { name: "Sathon - Surasak", lat: 13.719, lng: 100.5198 },
  { name: "Saint Louis", lat: 13.7205, lng: 100.5261 },
  { name: "Sathon - Convent", lat: 13.7236, lng: 100.5352 },
  { name: "Witthayu", lat: 13.7265, lng: 100.5443 },
  { name: "Sathon - Charoen Krung", lat: 13.7187, lng: 100.515 },
  { name: "Chan - Naradhiwas", lat: 13.7075, lng: 100.5375 },
  { name: "Sala Daeng", lat: 13.7297, lng: 100.5363 },
  { name: "Taksin Bridge Entrance", lat: 13.721, lng: 100.50418 },
];

export const getStreetOptions = () => [
  "North Sathon",
  "South Sathon",
  "Naradhiwas - Silom",
  "Naradhiwas - Chan",
  "Sathon - Surasak",
  "Saint Louis",
  "Sathon - Convent",
  "Witthayu",
  "Sathon - Charoen Krung",
  "Chan - Naradhiwas",
  "Sala Daeng",
  "Taksin Bridge Entrance"
];

// These functions will be called in components where icons are rendered
export const getSuggestions = (language: 'th' | 'en') => [
  {
    text: translations.suggestions.suggestions[0][language],
    iconName: "MapPin"
  },
  {
    text: translations.suggestions.suggestions[1][language],
    iconName: "Clock"
  },
  {
    text: translations.suggestions.suggestions[2][language],
    iconName: "Clock"
  },
  {
    text: translations.suggestions.suggestions[3][language],
    iconName: "Clock"
  }
];

export const getSignalStatus = () => [
  { name: "Sathon - Naradhiwas", status: "green", color: "bg-green-500", timeRemaining: 45 },
  { name: "Saint Louis", status: "yellow", color: "bg-yellow-500", timeRemaining: 3 },
  { name: "Sathon - Surasak", status: "red", color: "bg-red-500", timeRemaining: 22 },
  { name: "Sathon - Convent", status: "red", color: "bg-red-500", timeRemaining: 15 },
  { name: "Witthayu", status: "green", color: "bg-green-500", timeRemaining: 52 },
  { name: "Sathon - Charoen Krung", status: "yellow", color: "bg-yellow-500", timeRemaining: 5 },
  { name: "Chan - Naradhiwas", status: "green", color: "bg-green-500", timeRemaining: 37 },
  { name: "Sala Daeng", status: "red", color: "bg-red-500", timeRemaining: 18 },
  { name: "Taksin Bridge Entrance", status: "green", color: "bg-green-500", timeRemaining: 29 },
];

// Helper function to get translated street name
export const getTranslatedStreet = (streetKey: string, language: 'th' | 'en') => {
  const streetData = translations.streetSelector.streets[streetKey as keyof typeof translations.streetSelector.streets];
  return streetData ? streetData[language] : streetKey;
};

// Helper function to get translated intersection name
export const getTranslatedIntersection = (intersectionKey: string, language: 'th' | 'en') => {
  try {
    const intersectionData = translations.signalStatus.intersections[intersectionKey as keyof typeof translations.signalStatus.intersections];
    return intersectionData ? intersectionData[language] : intersectionKey;
  } catch (error) {
    console.warn(`Error: ${error} Translation not found for intersection: ${intersectionKey}`);
    return intersectionKey;
  }
};

// Helper function to get translated status
export const getTranslatedStatus = (statusKey: string, language: 'th' | 'en') => {
  const statusData = translations.signalStatus.status[statusKey as keyof typeof translations.signalStatus.status];
  return statusData ? statusData[language] : statusKey;
};

export const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_API_KEY_HERE";

// Mock CCTV feed data for demonstration
export const getMockCCTVFeeds = (language: 'th' | 'en' = 'en') => [
  {
    id: 'cctv-001',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Sathon - Naradhiwas', language)}`,
    location: 'Sathon - Naradhiwas',
    status: 'online' as const
  },
  {
    id: 'cctv-002', 
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Sathon - Surasak', language)}`,
    location: 'Sathon - Surasak',
    status: 'online' as const
  },
  {
    id: 'cctv-003',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Saint Louis', language)}`, 
    location: 'Saint Louis',
    status: 'online' as const
  },
  {
    id: 'cctv-004',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Sathon - Convent', language)}`,
    location: 'Sathon - Convent',
    status: 'online' as const
  },
  {
    id: 'cctv-005',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Witthayu', language)}`,
    location: 'Witthayu',
    status: 'online' as const
  },
  {
    id: 'cctv-006',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Sathon - Charoen Krung', language)}`,
    location: 'Sathon - Charoen Krung',
    status: 'online' as const
  },
  {
    id: 'cctv-007',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Chan - Naradhiwas', language)}`,
    location: 'Chan - Naradhiwas',
    status: 'online' as const
  },
  {
    id: 'cctv-008',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Sala Daeng', language)}`,
    location: 'Sala Daeng',
    status: 'online' as const
  },
  {
    id: 'cctv-009',
    title: `${language === 'th' ? 'กล้องวงจรปิด' : 'CCTV'} ${getTranslatedIntersection('Taksin Bridge Entrance', language)}`,
    location: 'Taksin Bridge Entrance',
    status: 'online' as const
  }
];
