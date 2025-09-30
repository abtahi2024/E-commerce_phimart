import { useEffect, useState } from "react";

const DiscountTimer = () => {
  const targetDate = new Date().getTime() + 1000 * 60 * 60 * 24 * 25; // set 25 days countdown

  const getTimeRemaining = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
    },[]);

  return (
    <div className="flex justify-center md:justify-start space-x-8 text-2xl font-bold my-6 animate-pulse">
      <div>
        <span className="text-3xl text-[#ed00fe]">{timeLeft.days}</span>
        <br />
        Days
      </div>
      <div>
        <span className="text-3xl text-[#ed00fe]">{timeLeft.hours}</span>
        <br />
        Hrs
      </div>
      <div>
        <span className="text-3xl text-[#ed00fe]">{timeLeft.minutes}</span>
        <br />
        Min
      </div>
      <div>
        <span className="text-3xl text-[#ed00fe]">{timeLeft.seconds}</span>
        <br />
        Sec
      </div>
    </div>
  );
};

export default DiscountTimer;
