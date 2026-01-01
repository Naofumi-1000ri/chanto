'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './page.module.css';

const q1Options = [
  { id: 'A', label: 'ちゃんとしていないと不安になる' },
  { id: 'B', label: '空気が壊れないか気になる' },
];

const q2Options = [
  { id: '落ち着いている', label: '落ち着いている／ちゃんとしている' },
  { id: '話しかけやすい', label: '話しかけやすい／聞き役' },
  { id: '近寄りがたいが信頼できそう', label: '近寄りがたいが信頼できそう' },
  { id: '明るい', label: '明るい／元気そう' },
  { id: '分からない', label: '分からない' },
];

function QuestionsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const birthdate = searchParams.get('birthdate') || '';

  const [q1Answers, setQ1Answers] = useState<string[]>([]);
  const [q2Answers, setQ2Answers] = useState<string[]>([]);

  const toggleQ1 = (id: string) => {
    setQ1Answers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleQ2 = (id: string) => {
    setQ2Answers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    const params = new URLSearchParams();
    params.set('birthdate', birthdate);
    params.set('q1', q1Answers.join(','));
    params.set('q2', q2Answers.join(','));
    router.push(`/result?${params.toString()}`);
  };

  return (
    <div className="container">
      <main className="main">
        <section className={styles.section}>
          <h2 className={styles.question}>Q1. あなたの内面について</h2>
          <p className={styles.hint}>複数選択可・スキップ可</p>
          <div className={styles.options}>
            {q1Options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`${styles.option} ${q1Answers.includes(option.id) ? styles.selected : ''}`}
                onClick={() => toggleQ1(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.question}>Q2. 周りからどう見られていると思いますか？</h2>
          <p className={styles.hint}>複数選択可・スキップ可</p>
          <div className={styles.options}>
            {q2Options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`${styles.option} ${q2Answers.includes(option.id) ? styles.selected : ''}`}
                onClick={() => toggleQ2(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        <button type="button" className={styles.submit} onClick={handleSubmit}>
          続ける
        </button>
      </main>
    </div>
  );
}

export default function QuestionsPage() {
  return (
    <Suspense fallback={<div className="container"><main className="main">読み込み中...</main></div>}>
      <QuestionsContent />
    </Suspense>
  );
}
