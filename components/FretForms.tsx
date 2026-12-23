import ChordDiagram from './ChordDiagram';
import { VOICINGS, progressionChords, type Voicing } from '@/lib/theory';

/** The same progression shown in every fret form, one row per form */
export default function FretForms({ numerals, keyPc, active, onPick }: {
  numerals: string[]; keyPc: number; active?: Voicing; onPick?: (v: Voicing) => void;
}) {
  return (
    <div className="forms">
      {VOICINGS.map((v) => {
        const chords = progressionChords(numerals, keyPc, v.id);
        const frets = chords.map((c) => c.shape.barre?.fret ?? Math.min(...c.shape.frets.filter((f) => f > 0), 99));
        return (
          <div key={v.id} className={'card form' + (active === v.id ? ' on' : '')}>
            <header>
              <div><b>{v.label}</b><span className="muted"> {v.hint}</span></div>
              {onPick && <button className="btn small" onClick={() => onPick(v.id)}>{active === v.id ? 'Selected' : '▶ Use this form'}</button>}
            </header>
            <p className="fretline">Position: {chords.map((c, i) => <span key={i}>{c.name} <i>{v.id === 'open' || frets[i] > 50 ? 'open' : 'fret ' + frets[i]}</i></span>)}</p>
            <div className="chords">{chords.map((c, i) => <ChordDiagram key={i} chord={c} />)}</div>
          </div>
        );
      })}
    </div>
  );
}
