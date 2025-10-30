import React from 'react';

const Feature = ({ icon, title, description }: { icon: string; title:string; description:string; }) => (
    <div className="flex items-start space-x-4">
        <div className="text-4xl">{icon}</div>
        <div>
            <h3 className="text-xl font-bold text-impact-blue">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    </div>
);


const WhyEnroll: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-impact-blue">Benefits of Joining Our Masterclass</h2>
                    <p className="text-lg text-gray-600 mt-2">Your gateway to digital marketing excellence.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <Feature icon="💡" title="Expert-Led Training" description="Learn from seasoned professionals who have built and scaled profitable funnels for global brands."/>
                        <Feature icon="🚀" title="Real-World Funnel Projects" description="Apply what you learn by building a complete sales funnel for a real-world case study during the training."/>
                        <Feature icon="💰" title="Turn Funnels into Profit" description="Discover the secrets to monetizing your new skills, whether for your own business or as a high-demand freelancer."/>
                    </div>
                    <div className="bg-impact-blue p-8 rounded-2xl text-white shadow-xl">
                        <h3 className="text-2xl font-bold text-impact-gold mb-4">The Impact Communications Advantage</h3>
                        <p className="text-lg">
                            We are more than just a training company; we are a hub of African innovation committed to empowering entrepreneurs with world-class digital skills. Trust, excellence, and measurable results are at the core of everything we do. Join us and be part of a community dedicated to shaping the future of digital business in Africa and beyond.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyEnroll;