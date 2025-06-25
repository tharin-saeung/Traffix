"use client";
import translations from "../i18n/translations";

// Sathorn intersections from Wikipedia
// https://th.wikipedia.org/wiki/รายชื่อทางแยกในเขตสาทร
export const BANGKOK_STREETS = [
  { name: "Sathon - Naradhiwas", lat: 13.7183, lng: 100.5278 },
  { name: "Sathon - Surasak", lat: 13.7217, lng: 100.5196 },
  { name: "Sathon - Saint Louis", lat: 13.7185, lng: 100.5233 },
  { name: "Sathon - Suan Phlu", lat: 13.7196, lng: 100.5416 },
  { name: "Sathon - Convent", lat: 13.7243, lng: 100.5319 },
  { name: "Sathon - Witthayu", lat: 13.7265, lng: 100.5403 },
  { name: "Sathon - Chan", lat: 13.7201, lng: 100.5110 } // Adjusted longitude to be lower than Surasak
];

export const getStreetOptions = () => [
  "Sathon - Naradhiwas",
  "Sathon - Surasak",
  "Sathon - Saint Louis",
  "Sathon - Suan Phlu",
  "Sathon - Convent",
  "Sathon - Witthayu",
  "Sathon - Chan"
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
  { name: "Sathon - Naradhiwas", status: "Heavy", color: "bg-red-500" },
  { name: "Sathon - Saint Louis", status: "Moderate", color: "bg-yellow-500" },
  { name: "Sathon - Pramuan", status: "Heavy", color: "bg-red-500" },
  { name: "Suan Phlu", status: "Light", color: "bg-green-500" },
  { name: "Sathon - Surasak", status: "Moderate", color: "bg-yellow-500" },
  { name: "Sathu - Chan", status: "Light", color: "bg-green-500" },
  { name: "Sathon - Convent", status: "Heavy", color: "bg-red-500" }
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
