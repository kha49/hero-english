import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import IconHome from '../assets/icons/IconHome';

const Home = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const games = [
        {
            path: '/numbers',
            title: 'Numbers Quiz',
            description: 'Learn numbers 1-100',
            icon: '🔢',
            color: 'from-blue-400 to-purple-500'
        },
        {
            path: '/animals',
            title: 'Animals Quiz',
            description: 'Learn animal names',
            icon: '🦁',
            color: 'from-green-400 to-blue-500'
        },
        {
            path: '/objects',
            title: 'Objects Quiz',
            description: 'Learn object names',
            icon: '🔧',
            color: 'from-orange-400 to-red-500'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-6">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-6">
                        <IconHome className="text-6xl text-white mr-4" width={64} height={64} />
                        <h1 className="text-6xl font-black text-white drop-shadow-lg">
                            Hero English
                        </h1>
                    </div>
                    <p className="text-xl text-white/90 font-medium">
                        Choose your learning adventure!
                    </p>
                </div>

                {/* Game Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {games.map((game) => (
                        <button
                            key={game.path}
                            onClick={() => navigate(game.path)}
                            className={`group relative overflow-hidden bg-white/10 backdrop-blur-md rounded-3xl p-8 border-2 border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl text-left`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                            <div className="relative z-10">
                                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {game.icon}
                                </div>
                                <h2 className="text-2xl font-black text-white mb-2 group-hover:text-yellow-200 transition-colors">
                                    {game.title}
                                </h2>
                                <p className="text-white/80 font-medium">
                                    {game.description}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Footer */}
                <div className="text-center mt-12">
                    <p className="text-white/60 text-sm">
                        Educational games for kids • Learn with fun!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;