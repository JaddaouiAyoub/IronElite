import { useState, useRef } from 'react';

interface UseCounterOptions {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  prefix?: string;
}

export function useCounter({
  start = 0,
  end,
  duration = 2000,
  delay = 0,
  suffix = '',
  prefix = '',
}: UseCounterOptions) {
  const [count, setCount] = useState(start);
  const [isAnimating, setIsAnimating] = useState(false);
  const countRef = useRef(start);
  const startTimeRef = useRef<number | null>(null);

  const startAnimation = () => {
    if (isAnimating) return;
    
    setTimeout(() => {
      setIsAnimating(true);
      startTimeRef.current = null;
      
      const animate = (timestamp: number) => {
        if (!startTimeRef.current) {
          startTimeRef.current = timestamp;
        }
        
        const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
        
        // Easing function (ease-out cubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(start + (end - start) * easeOut);
        
        if (currentCount !== countRef.current) {
          countRef.current = currentCount;
          setCount(currentCount);
        }
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
          setIsAnimating(false);
        }
      };
      
      requestAnimationFrame(animate);
    }, delay);
  };

  const reset = () => {
    setCount(start);
    countRef.current = start;
    setIsAnimating(false);
    startTimeRef.current = null;
  };

  const formattedValue = `${prefix}${count}${suffix}`;

  return { count, formattedValue, startAnimation, reset, isAnimating };
}
