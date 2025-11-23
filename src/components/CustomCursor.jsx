import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
    const mainDot = useRef(null);
    const trailingDot = useRef(null);
    const [isPointer, setIsPointer] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;

            // Direct DOM manipulation for instant performance (no React re-renders)
            if (mainDot.current) {
                mainDot.current.style.transform = `translate(${clientX - 8}px, ${clientY - 8}px) scale(${isPointer ? 1.5 : 1})`;
            }
            if (trailingDot.current) {
                trailingDot.current.style.transform = `translate(${clientX - 16}px, ${clientY - 16}px) scale(${isPointer ? 2 : 1})`;
            }

            // Optimized hover check using closest() instead of getComputedStyle
            const target = e.target;
            const isHovering = !!target.closest('a, button, input, textarea, select, [role="button"]');

            setIsPointer(isHovering);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isPointer]);

    return (
        <>
            {/* Main Dot - No transition for instant response */}
            <div
                ref={mainDot}
                className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference"
                style={{ willChange: 'transform' }}
            />

            {/* Trailing Glow - Fast transition for smooth follow */}
            <div
                ref={trailingDot}
                className="fixed top-0 left-0 w-8 h-8 bg-neon-pink/50 rounded-full blur-md pointer-events-none z-[99] transition-transform duration-100 ease-out"
                style={{ willChange: 'transform' }}
            />
        </>
    );
}
