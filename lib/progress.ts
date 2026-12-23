'use client';
import { useCallback, useEffect, useState } from 'react';

const KEY = 'fretwise-progress-v1';
interface Data { done: number[]; log: string[] }
const today = () => new Date().toISOString().slice(0, 10);

export function useProgress() {
  const [data, setData] = useState<Data>({ done: [], log: [] });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setData(JSON.parse(raw)); } catch {}
    setReady(true);
  }, []);
  const save = (d: Data) => { setData(d); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const toggle = useCallback((day: number) => {
    setData((prev) => {
      const isDone = prev.done.includes(day);
      const next: Data = isDone
        ? { ...prev, done: prev.done.filter((d) => d !== day) }
        : { done: [...prev.done, day], log: prev.log.includes(today()) ? prev.log : [...prev.log, today()] };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);
  const reset = () => save({ done: [], log: [] });

  // streak: consecutive days with practice, counting back from today (or yesterday)
  let streak = 0;
  const set = new Set(data.log);
  const d = new Date();
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (set.has(d.toISOString().slice(0, 10))) { streak++; d.setDate(d.getDate() - 1); }

  return { done: data.done, ready, toggle, reset, streak };
}
