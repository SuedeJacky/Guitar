'use client';
import { useRouter } from 'next/navigation';
import { LESSONS } from '@/lib/lessons';

export default function DayJump({ day }: { day: number }) {
  const router = useRouter();
  return (
    <select className="daysel" aria-label="Jump to day" value={day} onChange={(e) => router.push(`/day/${e.target.value}/`)}>
      {LESSONS.map((l) => <option key={l.day} value={l.day}>Day {l.day} · {l.title}</option>)}
    </select>
  );
}
