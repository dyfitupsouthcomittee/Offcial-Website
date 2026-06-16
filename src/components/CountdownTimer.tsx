'use client';

import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetDate: string; // YYYY-MM-DD
  targetTime: string; // HH:MM:SS
}

export default function CountdownTimer({ targetDate, targetTime }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(`${targetDate}T${targetTime}`) - +new Date();
      if (difference <= 0) {
        return null;
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    Promise.resolve().then(() => {
      setTimeLeft(calculateTimeLeft());
    });

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, targetTime]);

  if (!timeLeft) {
    return (
      <div className="font-mono text-sm text-red-500 font-bold bg-red-50 dark:bg-red-950/20 px-md py-xs rounded-lg inline-block">
        Event has started or registration is closed
      </div>
    );
  }

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center gap-md select-none">
      {timeUnits.map((unit, idx) => (
        <div key={idx} className="flex flex-col items-center bg-white dark:bg-surface-container-low px-md py-xs rounded-lg border border-outline-variant/30 min-w-[70px] shadow-sm">
          <span className="font-display text-2xl font-black text-primary">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-on-surface-variant dark:text-gray-400 font-semibold mt-base">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
