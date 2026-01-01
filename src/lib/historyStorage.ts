import { Label } from '@/data/labels';

const STORAGE_KEY = 'chanto_history_v1';
const MAX_ITEMS = 3;

export interface ChantoAnswer {
  birthDate: string;
  q1: string[];
  q2: string[];
}

export interface ChantoHistoryItem {
  recordId: string;
  createdAt: string;
  label: Label;
  answer: ChantoAnswer;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadHistory(): ChantoHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveHistoryItem(item: Omit<ChantoHistoryItem, 'recordId' | 'createdAt'>): ChantoHistoryItem {
  const history = loadHistory();

  const newItem: ChantoHistoryItem = {
    ...item,
    recordId: generateId(),
    createdAt: new Date().toISOString(),
  };

  // 先頭に追加
  history.unshift(newItem);

  // 最大3件に制限（FIFO: 古いものから削除）
  while (history.length > MAX_ITEMS) {
    history.pop();
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return newItem;
}

export function getHistoryItem(recordId: string): ChantoHistoryItem | null {
  const history = loadHistory();
  return history.find((item) => item.recordId === recordId) || null;
}

export function deleteHistoryItem(recordId: string): void {
  const history = loadHistory();
  const filtered = history.filter((item) => item.recordId !== recordId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}
