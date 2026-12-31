import Link from 'next/link';
import { NOT_FOUND } from '@/lib/content';

export default function NotFound() {
  return (
    <main className="lost">
      <h1>{NOT_FOUND.title}</h1>
      <p>{NOT_FOUND.text}</p>
      <Link className="button" href="/">{NOT_FOUND.link}</Link>
    </main>
  );
}
