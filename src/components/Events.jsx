import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, ExternalLink, Ticket, Sparkles, ArrowRight } from 'lucide-react';

// Mock események
const mockEvents = [
  {
    id: 1,
    title: "Szilveszteri Gála 2024",
    date: "2024. December 31.",
    time: "22:00",
    location: "Király Rendezvényház",
    attendees: 250,
    image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?auto=format&fit=crop&q=80&w=800",
    description: "Köszöntsd velünk az új évet! Élő zene, pezsgő, és felejthetetlen hangulat várja a vendégeket.",
    ticketLink: "https://cooltix.hu/event/YOUR_EVENT_ID",
    featured: true
  },
  {
    id: 2,
    title: "Gold Night - Arany Éjszaka",
    date: "2025. Január 18.",
    time: "23:00",
    location: "Király Rendezvényház",
    attendees: 180,
    image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&q=80&w=800",
    description: "Exkluzív buli arany pompában! DJ Palotai, prémium italok és VIP lounge.",
    ticketLink: "https://cooltix.hu/event/YOUR_EVENT_ID"
  },
  {
    id: 3,
    title: "Valentine's Special",
    date: "2025. Február 14.",
    time: "20:00",
    location: "Király Rendezvényház",
    attendees: 120,
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=800",
    description: "Romantikus est pároknak. Élő jazz zene, welcome drink és különleges menü.",
    ticketLink: "https://cooltix.hu/event/YOUR_EVENT_ID"
  },
  {
    id: 4,
    title: "Retro Party - 90's Night",
    date: "2025. Február 22.",
    time: "22:00",
    location: "Király Rendezvényház",
    attendees: 200,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=800",
    description: "Utazz vissza a 90-es évekbe! A legjobb slágerek, retro dress code és nosztalgia.",
    ticketLink: "https://cooltix.hu/event/YOUR_EVENT_ID"
  },
  {
    id: 5,
    title: "Ladies Night",
    date: "2025. Március 8.",
    time: "21:00",
    location: "Király Rendezvényház",
    attendees: 150,
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800",
    description: "Nőnapi különlegesség! Welcome cocktail, tombola és fergeteges buli.",
    ticketLink: "https://cooltix.hu/event/YOUR_EVENT_ID"
  },
  {
    id: 6,
    title: "Spring Opening Festival",
    date: "2025. Március 21.",
    time: "19:00",
    location: "Király Rendezvényház",
    attendees: 300,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800",
    description: "Tavaszi szezonnyitó fesztivál! Több DJ, food truck és outdoor terasz.",
    ticketLink: "https://cooltix.hu/event/YOUR_EVENT_ID"
  }
];

const EventCard = ({ event, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative overflow-hidden glass-effect hover:bg-luxury-charcoal/60 transition-all duration-700 ${event.featured ? 'md:col-span-2 md:row-span-2' : ''
        }`}
    >
      {/* Featured Badge */}
      {event.featured && (
        <div className="absolute top-6 left-6 z-30 px-4 py-2 bg-gradient-to-r from-gold-400 to-gold-600 text-luxury-black font-bold text-xs uppercase tracking-widest flex items-center gap-2">
          <Sparkles size={14} />
          Kiemelt
        </div>
      )}

      {/* Event Image with Overlay */}
      <div className={`relative overflow-hidden ${event.featured ? 'h-96' : 'h-64'}`}>
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent"></div>

        {/* Cooltix Badge */}
        <div className="absolute top-6 right-6 z-20 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full flex items-center gap-2 text-xs font-bold shadow-lg">
          <Ticket size={12} />
          Cooltix
        </div>

        {/* Animated Border on Hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 border-2 border-gold-500/50"
        ></motion.div>
      </div>

      {/* Event Details */}
      <div className="p-8">
        <h3 className="text-2xl md:text-3xl font-serif text-white mb-6 group-hover:text-gold-300 transition-colors duration-300">
          {event.title}
        </h3>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-300 text-sm">
            <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mr-3">
              <Calendar size={16} className="text-gold-400" />
            </div>
            <span className="font-medium">{event.date}</span>
          </div>
          <div className="flex items-center text-gray-300 text-sm">
            <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mr-3">
              <Clock size={16} className="text-gold-400" />
            </div>
            <span className="font-medium">{event.time}</span>
          </div>
          <div className="flex items-center text-gray-300 text-sm">
            <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mr-3">
              <MapPin size={16} className="text-gold-400" />
            </div>
            <span className="font-medium">{event.location}</span>
          </div>
          {event.attendees && (
            <div className="flex items-center text-gray-300 text-sm">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mr-3">
                <Users size={16} className="text-gold-400" />
              </div>
              <span className="font-medium">{event.attendees} résztvevő</span>
            </div>
          )}
        </div>

        <p className="text-gray-400 font-light leading-relaxed mb-8">
          {event.description}
        </p>

        <a
          href={event.ticketLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn magnetic-btn relative inline-flex items-center justify-center w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold tracking-widest uppercase text-sm overflow-hidden hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-500"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Ticket size={18} />
            Jegyvásárlás
            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
          </span>
        </a>
      </div>
    </motion.div>
  );
};

const Events = () => {
  const [events] = useState(mockEvents);
  const [loading] = useState(false);

  return (
    <section id="events" className="relative py-32 bg-luxury-dark overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 mb-6 glass-effect rounded-full">
              <Sparkles size={14} className="text-gold-400" />
              <span className="text-gold-400 uppercase tracking-[0.3em] text-xs font-medium">
                Programok
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-white leading-tight">
              Következő{' '}
              <span className="text-gradient-gold italic block mt-2">Események</span>
            </h2>
          </motion.div>

          <motion.a
            href="https://cooltix.hu/organizer/YOUR_ORGANIZER_ID"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex magnetic-btn items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold tracking-widest uppercase text-sm hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-500"
          >
            <Ticket size={18} className="mr-2" />
            Összes esemény
            <ExternalLink size={16} className="ml-2" />
          </motion.a>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-gold-500/20 border-t-gold-500 rounded-full animate-spin"></div>
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-500 animate-pulse" size={24} />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        )}

        {/* Mobile CTA */}
        <div className="mt-16 text-center md:hidden">
          <a
            href="https://cooltix.hu/organizer/YOUR_ORGANIZER_ID"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold tracking-widest uppercase text-sm"
          >
            <Ticket size={18} className="mr-2" />
            Összes esemény
          </a>
        </div>

        {/* Info Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-500 text-sm font-light">
            Jegyek vásárlása a{' '}
            <a
              href="https://cooltix.hu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 underline transition-colors"
            >
              Cooltix
            </a>
            {' '}platformon keresztül
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Events;
