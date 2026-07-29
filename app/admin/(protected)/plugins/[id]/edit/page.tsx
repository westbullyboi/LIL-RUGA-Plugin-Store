import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPluginById } from '@/lib/plugins'
import { PluginForm } from '@/components/admin/PluginForm'
import styles from '../../../../admin.module.css'
import { updatePluginAction } from '../../actions'

export const metadata: Metadata = {
  title: 'プラグインを編集',
}

export default async function EditPluginPage({ params }: { params: { id: string } }) {
  const plugin = await getPluginById(params.id)
  if (!plugin) notFound()

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>{plugin.name} を編集</h1>
      </div>
      <PluginForm defaultValues={plugin} action={updatePluginAction.bind(null, plugin.id)} />
    </div>
  )
}
