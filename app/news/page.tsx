import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'ニュース',
}

const POSTS = [
  {
    date: '2026年7月24日',
    tag: 'リリース',
    title: 'Raw Swing FX v1.0 を公開しました',
    body: 'ドラムグルーヴ解析エンジンを載せた新作エフェクトです。作っている曲のドラムが「固いな」と感じたら試してみてください。発売記念で7月末まで20%オフです。',
  },
  {
    date: '2026年7月10日',
    tag: 'アップデート',
    title: 'Glitch Unit v1.2',
    body: 'MIDIラーンを追加しました。Apple Silicon向けの最適化でCPU負荷が3割ほど下がっています。',
  },
  {
    date: '2026年6月28日',
    tag: 'アップデート',
    title: 'Tape Ghost v2.1',
    body: 'ヒスノイズの質感を作り直し、新プリセットを12個追加しました。',
  },
  {
    date: '2026年6月2日',
    tag: 'お知らせ',
    title: 'VST2版の配布を終了します',
    body: '今後の新規ダウンロードはVST3 / AUのみになります。すでにインストール済みのVST2版はそのまま使えます。',
  },
]

export default function NewsPage() {
  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>ニュース</h1>
      </section>

      <section className={styles.list}>
        {POSTS.map((post) => (
          <article key={post.title} className={styles.post}>
            <div className={styles.postMeta}>
              <span>{post.date}</span>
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
