'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/', label: 'Plan', icon: '🎸' },
  { href: '/progressions/', label: 'Progressions', icon: '🔁' },
  { href: '/songs/', label: 'Songs', icon: '🎤' },
  { href: '/chords/', label: 'Chords', icon: '🖐' },
];
export default function Nav() {
  const path = usePathname();
  const active = (h: string) => (h === '/' ? path === '/' || path.startsWith('/day') : path.startsWith(h));
  return (
    <nav className="nav">
      <Link href="/" className="brand">GuitarWise</Link>
      <div className="links">
        {ITEMS.map((i) => (
          <Link key={i.href} href={i.href} className={active(i.href) ? 'on' : ''}>
            <span>{i.icon}</span> {i.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
