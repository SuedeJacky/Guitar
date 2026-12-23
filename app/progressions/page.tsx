import ProgressionsClient from '@/components/ProgressionsClient';

export const metadata = { title: 'Progressions: GuitarWise' };
export default function Progressions() {
  return (
    <>
      <h1>Progressions in every fret form</h1>
      <p className="lead">Choose a progression and a key, then see and hear it in open, E-shape, A-shape, D-shape, mid-neck and high positions.</p>
      <ProgressionsClient />
    </>
  );
}
