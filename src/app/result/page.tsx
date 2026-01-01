'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { labels } from '@/data/labels';
import { selectLabel } from '@/lib/logic';
import { saveHistoryItem } from '@/lib/historyStorage';
import styles from './page.module.css';

function ResultContent() {
  const searchParams = useSearchParams();
  const birthdate = searchParams.get('birthdate') || '';
  const q1 = searchParams.get('q1')?.split(',').filter(Boolean) || [];
  const q2 = searchParams.get('q2')?.split(',').filter(Boolean) || [];

  const labelId = selectLabel({ q1, q2 });
  const label = labels[labelId];

  const [saved, setSaved] = useState(false);
  const hasSaved = useRef(false);

  // 自動保存（初回表示時のみ）
  useEffect(() => {
    if (hasSaved.current) return;
    hasSaved.current = true;

    saveHistoryItem({
      label,
      answer: {
        birthDate: birthdate,
        q1,
        q2,
      },
    });
    setSaved(true);
  }, [label, birthdate, q1, q2]);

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

        {saved && <p className={styles.toast}>保存しました</p>}

        <Link href="/history" className={styles.historyLink}>
          保存した結果を見る
        </Link>
      </main>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="container"><main className="main">読み込み中...</main></div>}>
      <ResultContent />
    </Suspense>
  );
}
