import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import styles from '../admin.module.css'

export const metadata: Metadata = {
  title: '管理者ダッシュボード',
}

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const [pluginCount, newsCount, faqCount] = await Promise.all([
    prisma.plugin.count(),
    prisma.newsPost.count(),
    prisma.faq.count(),
  ])

  const cards = [
    { href: '/admin/plugins', label: 'プラグイン', count: pluginCount },
    { href: '/admin/news', label: 'ニュース', count: newsCount },
    { href: '/admin/faqs', label: 'FAQ', count: faqCount },
  ]

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>ダッシュボード</h1>
      </div>
      <div className={styles.cardGrid}>
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className={styles.card}>
            <p className={styles.cardTitle}>{card.label}</p>
            <p className={styles.cardCount}>{card.count}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
