import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Ticket, Calendar, X } from 'lucide-react';

const Gallery = () => {
    const images = [
        {
            id: 1,
            url: "/kiraly-interior.jpg",
            title: "Király Rendezvényház - Belső tér"
        },
        {
            id: 2,
            url: "/kiraly-drinks.jpg",
            title: "Prémium italválaszték"
        }
    ];

    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section id="gallery" className="relative py-32 bg-black overflow-hidden">
            {/* Gold Sparkling Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-luxury-black to-black"></div>

            {/* Gold Glow Effects */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold-600/10 rounded-full blur-3xl"></div>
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
                            Galéria
                        </h2>
                        <p className="text-gray-400 text-lg mb-12">
                            Pillantások a Király Rendezvényház világából
                        </p>
                    </motion.div>
                </div>

                {/* Gallery Grid with Gold Frames */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
                    {images.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            onClick={() => setSelectedImage(image)}
                            className="group relative cursor-pointer"
                        >
                            {/* Gold Frame */}
                            <div className="relative p-2 bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:via-gold-400 hover:to-gold-500 transition-all duration-500 shadow-2xl hover:shadow-gold-500/50">
                                {/* Inner shadow for depth */}
                                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent pointer-events-none"></div>

                                {/* Image container */}
                                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                                    <img
                                        src={image.url}
                                        alt={image.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-0 left-0 right-0 p-6">
                                            <h3 className="text-white font-serif text-xl">{image.title}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Events CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <a
                        href="https://www.facebook.com/kiralyrendezvenyhaz/events"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group magnetic-btn relative px-10 py-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400 text-luxury-black font-bold tracking-widest uppercase text-sm overflow-hidden hover:shadow-2xl hover:shadow-gold-500/50 transition-all duration-500"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <Calendar size={18} />
                            Facebook Események
                            <ExternalLink size={16} />
                        </span>
                    </a>

                    <a
                        href="https://cooltix.hu/organizer/YOUR_ORGANIZER_ID"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group magnetic-btn relative px-10 py-4 glass-effect text-gold-400 font-semibold tracking-widest uppercase text-sm border border-gold-500/30 hover:border-gold-500 transition-all duration-500 hover:shadow-lg hover:shadow-gold-500/20"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <Ticket size={18} />
                            Jegyvásárlás
                            <ExternalLink size={16} />
                        </span>
                    </a>
                </motion.div>
            </div>

            {/* Lightbox */}
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-6xl w-full">
                        {/* Gold Frame for Lightbox */}
                        <div className="p-3 bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600">
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.title}
                                className="w-full h-auto"
                            />
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute -top-12 right-0 text-white hover:text-gold-400 transition-colors"
                        >
                            <X size={40} />
                        </button>

                        {/* Title */}
                        <p className="text-white text-center mt-4 font-serif text-xl">
                            {selectedImage.title}
                        </p>
                    </div>
                </motion.div>
            )}
        </section>
    );
};

export default Gallery;
