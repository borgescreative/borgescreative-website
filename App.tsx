import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import WorkGrid from './components/WorkGrid';
import Services from './components/Services';
import FeatureCTA from './components/FeatureCTA';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-borges-bg text-borges-text font-sans selection:bg-borges-accent selection:text-borges-bg">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <WorkGrid />
        <Services />
        <FeatureCTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;