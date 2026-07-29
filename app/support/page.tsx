import type { Metadata } from 'next'
import { getFaqs } from '@/lib/faqs'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'サポート',
}

export const dynamic = 'force-dynamic'

export default async function SupportPage() {
  const faqs = await getFaqs()

  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>サポート</h1>
        <p className={styles.subtitle}>インストール、ライセンス、トラブルシューティングについて。</p>
      </section>

      <section className={styles.layout}>
        <div>
          <h2 className={styles.faqHeading}>よくある質問</h2>
          {faqs.map((faq) => (
            <details key={faq.id} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{faq.question}</summary>
              <p className={styles.faqAnswer}>{faq.answer}</p>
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
