import Link from 'next/link'
import type { NewsPost } from '@prisma/client'
import styles from '@/app/admin/admin.module.css'

function toDateInputValue(date?: Date) {
  if (!date) return ''
  return date.toISOString().slice(0, 10)
}

export function NewsPostForm({
  defaultValues,
  action,
}: {
  defaultValues?: NewsPost
  action: (formData: FormData) => void
}) {
  return (
    <form action={action} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="date">日付</label>
        <input
          id="date"
          name="date"
          type="date"
          defaultValue={toDateInputValue(defaultValues?.date)}
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="tag">タグ(例: リリース / アップデート / お知らせ)</label>
        <input id="tag" name="tag" type="text" defaultValue={defaultValues?.tag} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="title">タイトル</label>
        <input id="title" name="title" type="text" defaultValue={defaultValues?.title} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="body">本文</label>
        <textarea id="body" name="body" defaultValue={defaultValues?.body} required />
      </div>
      <div className={styles.formActions}>
        <button type="submit" className={styles.submitButton}>
          保存
        </button>
        <Link href="/admin/news" className={styles.cancelLink}>
          キャンセル
        </Link>
      </div>
    </form>
  )
}
