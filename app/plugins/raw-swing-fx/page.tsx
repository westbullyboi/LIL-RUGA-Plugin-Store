import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Raw Swing FX',
}

const SPECS = [
  { label: 'フォーマット', value: 'VST3 / AU' },
  { label: '対応OS', value: 'macOS 11+ / Windows 10+' },
  { label: 'レイテンシー', value: '135.1 ms' },
  { label: 'バージョン', value: '1.0.0(2026.07.24)' },
]

const FEATURES = [
  {
    title: 'スウィングエンジン',
    body: '16分グリッド基準のスウィング量を0–100で調整。ホストのBPMに自動追従するので、テンポチェンジのある曲でもそのまま使えます。',
  },
  {
    title: 'ターゲット検出',
    body: 'トランジェント解析でキック・スネア・パーカッションを自動分類。要素ごとに別々のタイミング処理をかけられます。',
  },
  {
    title: 'ヒューマナイズ',
    body: 'RE-SEEDボタンで揺らぎのパターンを再生成。何度でも引き直せるので、機械的にならないグルーヴが見つかるまで試せます。',
  },
]

export default function RawSwingFxPage() {
  return (
    <>
      <div className={styles.backLink}>
        <Link href="/">← プラグイン一覧</Link>
      </div>

      <section className={styles.overview}>
        <div>
          <Image
            src="/images/raw-swing-fx.png"
            alt="Raw Swing FX interface"
            width={1928}
            height={1282}
            className={styles.shot}
            priority
          />
          <p className={styles.shotCaption}>Raw Swing FX v1.0 の画面</p>
        </div>
        <div className={styles.info}>
          <div>
            <span className={styles.kicker}>エフェクト / グルーヴ</span>
            <h1 className={styles.title}>Raw Swing FX</h1>
          </div>
          <p className={styles.lead}>
            ドラムのグルーヴを解析し、スウィングとオフビートシフトをリアルタイムに適用します。KICK / SNARE / PERC / DRUM
            LOOP をターゲット別に制御できるので、ループ素材にも生ドラムにも使えます。
          </p>
          <div className={styles.priceRow}>
            <span className={styles.price}>$39</span>
            <span className={styles.priceNote}>買い切り・アップデート無償</span>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.buyButton}>
              購入する
            </button>
            <button type="button" className={styles.trialButton}>
              14日間無料で試す
            </button>
          </div>
          <dl className={styles.specs}>
            {SPECS.map((spec) => (
              <div key={spec.label} className={styles.specRow}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.features}>
        <h2 className={styles.featuresHeading}>できること</h2>
        <div className={styles.featureList}>
          {FEATURES.map((feature) => (
            <div key={feature.title}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureBody}>{feature.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
