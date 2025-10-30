import React, { useState, useEffect } from 'react';

const TimeBox = ({ value, label }: { value: string; label: string }) => (
    <div className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4 w-24 h-24 md:w-32 md:h-32 shadow-lg">
        <span className="text-4xl md:text-5xl font-extrabold text-white tracking-wider">{value}</span>
        <span className="mt-1 text-xs md:text-sm font-semibold uppercase text-impact-gold opacity-90">{label}</span>
    </div>
);

const Countdown: React.FC = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2025-01-01T00:00:00") - +new Date();
    let timeLeft: Record<string, number> = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<Record<string, number>>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const addLeadingZero = (value: number) => {
    return value < 10 ? `0${value}` : value.toString();
  };
  
  const timerComponents = Object.keys(timeLeft).length > 0 ? (
        <div className="flex items-center justify-center space-x-2 md:space-x-4">
            <TimeBox value={addLeadingZero(timeLeft.days)} label="Days" />
            <span className="text-4xl md:text-5xl font-extrabold text-impact-gold pb-6">:</span>
            <TimeBox value={addLeadingZero(timeLeft.hours)} label="Hours" />
            <span className="text-4xl md:text-5xl font-extrabold text-impact-gold pb-6">:</span>
            <TimeBox value={addLeadingZero(timeLeft.minutes)} label="Minutes" />
            <span className="text-4xl md:text-5xl font-extrabold text-impact-gold pb-6">:</span>
            <TimeBox value={addLeadingZero(timeLeft.seconds)} label="Seconds" />
        </div>
    ) : null;


  if (!timerComponents) {
    return null;
  }

  return (
    <section className="bg-impact-blue py-8">
      <div className="container mx-auto px-6">
        <div className="flex justify-center items-center">
          {timerComponents}
        </div>
      </div>
    </section>
  );
};

export default Countdown;