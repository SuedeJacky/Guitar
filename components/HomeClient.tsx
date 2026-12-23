'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LESSONS, LEVELS, WEEKS, levelOf } from '@/lib/lessons';
import { useProgress } from '@/lib/progress';

export default function HomeClient() {
  const router = useRouter();
  const { done, streak, ready, reset } = useProgress();
  const [level, setLevel] = useState(0); // 0 = all
  const total = LESSONS.length;
  const next = LESSONS.find((l) => !done.includes(l.day));
  const pct = Math.round((done.length / total) * 100);
  const shown = LESSONS.filter((l) => !level || levelOf(l.day) === level);
  const weeks = Array.from(new Set(shown.map((l) => l.week)));
  return (
    <>
      <section className="hero card">
        <p className="eyebrow">Your {total}-day path from open chords to playing anywhere on the neck</p>
        {next ? (
          <>
            <h1>Day {next.day}: {next.title}</h1>
            <p>{next.goal}</p>
            <Link className="btn big" href={`/day/${next.day}/`}>{done.length ? 'Continue' : 'Start'} next lesson →</Link>
          </>
        ) : (
          <>
            <h1>🎉 You finished all {total} days!</h1>
            <p>Keep going with the Songs page and play with a singer.</p>
            <Link className="btn big" href="/songs/">Open songs</Link>
          </>
        )}
        <div className="stats">
          <div><b>{ready ? done.length : '–'}</b><span>of {total} days</span></div>
          <div><b>{ready ? streak : '–'}</b><span>day streak 🔥</span></div>
          <div><b>{ready ? pct : '–'}%</b><span>complete</span></div>
        </div>
        <div className="meter"><i style={{ width: pct + '%' }} /></div>
      </section>

      <section className="card levels">
        <div className="levelrow">
          <button className={'lv' + (level === 0 ? ' on' : '')} onClick={() => setLevel(0)}><b>All levels</b><span>{total} days</span></button>
          {LEVELS.map((l) => {
            const n = l.to - l.from + 1, d = LESSONS.filter((x) => levelOf(x.day) === l.id && done.includes(x.day)).length;
            return (
              <button key={l.id} className={'lv' + (level === l.id ? ' on' : '')} onClick={() => setLevel(l.id)}>
                <b>{l.name}</b><span>{ready ? d : 0}/{n} done</span>
              </button>
            );
          })}
        </div>
        {level > 0 && <p className="muted">{LEVELS[level - 1].blurb}</p>}
        <label className="jump">Jump to any day
          <select defaultValue="" onChange={(e) => e.target.value && router.push(`/day/${e.target.value}/`)}>
            <option value="" disabled>Choose a day…</option>
            {LESSONS.map((l) => <option key={l.day} value={l.day}>Day {l.day} · {l.title}</option>)}
          </select>
        </label>
      </section>

      {weeks.map((w) => (
        <section key={w}>
          <h2>{WEEKS[w - 1]}</h2>
          <div className="grid">
            {shown.filter((l) => l.week === w).map((l) => {
              const isDone = done.includes(l.day);
              return (
                <Link key={l.day} href={`/day/${l.day}/`} className={'day card' + (isDone ? ' complete' : '') + (next?.day === l.day ? ' next' : '')}>
                  <span className="num">{isDone ? '✓' : l.day}</span>
                  <span className="t">{l.title}</span>
                  <span className="m">Level {levelOf(l.day)} · {l.minutes} min</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      {done.length > 0 && <p className="muted"><button className="link" onClick={() => confirm('Reset all progress?') && reset()}>Reset progress</button></p>}
    </>
  );
}
