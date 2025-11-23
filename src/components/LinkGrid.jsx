import React from 'react';
import { Twitter, Instagram, Star, Heart, ExternalLink } from 'lucide-react';
import clsx from 'clsx';

const links = [
    {
        id: 'patreon',
        title: 'Exclusive Content',
        subtitle: 'Join my Patreon',
        icon: Star,
        url: 'https://patreon.com', // CAMBIAR AQUI: Tu link de Patreon
        color: 'bg-gradient-to-br from-neon-pink to-purple-600',
        textColor: 'text-white',
        colSpan: 'col-span-2',
        delay: 'animation-delay-0',
    },
    {
        id: 'twitter',
        title: 'Twitter / X',
        subtitle: '@karinn_icee',
        icon: Twitter,
        url: 'https://x.com/karinn_icee', // Link corregido
        color: 'bg-white/5 hover:bg-white/10 border border-white/10',
        textColor: 'text-sky-400',
        colSpan: 'col-span-1',
        delay: 'animation-delay-1000',
    },
    {
        id: 'instagram',
        title: 'Instagram',
        subtitle: '@karinn.gram',
        icon: Instagram,
        url: 'https://instagram.com', // CAMBIAR AQUI: Tu link de Instagram
        color: 'bg-white/5 hover:bg-white/10 border border-white/10',
        textColor: 'text-pink-400',
        colSpan: 'col-span-1',
        delay: 'animation-delay-500',
    },
];

export default function LinkGrid() {
    return (
        <div className="grid grid-cols-2 gap-4 mb-12 perspective-1000">
            {links.map((link) => (
                <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={clsx(
                        "group relative p-6 rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 animate-float overflow-hidden glass-card",
                        link.colSpan,
                        link.delay
                    )}
                    style={{ animationDelay: link.delay === 'animation-delay-1000' ? '1s' : link.delay === 'animation-delay-500' ? '0.5s' : '0s' }}
                >
                    {/* Holographic Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
                    </div>

                    {/* Background Gradient for Patreon */}
                    {link.id === 'patreon' && (
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-purple-600/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                    )}

                    <div className="relative z-10 flex flex-col items-center justify-center text-center">
                        <div className="flex flex-col items-center">
                            <span className={clsx("mb-2 p-2 rounded-lg w-fit transition-colors duration-300",
                                link.id === 'patreon' ? 'bg-neon-pink/20 group-hover:bg-neon-pink/30' : 'bg-white/5 group-hover:bg-white/10'
                            )}>
                                <link.icon className={clsx("w-6 h-6 transition-colors duration-300",
                                    link.id === 'patreon' ? 'text-white' : link.textColor
                                )} />
                            </span>
                            <h3 className={clsx("font-bold mb-1 transition-all duration-300 group-hover:text-glow",
                                link.id === 'patreon' ? 'text-white text-2xl' : 'text-white text-xl'
                            )}>{link.title}</h3>
                            <p className={clsx("text-sm transition-colors duration-300",
                                link.id === 'patreon' ? 'text-white/90 text-base' : 'text-gray-400 group-hover:text-gray-300'
                            )}>
                                {link.subtitle}
                            </p>
                        </div>
                        <ExternalLink className={clsx("w-5 h-5 transition-all duration-300 absolute top-0 right-0 opacity-0 group-hover:opacity-100",
                            link.id === 'patreon' ? 'text-white' : 'text-gray-400'
                        )} />
                    </div>

                    {link.id === 'patreon' && (
                        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-neon-pink/30 rounded-full blur-3xl group-hover:bg-neon-pink/40 transition-colors duration-500 animate-pulse" />
                    )}
                </a>
            ))}
        </div>
    );
}
