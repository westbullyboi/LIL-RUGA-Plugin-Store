import type { Metadata } from 'next'
import { getNewsPosts } from '@/lib/news'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'ニュース',
}

export const dynamic = 'force-dynamic'

const dateFormatter = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })

export default async function NewsPage() {
  const posts = await getNewsPosts()

  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>ニュース</h1>
      </section>

      <section className={styles.list}>
        {posts.map((post) => (
          <article key={post.id} className={styles.post}>
            <div className={styles.postMeta}>
              <span>{dateFormatter.format(post.date)}</span>
              <span className={post.tag === 'リリース' ? styles.postTagRelease : styles.postTagDefault}>
                {post.tag}
              </span>
            </div>
            <h2 className={styles.postTitle}>{post.title}</h2>
            <p className={styles.postBody}>{post.body}</p>
          </article>
        ))}
      </section>
    </>
  )
}
