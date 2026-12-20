import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Stages } from './components/Stages';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenModal={() => setIsModalOpen(true)} />
      
      <main className="flex-grow">
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <About />
        <Projects />
        <Stages />
      </main>

      <Footer onOpenModal={() => setIsModalOpen(true)} />
      
      <ContactModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

export default App;

