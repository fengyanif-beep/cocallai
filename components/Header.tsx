import React from 'react';

export const Header = () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-wider">Co Call AI</h1>
            <a href="#final-cta" className="border border-gray-500 text-white font-semibold py-2 px-6 rounded-full transition-all text-sm transform hover:scale-105 hover:bg-white hover:text-black hover:border-white">
                Become a Founding Member
            </a>
        </div>
    </header>
);
