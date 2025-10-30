import React from 'react';

const BonusItem = ({ title, description, icon, value }: { title:string; description:string; icon:string; value: string; }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
    <div>
        <div className="flex items-start mb-3">
            <div className="text-4xl mr-4">{icon}</div>
            <div>
                <h3 className="font-extrabold text-lg text-impact-blue">{title}</h3>
                <p className="text-gray-600 text-sm">{description}</p>
            </div>
        </div>
    </div>
    <div className="text-right mt-3">
        <span className="font-bold text-impact-blue bg-impact-gold/20 px-3 py-1 rounded-full text-sm">Value: {value}</span>
    </div>
  </div>
);

const Bonuses: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-impact-blue to-blue-900 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
          Get Over <span className="text-impact-gold">₦2,000,000</span> Worth of Life-Changing Bonuses... <span className="underline">FREE!</span>
        </h2>
        <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">
            Yes, you read that right. Enroll today and you get instant access to this insane bonus package designed to guarantee your success.
        </p>
        <div className="grid md:grid-cols-2 gap-8 text-left">
          <BonusItem 
            icon="📚"
            title="The 'Copy-Paste' Profits Library"
            description="Our complete vault of high-converting sales page copy, 20+ email sequences, ad copy, and video scripts. Never stare at a blank page again!"
            value="₦350,000"
          />
          <BonusItem 
            icon="💻"
            title="Lifetime Access to 'FunnelSuite' Pro"
            description="Build unlimited funnels with our premium drag-and-drop funnel builder software. Includes hosting, analytics, and integrations. (This alone is worth 100x the course fee)."
            value="₦500,000"
          />
          <BonusItem 
            icon="🌊"
            title="The 'Traffic Tsunami' Advanced Course"
            description="Master Facebook, Instagram, and Google ads with our advanced training module. Drive unstoppable, targeted traffic to your funnels on demand."
            value="₦250,000"
          />
          <BonusItem 
            icon="🔌"
            title="Premium WordPress Funnel Toolkit"
            description="A bundle of premium WordPress plugins for landing pages, pop-ups, and conversion tracking to supercharge your self-hosted funnels."
            value="₦150,000"
          />
          <BonusItem 
            icon="🤖"
            title="The 'AI Marketing Magician' Pack"
            description="Leverage AI tools to write copy, create images, and analyze data 10x faster. Includes our secret list of high-power AI prompts."
            value="₦200,000"
          />
          <BonusItem 
            icon="🤝"
            title="Exclusive 'Funnel Hackers' VIP Mastermind"
            description="Get lifetime access to our private community of elite funnel builders. Network, get feedback, and collaborate with the best in the industry."
            value="₦400,000"
          />
           <BonusItem 
            icon="🏆"
            title="Certified Funnel Strategist™ Designation"
            description="Earn an official certification upon course completion to boost your credibility and command higher fees from clients."
            value="₦100,000"
          />
           <BonusItem 
            icon="📞"
            title="One-on-One Funnel Launch Strategy Call"
            description="A private 30-minute call with our lead instructor to map out your first profitable funnel launch and get direct feedback."
            value="₦100,000"
          />
        </div>
        <div className="mt-16 bg-white/10 p-6 rounded-lg backdrop-blur-sm max-w-2xl mx-auto">
            <p className="text-3xl font-extrabold text-white">
            Total Bonus Value: <span className="text-impact-gold">₦2,100,000</span>
            </p>
            <p className="text-xl mt-2 text-white">
                Yours <span className="font-bold underline">ABSOLUTELY FREE</span> When You Enroll Today!
            </p>
        </div>
      </div>
    </section>
  );
};

export default Bonuses;