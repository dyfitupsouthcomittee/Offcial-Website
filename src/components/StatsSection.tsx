'use client';

import React, { useEffect, useState, useRef } from 'react';

interface StatItemProps {
  target: number;
  label: string;
  suffix?: string;
}

function StatItem({ target, label, suffix = '' }: StatItemProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          let start = 0;
          const duration = 2000; // 2 seconds
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease out function
            const easeOutQuad = (x: number) => 1 - (1 - x) * (1 - x);
            const currentCount = Math.floor(easeOutQuad(progress) * target);

            setCount(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [target]);

  return (
    <div ref={elementRef} className="text-center p-md">
      <div className="font-display text-headline-lg font-extrabold text-primary mb-xs">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-mono text-label-sm uppercase tracking-widest text-on-surface-variant dark:text-gray-400">
        {label}
      </div>
    </div>
  );
}

export default function StatsSection() {
  const stats = [
    { target: 5000000, label: 'Members', suffix: '+' },
    { target: 600, label: 'District Units', suffix: '' },
    { target: 15000, label: 'Annual Events', suffix: '+' },
    { target: 100000, label: 'Active Volunteers', suffix: '+' },
  ];

  return (
    <section className="bg-surface-container-lowest dark:bg-black py-xl border-y border-outline-variant/20">
      <div className="px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
          {stats.map((stat, i) => (
            <StatItem key={i} target={stat.target} label={stat.label} suffix={stat.suffix} />
          ))}
        </div>
      </div>
    </section>
  );
}
