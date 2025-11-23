import React, { useState } from 'react';
import Layout from './components/Layout';
import AgeGate from './components/AgeGate';
import LinkGrid from './components/LinkGrid';
import TeaserGallery from './components/TeaserGallery';
import CustomCursor from './components/CustomCursor';
import StickyHeader from './components/StickyHeader';

import BioCard from './components/BioCard';
import ScrollReveal from './components/ScrollReveal';
import Footer from './components/Footer';

function App() {
  const [isVerified, setIsVerified] = useState(false);

  return (
    <>
      <CustomCursor />
      <StickyHeader />
      <AgeGate onVerify={() => setIsVerified(true)} />

      <Layout>
        <div className={`transition-all duration-1000 ${isVerified ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col items-center justify-center pt-12 pb-6 text-center z-10 relative">
            <div className="relative mb-4 group">
              {/* Rotating Neon Border */}
              <div className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#ec4899,#22d3ee,#ec4899)] animate-spin-slow opacity-75 blur-sm group-hover:opacity-100 transition duration-500"></div>

              {/* Inner Glow */}
              <div className="absolute -inset-1 rounded-full bg-neon-pink/20 blur-md"></div>

              <img
                src="https://i.postimg.cc/CLHSs0b2/Comfy-UI-temp-itbgp-00006.png" // CAMBIAR AQUI: Tu foto de perfil
                alt="Karinn Art"
                className="relative w-32 h-32 rounded-full border-2 border-white/20 shadow-2xl object-cover transform transition duration-500 group-hover:scale-105 z-10"
              />
            </div>
            <h1 className="text-4xl font-bold mb-2 tracking-tight animate-glitch" data-text="Karinn Art">
              Karinn Art
            </h1>
            <p className="text-lg text-gray-300 font-light tracking-wide uppercase text-glow">
              Digital Artist & Illustrator
            </p>
          </div>

          <ScrollReveal delay={200}>
            <BioCard />
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <LinkGrid />
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <TeaserGallery />
          </ScrollReveal>

          <Footer />
        </div>
      </Layout>
    </>
  );
}

export default App;
