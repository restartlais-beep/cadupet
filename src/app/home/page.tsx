'use client';

import { useApp } from '@/lib/app-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { user, logout } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Bem-vindo, {user.email}!
          </h1>
          <p className="text-gray-600 mb-8">
            Você está logado no CaduPet. Aqui você pode gerenciar seus pets.
          </p>
          <Button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            Sair
          </Button>
        </div>
      </div>
    </div>
  );
}