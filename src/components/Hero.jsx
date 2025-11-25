import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      setMousePosition({ x: clientX, y: clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/kiraly-interior.jpg"
          alt="Király Rendezvényház"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Simplified Gradient Background */}
      <div
        className="absolute inset-0 opacity-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-900/30 via-transparent to-transparent"></div>
      </div>

      {/* Premium Gold Particles - Reduced for performance */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 1.5 + 0.5,
            }}
            animate={{
              y: [null, -100 - Math.random() * 200],
              x: [null, Math.random() * 100 - 50],
              opacity: [0.8, 0],
              scale: [null, Math.random() * 2],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: `radial-gradient(circle, ${Math.random() > 0.5 ? '#D4AF37' : '#F9F1D8'} 0%, transparent 70%)`,
              boxShadow: `0 0 ${Math.random() * 20 + 10}px ${Math.random() > 0.5 ? '#D4AF37' : '#F9F1D8'}`,
            }}
          />
        ))}
      </div>

      {/* Luxury Light Beams */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold-500 to-transparent animate-pulse"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-gold-500 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Interactive Spotlight following mouse - Simplified */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
          transition: 'left 0.3s ease-out, top 0.3s ease-out'
        }}
      />

      {/* Main Content - No scroll transforms */}
      <div
        className="relative z-10 text-center px-4 max-w-5xl"
      >
        {/* Main Title with Ultra Premium Effect */}
        <motion.h1
          initial={{ opacity: 0, y: 50, filter: 'blur(20px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-6"
        >
          <span className="block text-gradient-gold text-luxury-shadow tracking-tighter">
            KIRÁLY
          </span>
          <span className="block text-4xl md:text-6xl lg:text-7xl font-light text-white/90 tracking-wide mt-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Rendezvényház
          </span>
        </motion.h1>

        {/* Subtitle with Reveal Animation */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Ahol a luxus találkozik az élménnyel. Exkluzív rendezvények, felejthetetten pillanatok.
        </motion.p>

        {/* Premium CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#gallery"
            className="group magnetic-btn relative px-10 py-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400 text-luxury-black font-bold tracking-widest uppercase text-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/50 hover:scale-105"
          >
            <span className="relative z-10">Galéria</span>
          </a>

          <a
            href="#about"
            className="group magnetic-btn relative px-10 py-4 glass-effect text-gold-400 font-semibold tracking-widest uppercase text-sm border border-gold-500/30 hover:border-gold-500 transition-all duration-500 hover:shadow-lg hover:shadow-gold-500/20"
          >
            <span className="relative z-10">Rólunk</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator"
      >
        <div className="flex flex-col items-center gap-2 text-gold-500">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={24} className="animate-bounce" />
        </div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-20"></div>
    </section>
  );
};

export default Hero;
