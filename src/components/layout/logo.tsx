import Link from 'next/link';
import Image from 'next/image';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-headline font-semibold">
      <Image
        src="/logo/logo.svg"
        alt="Logo Serena"
        width={32}
        height={61}
        style={{ width: 32, height: 'auto' }}
      />
      <span className="text-4xl" style={{ color: '#86728C' }}>Serena</span>
    </Link>
  );
}
