import Link from 'next/link'
import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import styles from '../admin.module.css'
import { logout } from './actions'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    redirect('/admin/login')
  }

  return (
    <div className={styles.shell}>
      <div className={styles.topbar}>
        <span className={styles.brand}>
          LIL RUGA <span>Admin</span>
        </span>
        <div className={styles.right}>
          <nav className={styles.nav}>
            <Link href="/admin" className={styles.navLink}>
              ダッシュボード
            </Link>
            <Link href="/admin/plugins" className={styles.navLink}>
              プラグイン
            </Link>
            <Link href="/admin/news" className={styles.navLink}>
              ニュース
            </Link>
            <Link href="/admin/faqs" className={styles.navLink}>
              FAQ
            </Link>
          </nav>
          <form action={logout} className={styles.logoutForm}>
            <button type="submit">ログアウト</button>
          </form>
        </div>
      </div>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
