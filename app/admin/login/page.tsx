import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import styles from '../admin.module.css'
import { login } from './actions'

export const metadata: Metadata = {
  title: '管理者ログイン',
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { error?: string }
}) {
  if (isAuthenticated()) {
    redirect('/admin')
  }

  const { error } = searchParams

  return (
    <div className={styles.loginShell}>
      <form action={login} className={styles.loginCard}>
        <h1 className={styles.loginTitle}>LIL RUGA Admin</h1>
        <div className={styles.field}>
          <label htmlFor="password">パスワード</label>
          <input id="password" name="password" type="password" required autoFocus />
        </div>
        {error && <p className={styles.error}>パスワードが違います。</p>}
        <button type="submit" className={styles.submitButton}>
          ログイン
        </button>
      </form>
    </div>
  )
}
