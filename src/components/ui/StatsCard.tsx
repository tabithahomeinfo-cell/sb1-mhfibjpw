import React, { useEffect, useState } from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  number: number;
  label: string;
  suffix?: string;
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  icon: Icon, 
  number, 
  label, 
  suffix = '', 
  className = '' 
}) => {
  const [animatedNumber, setAnimatedNumber] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = number / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setAnimatedNumber(Math.floor(increment * currentStep));
      } else {
        setAnimatedNumber(number);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [number]);

  return (
    <div className={`bg-white p-6 rounded-xl shadow-lg hover-lift text-center ${className}`}>
      <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon size={28} className="text-white" />
      </div>
      <div className="text-3xl font-bold text-gray-800 mb-2">
        {animatedNumber.toLocaleString()}{suffix}
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );
};

export default StatsCard;