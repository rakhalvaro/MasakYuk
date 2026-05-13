import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <p>MasakYuk © 2023</p>
      </div>
    </footer>
  );
}
