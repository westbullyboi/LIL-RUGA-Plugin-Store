import type { Metadata } from 'next'
import { NewsPostForm } from '@/components/admin/NewsPostForm'
import styles from '../../../admin.module.css'
import { createNewsPostAction } from '../actions'

export const metadata: Metadata = {
  title: 'ニュースを追加',
}

export default function NewNewsPostPage() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>ニュースを追加</h1>
      </div>
      <NewsPostForm action={createNewsPostAction} />
    </div>
  )
}
