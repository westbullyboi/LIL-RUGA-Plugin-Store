import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'サポート',
}

const FAQS = [
  {
    q: '対応フォーマットは?',
    a: 'すべてのプラグインはVST3とAU(macOS)に対応しています。AAXは今のところ対応予定はありません。',
  },
  {
    q: 'ライセンスは何台まで使えますか?',
    a: '1ライセンスで3台まで認証できます。マシンを入れ替えるときは、設定画面から認証を解除してください。',
  },
  {
    q: '無料で試せますか?',
    a: '有料プラグインはすべて14日間、機能制限なしで試せます。',
  },
  {
    q: 'DAWにプラグインが表示されません',
    a: 'DAWのプラグインマネージャーで再スキャンしてください。macOSの場合、初回起動時に「セキュリティとプライバシー」で許可が必要なことがあります。',
  },
  {
    q: '返金はできますか?',
    a: '購入から14日以内であれば、理由を問わず全額返金します。メールでご連絡ください。',
  },
]

export default function SupportPage() {
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>サポート</h1>
        <p className={styles.subtitle}>インストール、ライセンス、トラブルシューティングについて。</p>
      </section>

      <section className={styles.layout}>
        <div>
          <h2 className={styles.faqHeading}>よくある質問</h2>
          {FAQS.map((faq) => (
            <details key={faq.q} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{faq.q}</summary>
              <p className={styles.faqAnswer}>{faq.a}</p>
            </details>
          ))}
        </div>
        <div className={styles.side}>
          <div>
            <h2 className={styles.sideHeading}>インストール手順</h2>
            <ol className={styles.steps}>
              <li>購入後のメールからインストーラーをダウンロード</li>
              <li>DAWを終了してインストーラーを実行</li>
              <li>DAWを起動してプラグインを再スキャン</li>
            </ol>
          </div>
          <div>
            <h2 className={styles.sideHeading}>問い合わせ</h2>
            <p className={styles.contactBody}>解決しないときはメールをください。だいたい2営業日以内に返信しています。</p>
            <a href="mailto:support@lilruga.example" className={styles.contactEmail}>
              support@lilruga.example
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
