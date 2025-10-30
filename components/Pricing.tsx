import React, { useState } from 'react';

const Pricing: React.FC = () => {
    const whatsAppNumber = "2348166967926";
    const message = encodeURIComponent("Hello Impact Communications, I have paid for the 'Design a High-Converting Sales Funnel' training. Here is my proof of payment.");
    const whatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${message}`;
    const accountNumber = "3138123700";
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(accountNumber);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
        }
    };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          
          <h2 className="text-4xl font-extrabold text-impact-blue mb-4">Get Instant Access Now</h2>
          <p className="text-lg text-gray-600 mb-8">Join the masterclass and start building profitable funnels today.</p>

          <div className="bg-white border-4 border-impact-gold rounded-2xl shadow-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-impact-blue">Full 3-Day Funnel Design Training</h3>
            <p className="text-5xl md:text-6xl font-extrabold text-impact-blue my-4">
              ₦4,999 <span className="text-lg font-medium text-gray-500 line-through">₦25,000</span>
            </p>
            <p className="text-impact-gold font-bold text-lg mb-6">Limited Time Offer!</p>

            <div className="bg-gray-100 p-6 rounded-lg text-left my-6">
              <h4 className="font-bold text-lg text-gray-800 mb-2">Manual Payment Option:</h4>
              <p className="text-gray-700">Pay to this account:</p>
              <div className="flex justify-between items-center mt-1">
                  <div className="space-y-1">
                    <p className="font-semibold text-lg text-impact-blue">🏦 Bank Name: First Bank</p>
                    <p className="font-semibold text-lg text-impact-blue">👤 Account Name: DANLADI MUSA</p>
                    <p className="font-semibold text-lg text-impact-blue">💳 Account Number: {accountNumber}</p>
                  </div>
                  <button 
                    onClick={handleCopy} 
                    className="bg-impact-blue text-white text-sm px-3 py-1 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-impact-blue transition-colors self-center"
                  >
                      {copied ? 'Copied!' : 'Copy'}
                  </button>
              </div>

              <p className="text-sm text-red-600 mt-4">
                <strong>Important:</strong> After payment, send your proof to WhatsApp: 08166967926
              </p>
            </div>
            
            <a 
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-impact-gold text-impact-blue font-bold text-xl py-4 px-10 rounded-full shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-105 duration-300 ease-in-out inline-block"
            >
              I’ve Paid — Reserve My Seat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;