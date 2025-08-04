'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'

export default function AuthButtons() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <div className="p-4 bg-white rounded-lg shadow-md">Yükleniyor...</div>
  }

  if (session) {
    return (
      <div className="p-6 bg-white rounded-lg shadow-md flex items-center gap-4">
        {session.user?.image && (
          <Image
            src={session.user.image}
            alt={session.user.name || 'Profil Resmi'}
            width={56}
            height={56}
            className="rounded-full border-2 border-slate-200"
          />
        )}
        <div className="flex flex-col">
          <p className="font-semibold text-lg">{session.user?.name}</p>
          <p className="text-sm text-slate-500">{session.user?.email}</p>
        </div>
        <button
          onClick={() => signOut()}
          className="ml-auto bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Çıkış Yap
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => signIn('auth0')}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors shadow-md"
    >
      Giriş Yap
    </button>
  )
}