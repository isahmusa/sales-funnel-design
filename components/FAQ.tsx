
import React, { useState } from 'react';
import { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: 'Who is this training for?',
    answer: 'This training is perfect for entrepreneurs, small business owners, digital marketers, freelancers, and anyone who wants to learn how to generate leads and sales online without complex technical skills.',
  },
  {
    question: 'Do I need any prior experience?',
    answer: 'Not at all! We start from the basics and guide you step-by-step. All you need is a willingness to learn and a computer with internet access.',
  },
  {
    question: 'What happens after I make payment?',
    answer: 'Once you send your proof of payment to our WhatsApp number, you will be added to the exclusive training group where you will receive all the details, links, and materials for the 3-day masterclass.',
  },
  {
    question: 'Will I get a certificate?',
    answer: 'Yes, all participants who complete the training and the final project will receive a certificate of completion from Impact Communications.',
  },
  {
    question: 'Is there a money-back guarantee?',
    answer: 'We are confident you will love the training. If you attend all sessions and feel you did not get value, we offer a 100% money-back guarantee. Your satisfaction is our priority.',
  },
];

const AccordionItem: React.FC<{ item: FaqItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-impact-blue focus:outline-none"
      >
        <span>{item.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-max-height duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="pt-2 text-gray-600">{item.answer}</p>
      </div>
      <style>{`.transition-max-height { transition: max-height 0.5s ease-in-out; }`}</style>
    </div>
  );
};


const FAQ: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-impact-blue">Frequently Asked Questions</h2>
        </div>
        <div>
          {faqData.map((item, index) => (
            <AccordionItem key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
