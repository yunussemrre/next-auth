import AuthButtons from '@/components/AuthButtons'

export default function Home() {
  return (
    <main className="text-center">
      <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-slate-900">
        Next.js Kimlik Doğrulama
      </h1>
      <p className="text-lg text-slate-600 mb-8">Auth0 Entegrasyonu</p>
      <AuthButtons />
    </main>
  )
}