export const getBestVoice = (lang) => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    // Normalize input and target
    const target = lang.toLowerCase().replace('_', '-');
    const base = target.split('-')[0];

    const langVoices = voices.filter(v => {
        const vLang = v.lang.toLowerCase().replace('_', '-');
        // Match exact, or starts with same base language (e.g. 'vi' matches 'vi-VN')
        return vLang === target || vLang === base || vLang.startsWith(base + '-');
    });

    if (langVoices.length === 0) return null;

    // Preference: Google voices -> Microsoft voices -> First available
    const preferredVoices = langVoices.sort((a, b) => {
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();

        const aScore = aName.includes('google') ? 2 : (aName.includes('microsoft') ? 1 : 0);
        const bScore = bName.includes('google') ? 2 : (bName.includes('microsoft') ? 1 : 0);

        return bScore - aScore;
    });

    return preferredVoices[0];
};
