import styles from '../app.module.css'
import Link from 'next/link'

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.main}>
      <nav style={{ marginBottom: '2rem' }}>
        <Link href="/" style={{ marginRight: '1rem' }}>Home</Link>
        <span style={{ fontWeight: 'bold' }}>Products</span>
      </nav>
      {children}
    </div>
  )
}