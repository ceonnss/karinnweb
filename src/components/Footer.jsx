import React from 'react';
import { RefreshCcw } from 'lucide-react';

export default function Footer() {
    const handleReset = () => {
        localStorage.removeItem('age-verified');
        window.location.reload();
    };

    return (
        <footer className="relative z-10 mt-20 pb-8 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="flex flex-col items-center gap-4 pt-8">
                <p className="text-gray-500 text-sm font-light tracking-widest uppercase">
                    © 2025 Karinn Art. All rights reserved.
                </p>

                <button
                    onClick={handleReset}
                    className="flex items-center gap-2 text-xs text-white/20 hover:text-white/50 transition-colors duration-300"
                    title="Reset Age Verification"
                >
                    <RefreshCcw className="w-3 h-3" />
                    <span>Reset System</span>
                </button>
            </div>
        </footer>
    );
}
