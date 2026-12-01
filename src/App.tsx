import { useState } from 'react';
import { CRAFTS } from './data/signageData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CraftsSection } from './components/CraftsSection';
import { ProofReviewsSection } from './components/ProofReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StickyContactControls } from './components/StickyContactControls';

export default function App() {
  const [selectedCraft, setSelectedCraft] = useState<string>(CRAFTS[0].title);

  const handleSelectCraftForQuote = (craftTitle: string) => {
    setSelectedCraft(craftTitle);
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CraftsSection onSelectCraftForQuote={handleSelectCraftForQuote} />
        <ProofReviewsSection />
        <ContactSection selectedCraft={selectedCraft} onCraftChange={setSelectedCraft} />
      </main>
      <Footer />
      <StickyContactControls />
    </div>
  );
}
