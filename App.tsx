import React from 'react';
import Hero from './components/Hero';
import WhatYouWillLearn from './components/WhatYouWillLearn';
import WhyEnroll from './components/WhyEnroll';
import Bonuses from './components/Bonuses';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Countdown from './components/Countdown';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 font-poppins overflow-x-hidden">
      <main>
        <Hero />
        <Countdown />
        <WhatYouWillLearn />
        <WhyEnroll />
        <Bonuses />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Footer />
        <WhatsAppButton />
      </main>
    </div>
  );
};

export default App;