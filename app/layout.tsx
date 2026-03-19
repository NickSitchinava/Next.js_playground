import './globals.css'
import styles from './app.module.css'

export const metadata = {
  title: 'Products Catalog',
  description: 'A simple products catalog app with Next.js'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className={styles.main}>{children}</main>
      </body>
    </html>
  )
}