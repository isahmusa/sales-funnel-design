
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-impact-blue text-white py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="hover:text-impact-gold transition-colors">About</a>
          <a href="#" className="hover:text-impact-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-impact-gold transition-colors">Contact</a>
          <a href="https://wa.me/2348166967926" target="_blank" rel="noopener noreferrer" className="hover:text-impact-gold transition-colors">WhatsApp</a>
          <a href="#" className="hover:text-impact-gold transition-colors">Facebook Page</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Impact Communications. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
