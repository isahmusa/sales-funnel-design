import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center text-white bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Design a High-Converting Sales Funnel in Just <span className="text-impact-gold">3 Days!</span>
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Join Impact Communications’ exclusive masterclass and learn step-by-step how to create a powerful sales funnel that attracts, engages, and converts customers—without needing any technical skill.
        </p>
        <div className="animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <a 
            href="#pricing"
            className="bg-impact-gold text-impact-blue font-bold text-xl py-4 px-10 rounded-full shadow-lg hover:bg-yellow-300 transition-transform transform hover:scale-105 duration-300 ease-in-out inline-block animate-bounce-slow"
            >
            Enroll Now — Limited Seats Available!
            </a>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
            0%, 100% {
                transform: translateY(-5%);
                animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
            }
            50% {
                transform: translateY(0);
                animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
            }
        }
        .animate-fade-in-down { animation: fade-in-down 1s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-bounce-slow { animation: bounce-slow 2s infinite; animation-delay: 1.5s; }
      `}</style>
    </section>
  );
};

export default Hero;