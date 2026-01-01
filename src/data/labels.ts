export type LabelId = 'quiet_supporter' | 'emergency_organizer' | 'early_acceptor';

export interface Label {
  id: LabelId;
  title: string;
  description: string[];
  trap: string;
  usage: string;
}

export const labels: Record<LabelId, Label> = {
  quiet_supporter: {
    id: 'quiet_supporter',
    title: '空気を優先して、黙ってしまう受け止め役',
    description: [
      'あなたは、場の空気が乱れそうなとき、自分の意見を引っ込めてしまう傾向があります。',
      'それは弱さではなく、関係を壊さないために身についた動き方です。',
    ],
    trap: '黙っているうちに、その場の責任まで背負ってしまいます。',
    usage: '話す前に、それはあなたの役割かを確認してください。',
  },
  emergency_organizer: {
    id: 'emergency_organizer',
    title: '普段は控えて、崩れそうになると前に出る整頓役',
    description: [
      'ふだんは意見を控えていますが、場が崩れそうになると前に出て整理し始めます。',
      'それは目立ちたいからではなく、進行を守るために身についた動き方です。',
    ],
    trap: '収拾役があなたの定位置になります。',
    usage: '前に出たとき、それが本当に必要かを一度止まって確認してください。',
  },
  early_acceptor: {
    id: 'early_acceptor',
    title: '予定がないとき、先に引き受けてしまう支え役',
    description: [
      '人手が足りない場面になると、自分の予定より先に引き受けてしまう傾向があります。',
      'それは暇だからではなく、場を回すために身についた動き方です。',
    ],
    trap: '「あなただから頼まれる」状態が固定されます。',
    usage: '返事をする前に、それが本当にあなたに向いた役割かを確認してください。',
  },
};
