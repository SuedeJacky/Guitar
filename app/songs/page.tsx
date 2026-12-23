import SongsClient from '@/components/SongsClient';
export const metadata = { title: 'Songs: GuitarWise' };
export default function Songs() {
  return (<><h1>Songs & singer companion</h1><p className="lead">Pick a song, change the key to suit the singer, and play along.</p><SongsClient /></>);
}
