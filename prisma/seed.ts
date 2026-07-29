import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const plugins = [
  {
    slug: 'raw-swing-fx',
    name: 'Raw Swing FX',
    category: 'EFFECT' as const,
    free: false,
    price: 39,
    isNew: true,
    description: 'ドラムのグルーヴを解析して、スウィングとオフビートシフトをリアルタイムに適用。',
    sortOrder: 0,
  },
  {
    slug: 'ruga-bass',
    name: 'Ruga Bass',
    category: 'SYNTH' as const,
    free: false,
    price: 49,
    isNew: false,
    description: '808系サブベース専用シンセ。歪みとグライドを1ノブで。',
    sortOrder: 1,
  },
  {
    slug: 'tape-ghost',
    name: 'Tape Ghost',
    category: 'EFFECT' as const,
    free: true,
    price: 0,
    isNew: false,
    description: 'ローファイなテープサチュレーション。ウォブルとヒスの質感を自在に。',
    sortOrder: 2,
  },
  {
    slug: 'drip-delay',
    name: 'Drip Delay',
    category: 'EFFECT' as const,
    free: false,
    price: 29,
    isNew: false,
    description: 'ピッチシフト付きマルチタップディレイ。跳ねる残響。',
    sortOrder: 3,
  },
  {
    slug: 'velvet-verb',
    name: 'Velvet Verb',
    category: 'EFFECT' as const,
    free: false,
    price: 39,
    isNew: false,
    description: 'ダークで滑らかなアルゴリズミックリバーブ。ボーカル向け。',
    sortOrder: 4,
  },
  {
    slug: 'slap-kit',
    name: 'Slap Kit',
    category: 'DRUMS' as const,
    free: true,
    price: 0,
    isNew: false,
    description: '厳選120サンプルのドラムロンプラー。即戦力キット同梱。',
    sortOrder: 5,
  },
  {
    slug: 'glitch-unit',
    name: 'Glitch Unit',
    category: 'UTILITY' as const,
    free: false,
    price: 35,
    isNew: false,
    description: 'ビートリピート/ストッター系マルチFX。MIDI割り当て対応。',
    sortOrder: 6,
  },
]

const newsPosts = [
  {
    date: new Date('2026-07-24'),
    tag: 'リリース',
    title: 'Raw Swing FX v1.0 を公開しました',
    body: 'ドラムグルーヴ解析エンジンを載せた新作エフェクトです。作っている曲のドラムが「固いな」と感じたら試してみてください。発売記念で7月末まで20%オフです。',
  },
  {
    date: new Date('2026-07-10'),
    tag: 'アップデート',
    title: 'Glitch Unit v1.2',
    body: 'MIDIラーンを追加しました。Apple Silicon向けの最適化でCPU負荷が3割ほど下がっています。',
  },
  {
    date: new Date('2026-06-28'),
    tag: 'アップデート',
    title: 'Tape Ghost v2.1',
    body: 'ヒスノイズの質感を作り直し、新プリセットを12個追加しました。',
  },
  {
    date: new Date('2026-06-02'),
    tag: 'お知らせ',
    title: 'VST2版の配布を終了します',
    body: '今後の新規ダウンロードはVST3 / AUのみになります。すでにインストール済みのVST2版はそのまま使えます。',
  },
]

const faqs = [
  {
    question: '対応フォーマットは?',
    answer: 'すべてのプラグインはVST3とAU(macOS)に対応しています。AAXは今のところ対応予定はありません。',
    sortOrder: 0,
  },
  {
    question: 'ライセンスは何台まで使えますか?',
    answer: '1ライセンスで3台まで認証できます。マシンを入れ替えるときは、設定画面から認証を解除してください。',
    sortOrder: 1,
  },
  {
    question: '無料で試せますか?',
    answer: '有料プラグインはすべて14日間、機能制限なしで試せます。',
    sortOrder: 2,
  },
  {
    question: 'DAWにプラグインが表示されません',
    answer:
      'DAWのプラグインマネージャーで再スキャンしてください。macOSの場合、初回起動時に「セキュリティとプライバシー」で許可が必要なことがあります。',
    sortOrder: 3,
  },
  {
    question: '返金はできますか?',
    answer: '購入から14日以内であれば、理由を問わず全額返金します。メールでご連絡ください。',
    sortOrder: 4,
  },
]

async function main() {
  for (const plugin of plugins) {
    await prisma.plugin.upsert({
      where: { slug: plugin.slug },
      update: plugin,
      create: plugin,
    })
  }

  if ((await prisma.newsPost.count()) === 0) {
    await prisma.newsPost.createMany({ data: newsPosts })
  }

  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({ data: faqs })
  }

  console.log(`Seeded ${plugins.length} plugins, ${newsPosts.length} news posts, ${faqs.length} FAQs.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
