import type { Metadata } from 'next'
import Link from 'next/link'
import { CATEGORY_LABELS, getPlugins } from '@/lib/plugins'
import { ConfirmButton } from '@/components/admin/ConfirmButton'
import styles from '../../admin.module.css'
import { deletePluginAction } from './actions'

export const metadata: Metadata = {
  title: 'プラグイン管理',
}

export const dynamic = 'force-dynamic'

export default async function AdminPluginsPage() {
  const plugins = await getPlugins()

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>プラグイン</h1>
        <Link href="/admin/plugins/new" className={styles.newButton}>
          + 新規追加
        </Link>
      </div>

      {plugins.length === 0 ? (
        <p className={styles.empty}>プラグインがまだありません。</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>名前</th>
              <th>カテゴリ</th>
              <th>価格</th>
              <th>NEW</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {plugins.map((plugin) => (
              <tr key={plugin.id}>
                <td>{plugin.name}</td>
                <td>{CATEGORY_LABELS[plugin.category]}</td>
                <td>{plugin.free ? '無料' : `$${plugin.price}`}</td>
                <td>{plugin.isNew ? 'NEW' : ''}</td>
                <td>
                  <div className={styles.rowActions}>
                    <Link href={`/admin/plugins/${plugin.id}/edit`} className={styles.linkButton}>
                      編集
                    </Link>
                    <form action={deletePluginAction.bind(null, plugin.id)}>
                      <ConfirmButton
                        className={styles.dangerButton}
                        confirmMessage={`${plugin.name} を削除しますか?`}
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
