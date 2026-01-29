import React, { createContext, useContext, useState, useCallback } from 'react';
import { TRANSLATIONS } from '../utils/translations';
import { numberToWords, SPEECH_LOCALES } from '../utils/numberQuizUtils';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); // Default back to English

    const t = useCallback((key) => {
        const translation = TRANSLATIONS[language]?.[key];
        return translation || key;
    }, [language]);

    const getNumberWord = useCallback((num) => {
        return numberToWords(num, language);
    }, [language]);

    const getSpeechLocale = useCallback(() => {
        return SPEECH_LOCALES[language] || 'en-US';
    }, [language]);

    const value = {
        language,
        setLanguage,
        t,
        getNumberWord,
        getSpeechLocale
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
