import Link from 'next/link'
import type { Plugin } from '@prisma/client'
import styles from '@/app/admin/admin.module.css'

const CATEGORY_OPTIONS = [
  { value: 'SYNTH', label: 'シンセ' },
  { value: 'EFFECT', label: 'エフェクト' },
  { value: 'DRUMS', label: 'ドラム' },
  { value: 'UTILITY', label: 'ユーティリティ' },
]

export function PluginForm({
  defaultValues,
  action,
}: {
  defaultValues?: Plugin
  action: (formData: FormData) => void
}) {
  return (
    <form action={action} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="slug">スラッグ(URL用の識別子、英数字とハイフン)</label>
        <input
          id="slug"
          name="slug"
          type="text"
          defaultValue={defaultValues?.slug}
          pattern="[a-z0-9-]+"
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="name">名前</label>
        <input id="name" name="name" type="text" defaultValue={defaultValues?.name} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="category">カテゴリ</label>
        <select id="category" name="category" defaultValue={defaultValues?.category ?? 'EFFECT'}>
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className={`${styles.field} ${styles.checkboxField}`}>
        <input id="free" name="free" type="checkbox" defaultChecked={defaultValues?.free ?? false} />
        <label htmlFor="free">無料プラグイン</label>
      </div>
      <div className={styles.field}>
        <label htmlFor="price">価格(USD、無料の場合は0)</label>
        <input id="price" name="price" type="number" min={0} defaultValue={defaultValues?.price ?? 0} required />
      </div>
      <div className={`${styles.field} ${styles.checkboxField}`}>
        <input id="isNew" name="isNew" type="checkbox" defaultChecked={defaultValues?.isNew ?? false} />
        <label htmlFor="isNew">NEWバッジを表示</label>
      </div>
      <div className={styles.field}>
        <label htmlFor="description">説明文</label>
        <textarea id="description" name="description" defaultValue={defaultValues?.description} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="downloadUrl">ダウンロードURL(無料プラグイン用)</label>
        <input
          id="downloadUrl"
          name="downloadUrl"
          type="text"
          defaultValue={defaultValues?.downloadUrl ?? ''}
          placeholder="https://..."
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="purchaseUrl">購入URL(有料プラグイン用)</label>
        <input
          id="purchaseUrl"
          name="purchaseUrl"
          type="text"
          defaultValue={defaultValues?.purchaseUrl ?? ''}
          placeholder="https://..."
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="sortOrder">表示順(小さいほど上に表示)</label>
        <input id="sortOrder" name="sortOrder" type="number" defaultValue={defaultValues?.sortOrder ?? 0} required />
      </div>
      <div className={styles.formActions}>
        <button type="submit" className={styles.submitButton}>
          保存
        </button>
        <Link href="/admin/plugins" className={styles.cancelLink}>
          キャンセル
        </Link>
      </div>
    </form>
  )
}
