'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { PawPrint, Sparkles, MessageCircle, Heart, Calendar } from 'lucide-react';

export default function WelcomePage() {
  const { isOnboarded } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (isOnboarded) {
      router.push('/home');
    }
  }, [isOnboarded, router]);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Imagem de fundo - Cão e Gato amigos */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1920&h=1080&fit=crop&q=80" 
          alt="Cão e gato amigos"
          className="w-full h-full object-cover"
        />
        {/* Overlay escuro para melhorar legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-6xl w-full text-center space-y-8 px-4">
        {/* Logo/Ícone */}
        <div className="flex justify-center animate-in fade-in zoom-in duration-700">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-full shadow-2xl">
              <PawPrint className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>

        {/* Título */}
        <div className="space-y-3 animate-in fade-in slide-in-from-bottom duration-700 delay-200">
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-2xl">
            CaduPet
          </h1>
          <p className="text-2xl text-emerald-300 font-medium flex items-center justify-center gap-2 drop-shadow-lg">
            <Sparkles className="w-6 h-6" />
            Guia Inteligente para seu Melhor Amigo
          </p>
        </div>

        {/* Descrição */}
        <p className="text-white text-xl leading-relaxed max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-700 delay-300 drop-shadow-lg">
          Seu assistente inteligente completo para cuidar do seu pet com carinho e segurança. 
          Orientações personalizadas, primeiros socorros e suporte 24h.
        </p>

        {/* Cards de Benefícios - Lado a Lado */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom duration-700 delay-400">
          {/* Card 1 - Assistente IA */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/30 group">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full p-4 shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Assistente IA 24h</h3>
                <p className="text-gray-200">Tire dúvidas a qualquer momento</p>
              </div>
            </div>
          </div>

          {/* Card 2 - Primeiros Socorros */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-red-500/30 group">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-full p-4 shadow-lg group-hover:shadow-red-500/50 transition-all duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Primeiros Socorros</h3>
                <p className="text-gray-200">Orientações em emergências</p>
              </div>
            </div>
          </div>

          {/* Card 3 - Cuidados Personalizados */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-teal-500/30 group">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-full p-4 shadow-lg group-hover:shadow-teal-500/50 transition-all duration-300">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Cuidados Personalizados</h3>
                <p className="text-gray-200">Rotinas adaptadas ao seu pet</p>
              </div>
            </div>
          </div>
        </div>

        {/* Botões Login e Cadastrar */}
        <div className="animate-in fade-in slide-in-from-bottom duration-700 delay-500 max-w-md mx-auto space-y-4">
          <Button
            onClick={() => router.push('/login')}
            size="lg"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 text-xl py-7 hover:scale-105 font-semibold"
          >
            Login
          </Button>
          
          <Button
            onClick={() => router.push('/onboarding')}
            size="lg"
            variant="outline"
            className="w-full bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 text-white shadow-2xl hover:shadow-white/30 transition-all duration-300 text-xl py-7 hover:scale-105 font-semibold"
          >
            Cadastrar
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-sm text-gray-300 italic animate-in fade-in duration-700 delay-600 drop-shadow-lg">
          * Este aplicativo não substitui consultas veterinárias
        </p>
      </div>
    </div>
  );
}
