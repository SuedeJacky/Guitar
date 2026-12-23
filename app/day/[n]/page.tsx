import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LESSONS, LEVELS, WEEKS, levelOf } from '@/lib/lessons';
import DayJump from '@/components/DayJump';
import ProgressionPlayer from '@/components/ProgressionPlayer';
import FretForms from '@/components/FretForms';
import CompleteButton from '@/components/CompleteButton';

export function generateStaticParams() { return LESSONS.map((l) => ({ n: String(l.day) })); }
export const dynamicParams = false;

export default async function DayPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const lesson = LESSONS.find((l) => l.day === Number(n));
  if (!lesson) notFound();
  const prev = LESSONS.find((l) => l.day === lesson.day - 1), next = LESSONS.find((l) => l.day === lesson.day + 1);
  return (
    <>
      <DayJump day={lesson.day} />
      <p className="eyebrow">{LEVELS[levelOf(lesson.day) - 1].name} · {WEEKS[lesson.week - 1]} · Day {lesson.day} · about {lesson.minutes} min</p>
      <h1>{lesson.title}</h1>
      <p className="lead">🎯 {lesson.goal}</p>

      <ProgressionPlayer numerals={lesson.numerals} keyPc={lesson.key} pattern={lesson.pattern} bpm={lesson.bpm} barsPerChord={lesson.barsPerChord} voicing={lesson.voicing} melody={lesson.melody} />

      <section className="card">
        <h2>Practice routine</h2>
        <ol className="routine">{lesson.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </section>
      <h2>This progression in other fret positions</h2>
      <FretForms numerals={lesson.numerals.slice(0, 4)} keyPc={lesson.key} />
      <section className="card singer">
        <h2>🎤 Sing along</h2>
        <p>{lesson.singer}</p>
      </section>

      <CompleteButton day={lesson.day} />
      <div className="pager">
        {prev ? <Link href={`/day/${prev.day}/`}>← Day {prev.day}</Link> : <span />}
        {next ? <Link href={`/day/${next.day}/`}>Day {next.day} →</Link> : <span />}
      </div>
    </>
  );
}
