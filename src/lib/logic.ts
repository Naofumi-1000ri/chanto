import { LabelId, labels } from '@/data/labels';

export interface Answers {
  q1: string[]; // 'A' | 'B' (multiple selection)
  q2: string[]; // Q2 answers (multiple selection)
}

// Q2の「整理・信頼」系選択肢
const trustOrganizeChoices = ['落ち着いている', '近寄りがたいが信頼できそう'];

export function selectLabel(answers: Answers): LabelId {
  const { q1, q2 } = answers;

  // Q1がA → Label C (early_acceptor)
  if (q1.includes('A')) {
    return 'early_acceptor';
  }

  // Q1がB → Label A (quiet_supporter)
  if (q1.includes('B')) {
    return 'quiet_supporter';
  }

  // Q2で「整理・信頼」系選択 → Label B (emergency_organizer)
  const hasTrustOrganize = q2.some((answer) =>
    trustOrganizeChoices.includes(answer)
  );
  if (hasTrustOrganize) {
    return 'emergency_organizer';
  }

  // 条件が競合した場合 → ランダム
  const labelIds = Object.keys(labels) as LabelId[];
  const randomIndex = Math.floor(Math.random() * labelIds.length);
  return labelIds[randomIndex];
}
