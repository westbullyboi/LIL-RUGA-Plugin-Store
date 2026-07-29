import styles from './SiteFooter.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>© 2026 LIL RUGA</span>
        <span>VST is a trademark of Steinberg Media Technologies GmbH</span>
      </div>
    </footer>
  )
}
