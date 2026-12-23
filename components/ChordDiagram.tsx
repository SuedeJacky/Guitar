import type { Chord } from '@/lib/theory';

export default function ChordDiagram({ chord, active }: { chord: Chord; active?: boolean }) {
  const { frets, barre } = chord.shape;
  const pressed = frets.filter((f) => f > 0);
  const max = Math.max(0, ...pressed), min = pressed.length ? Math.min(...pressed) : 1;
  const base = max > 4 ? min : 1;
  const X0 = 14, DX = 13, Y0 = 26, DY = 15;
  return (
    <figure className={'chord' + (active ? ' active' : '')}>
      <figcaption>{chord.name}</figcaption>
      <svg viewBox="0 0 92 104" role="img" aria-label={`${chord.name} chord diagram`}>
        {base > 1 && <text x="0" y={Y0 + 11} fontSize="9" fill="currentColor">{base}fr</text>}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={'f' + i} x1={X0 + 8} x2={X0 + 8 + DX * 5} y1={Y0 + i * DY} y2={Y0 + i * DY}
            stroke="currentColor" strokeWidth={i === 0 && base === 1 ? 4 : 1} opacity={i === 0 ? 1 : 0.5} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <line key={'s' + s} x1={X0 + 8 + s * DX} x2={X0 + 8 + s * DX} y1={Y0} y2={Y0 + DY * 4} stroke="currentColor" strokeWidth={1} opacity={0.6} />
        ))}
        {barre && barre.fret >= base && (
          <rect x={X0 + 8 + barre.from * DX - 5} y={Y0 + (barre.fret - base) * DY + DY / 2 - 5} width={(5 - barre.from) * DX + 10} height={10} rx={5} fill="var(--accent)" />
        )}
        {frets.map((f, s) => {
          const x = X0 + 8 + s * DX;
          if (f < 0) return <text key={s} x={x} y={Y0 - 8} fontSize="10" textAnchor="middle" fill="currentColor" opacity={0.7}>×</text>;
          if (f === 0) return <circle key={s} cx={x} cy={Y0 - 11} r={3.2} fill="none" stroke="currentColor" strokeWidth={1} opacity={0.8} />;
          if (barre && f === barre.fret && s >= barre.from && s === barre.from) return null;
          return <circle key={s} cx={x} cy={Y0 + (f - base) * DY + DY / 2} r={5} fill="var(--accent)" />;
        })}
      </svg>
    </figure>
  );
}
