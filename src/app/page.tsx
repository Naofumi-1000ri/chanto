import Button from '@/components/Button';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className="container">
      <main className="main">
        <h1 className={styles.mainCopy}>
          私は、ちゃんとしすぎてきた。
        </h1>
        <p className={styles.subCopy}>
          ちゃんとしすぎて、
          <br />
          いつも同じ役回りを
          <br />
          引き受けてきた人のための設計図
        </p>
        <div className={styles.cta}>
          <Button href="/input">少しだけ、見てみる</Button>
        </div>
      </main>
    </div>
  );
}
