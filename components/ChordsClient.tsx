'use client';
import { useState } from 'react';
import ChordDiagram from './ChordDiagram';
import { KEY_CHOICES, voicingsFor, type Quality } from '@/lib/theory';

const QUALITIES: { id: Quality; label: string }[] = [
  { id: 'maj', label: 'Major' }, { id: 'min', label: 'Minor' }, { id: '7', label: '7' },
  { id: 'm7', label: 'm7' }, { id: 'maj7', label: 'maj7' }, { id: 'sus4', label: 'sus4' }, { id: 'sus2', label: 'sus2' },
];
const FLAT = new Set([1, 3, 5, 8, 10]);

export default function ChordsClient() {
  const [root, setRoot] = useState(7);
  const [q, setQ] = useState<Quality>('maj');
  const list = voicingsFor(root, q, FLAT.has(root));
  return (
    <>
      <div className="tabs wrap">{KEY_CHOICES.map((k) => <button key={k.pc} className={k.pc === root ? 'on' : ''} onClick={() => setRoot(k.pc)}>{k.label}</button>)}</div>
      <div className="tabs wrap" style={{ marginTop: 8 }}>{QUALITIES.map((x) => <button key={x.id} className={x.id === q ? 'on' : ''} onClick={() => setQ(x.id)}>{x.label}</button>)}</div>
      <h2>{list[0]?.chord.name} · {list.length} positions</h2>
      <div className="voicings">
        {list.map((v) => (
          <div key={v.label} className="card vcard">
            <ChordDiagram chord={v.chord} />
            <span>{v.label}</span>
          </div>
        ))}
      </div>
      <p className="muted">Dots = fingers, × = don’t play, ○ = open string, a bar = barre with your index finger. “5fr” means the diagram starts at fret 5.
        Each shape is movable: slide it up and the chord name changes with the root note.</p>
    </>
  );
}
