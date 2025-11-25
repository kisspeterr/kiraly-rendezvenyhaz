import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-luxury-black min-h-screen text-white selection:bg-gold-500 selection:text-luxury-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
