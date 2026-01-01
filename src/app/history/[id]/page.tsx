'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getHistoryItem, ChantoHistoryItem } from '@/lib/historyStorage';
import styles from './page.module.css';

export default function HistoryDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [item, setItem] = useState<ChantoHistoryItem | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const found = getHistoryItem(id);
    setItem(found);
    setLoaded(true);
  }, [id]);

  if (!loaded) {
    return (
      <div className="container">
        <main className="main">読み込み中...</main>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container">
        <main className="main">
          <p className={styles.notFound}>この記録は見つかりませんでした</p>
          <Link href="/history" className={styles.backLink}>
            一覧に戻る
          </Link>
        </main>
      </div>
    );
  }

  const { label } = item;

  return (
    <div className="container">
      <main className="main">
        <h1 className={styles.title}>{label.title}</h1>

        <div className={styles.description}>
          {label.description.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>罠</h2>
          <p className={styles.sectionText}>{label.trap}</p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>使い方</h2>
          <p className={styles.sectionText}>{label.usage}</p>
        </div>

        <Link href="/history" className={styles.backLink}>
          一覧に戻る
        </Link>
      </main>
    </div>
  );
}
