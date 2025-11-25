import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Location = () => {
    return (
        <section id="location" className="relative py-32 bg-black overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img
                    src="/kiraly-interior.jpg"
                    alt="Király Rendezvényház"
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black"></div>
            </div>

            {/* Subtle Background Effects */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-serif text-white mb-6">
                            Kapcsolat
                        </h2>
                        <p className="text-gray-400 text-lg">
                            Látogass el hozzánk Pécs szívében
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="glass-effect p-8 hover:bg-luxury-charcoal/60 transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="text-gold-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold mb-2">Cím</h3>
                                    <p className="text-gray-400">
                                        Király utca 11, 7621 Pécs
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-effect p-8 hover:bg-luxury-charcoal/60 transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                                    <Phone className="text-gold-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold mb-2">Telefon</h3>
                                    <a href="tel:+36301234567" className="text-gray-400 hover:text-gold-400 transition-colors">
                                        +36 30 123 4567
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="glass-effect p-8 hover:bg-luxury-charcoal/60 transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                                    <Mail className="text-gold-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold mb-2">Email</h3>
                                    <a href="mailto:info@kiralyrendezvenyhaz.hu" className="text-gray-400 hover:text-gold-400 transition-colors">
                                        info@kiralyrendezvenyhaz.hu
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="glass-effect p-8 hover:bg-luxury-charcoal/60 transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                                    <Clock className="text-gold-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold mb-2">Nyitvatartás</h3>
                                    <div className="text-gray-400 space-y-1">
                                        <p>Szerda - Szombat: 22:00 - 05:00</p>
                                        <p className="text-sm text-gray-500">Vasárnap - Kedd: Zárva</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="glass-effect overflow-hidden h-[600px]"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.8!2d18.2293!3d46.0727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4742b10f1e9c8e8d%3A0x1234567890abcdef!2zS2lyw6FseSB1dGNhIDExLCA3NjIxIFDDqWNz!5e0!3m2!1shu!2shu!4v1234567890&markers=color:gold%7Clabel:K%7C46.0727,18.2293&zoom=17"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Location;
