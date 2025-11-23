import React, { useState, useEffect } from 'react';
import { Lock, Heart } from 'lucide-react';
import clsx from 'clsx';

export default function AgeGate({ onVerify }) {
    const [isVisible, setIsVisible] = useState(true);
    const [isClosing, setIsClosing] = useState(false);
    const [sliderValue, setSliderValue] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [scanStatus, setScanStatus] = useState('idle'); // idle, scanning, granted
    const sliderRef = React.useRef(null);

    useEffect(() => {
        const isVerified = localStorage.getItem('age-verified');
        if (isVerified === 'true') {
            setIsVisible(false);
            onVerify();
        }
    }, [onVerify]);

    const handleMouseMove = (e) => {
        if (!isDragging || scanStatus !== 'idle') return;
        const slider = sliderRef.current;
        if (!slider) return;

        const rect = slider.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percentage = (x / rect.width) * 100;

        setSliderValue(percentage);

        if (percentage > 90) {
            handleUnlock();
        }
    };

    const handleMouseUp = () => {
        if (scanStatus === 'idle') {
            setIsDragging(false);
            if (sliderValue <= 90) {
                setSliderValue(0); // Reset if not fully slid
            }
        }
    };

    const handleUnlock = () => {
        setIsDragging(false);
        setSliderValue(100);
        setScanStatus('scanning');

        // Simulate Scan
        setTimeout(() => {
            setScanStatus('granted');
            localStorage.setItem('age-verified', 'true');

            // Close after success message
            setTimeout(() => {
                setIsClosing(true);
                setTimeout(() => {
                    setIsVisible(false);
                    onVerify();
                }, 500);
            }, 1000);
        }, 1500);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, sliderValue, scanStatus]);

    if (!isVisible) return null;

    return (
        <div className={clsx(
            "fixed inset-0 z-50 flex items-center justify-center bg-night-blue/95 backdrop-blur-xl transition-opacity duration-500",
            isClosing ? "opacity-0" : "opacity-100"
        )}>
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="relative p-8 max-w-md w-full mx-4 bg-black/40 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl text-center overflow-hidden">

                {/* Scanner Line */}
                {scanStatus === 'scanning' && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-neon-pink shadow-[0_0_20px_#ec4899] animate-[scan_1.5s_ease-in-out_infinite] z-20" />
                )}

                <div className="relative z-10">
                    <div className="mb-8 relative inline-block">
                        <Lock className={clsx(
                            "w-16 h-16 transition-colors duration-500",
                            scanStatus === 'granted' ? "text-green-400" : "text-neon-pink"
                        )} />
                        {scanStatus === 'scanning' && (
                            <div className="absolute inset-0 bg-neon-pink/20 blur-xl animate-pulse" />
                        )}
                    </div>

                    <h2 className="text-3xl font-bold text-white mb-2 tracking-wider">
                        {scanStatus === 'granted' ? 'ACCESS GRANTED' : 'SYSTEM LOCKED'}
                    </h2>
                    <p className="text-gray-400 mb-10 text-lg">
                        {scanStatus === 'granted'
                            ? 'Welcome to the system.'
                            : 'Biometric verification required. 18+ Only.'}
                    </p>

                    {/* Slider */}
                    {scanStatus === 'idle' && (
                        <div
                            ref={sliderRef}
                            className="relative h-14 bg-white/5 rounded-full border border-white/10 cursor-pointer overflow-hidden select-none"
                            onMouseDown={() => setIsDragging(true)}
                        >
                            <div
                                className="absolute top-0 left-0 bottom-0 bg-neon-pink/20 transition-all duration-75"
                                style={{ width: `${sliderValue}%` }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium tracking-widest pointer-events-none">
                                SLIDE TO UNLOCK
                            </div>
                            <div
                                className="absolute top-1 bottom-1 w-12 bg-neon-pink rounded-full shadow-[0_0_15px_rgba(236,72,153,0.5)] flex items-center justify-center transition-all duration-75 cursor-grab active:cursor-grabbing"
                                style={{ left: `calc(${sliderValue}% - ${sliderValue * 0.12}px)` }} // Adjust to keep inside
                            >
                                <Heart className="w-4 h-4 text-white fill-current" />
                            </div>
                        </div>
                    )}

                    {/* Scanning Message */}
                    {scanStatus === 'scanning' && (
                        <div className="h-14 flex items-center justify-center text-neon-pink font-mono animate-pulse">
                            [ SCANNING BIOMETRICS... ]
                        </div>
                    )}

                    {/* Success Message */}
                    {scanStatus === 'granted' && (
                        <div className="h-14 flex items-center justify-center text-green-400 font-mono font-bold">
                            [ VERIFICATION COMPLETE ]
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
