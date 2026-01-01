'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function InputPage() {
  const router = useRouter();
  const [birthdate, setBirthdate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/questions?birthdate=${encodeURIComponent(birthdate)}`);
  };

  return (
    <div className="container">
      <main className="main">
        <h1 className={styles.title}>生年月日を教えてください</h1>
        <p className={styles.note}>
          正確でなくても大丈夫です。
          <br />
          あとから変更できます。
        </p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
            className={styles.input}
            required
          />
          <button type="submit" className={styles.button}>
            進む
          </button>
        </form>
      </main>
    </div>
  );
}
