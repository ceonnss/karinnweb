import React from 'react';
import { Lock } from 'lucide-react';
import clsx from 'clsx';

const teasers = [
    // CAMBIAR AQUI: Reemplaza los links de 'src' con tus propias imágenes
    { id: 1, src: 'https://i.postimg.cc/CLHSs0b2/Comfy-UI-temp-itbgp-00006.png', alt: 'Teaser 1', aspect: 'aspect-[3/4]' },
    { id: 2, src: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=500&q=80', alt: 'Teaser 2', aspect: 'aspect-[4/3]' },
    { id: 3, src: 'https://images.unsplash.com/photo-1620641788427-7e96434842a5?w=500&q=80', alt: 'Teaser 3', aspect: 'aspect-[3/5]' },
    { id: 4, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80', alt: 'Teaser 4', aspect: 'aspect-square' },
    { id: 5, src: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=500&q=80', alt: 'Teaser 5', aspect: 'aspect-[3/4]' },
    { id: 6, src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80', alt: 'Teaser 6', aspect: 'aspect-[4/5]' },
];

export default function TeaserGallery() {
    return (
        <div className="space-y-6 mb-12">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Latest Teasers</h2>
                <span className="px-3 py-1 text-xs font-bold text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded-full">
                    PREVIEW
                </span>
            </div>

            <div className="columns-2 gap-4 space-y-4">
                {teasers.map((teaser) => (
                    <div
                        key={teaser.id}
                        className={clsx(
                            "group relative rounded-xl overflow-hidden cursor-pointer break-inside-avoid transform transition-all duration-500 hover:translate-y-[-5px] bg-night-blue shadow-lg",
                            teaser.aspect
                        )}
                        style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)' }} // Fix for border-radius clipping during animation
                    >
                        <img
                            src={teaser.src}
                            alt={teaser.alt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-night-blue/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4 backdrop-blur-sm">
                            <Lock className="w-8 h-8 text-neon-pink mb-2" />
                            <p className="text-white font-bold">View Full Set</p>
                            <p className="text-sm text-gray-400">on Patreon</p>
                        </div>

                        <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-md rounded text-xs font-bold text-white">
                            TEASER
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
