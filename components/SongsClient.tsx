'use client';
import { useState } from 'react';
import ProgressionPlayer from './ProgressionPlayer';
import { SONGS } from '@/lib/songs';
import { capoOptions, keyLabel } from '@/lib/theory';

export default function SongsClient() {
  const [si, setSi] = useState(0);
  const [sec, setSec] = useState(0);
  const [keyPc, setKeyPc] = useState(SONGS[0].key);
  const song = SONGS[si];
  const section = song.sections[Math.min(sec, song.sections.length - 1)];
  const opts = capoOptions(keyPc);
  const best = opts.find((o) => o.easy);

  const pick = (i: number) => { setSi(i); setSec(0); setKeyPc(SONGS[i].key); };

  return (
    <>
      <div className="songlist">
        {SONGS.map((s, i) => (
          <button key={s.title} className={'song card' + (i === si ? ' on' : '')} onClick={() => pick(i)}>
            <b>{s.title}</b><span>{s.artist} · {s.level}</span>
          </button>
        ))}
      </div>

      <h2>{song.title} <small>{song.artist}</small></h2>
      {song.note && <p className="muted">{song.note}</p>}
      {song.sections.length > 1 && (
        <div className="tabs">
          {song.sections.map((s, i) => <button key={s.name} className={i === sec ? 'on' : ''} onClick={() => setSec(i)}>{s.name}</button>)}
        </div>
      )}
      <p className="numerals">{section.numerals.join('  –  ')}</p>
      <ProgressionPlayer key={song.title + section.name} numerals={section.numerals} keyPc={keyPc} onKeyChange={setKeyPc}
        pattern={song.pattern} bpm={song.bpm} />

      <section className="card helper">
        <h3>🎤 Singer & capo helper</h3>
        <p>Sing the song and pick the key where your highest note feels comfortable (key picker above). Then choose a capo spot so you can play easy open chords.</p>
        <p className="big-answer">
          Sounding key: <b>{keyLabel(keyPc)}</b>{best ? <> → capo <b>{best.capo || 'off'}</b> and play <b>{best.shapeKey}</b> shapes</> : null}
        </p>
        <table>
          <thead><tr><th>Capo</th><th>Play shapes in</th><th></th></tr></thead>
          <tbody>
            {opts.map((o) => (
              <tr key={o.capo} className={o.easy ? 'easy' : ''}>
                <td>{o.capo === 0 ? 'No capo' : 'Fret ' + o.capo}</td><td>{o.shapeKey}</td><td>{o.easy ? '★ easy open chords' : 'harder (barre)'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="muted">Progressions only, simplified for practice. Check an official chart for the full arrangement and lyrics.</p>
    </>
  );
}
