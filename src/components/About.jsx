import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles, Music, Award } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="relative py-32 bg-black overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/kiraly-interior.jpg"
                    alt="Király Rendezvényház"
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black"></div>
            </div>

            {/* Gold Glow Effects */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-4xl mx-auto mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-2 mb-6 glass-effect rounded-full">
                        <Crown size={16} className="text-gold-400" />
                        <span className="text-gold-400 uppercase tracking-[0.3em] text-xs font-medium">
                            Rólunk
                        </span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
                        Pécs Elit{' '}
                        <span className="text-gradient-gold italic block mt-2">Szórakozóhelye</span>
                    </h2>

                    <p className="text-gray-300 text-xl font-light leading-relaxed mb-6">
                        A Király Rendezvényház nem csupán egy helyszín – egy <span className="text-gold-400 font-medium">életérzés</span>.
                    </p>

                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                        Exkluzív környezet, prémium italválaszték és felejthetetlen hangulat várja vendégeinket Pécs szívében.
                        Ahol minden este különleges élmény.
                    </p>
                </motion.div>

                {/* Feature Cards - Modern Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="group relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

                        <div className="relative glass-effect p-10 h-full hover:bg-luxury-charcoal/60 transition-all duration-500">
                            {/* Icon */}
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                    <Crown size={32} className="text-luxury-black" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-serif text-white mb-4 group-hover:text-gold-300 transition-colors duration-300">
                                Prémium Környezet
                            </h3>
                            <p className="text-gray-400 font-light leading-relaxed">
                                Modern design, kényelmes lounge terek és lenyűgöző fénytechnika.
                                Minden részlet a tökéletességet szolgálja.
                            </p>

                            {/* Decorative line */}
                            <div className="mt-6 h-px w-20 bg-gradient-to-r from-gold-500 to-transparent"></div>
                        </div>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="group relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

                        <div className="relative glass-effect p-10 h-full hover:bg-luxury-charcoal/60 transition-all duration-500">
                            {/* Icon */}
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                    <Music size={32} className="text-luxury-black" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-serif text-white mb-4 group-hover:text-gold-300 transition-colors duration-300">
                                Minőségi Zene
                            </h3>
                            <p className="text-gray-400 font-light leading-relaxed">
                                Az ország legjobb DJ-i és előadói gondoskodnak a felejthetetlen hangulatról.
                                Élő koncertek és exkluzív setlisták.
                            </p>

                            {/* Decorative line */}
                            <div className="mt-6 h-px w-20 bg-gradient-to-r from-gold-500 to-transparent"></div>
                        </div>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="group relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

                        <div className="relative glass-effect p-10 h-full hover:bg-luxury-charcoal/60 transition-all duration-500">
                            {/* Icon */}
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                    <Award size={32} className="text-luxury-black" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-serif text-white mb-4 group-hover:text-gold-300 transition-colors duration-300">
                                Exkluzív Szerviz
                            </h3>
                            <p className="text-gray-400 font-light leading-relaxed">
                                Profi személyzetünk és prémium italkínálatunk biztosítja a zavartalan szórakozást.
                                VIP szolgáltatások és különleges menük.
                            </p>

                            {/* Decorative line */}
                            <div className="mt-6 h-px w-20 bg-gradient-to-r from-gold-500 to-transparent"></div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Quote */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-center mt-20"
                >
                    <div className="inline-flex items-center gap-3">
                        <Sparkles size={20} className="text-gold-400" />
                        <p className="text-2xl font-serif text-gold-400 italic">
                            Luxus, stílus, élmény
                        </p>
                        <Sparkles size={20} className="text-gold-400" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
