import type { Metadata } from 'next'
import { PluginForm } from '@/components/admin/PluginForm'
import styles from '../../../admin.module.css'
import { createPluginAction } from '../actions'

export const metadata: Metadata = {
  title: 'プラグインを追加',
}

export default function NewPluginPage() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>プラグインを追加</h1>
      </div>
      <PluginForm action={createPluginAction} />
    </div>
  )
}
