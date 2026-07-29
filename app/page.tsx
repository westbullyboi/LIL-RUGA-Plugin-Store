import Image from 'next/image'
import Link from 'next/link'
import { PluginList } from '@/components/PluginList'
import { getPlugins } from '@/lib/plugins'
import styles from './page.module.css'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const plugins = await getPlugins()

  return (
    <>
      <section className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>
            ビートのための、
            <br />
            無骨な道具。
          </h1>
          <p className={styles.heroLead}>
            LIL RUGAが自分の制作で使うために作ったプラグインを、そのまま公開しています。無料のものから試してみてください。
          </p>
          <p className={styles.heroSub}>Plugins for beatmakers. VST3 / AU — macOS &amp; Windows.</p>
          <div className={styles.heroActions}>
            <Link href="/plugins/raw-swing-fx" className={styles.heroPrimary}>
              新作 Raw Swing FX を見る
            </Link>
            <a href="#plugins" className={styles.heroSecondary}>
              一覧へ
            </a>
          </div>
        </div>
        <Link href="/plugins/raw-swing-fx" className={styles.heroImageLink}>
          <Image
            src="/images/raw-swing-fx.png"
            alt="Raw Swing FX"
            width={1928}
            height={1282}
            className={styles.heroImage}
            priority
          />
          <span className={styles.heroCaption}>Raw Swing FX — 2026.07.24 リリース</span>
        </Link>
      </section>

      <PluginList plugins={plugins} />
    </>
  )
}
