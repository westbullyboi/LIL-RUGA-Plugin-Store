import type { Metadata } from 'next'
import { FaqForm } from '@/components/admin/FaqForm'
import styles from '../../../admin.module.css'
import { createFaqAction } from '../actions'

export const metadata: Metadata = {
  title: 'FAQを追加',
}

export default function NewFaqPage() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>FAQを追加</h1>
      </div>
      <FaqForm action={createFaqAction} />
    </div>
  )
}
