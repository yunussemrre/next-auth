import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link"; 

export default async function Dashboard() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/');
    }

    return (
        <main className="text-center p-8 bg-white rounded-lg shadow-xl">
            <h1 className="text-3xl font-bold text-green-600">
                ✨ Burası Korumalı Dashboard ✨
            </h1>
            <p className="mt-4 text-slate-700">
                Bu sayfayı sadece giriş yapmış kullanıcılar görebilir.
            </p>
            <p className="mt-2 text-lg font-medium">
                Hoş geldin, {session.user?.name || session.user?.email}!
            </p>
            <Link href="/" className="mt-6 inline-block bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-2 px-4 rounded-lg transition-colors">
                Ana Sayfaya Dön
            </Link>
        </main>
    );
}