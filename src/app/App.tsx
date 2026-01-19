import { useState, useEffect } from 'react';
import { Navigation } from '@/app/components/Navigation';
import { Hero } from '@/app/components/Hero';
import { Profile } from '@/app/components/Profile';
import { Experience } from '@/app/components/Experience';
import { Expertise } from '@/app/components/Expertise';
import { Contact } from '@/app/components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'profile', 'experience', 'expertise', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white text-[#244876]">
      <Navigation activeSection={activeSection} />
      
      <main>
        <Hero />
        <Profile />
        <Experience />
        <Expertise />
        <Contact />
      </main>
    </div>
  );
}