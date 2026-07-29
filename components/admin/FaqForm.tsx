import Link from 'next/link'
import type { Faq } from '@prisma/client'
import styles from '@/app/admin/admin.module.css'

export function FaqForm({
  defaultValues,
  action,
}: {
  defaultValues?: Faq
  action: (formData: FormData) => void
}) {
  return (
    <form action={action} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="question">質問</label>
        <input id="question" name="question" type="text" defaultValue={defaultValues?.question} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="answer">回答</label>
        <textarea id="answer" name="answer" defaultValue={defaultValues?.answer} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="sortOrder">表示順(小さいほど上に表示)</label>
        <input id="sortOrder" name="sortOrder" type="number" defaultValue={defaultValues?.sortOrder ?? 0} required />
      </div>
      <div className={styles.formActions}>
        <button type="submit" className={styles.submitButton}>
          保存
        </button>
        <Link href="/admin/faqs" className={styles.cancelLink}>
          キャンセル
        </Link>
      </div>
    </form>
  )
}
