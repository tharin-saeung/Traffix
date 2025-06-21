"use client";
import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define our language types
type Language = 'th' | 'en';

// Define the context shape
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

// Create context with default values
const LanguageContext = createContext<LanguageContextType>({
  language: 'th', // Default to Thai
  setLanguage: () => {},
});

// Provider component
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('th');

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook for using the language context
export const useLanguage = () => useContext(LanguageContext);
