'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import ChordDiagram from './ChordDiagram';
import { KEY_CHOICES, PATTERNS, VOICINGS, patternById, progressionChords, type Chord, type Voicing } from '@/lib/theory';
import { click, getCtx, note, strum } from '@/lib/audio';

interface Props {
  numerals: string[];
  keyPc: number;
  onKeyChange?: (pc: number) => void; // if given, key is controlled by the parent
  pattern?: string;
  bpm?: number;
  barsPerChord?: number;
  voicing?: Voicing;
  melody?: string[][]; // chord-melody line, one array of 8 slots per bar
  onVoicingChange?: (v: Voicing) => void; // if given, position is controlled by the parent
}
interface Ev { t: number; chord: number; bar: number; step: number; count?: number }

const GLYPH: Record<string, string> = { D: '↓', U: '↑', B: 'B', A: 'a', P: 'p', X: '×', '-': '·' };
const STRINGS = ['e', 'B', 'G', 'D', 'A', 'E'];
const COUNT = ['1', '&', '2', '&', '3', '&', '4', '&'];

export default function ProgressionPlayer(props: Props) {
  const [ownKey, setOwnKey] = useState(props.keyPc);
  const keyPc = props.onKeyChange ? props.keyPc : ownKey;
  const setKey = props.onKeyChange ?? setOwnKey;
  const [patternId, setPatternId] = useState(props.pattern ?? 'folk');
  const [bpm, setBpm] = useState(props.bpm ?? 70);
  const [bars, setBars] = useState(props.barsPerChord ?? 1);
  const [ownVoicing, setOwnVoicing] = useState<Voicing>(props.voicing ?? 'open');
  const voicing = props.onVoicingChange ? (props.voicing ?? 'open') : ownVoicing;
  const setVoicing = props.onVoicingChange ?? setOwnVoicing;
  const [metro, setMetro] = useState(true);
  const [sound, setSound] = useState(true);
  const [melodyOn, setMelodyOn] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState<{ chord: number; bar: number; step: number; count: number }>({ chord: -1, bar: -1, step: -1, count: 0 });

  const chords: Chord[] = useMemo(() => progressionChords(props.numerals, keyPc, voicing), [props.numerals, keyPc, voicing]);
  const pattern = patternById(patternId).steps;

  const melody = props.melody;
  const live = useRef({ chords, pattern: pattern as readonly string[], bpm, bars, metro, sound, melody, melodyOn });
  live.current = { chords, pattern, bpm, bars, metro, sound, melody, melodyOn };
  const run = useRef({ i: 0, next: 0, timer: 0, raf: 0, queue: [] as Ev[] });

  const schedule = () => {
    const c = getCtx(), r = run.current, L = live.current;
    while (r.next < c.currentTime + 0.15) {
      const dur = 60 / L.bpm / 2;
      if (r.i < 0) {
        if ((r.i + 8) % 2 === 0) click(r.next, r.i === -8);
        r.queue.push({ t: r.next, chord: -1, bar: -1, step: -1, count: Math.floor((r.i + 8) / 2) + 1 });
      } else {
        const per = 8 * L.bars, total = per * L.chords.length;
        const g = r.i % total, ci = Math.floor(g / per), si = g % 8;
        const sym = L.pattern[si];
        if (L.metro && si % 2 === 0) click(r.next, si === 0);
        if (L.sound && sym !== '-') strum(L.chords[ci].shape.frets, r.next, sym);
        const bar = Math.floor(g / 8);
        if (L.sound && L.melody && L.melodyOn) {
          const tok = L.melody[bar % L.melody.length]?.[si];
          if (tok && tok !== '-') { const [str, fr] = tok.split(':').map(Number); note(6 - str, fr, r.next, 0.24); }
        }
        r.queue.push({ t: r.next, chord: ci, bar, step: si });
      }
      r.i++; r.next += dur;
    }
  };
  const tick = () => {
    const c = getCtx(), r = run.current;
    let last: Ev | undefined;
    while (r.queue.length && r.queue[0].t <= c.currentTime) last = r.queue.shift();
    if (last) setPos({ chord: last.chord, bar: last.bar, step: last.step, count: last.count ?? 0 });
    r.raf = requestAnimationFrame(tick);
  };
  const start = () => {
    const c = getCtx(), r = run.current;
    r.i = -8; r.next = c.currentTime + 0.1; r.queue = [];
    r.timer = window.setInterval(schedule, 25);
    r.raf = requestAnimationFrame(tick);
    setPlaying(true);
  };
  const stop = () => {
    const r = run.current;
    clearInterval(r.timer); cancelAnimationFrame(r.raf); r.queue = [];
    setPlaying(false); setPos({ chord: -1, bar: -1, step: -1, count: 0 });
  };
  useEffect(() => () => { clearInterval(run.current.timer); cancelAnimationFrame(run.current.raf); }, []);
  useEffect(() => { if (playing) stop(); /* eslint-disable-next-line */ }, [props.numerals]);

  return (
    <section className="player card">
      <div className="chords">
        {chords.map((c, i) => <ChordDiagram key={i} chord={c} active={pos.chord === i} />)}
      </div>
      {props.melody && (
        <div className="tab" aria-label="Melody tab">
          <p className="tablabel">🎼 Melody (tab: top line = high e string, numbers = frets)</p>
          <div className="tabbars">
            {props.melody.map((bar, bi) => (
              <div key={bi} className={'tabbar' + (pos.bar >= 0 && pos.bar % props.melody!.length === bi ? ' cur' : '')}>
                {STRINGS.map((name, row) => (
                  <div key={name} className="trow">
                    <span className="sn">{name}</span>
                    {bar.map((tok, si) => {
                      const [str, fr] = tok === '-' ? [0, 0] : tok.split(':').map(Number);
                      const hit = tok !== '-' && str === row + 1;
                      return <span key={si} className={'tc' + (hit ? ' hit' : '') + (pos.bar % props.melody!.length === bi && pos.step === si ? ' now' : '')}>{hit ? fr : '–'}</span>;
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="muted vhint">{VOICINGS.find((v) => v.id === voicing)!.hint}</p>
      <div className="steps" aria-label="Strumming pattern">
        {pattern.map((s, i) => (
          <div key={i} className={'step' + (pos.step === i ? ' on' : '') + (s === '-' ? ' rest' : '')}>
            <span className="glyph">{GLYPH[s]}</span><span className="cnt">{COUNT[i]}</span>
          </div>
        ))}
      </div>
      <div className="bar">
        <button className={'btn big' + (playing ? ' stop' : '')} onClick={playing ? stop : start}>
          {playing ? '■ Stop' : '▶ Play along'}
        </button>
        {playing && pos.count > 0 && <span className="countin">Count-in {pos.count}</span>}
      </div>
      <div className="controls">
        <label>Key
          <select value={keyPc} disabled={!!props.melody} onChange={(e) => setKey(+e.target.value)}>
            {KEY_CHOICES.map((k) => <option key={k.pc} value={k.pc}>{k.label}</option>)}
          </select>
        </label>
        <label>Position on the neck
          <select value={voicing} disabled={!!props.melody} onChange={(e) => setVoicing(e.target.value as Voicing)}>
            {VOICINGS.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
          </select>
        </label>
        <label>Strum
          <select value={patternId} onChange={(e) => setPatternId(e.target.value)}>
            {PATTERNS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <label>Tempo {bpm} BPM
          <input type="range" min={40} max={160} value={bpm} onChange={(e) => setBpm(+e.target.value)} />
        </label>
        <label>Bars per chord
          <select value={bars} onChange={(e) => setBars(+e.target.value)}>
            {[1, 2, 4].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <label className="chk"><input type="checkbox" checked={metro} onChange={(e) => setMetro(e.target.checked)} /> Click</label>
        {props.melody && <label className="chk"><input type="checkbox" checked={melodyOn} onChange={(e) => setMelodyOn(e.target.checked)} /> Melody</label>}
        <label className="chk"><input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> Guitar sound</label>
      </div>
    </section>
  );
}
