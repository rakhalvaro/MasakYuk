import Image from 'next/image';
import styles from './Problems.module.css';

const problems = [
  {
    id: 1,
    image: '/images/confused_person.png?v=2',
    text: 'Bingung memilih menu sehat?'
  },
  {
    id: 2,
    image: '/images/calorie_meter.png?v=2',
    text: 'Tidak mengetahui nutrisi masakan?'
  },
  {
    id: 3,
    image: '/images/inconsistent_stairs.png?v=2',
    text: 'Kurang konsisten mengatur menu masakan?'
  }
];

export default function Problems() {
  return (
    <section className={styles.problemsSection}>
      <div className={`container ${styles.container}`}>
        <h2 className={styles.heading}>APAKAH ANDA PERNAH MENGALAMI HAL-HAL BERIKUT?</h2>
        <div className={styles.cardsContainer}>
          {problems.map((problem) => (
            <div key={problem.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={problem.image}
                  alt={problem.text}
                  width={200}
                  height={200}
                  className={styles.cardImage}
                  unoptimized
                />
              </div>
              <div className={styles.cardTextWrapper}>
                <p className={styles.cardText}>{problem.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
