import React, { useEffect, useState } from 'react';

export default function Layout({ children }) {
    const bgGradient = React.useRef(null);
    const orb1 = React.useRef(null);
    const orb2 = React.useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = (e.clientY / window.innerHeight) * 2 - 1;

            requestAnimationFrame(() => {
                if (bgGradient.current) {
                    bgGradient.current.style.background = `radial-gradient(circle at ${50 + x * 10}% ${50 + y * 10}%, #1a1640 0%, #0f0c29 100%)`;
                }
                if (orb1.current) {
                    orb1.current.style.transform = `translate(${x * -20}px, ${y * -20}px)`;
                }
                if (orb2.current) {
                    orb2.current.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
                }
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen relative overflow-hidden bg-night-blue text-white selection:bg-neon-pink selection:text-white">
            {/* Dynamic Star Field */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white rounded-full animate-pulse"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 3}px`,
                            height: `${Math.random() * 3}px`,
                            opacity: Math.random() * 0.7,
                            animationDuration: `${Math.random() * 3 + 2}s`,
                            animationDelay: `${Math.random() * 2}s`
                        }}
                    />
                ))}
            </div>

            {/* Parallax Background Elements */}
            <div
                ref={bgGradient}
                className="fixed inset-0 pointer-events-none opacity-40 transition-transform duration-100 ease-out z-0"
                style={{
                    background: `radial-gradient(circle at 50% 50%, #1a1640 0%, #0f0c29 100%)`,
                    transform: `scale(1.1)`
                }}
            />

            {/* Floating Orbs - Enhanced */}
            <div
                ref={orb1}
                className="fixed top-1/4 left-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen transition-transform duration-700 ease-out animate-pulse"
            />
            <div
                ref={orb2}
                className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-soft-cyan/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen transition-transform duration-700 ease-out animate-pulse"
            />

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
                {children}
            </div>
        </div>
    );
}
