import Link from 'next/link';
import { Leaf } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-headline font-semibold">
      <Leaf className="h-6 w-6 text-primary" />
      <span>Serena</span>
    </Link>
  );
}
