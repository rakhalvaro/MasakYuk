import Image from 'next/image';
import styles from './Solutions.module.css';

const solutions = [
  {
    id: 1,
    image: '/images/solution_1.png?v=2',
    text: 'Rekomendasi masakan dengan bahan yang kamu punya.'
  },
  {
    id: 2,
    image: '/images/solution_2.png?v=2',
    text: 'Informasi nutrisi dan kalori di setiap resep masakan.'
  },
  {
    id: 3,
    image: '/images/solution_3.png?v=2',
    text: 'Meal Planner untuk mengatur menu masakan sehari-hari.'
  }
];

export default function Solutions() {
  return (
    <section className={styles.solutionsSection}>
      <div className={`container ${styles.container}`}>
        <h2 className={styles.heading}>MAKA KAMU DATANG KE TEMPAT YANG TEPAT</h2>
        <p className={styles.subheading}>MasakYuk akan menjawab permasalahanmu</p>
        
        <div className={styles.featuresContainer}>
          {solutions.map((solution) => (
            <div key={solution.id} className={styles.feature}>
              <div className={styles.iconWrapper}>
                <Image
                  src={solution.image}
                  alt={solution.text}
                  width={100}
                  height={100}
                  className={styles.icon}
                  unoptimized
                />
              </div>
              <p className={styles.featureText}>{solution.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
