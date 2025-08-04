import './globals.css'
import SessionProviderWrapper from '@/components/SessionProviderWrapper'

export const metadata = {
  title: 'Next.js Auth App',
  description: 'Auth0 ile kimlik doğrulama',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">

      <body className="bg-slate-50 text-slate-800">
        <SessionProviderWrapper>

          <div className="min-h-screen flex flex-col items-center justify-center">
            {children}
          </div>
        </SessionProviderWrapper>
      </body>
    </html>
  )
}