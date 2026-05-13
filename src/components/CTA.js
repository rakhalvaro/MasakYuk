import Link from 'next/link';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.ctaSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.ctaBox}>
          <div className={styles.patternBackground}></div>
          <h2 className={styles.heading}>Mulai temukan menu sehatmu sekarang</h2>
          <Link href="/recipe" className={styles.ctaButton}>
            TRY NOW
          </Link>
        </div>
      </div>
    </section>
  );
}
