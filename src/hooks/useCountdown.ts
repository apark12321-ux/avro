import { useState, useEffect } from 'react';

const STORAGE_KEY = 'avro_cohort_deadline_v1';
// Default campaign window: 3 days, 2 hours, 18 minutes, 57 seconds (matches reference cadence)
const DEFAULT_DURATION_MS =
  3 * 24 * 60 * 60 * 1000 +
  2 * 60 * 60 * 1000 +
  18 * 60 * 1000 +
  57 * 1000;

export interface CountdownState {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
  formatted: string;
}

function getOrInitTargetTimestamp(): number {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed > Date.now() + 60_000) {
        return parsed;
      }
    }
    const nextTarget = Date.now() + DEFAULT_DURATION_MS;
    window.localStorage.setItem(STORAGE_KEY, String(nextTarget));
    return nextTarget;
  } catch {
    return Date.now() + DEFAULT_DURATION_MS;
  }
}

function computeRemaining(target: number): CountdownState {
  const diff = Math.max(0, target - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  return {
    days,
    hours,
    minutes,
    seconds,
    formatted: `종료까지 ${days}일 ${hours}시 ${minutes}분 ${seconds}초`,
  };
}

export function useCountdown(): CountdownState {
  const [target] = useState<number>(() => getOrInitTargetTimestamp());
  const [remaining, setRemaining] = useState<CountdownState>(() => computeRemaining(target));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining(target));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return remaining;
}
