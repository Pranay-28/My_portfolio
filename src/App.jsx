import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import CodingStats from './components/CodingStats';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Cursor />
      <div className="fixed top-0 left-0 h-2 bg-neo-green z-[60] border-b-2 border-black" style={{ width: `${scrollProgress}%` }}></div>
      <Navbar />
      <main>
        <Hero />
        <div className="border-b-4 border-black bg-neo-blue py-3 relative z-20">
          <Marquee className="font-mono font-bold text-2xl text-white">
            /// OPEN FOR WORK /// DATA SCIENTIST /// DATA ANALYST /// MACHINE LEARNING /// ACCESSIBLE /// FAST /// SECURE /// OPEN FOR WORK /// DATA SCIENTIST ///
          </Marquee>
        </div>
        <About />
        <Skills />
        <Experience />
        <CodingStats />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
