'use client'

import { useMemo, useState } from 'react'
import { CATEGORY_LABELS, type CategoryFilter, type Plugin } from '@/lib/plugins'
import styles from './PluginList.module.css'

const CATEGORIES = Object.keys(CATEGORY_LABELS) as CategoryFilter[]

export function PluginList({ plugins }: { plugins: Plugin[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('ALL')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return plugins.filter(
      (p) =>
        (category === 'ALL' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.includes(query.trim()))
    )
  }, [query, category, plugins])

  return (
    <section id="plugins" className={styles.section}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <h2 className={styles.heading}>プラグイン</h2>
          <div className={styles.categories}>
            {CATEGORIES.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setCategory(id)}
                className={id === category ? styles.categoryButtonActive : styles.categoryButton}
              >
                {CATEGORY_LABELS[id]}
              </button>
            ))}
          </div>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="検索"
          className={styles.search}
        />
      </div>

      {filtered.length > 0 ? (
        <div>
          {filtered.map((p) => (
            <div key={p.slug} className={styles.row}>
              <div>
                <div className={styles.rowInfo}>
                  <span className={styles.rowName}>{p.name}</span>
                  <span className={styles.rowCategory}>{CATEGORY_LABELS[p.category]}</span>
                  {p.isNew && <span className={styles.rowNew}>NEW</span>}
                </div>
                <p className={styles.rowDescription}>{p.description}</p>
              </div>
              <div className={styles.rowMeta}>
                <span className={styles.rowFormat}>VST3 · AU</span>
                <span className={styles.rowPrice}>{p.free ? '無料' : `$${p.price}`}</span>
                <button
                  type="button"
                  className={p.free ? styles.rowButtonFree : styles.rowButtonPaid}
                >
                  {p.free ? 'ダウンロード' : '購入する'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>「{query}」に一致するプラグインはありません。</p>
      )}
    </section>
  )
}
