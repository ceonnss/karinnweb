import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

export default function StickyHeader() {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY;
            const show = currentScroll > 200;
            setIsVisible(show);

            // Calculate progress
            const totalScroll = document.body.scrollHeight - window.innerHeight;
            const progress = (currentScroll / totalScroll) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div
            className={clsx(
                "fixed top-0 left-0 right-0 z-40 transition-all duration-500 transform cursor-pointer group",
                isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
            )}
            onClick={scrollToTop}
        >
            {/* Glass Background */}
            <div className="absolute inset-0 bg-night-blue/80 backdrop-blur-md border-b border-white/5 shadow-lg" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 h-16 flex items-center justify-center gap-3">
                {/* Mini Profile */}
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20 group-hover:border-neon-pink transition-colors duration-300">
                    <img
                        src="https://i.postimg.cc/CLHSs0b2/Comfy-UI-temp-itbgp-00006.png"
                        alt="Mini Profile"
                        className="w-full h-full object-cover"
                    />
                </div>

                <h1 className="text-xl font-bold text-white tracking-wider animate-glitch drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                    Karinn Art
                </h1>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-neon-pink to-soft-cyan transition-all duration-100 ease-out shadow-[0_0_10px_#ec4899]"
                style={{ width: `${scrollProgress}%` }}
            />
        </div>
    );
}
