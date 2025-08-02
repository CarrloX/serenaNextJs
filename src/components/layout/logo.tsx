import Link from 'next/link';
import Image from 'next/image';
import styles from './logo.module.css';

interface LogoProps {
  showTitle?: boolean;
}

export function Logo({ showTitle = true }: LogoProps) {
  return (
    <Link href="/" className={styles.logoLink}>
      <Image
        src="/logo/logo.svg"
        alt="Logo Serena"
        width={32}
        height={61}
        className={styles.logoImage}
      />
      <span className={`${styles.logoText} ${showTitle ? '' : styles.hidden}`}>
        Serena
      </span>
    </Link>
  );
}
