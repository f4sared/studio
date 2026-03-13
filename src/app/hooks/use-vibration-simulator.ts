"use client";

import { useState, useEffect, useRef } from 'react';

export type VibrationPoint = {
  timestamp: number;
  value: number;
};

export function useVibrationSimulator(isAbnormal: boolean) {
  const [liveData, setLiveData] = useState<VibrationPoint[]>([]);
  const tickRef = useRef<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current += 1;
      
      let baseValue = 0.5 + Math.random() * 0.3; // Regular noise
      
      // If abnormal, add spikes at regular intervals (every 7 seconds)
      if (isAbnormal && tickRef.current % 7 === 0) {
        baseValue += 2.5 + Math.random() * 1.5;
      }

      const newPoint: VibrationPoint = {
        timestamp: Date.now(),
        value: Number(baseValue.toFixed(3)),
      };

      setLiveData((prev) => {
        const next = [...prev, newPoint];
        if (next.length > 100) return next.slice(next.length - 100);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAbnormal]);

  const collectLatest = () => {
    return liveData.slice(-50).map(p => p.value);
  };

  return { liveData, collectLatest };
}