/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useCallback, useEffect } from 'react';
import { TRANSLATIONS } from '../utils/translations';
import { numberToWords, SPEECH_LOCALES } from '../utils/numberQuizUtils';
import edgeTTSService from '../utils/edgeTTS';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const [edgeTTSReady, setEdgeTTSReady] = useState(false);

    // Initialize Edge TTS on mount
    useEffect(() => {
        edgeTTSService.initialize().then((available) => {
            setEdgeTTSReady(available);
        });
    }, []);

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

    const speak = useCallback(async (text, options = {}) => {
        const {
            rate = 0.3,
            volume = 1.0,
            onEnd,
            onError
        } = options;

        await edgeTTSService.speak(text, {
            lang: getSpeechLocale(),
            rate,
            volume,
            onEnd,
            onError
        });
    }, [getSpeechLocale]);

    const stopSpeaking = useCallback(() => {
        edgeTTSService.stop();
    }, []);

    const isSpeaking = useCallback(() => {
        return edgeTTSService.isSpeaking();
    }, []);

    const value = {
        language,
        setLanguage,
        t,
        getNumberWord,
        getSpeechLocale,
        speak,
        stopSpeaking,
        isSpeaking,
        edgeTTSReady
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};
