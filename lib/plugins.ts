export type Category = 'SYNTH' | 'EFFECT' | 'DRUMS' | 'UTILITY'
export type CategoryFilter = 'ALL' | Category

export interface Plugin {
  slug: string
  name: string
  category: Category
  free: boolean
  price: number
  isNew?: boolean
  description: string
}

export const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  ALL: 'すべて',
  SYNTH: 'シンセ',
  EFFECT: 'エフェクト',
  DRUMS: 'ドラム',
  UTILITY: 'ユーティリティ',
}

export const plugins: Plugin[] = [
  {
    slug: 'raw-swing-fx',
    name: 'Raw Swing FX',
    category: 'EFFECT',
    free: false,
    price: 39,
    isNew: true,
    description: 'ドラムのグルーヴを解析して、スウィングとオフビートシフトをリアルタイムに適用。',
  },
  {
    slug: 'ruga-bass',
    name: 'Ruga Bass',
    category: 'SYNTH',
    free: false,
    price: 49,
    description: '808系サブベース専用シンセ。歪みとグライドを1ノブで。',
  },
  {
    slug: 'tape-ghost',
    name: 'Tape Ghost',
    category: 'EFFECT',
    free: true,
    price: 0,
    description: 'ローファイなテープサチュレーション。ウォブルとヒスの質感を自在に。',
  },
  {
    slug: 'drip-delay',
    name: 'Drip Delay',
    category: 'EFFECT',
    free: false,
    price: 29,
    description: 'ピッチシフト付きマルチタップディレイ。跳ねる残響。',
  },
  {
    slug: 'velvet-verb',
    name: 'Velvet Verb',
    category: 'EFFECT',
    free: false,
    price: 39,
    description: 'ダークで滑らかなアルゴリズミックリバーブ。ボーカル向け。',
  },
  {
    slug: 'slap-kit',
    name: 'Slap Kit',
    category: 'DRUMS',
    free: true,
    price: 0,
    description: '厳選120サンプルのドラムロンプラー。即戦力キット同梱。',
  },
  {
    slug: 'glitch-unit',
    name: 'Glitch Unit',
    category: 'UTILITY',
    free: false,
    price: 35,
    description: 'ビートリピート/ストッター系マルチFX。MIDI割り当て対応。',
  },
]
