import type { Metadata } from 'next'
import Link from 'next/link'
import { getNewsPosts } from '@/lib/news'
import { ConfirmButton } from '@/components/admin/ConfirmButton'
import styles from '../../admin.module.css'
import { deleteNewsPostAction } from './actions'

export const metadata: Metadata = {
  title: 'ニュース管理',
}

export const dynamic = 'force-dynamic'

const dateFormatter = new Intl.DateTimeFormat('ja-JP', { dateStyle: 'medium' })

export default async function AdminNewsPage() {
  const posts = await getNewsPosts()

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>ニュース</h1>
        <Link href="/admin/news/new" className={styles.newButton}>
          + 新規追加
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className={styles.empty}>ニュースがまだありません。</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>日付</th>
              <th>タグ</th>
              <th>タイトル</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{dateFormatter.format(post.date)}</td>
                <td>{post.tag}</td>
                <td>{post.title}</td>
                <td>
                  <div className={styles.rowActions}>
                    <Link href={`/admin/news/${post.id}/edit`} className={styles.linkButton}>
                      編集
                    </Link>
                    <form action={deleteNewsPostAction.bind(null, post.id)}>
                      <ConfirmButton
                        className={styles.dangerButton}
                        confirmMessage={`「${post.title}」を削除しますか?`}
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
