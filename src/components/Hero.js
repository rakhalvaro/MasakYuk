import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackgroundShape}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.blobSvg}>
          <path d="M 35,0 C 45,50 70,95 100,100 L 100,0 Z" fill="var(--color-primary)" />
        </svg>
      </div>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <h1 className={styles.title}>Bingung mau<br />masak apa hari<br />ini?</h1>
          <p className={styles.subtitle}>
            Temukan rekomendasi menu sehat dari bahan yang kamu miliki, lengkap dengan informasi nutrisi dan meal plan praktis.
          </p>
          <button className={styles.ctaButton}>GET STARTED FOR FREE</button>
        </div>
        <div className={styles.imageContainer}>
          <Image
            src="/images/hero_food.png?v=2"
            alt="Healthy food plate"
            width={600}
            height={600}
            className={styles.heroImage}
            priority
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
