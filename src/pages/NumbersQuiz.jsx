import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IconBolt from '../assets/icons/IconBolt';
import IconPause from '../assets/icons/IconPause';
import IconVolumeUp from '../assets/icons/IconVolumeUp';
import IconCheckCircle from '../assets/icons/IconCheckCircle';
import IconCancel from '../assets/icons/IconCancel';
import { useLanguage } from '../contexts/LanguageContext';
import { getBestVoice } from '../utils/speechUtils';

const THEMES = [
    { color: 'text-accent-blue', bg: 'hover:bg-accent-blue/10', border: 'hover:text-accent-blue' },
    { color: 'text-accent-green', bg: 'hover:bg-accent-green/10', border: 'hover:text-accent-green' },
    { color: 'text-accent-red', bg: 'hover:bg-accent-red/10', border: 'hover:text-accent-red' },
    { color: 'text-accent-purple', bg: 'hover:bg-accent-purple/10', border: 'hover:text-accent-purple' },
];

const LANGUAGES = [
    { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'zh', label: '中文', flag: '🇨🇳' },
];

const NumbersQuiz = () => {
    const { t, language, setLanguage, getNumberWord, getSpeechLocale } = useLanguage();

    const [speechSettings, setSpeechSettings] = useState({ rate: 0.3, volume: 1.0 }); // Adjusted default rate for kids
    const [voicesLoaded, setVoicesLoaded] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [energy, setEnergy] = useState(100);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | null
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [hasStarted, setHasStarted] = useState(false);

    // New State for Game Loop
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [gameOver, setGameOver] = useState(false);
    const [gameOverReason, setGameOverReason] = useState(null); // 'time' | 'energy'

    // Load High Score
    useEffect(() => {
        const saved = localStorage.getItem('numbersQuizHighScore');
        if (saved) setHighScore(parseInt(saved, 10));
    }, []);

    // Watch for voices to be loaded
    useEffect(() => {
        const handleVoicesChanged = () => {
            setVoicesLoaded(true);
        };
        window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
        if (window.speechSynthesis.getVoices().length > 0) {
            setVoicesLoaded(true);
        }
    }, []);

    // Timer Logic
    useEffect(() => {
        if (isPaused || gameOver || !hasStarted) return;

        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setGameOver(true);
            setGameOverReason('time');
            if (score > highScore) {
                setHighScore(score);
                localStorage.setItem('numbersQuizHighScore', score.toString());
            }
        }
    }, [timeLeft, isPaused, gameOver, score, highScore]);

    // Energy Game Over Logic
    useEffect(() => {
        if (energy <= 0 && !gameOver) {
            setGameOver(true);
            setGameOverReason('energy');
            if (score > highScore) {
                setHighScore(score);
                localStorage.setItem('numbersQuizHighScore', score.toString());
            }
        }
    }, [energy, gameOver, score, highScore]);

    const generateQuestion = useCallback(() => {
        // 1. Pick correct number (1-100)
        const correctValue = Math.floor(Math.random() * 100) + 1;

        // 2. Generate 3 distinct distractors
        const optionsValues = [correctValue];
        while (optionsValues.length < 4) {
            const rand = Math.floor(Math.random() * 100) + 1;
            if (!optionsValues.includes(rand)) {
                optionsValues.push(rand);
            }
        }

        // 3. Shuffle values
        const shuffledValues = optionsValues.sort(() => Math.random() - 0.5);

        // 4. Map to option objects
        const options = shuffledValues.map(value => {
            const theme = THEMES[value % THEMES.length];
            return {
                value,
                label: getNumberWord(value),
                ...theme
            };
        });

        const correctOption = options.find(o => o.value === correctValue);

        setCurrentQuestion({
            correct: correctOption,
            options
        });
        setFeedback(null);
    }, [getNumberWord]);

    useEffect(() => {
        generateQuestion();
    }, [generateQuestion]);

    // Regenerate question when language changes to update text
    useEffect(() => {
        if (currentQuestion) {
            generateQuestion();
        }
    }, [language]);

    const playPronunciation = useCallback(() => {
        if (!currentQuestion) return;

        // Cancel any ongoing speech to prevent queueing/stuttering
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(currentQuestion.correct.label);
        const locale = getSpeechLocale();
        utterance.lang = locale;
        utterance.rate = speechSettings.rate;
        utterance.volume = speechSettings.volume;

        // Select the best voice
        const bestVoice = getBestVoice(locale);
        if (bestVoice) {
            utterance.voice = bestVoice;
        }

        // Small delay to ensure engine is ready, especially on first load
        setTimeout(() => {
            window.speechSynthesis.speak(utterance);
        }, 100);
    }, [currentQuestion, speechSettings, getSpeechLocale, voicesLoaded]);

    // Auto-play pronunciation when question changes
    useEffect(() => {
        if (currentQuestion && !gameOver && !isPaused && hasStarted) {
            // Slight delay after question appears to allow transition/focus
            const timer = setTimeout(() => {
                playPronunciation();
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [currentQuestion, gameOver, isPaused, playPronunciation, hasStarted]);

    const handleRestart = () => {
        setScore(0);
        setEnergy(100);
        setTimeLeft(60);
        setGameOver(false);
        setGameOverReason(null);
        setIsPaused(false);
        generateQuestion();
    };

    const handleStart = () => {
        setHasStarted(true);
        playPronunciation();
    };

    const handleAnswer = (selected) => {
        if (feedback || isPaused || gameOver) return; // Prevent interaction when paused or feedback showing

        setSelectedAnswer(selected);
        if (selected.value === currentQuestion.correct.value) {
            setFeedback('correct');
            setScore(prev => prev + 10);
            // Energy does not increase on correct answer
            setTimeout(() => {
                generateQuestion();
            }, 500);
        } else {
            setFeedback('wrong');
            setEnergy(prev => Math.max(prev - 20, 0)); // Penalize 20% energy
            setTimeout(() => {
                setFeedback(null);
            }, 1000);
        }
    };

    return (
        <div className="relative w-full h-screen flex flex-col overflow-hidden">
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                <div
                    className="w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAY_xELywFgGC-JfodL1-b0tSt9eh-2AfJN09o3yDKsIazNZFe07zHdyJhl0W78Xg8NOBwUvtJ7sx3suUleERMTQxi1aYF75XyzYXeOD1g_QiR_f9iO2dCfOL_aTAvb-tjoSohQeuUNBbkbeEQM35Xe7FEOvvemkD5vKsA6qs1JWr1m5r2HU9evv_4vQ0T1_GPzBUGilej-OJ_K5m_JPkCAuaZVK05CaCfjLH5qGYzIbLYhGY6zM0UioMh_uhSOKGZBnbWujVo5Nuc')" }}
                />
                <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>
            </div>

            {/* Foreground UI Layer */}
            <div className={`relative z-10 flex flex-col h-full transition-all duration-300 ${isPaused ? 'blur-sm scale-95' : ''}`}>
                {/* Top HUD */}
                <header className="flex flex-col gap-4 px-6 py-4 md:px-10 lg:px-20 pt-6">
                    <div className="flex items-center justify-between">
                        <div></div>

                        <div className="flex-1 max-w-lg mx-4 md:mx-10">
                            <div className="bg-white/90 backdrop-blur-md rounded-full p-2 pr-6 shadow-game flex items-center gap-3 border-4 border-white">
                                <div className="size-12 rounded-full bg-primary flex items-center justify-center shadow-sm text-white shrink-0">
                                    <IconBolt className="text-3xl" width={32} height={32} />
                                </div>
                                <div className="flex flex-col flex-1 gap-1">
                                    <div className="flex justify-between items-center px-1">
                                        <span className="text-sm font-bold uppercase tracking-wider text-gray-600">{t('energy')}</span>
                                        <span className="text-sm font-bold text-primary-dark">{energy}%</span>
                                    </div>
                                    <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-primary rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${energy}%` }}
                                            transition={{ type: 'spring', stiffness: 50 }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsPaused(true)}
                            className="flex items-center justify-center size-12 bg-white rounded-full shadow-game text-[#181711] game-btn hover:bg-gray-50"
                        >
                            <IconPause className="text-3xl" width={32} height={32} />
                        </button>
                    </div>

                    {/* Timer and Score Stats */}
                    <div className="flex justify-between items-center max-w-3xl mx-auto w-full px-2">
                        <div className="bg-white/80 backdrop-blur rounded-2xl px-6 py-2 shadow-sm border-2 border-white flex flex-col items-center">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('score')}</span>
                            <span className="text-2xl font-black text-accent-blue">{score}</span>
                        </div>

                        <div className={`bg-white/80 backdrop-blur rounded-full px-6 py-2 shadow-sm border-4 ${timeLeft <= 10 ? 'border-accent-red animate-pulse' : 'border-white'} flex items-center gap-2`}>
                            <span className="text-lg font-bold text-gray-500">{t('time')}:</span>
                            <span className={`text-2xl font-black font-mono w-16 text-center ${timeLeft <= 10 ? 'text-accent-red' : 'text-gray-800'}`}>
                                {timeLeft}s
                            </span>
                        </div>

                        <div className="bg-white/80 backdrop-blur rounded-2xl px-6 py-2 shadow-sm border-2 border-white flex flex-col items-center">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('best')}</span>
                            <span className="text-2xl font-black text-accent-purple">{highScore}</span>
                        </div>
                    </div>
                </header>

                {/* Main Interactive Area */}
                <main className="flex-1 flex items-end justify-center pb-8 md:pb-16 px-4 md:px-10 lg:px-20 gap-8">
                    {/* Character */}
                    <div className="hidden lg:flex flex-col items-center justify-end w-1/3 h-full animate-bounce-slow">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="mb-4 bg-white p-4 rounded-2xl rounded-bl-none shadow-game max-w-[200px] text-center transform -rotate-2"
                        >
                            <p className="font-bold text-lg">
                                {feedback === 'correct' ? t('correct') : feedback === 'wrong' ? t('wrong') : t('encouragement')}
                            </p>
                        </motion.div>
                        <div
                            className="w-full h-[60vh] bg-contain bg-bottom bg-no-repeat drop-shadow-2xl"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADyV41nMLHnFNtswbiMFnN0q33jOUmxeLb_sWnz6rjNBId6z0n3w73QrX2MWD-9H7bdh-xAWzAEvr6VXyY452cBGLIf4EtMVCMKTPhreruktIuX2OHpUaib0YoWJha4R2BgCBxNhWCMLaJjqzhTf3a3o1VnjtmQZx8AxuS8oc4UArbuFlXkjVirgs7fligmU2rjni3aKHjL_NFdaBevhA5LgAbjDUa60vNdU3_8ciZ-BO5x0jxIV_3Xbe55JeXKzHPq2fbUw4Xae4')" }}
                        />
                    </div>

                    {/* Game Board */}
                    <div className="flex-1 max-w-2xl w-full flex flex-col justify-end lg:justify-center h-full gap-8">
                        <div className="flex flex-col items-center gap-6">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping opacity-75"></div>
                                <div className="absolute -inset-4 bg-primary/20 rounded-full animate-pulse"></div>

                                <button
                                    onClick={playPronunciation}
                                    className="relative z-10 flex flex-col items-center justify-center size-40 md:size-48 bg-primary rounded-full shadow-game border-8 border-white text-white game-btn hover:scale-105 hover:shadow-game-hover transition-transform cursor-pointer"
                                >
                                    <IconVolumeUp className="text-[80px] md:text-[100px]" width={100} height={100} />
                                    <span className="text-sm md:text-base font-bold text-primary-dark bg-white/90 px-3 py-1 rounded-full absolute -bottom-4 shadow-sm uppercase tracking-wide">{t('listen')}</span>
                                </button>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.h2
                                    key={currentQuestion?.correct?.value}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="text-2xl md:text-3xl font-black text-white drop-shadow-lg text-center mt-4 tracking-tight"
                                    style={{ textShadow: "2px 2px 0px rgba(0,0,0,0.2)" }}
                                >
                                    {t('questionPrefix')} "{currentQuestion?.correct?.label}"?
                                </motion.h2>
                            </AnimatePresence>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 p-4 bg-white/60 backdrop-blur-md rounded-[2rem] shadow-xl border-2 border-white/50">
                            {currentQuestion?.options.map((option) => (
                                <motion.button
                                    key={option.value}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleAnswer(option)}
                                    className={`aspect-square flex flex-col items-center justify-center bg-white rounded-2xl shadow-game border-b-8 border-r-4 border-gray-100 text-[#181711] game-btn ${option.bg} ${option.border} group relative overflow-hidden`}
                                >
                                    <span className={`text-6xl md:text-7xl font-black group-hover:scale-110 transition-transform ${option.color}`}>
                                        {option.value}
                                    </span>

                                    {/* Correct/Wrong Overlay */}
                                    <AnimatePresence>
                                        {feedback === 'correct' && option.value === currentQuestion.correct.value && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 bg-accent-green/90 backdrop-blur-sm flex items-center justify-center z-20"
                                            >
                                                <motion.div
                                                    initial={{ scale: 0.5, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                                >
                                                    <IconCheckCircle className="text-white text-6xl drop-shadow-md" width={64} height={64} />
                                                </motion.div>
                                            </motion.div>
                                        )}
                                        {feedback === 'wrong' && option.value === selectedAnswer?.value && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 bg-accent-red/90 backdrop-blur-sm flex items-center justify-center z-20"
                                            >
                                                <motion.div
                                                    initial={{ scale: 0.5, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                                >
                                                    <IconCancel className="text-white text-6xl drop-shadow-md" width={64} height={64} />
                                                </motion.div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </main>
            </div>

            {/* Pause Menu Overlay */}
            <AnimatePresence>
                {isPaused && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white rounded-[2rem] p-8 w-full max-w-lg shadow-2xl border-4 border-white overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            <div className="flex flex-col items-center gap-6 overflow-y-auto overflow-x-hidden hide-scrollbar w-full">
                                <h2 className="text-4xl font-black text-[#181711] uppercase tracking-tight">{t('paused')}</h2>

                                <div className="w-full space-y-6 bg-[#f8f8f5] p-6 rounded-3xl border-2 border-gray-100/50">
                                    {/* Language Selector */}
                                    <div className="space-y-3">
                                        <div className="text-sm font-bold text-gray-500 uppercase tracking-wide text-center">Language</div>
                                        <div className="grid grid-cols-2 gap-3">
                                            {LANGUAGES.map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    onClick={() => setLanguage(lang.code)}
                                                    className={`p-3 rounded-2xl border-2 font-bold text-sm transition-all flex items-center justify-center gap-3 whitespace-nowrap ${language === lang.code
                                                        ? 'bg-white border-primary text-primary shadow-sm scale-105'
                                                        : 'bg-transparent border-transparent text-gray-400 hover:bg-gray-100'
                                                        }`}
                                                >
                                                    <span className="text-xl">{lang.flag}</span>
                                                    <span>{lang.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Speed Control */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-sm font-bold text-gray-500 uppercase tracking-wide">
                                            <span>{t('speed')}</span>
                                            <span>{speechSettings.rate}x</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0.1"
                                            max="2.0"
                                            step="0.1"
                                            value={speechSettings.rate}
                                            onChange={(e) => setSpeechSettings({ ...speechSettings, rate: parseFloat(e.target.value) })}
                                            className="w-full h-4 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary"
                                        />
                                        <div className="flex justify-between text-xs font-bold text-gray-400">
                                            <span>{t('slow')}</span>
                                            <span>{t('fast')}</span>
                                        </div>
                                    </div>

                                    {/* Volume Control */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-sm font-bold text-gray-500 uppercase tracking-wide">
                                            <span>{t('volume')}</span>
                                            <span>{Math.round(speechSettings.volume * 100)}%</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0"
                                            max="1.0"
                                            step="0.1"
                                            value={speechSettings.volume}
                                            onChange={(e) => setSpeechSettings({ ...speechSettings, volume: parseFloat(e.target.value) })}
                                            className="w-full h-4 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary"
                                        />
                                        <div className="flex justify-between text-xs font-bold text-gray-400">
                                            <span>{t('silent')}</span>
                                            <span>{t('loud')}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 w-full">
                                    <button
                                        onClick={handleRestart}
                                        className="flex items-center justify-center gap-2 p-4 bg-gray-100 rounded-xl font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                                    >
                                        {t('restart')}
                                    </button>
                                    <button
                                        onClick={() => setIsPaused(false)}
                                        className="flex items-center justify-center gap-2 p-4 bg-primary rounded-xl font-bold text-white shadow-game hover:shadow-game-hover hover:scale-105 transition-all"
                                    >
                                        {t('resume')}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Game Over Overlay */}
            <AnimatePresence>
                {gameOver && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white rounded-[2rem] p-8 w-full max-w-sm shadow-2xl border-4 border-white text-center"
                        >
                            <div className="flex flex-col items-center gap-6">
                                <div className="size-24 bg-accent-yellow/20 rounded-full flex items-center justify-center mb-2 animate-bounce">
                                    <span className="text-6xl">🏆</span>
                                </div>

                                <div>
                                    <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tight mb-2">
                                        {gameOverReason === 'time' ? t('timesUp') : t('outOfEnergy')}
                                    </h2>
                                    <p className="text-gray-500 font-medium">{t('greatJob')}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 w-full bg-gray-50 p-4 rounded-2xl">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-gray-400 uppercase">{t('score')}</span>
                                        <span className="text-3xl font-black text-accent-blue">{score}</span>
                                    </div>
                                    <div className="flex flex-col border-l-2 border-gray-200">
                                        <span className="text-xs font-bold text-gray-400 uppercase">{t('best')}</span>
                                        <span className="text-3xl font-black text-accent-purple">{highScore}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleRestart}
                                    className="w-full p-4 bg-primary rounded-xl font-bold text-white shadow-game hover:shadow-game-hover hover:scale-105 transition-all text-lg"
                                >
                                    {t('playAgain')}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Start Game Overlay when !hasStarted */}
            <AnimatePresence>
                {!hasStarted && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-[2rem] p-8 w-full max-w-sm shadow-2xl border-4 border-white text-center"
                        >
                            <div className="flex flex-col items-center gap-6">
                                <div className="size-24 bg-primary/20 rounded-full flex items-center justify-center mb-2 animate-bounce">
                                    <span className="text-6xl">🎮</span>
                                </div>

                                <div>
                                    <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tight mb-2">
                                        {t('ready')}
                                    </h2>
                                    <p className="text-gray-500 font-medium">{t('turnVolume')}</p>
                                </div>

                                <button
                                    onClick={handleStart}
                                    className="w-full p-4 bg-primary rounded-xl font-bold text-white shadow-game hover:shadow-game-hover hover:scale-105 transition-all text-lg"
                                >
                                    {t('startGame')}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NumbersQuiz;
