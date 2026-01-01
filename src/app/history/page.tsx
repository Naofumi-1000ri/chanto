'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { loadHistory, deleteHistoryItem, clearHistory, ChantoHistoryItem } from '@/lib/historyStorage';
import styles from './page.module.css';

function formatDate(isoString: string): string {
  const date = new Date(isoString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}/${month}/${day} ${hours}:${minutes}`;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<ChantoHistoryItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
    setLoaded(true);
  }, []);

  const handleDelete = (recordId: string) => {
    deleteHistoryItem(recordId);
    setHistory(loadHistory());
  };

  const handleClearAll = () => {
    if (confirm('すべての履歴を削除しますか？')) {
      clearHistory();
      setHistory([]);
    }
  };

  if (!loaded) {
    return (
      <div className="container">
        <main className="main">読み込み中...</main>
      </div>
    );
  }

  return (
    <div className="container">
      <main className="main">
        <h1 className={styles.title}>保存した結果</h1>

        {history.length === 0 ? (
          <p className={styles.empty}>まだ保存がありません</p>
        ) : (
          <>
            <div className={styles.list}>
              {history.map((item) => (
                <div key={item.recordId} className={styles.card}>
                  <p className={styles.date}>{formatDate(item.createdAt)}</p>
                  <p className={styles.labelTitle}>{item.label.title}</p>
                  <div className={styles.actions}>
                    <Link href={`/history/${item.recordId}`} className={styles.openLink}>
                      開く
                    </Link>
                    <button
                      type="button"
                      className={styles.deleteButton}
                      onClick={() => handleDelete(item.recordId)}
                    >
                      削除
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className={styles.clearAll}
              onClick={handleClearAll}
            >
              全て削除
            </button>
          </>
        )}

        <Link href="/" className={styles.backLink}>
          トップに戻る
        </Link>
      </main>
    </div>
  );
}
