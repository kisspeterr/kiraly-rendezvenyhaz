import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-black border-t border-gold-500/20 py-16 overflow-hidden">
            {/* Background Image with Heavy Overlay */}
            <div className="absolute inset-0">
                <img
                    src="/kiraly-interior.jpg"
                    alt="Király Rendezvényház"
                    className="w-full h-full object-cover opacity-10"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/90"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Logo & Description */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img
                                src="/kiraly-logo.jpg"
                                alt="Király Rendezvényház"
                                className="h-12 w-auto object-contain"
                            />
                            <div>
                                <div className="text-xl font-serif font-bold text-gradient-gold leading-tight">
                                    KIRÁLY
                                </div>
                                <div className="text-xs text-gray-400 tracking-widest uppercase">
                                    Rendezvényház
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Pécs elit szórakozóhelye
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Gyors linkek</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#hero" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                                    Főoldal
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                                    Rólunk
                                </a>
                            </li>
                            <li>
                                <a href="#gallery" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                                    Galéria
                                </a>
                            </li>
                            <li>
                                <a href="#location" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                                    Kapcsolat
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Kövess minket</h3>
                        <div className="flex gap-4">
                            <a
                                href="https://www.facebook.com/kiralyrendezvenyhaz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all duration-300"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="https://www.instagram.com/kiralyrendezvenyhaz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all duration-300"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="mailto:info@kiralyrendezvenyhaz.hu"
                                className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all duration-300"
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gold-500/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">
                            © 2024 Király Rendezvényház. Minden jog fenntartva.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors">
                                Adatvédelem
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors">
                                ÁSZF
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
