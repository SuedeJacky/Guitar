'use client';
import { useProgress } from '@/lib/progress';

export default function CompleteButton({ day }: { day: number }) {
  const { done, toggle, ready } = useProgress();
  const isDone = done.includes(day);
  return (
    <button className={'btn big' + (isDone ? ' done' : '')} disabled={!ready} onClick={() => toggle(day)}>
      {isDone ? '✓ Day complete (tap to undo)' : 'Mark day complete'}
    </button>
  );
}
