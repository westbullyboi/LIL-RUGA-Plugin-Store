import type { Metadata } from 'next'
import Link from 'next/link'
import { getFaqs } from '@/lib/faqs'
import { ConfirmButton } from '@/components/admin/ConfirmButton'
import styles from '../../admin.module.css'
import { deleteFaqAction } from './actions'

export const metadata: Metadata = {
  title: 'FAQ管理',
}

export const dynamic = 'force-dynamic'

export default async function AdminFaqsPage() {
  const faqs = await getFaqs()

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>FAQ</h1>
        <Link href="/admin/faqs/new" className={styles.newButton}>
          + 新規追加
        </Link>
      </div>

      {faqs.length === 0 ? (
        <p className={styles.empty}>FAQがまだありません。</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>質問</th>
              <th>表示順</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((faq) => (
              <tr key={faq.id}>
                <td>{faq.question}</td>
                <td>{faq.sortOrder}</td>
                <td>
                  <div className={styles.rowActions}>
                    <Link href={`/admin/faqs/${faq.id}/edit`} className={styles.linkButton}>
                      編集
                    </Link>
                    <form action={deleteFaqAction.bind(null, faq.id)}>
                      <ConfirmButton
                        className={styles.dangerButton}
                        confirmMessage={`「${faq.question}」を削除しますか?`}
                      >
                        削除
                      </ConfirmButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
