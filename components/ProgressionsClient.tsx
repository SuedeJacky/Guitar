'use client';
import { useState } from 'react';
import ProgressionPlayer from './ProgressionPlayer';
import FretForms from './FretForms';
import { PROGRESSIONS } from '@/lib/progressions';
import { type Voicing } from '@/lib/theory';

export default function ProgressionsClient() {
  const [pi, setPi] = useState(0);
  const [keyPc, setKeyPc] = useState(PROGRESSIONS[0].key);
  const [voicing, setVoicing] = useState<Voicing>('open');
  const p = PROGRESSIONS[pi];
  return (
    <>
      <div className="songlist">
        {PROGRESSIONS.map((x, i) => (
          <button key={x.id} className={'song card' + (i === pi ? ' on' : '')} onClick={() => { setPi(i); setKeyPc(x.key); }}>
            <b>{x.name}</b><span>{x.blurb}</span>
          </button>
        ))}
      </div>
      <h2>{p.name}</h2>
      <ProgressionPlayer key={p.id} numerals={p.numerals} keyPc={keyPc} onKeyChange={setKeyPc}
        voicing={voicing} onVoicingChange={setVoicing} pattern={p.pattern} bpm={p.bpm} />
      <h2>Same progression, every fret form</h2>
      <p className="muted">Compare where each chord sits on the neck. Tap “Use this form” to play it.</p>
      <FretForms numerals={p.numerals} keyPc={keyPc} active={voicing} onPick={setVoicing} />
    </>
  );
}
