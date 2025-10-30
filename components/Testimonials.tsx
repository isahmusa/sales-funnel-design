import React from 'react';
import { Testimonial } from '../types';

const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: 'Tunde Adebayo',
        role: 'New Funnel Designer',
        quote: 'Bro, that your funnel class was fire! Just landed a client who wants me to build one for his real estate biz. Thanks man!',
        time: '10:15 AM'
    },
    {
        id: 2,
        name: 'Mrs. Helen',
        role: 'Fashion Brand Owner',
        quote: 'Good evening. Please I was referred by Aisha. I saw the sales funnel you taught her to build and I\'m very impressed. How much will it cost for you to design one for my brand?',
        time: '10:22 AM'
    },
    {
        id: 3,
        name: 'Chidinma Okoro',
        role: 'Startup Founder',
        quote: 'OMG the free hosting trick you taught is a lifesaver!! I\'ve already set up my site and saved so much money. You are the best!',
        time: '11:03 AM'
    },
    {
        id: 4,
        name: 'David Okafor',
        role: 'E-commerce Store Owner',
        quote: 'The results are in! My conversion rate jumped by 40% after implementing the email automation sequence from Day 3. Thank you, thank you!',
        time: '11:30 AM'
    },
    {
        id: 5,
        name: 'Coach Ngozi',
        role: 'Life Coach',
        quote: 'Hello, please is this Impact Communications? My friend Funke sent me your number. I need a sales funnel for my coaching program. Can we talk?',
        time: '1:14 PM'
    },
    {
        id: 6,
        name: 'Samuel Johnson',
        role: 'Photographer',
        quote: 'Just wanted to say a big thank you. The way you broke down customer journey mapping was so clear. Finally, it all makes sense!',
        time: '2:05 PM'
    },
    {
        id: 7,
        name: 'Ibrahim Musa',
        role: 'Restaurant Owner',
        quote: 'Your training is the best ₦4,999 I\'ve ever spent. I\'m already getting leads for my restaurant from the funnel. God bless you.',
        time: '2:48 PM'
    },
    {
        id: 8,
        name: 'Fatima Aliyu',
        role: 'Recent Graduate',
        quote: 'Hi, I finished the 3-day class last week. I just got a remote job as a funnel designer because of the portfolio I built. I can\'t believe it!',
        time: '3:12 PM'
    },
    {
        id: 9,
        name: 'Emeka Chukwu',
        role: 'Tech Consultant',
        quote: 'The templates you provided are pure gold. Saved me so much time. My new product launch was a huge success because of the funnel.',
        time: '4:01 PM'
    },
    {
        id: 10,
        name: 'Yemi Adewale',
        role: 'Event Planner',
        quote: 'Please when is the next class? My sister wants to join. The one I attended was simply amazing. Let me know ASAP.',
        time: '4:25 PM'
    }
];

// Fix: Changed component type to React.FC to correctly handle the 'key' prop in lists.
const WhatsAppChatBubble: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="flex justify-end mb-2">
    <div className="bg-[#e7ffdb] rounded-lg py-2 px-3 max-w-sm shadow" style={{ borderRadius: '7.5px 7.5px 0 7.5px' }}>
      <p className="font-bold text-xs text-emerald-700">{testimonial.name}</p>
      <p className="text-sm text-gray-800 whitespace-pre-wrap">{testimonial.quote}</p>
      <div className="flex justify-end items-center mt-1">
        <span className="text-xs text-gray-400 mr-1">{testimonial.time}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
          <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" fillRule="evenodd" />
          <path d="M12.707 5.293a1 1 0 010 1.414L8.414 11l-1.707-1.707a1 1 0 011.414-1.414L9.414 9l3.293-3.293a1 1 0 011.414 0z" clipRule="evenodd" fillRule="evenodd" style={{ transform: 'translateX(-4px)' }} />
        </svg>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const whatsappBg = "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAA1BMVEX/27i4/9hMAAAAR0lEQVR4nO3BMQEAAADCoPVPbQwfoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+BsYMAAFjd3WpAAAAAElFTkSuQmCC')";

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-impact-blue mb-4">Straight from Their WhatsApp!</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">Don't just take our word for it. See the real, unfiltered messages from students who are already winning.</p>
        
        {/* Phone Mockup */}
        <div className="max-w-md mx-auto bg-[#ECE5DD] rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-800">
          
          {/* WhatsApp Header */}
          <header className="bg-[#005E54] text-white p-2 flex items-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            <div className="w-10 h-10 bg-impact-blue rounded-full mr-3 flex items-center justify-center text-white">
              <span className="text-xl font-bold">I</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-md">Impact Communications</h3>
              <p className="text-xs opacity-80">online</p>
            </div>
            <div className="flex items-center space-x-4 text-xl">
               {/* Icons can be added here if needed */}
            </div>
          </header>

          {/* Chat Area */}
          <div className="h-96 p-4 overflow-y-auto" style={{ backgroundImage: whatsappBg }}>
            <div className="flex flex-col">
              {testimonialsData.map(testimonial => (
                <WhatsAppChatBubble key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
          
          {/* Message Input Bar */}
          <footer className="bg-[#F0F0F0] p-2 flex items-center">
            <div className="flex-1 bg-white rounded-full flex items-center px-3 py-1">
              <span className="text-2xl text-gray-500">😊</span>
              <p className="text-gray-400 mx-2 flex-1 text-left text-sm">Message</p>
              <span className="text-2xl text-gray-500 transform -rotate-45">📎</span>
            </div>
            <div className="w-10 h-10 bg-[#00897B] rounded-full ml-2 flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;