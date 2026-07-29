'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './SiteHeader.module.css'

const NAV_ITEMS = [
  { href: '/', label: 'プラグイン' },
  { href: '/news', label: 'ニュース' },
  { href: '/support', label: 'サポート' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        LIL RUGA
      </Link>
      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? styles.navActive : styles.navLink}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
