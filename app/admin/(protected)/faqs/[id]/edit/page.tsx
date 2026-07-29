import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getFaqById } from '@/lib/faqs'
import { FaqForm } from '@/components/admin/FaqForm'
import styles from '../../../../admin.module.css'
import { updateFaqAction } from '../../actions'

export const metadata: Metadata = {
  title: 'FAQを編集',
}

export default async function EditFaqPage({ params }: { params: { id: string } }) {
  const faq = await getFaqById(params.id)
  if (!faq) notFound()

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>FAQを編集</h1>
      </div>
      <FaqForm defaultValues={faq} action={updateFaqAction.bind(null, faq.id)} />
    </div>
  )
}
