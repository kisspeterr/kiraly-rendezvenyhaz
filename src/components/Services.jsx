import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Users, Wine, Calendar, Gift, Shield, Star } from 'lucide-react';

const CountUp = ({ end, suffix = "", duration = 2 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / (duration * 1000);

            if (progress < 1) {
                setCount(Math.floor(end * progress));
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

const Services = () => {
    const services = [
        {
            icon: Users,
            title: "VIP Asztalfoglalás",
            description: "Exkluzív asztalok a legjobb kilátással. Személyre szabott kiszolgálás és prémium élmény.",
            features: ["Dedikált pincér", "Prémium italok", "Különleges menü"]
        },
        {
            icon: Wine,
            title: "Prémium Bár",
            description: "Válogatott italok, signature koktélok és champagne választék. Professzionális mixerek.",
            features: ["200+ ital", "Signature koktélok", "Champagne lounge"]
        },
        {
            icon: Calendar,
            title: "Rendezvényszervezés",
            description: "Céges események, születésnapok, esküvők. Teljes körű szervezés és koordináció.",
            features: ["Teljes szervezés", "Catering", "Dekoráció"]
        },
        {
            icon: Gift,
            title: "Különleges Ajánlatok",
            description: "Heti különleges programok, ladies night, student party és tematikus estek.",
            features: ["Heti akciók", "Tematikus estek", "Kedvezmények"]
        }
    ];

    const stats = [
        { number: 500, suffix: "+", label: "Vendég/este", icon: Users },
        { number: 10, suffix: "+", label: "Év tapasztalat", icon: Star },
        { number: 200, suffix: "+", label: "Esemény/év", icon: Calendar },
        { number: 100, suffix: "%", label: "Elégedettség", icon: Shield }
    ];

    return (
        <section id="services" className="relative py-32 bg-black overflow-hidden">
            {/* Background Image - Drinks - More Visible */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/kiraly-drinks.jpg"
                    alt="Király Rendezvényház"
                    className="w-full h-full object-cover opacity-40"
                />
                {/* Lighter overlay for better visibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black"></div>
            </div>

            {/* Gold Sparks/Particles */}
            <div className="absolute inset-0 z-10">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-gold-400"
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
                            scale: Math.random() * 0.5 + 0.3,
                            opacity: Math.random() * 0.5 + 0.2,
                        }}
                        animate={{
                            y: [null, -50 - Math.random() * 100],
                            opacity: [null, 0],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        style={{
                            width: Math.random() * 3 + 1 + 'px',
                            height: Math.random() * 3 + 1 + 'px',
                            boxShadow: `0 0 ${Math.random() * 10 + 5}px #D4AF37`,
                        }}
                    />
                ))}
            </div>

            {/* Animated Gold Glow Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.15, 0.25, 0.15],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-20 right-20 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
                className="absolute bottom-20 left-20 w-96 h-96 bg-gold-400/20 rounded-full blur-3xl"
            />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `linear-gradient(rgba(212, 175, 55, 0.5) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(212, 175, 55, 0.5) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
            }}></div>

            <div className="container mx-auto px-6 relative z-20">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-2 mb-6 glass-effect rounded-full">
                        <Sparkles size={16} className="text-gold-400" />
                        <span className="text-gold-400 uppercase tracking-[0.3em] text-xs font-medium">
                            Szolgáltatások
                        </span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
                        Amit <span className="text-gradient-gold italic">kínálunk</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Prémium szolgáltatások és exkluzív élmények minden vendégünk számára
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            {/* Glow effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/0 via-gold-500/10 to-gold-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

                            {/* Card */}
                            <div className="relative glass-effect p-8 h-full border border-gold-500/10 group-hover:border-gold-500/30 transition-all duration-500">
                                {/* Icon */}
                                <div className="mb-6">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400/20 to-gold-600/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-gold-500/20">
                                        <service.icon size={28} className="text-gold-400" />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-gold-300 transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-gray-400 font-light leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                {/* Features */}
                                <ul className="space-y-2">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-500">
                                            <div className="w-1.5 h-1.5 rounded-full bg-gold-500 mr-3"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* Decorative corner */}
                                <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute top-4 right-4 w-8 h-px bg-gradient-to-l from-gold-500 to-transparent"></div>
                                    <div className="absolute top-4 right-4 w-px h-8 bg-gradient-to-t from-gold-500 to-transparent"></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="text-center glass-effect p-6 border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300"
                        >
                            <stat.icon size={32} className="text-gold-400 mx-auto mb-3" />
                            <div className="text-4xl font-bold text-gradient-gold mb-2">
                                <CountUp end={stat.number} suffix={stat.suffix} duration={2.5} />
                            </div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
