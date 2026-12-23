import ChordsClient from '@/components/ChordsClient';

export const metadata = { title: 'Chords: GuitarWise' };
export default function Chords() {
  return (
    <>
      <h1>Chord finder</h1>
      <p className="lead">Pick any chord and see it in every position on the neck: open, E-shape, A-shape and D-shape.</p>
      <ChordsClient />
    </>
  );
}
