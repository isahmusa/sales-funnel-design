import React from 'react';

// Fix: Changed icon type from JSX.Element to React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
const LearnCard = ({ day, title, description, icon }: { day: string; title: string; description: string; icon: React.ReactNode }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
    <div className="flex items-center mb-4">
      <div className="bg-impact-gold text-impact-blue p-3 rounded-full mr-4">
        {icon}
      </div>
      <div>
        <span className="block text-sm font-bold text-impact-blue">{day}</span>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
    </div>
    <p className="text-gray-600">{description}</p>
  </div>
);

const WhatYouWillLearn: React.FC = () => {
    const additionalSkills = [
    'The psychology of high-converting headlines and ad copy.',
    'How to find and use high-quality, royalty-free images and videos.',
    'Crafting irresistible Call-to-Action (CTA) buttons that get clicked.',
    'Understanding and tracking key funnel metrics (conversion rates, CPA).',
    'A/B testing your landing pages for continuous improvement.',
    'Integrating payment gateways for seamless transactions.',
    'Setting up Facebook Pixel for effective ad retargeting.',
    'Simple SEO basics to get organic traffic to your funnel.',
    'Creating urgency and scarcity ethically to boost sales.',
    'How to host your sales funnel website for FREE, saving you monthly hosting fees forever!',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-impact-blue">What You'll Learn Day-by-Day</h2>
          <p className="text-lg text-gray-600 mt-2">A complete roadmap to mastering sales funnels.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <LearnCard
            day="Day 1"
            title="Funnel Strategy"
            description="Master the art of customer journey mapping and craft a winning funnel strategy from scratch."
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
          />
          <LearnCard
            day="Day 2"
            title="Landing Page & Lead Magnet"
            description="Design high-converting landing pages and create irresistible lead magnets that build your email list fast."
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>}
          />
          <LearnCard
            day="Day 3"
            title="Email Automation & Optimization"
            description="Set up powerful email automation sequences and learn to optimize your funnel for maximum conversions."
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          />
        </div>
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-extrabold text-impact-blue">...And You'll Also Master These Key Skills:</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl mx-auto">
            {additionalSkills.map((skill, index) => (
              <div key={index} className="flex items-start space-x-3">
                <svg className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-gray-700">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouWillLearn;