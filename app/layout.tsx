import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Next.js Cursor AI 샘플',
  description: 'Next.js와 Cursor AI를 활용한 샘플 프로젝트',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="font-sans">
        <header className="bg-blue-600 text-white p-4">
          <h1 className="text-2xl font-bold">Next.js Cursor AI 샘플</h1>
        </header>
        <main className="max-w-6xl mx-auto p-4">
          {children}
        </main>
        <footer className="bg-gray-800 text-white p-4 mt-8">
          <p className="text-center">© 2024 Next.js Cursor AI 샘플 프로젝트</p>
        </footer>
      </body>
    </html>
  )
}
