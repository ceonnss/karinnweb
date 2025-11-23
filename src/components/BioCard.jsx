import React from 'react';
import { PenTool, Monitor, Palette, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

export default function BioCard() {
    return (
        <div className="w-full max-w-2xl mx-auto mb-8 p-6 rounded-2xl glass-card relative overflow-hidden group">
            {/* Decorative Gradient */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10">
                {/* Header: Status & Title */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">About Me</h2>

                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-green-400 text-sm font-semibold tracking-wide">COMMISSIONS OPEN</span>
                    </div>
                </div>

                {/* Bio Text */}
                <p className="text-gray-300 leading-relaxed mb-6">
                    Digital artist creating soft cyberpunk and ethereal NSFW art.
                    Obsessed with neon lights, floating islands, and glowing aesthetics.
                    Creating worlds where gravity is just a suggestion.
                </p>

                {/* Tools / Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-center group/item">
                        <PenTool className="w-6 h-6 text-soft-cyan mx-auto mb-2 group-hover/item:scale-110 transition-transform" />
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Clip Studio</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-center group/item">
                        <Monitor className="w-6 h-6 text-neon-pink mx-auto mb-2 group-hover/item:scale-110 transition-transform" />
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Wacom Cintiq</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-center group/item">
                        <Palette className="w-6 h-6 text-purple-400 mx-auto mb-2 group-hover/item:scale-110 transition-transform" />
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Blender</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
