import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getNewsPostById } from '@/lib/news'
import { NewsPostForm } from '@/components/admin/NewsPostForm'
import styles from '../../../../admin.module.css'
import { updateNewsPostAction } from '../../actions'

export const metadata: Metadata = {
  title: 'ニュースを編集',
}

export default async function EditNewsPostPage({ params }: { params: { id: string } }) {
  const post = await getNewsPostById(params.id)
  if (!post) notFound()

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>ニュースを編集</h1>
      </div>
      <NewsPostForm defaultValues={post} action={updateNewsPostAction.bind(null, post.id)} />
    </div>
  )
}
