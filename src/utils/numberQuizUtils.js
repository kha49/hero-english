const ONES_EN = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS_EN = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const ONES_VI = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'];
const TENS_VI = ['', 'Mười', 'Hai mươi', 'Ba mươi', 'Bốn mươi', 'Năm mươi', 'Sáu mươi', 'Bảy mươi', 'Tám mươi', 'Chín mươi'];

const ONES_RU = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять', 'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
const TENS_RU = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];

const ONES_ZH = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const TENS_ZH = ['', '十', '二十', '三十', '四十', '五十', '六十', '七十', '八十', '九十'];

export const convertToEnglish = (num) => {
    if (num === 100) return 'One Hundred';
    if (num < 20) return ONES_EN[num];
    const digit = num % 10;
    return TENS_EN[Math.floor(num / 10)] + (digit ? '-' + ONES_EN[digit].toLowerCase() : '');
};

export const convertToVietnamese = (num) => {
    if (num === 100) return 'Một trăm';
    if (num <= 10) return ONES_VI[num];

    // 11-19
    if (num < 20) {
        const digit = num % 10;
        if (digit === 5) return 'Mười lăm';
        return 'Mười ' + ONES_VI[digit].toLowerCase();
    }

    // 20-99
    const tens = Math.floor(num / 10);
    const digit = num % 10;

    let tensWord = ONES_VI[tens];
    if (digit === 0) return tensWord + ' mươi';

    let unitWord = ONES_VI[digit].toLowerCase();
    if (digit === 1) unitWord = 'mốt';
    if (digit === 4) unitWord = 'tư';
    if (digit === 5) unitWord = 'lăm';

    return tensWord + ' ' + unitWord;
};

export const convertToRussian = (num) => {
    if (num === 100) return 'сто';
    if (num < 20) return ONES_RU[num];

    const tens = Math.floor(num / 10);
    const digit = num % 10;

    return TENS_RU[tens] + (digit ? ' ' + ONES_RU[digit] : '');
};

export const convertToChinese = (num) => {
    if (num === 100) return '一百';
    if (num <= 10) return ONES_ZH[num];

    if (num < 20) {
        return '十' + (num % 10 === 0 ? '' : ONES_ZH[num % 10]);
    }

    const tens = Math.floor(num / 10);
    const digit = num % 10;

    return ONES_ZH[tens] + '十' + (digit ? ONES_ZH[digit] : '');
};

export const numberToWords = (num, lang = 'en') => {
    switch (lang) {
        case 'vi': return convertToVietnamese(num);
        case 'ru': return convertToRussian(num);
        case 'zh': return convertToChinese(num);
        case 'en':
        default: return convertToEnglish(num);
    }
};

export const SPEECH_LOCALES = {
    en: 'en-US',
    vi: 'vi-VN',
    ru: 'ru-RU',
    zh: 'zh-CN'
};
