'use client';

import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useApp } from '@/lib/app-context';
import { PawPrint, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const router = useRouter();
  const { user } = useApp();

  useEffect(() => {
    if (user) {
      router.push('/home');
    }
  }, [user, router]);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Imagem de fundo */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1920&h=1080&fit=crop&q=80"
          alt="Cão e gato amigos"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 w-full max-w-md">
        {/* Botão Voltar */}
        <Button
          onClick={() => router.push('/')}
          variant="ghost"
          className="mb-6 text-white hover:text-emerald-300 hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        {/* Card de Login */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-xl opacity-40"></div>
              <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-full shadow-lg">
                <PawPrint className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>

          {/* Título */}
          <h1 className="text-3xl font-bold text-white text-center mb-2">
            Bem-vindo de volta!
          </h1>
          <p className="text-gray-300 text-center mb-8">
            Entre no CaduPet para cuidar do seu pet
          </p>

          {/* Auth UI */}
          <Auth
            supabaseClient={supabase}
            view="sign_in"
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: '#059669',
                    brandAccent: '#0d9488',
                    inputBackground: 'rgba(255, 255, 255, 0.1)',
                    inputBorder: 'rgba(255, 255, 255, 0.2)',
                    inputBorderFocus: '#059669',
                    inputBorderHover: '#059669',
                    inputLabelText: '#ffffff',
                    inputPlaceholder: '#cccccc',
                    inputText: '#ffffff',
                  },
                  space: {
                    inputPadding: '12px',
                  },
                  borderWidths: {
                    buttonBorderWidth: '2px',
                    inputBorderWidth: '1px',
                  },
                  radii: {
                    borderRadiusButton: '8px',
                    buttonBorderRadius: '8px',
                    inputBorderRadius: '8px',
                  },
                },
              },
              className: {
                container: 'space-y-4',
                button: 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-xl hover:shadow-emerald-500/50 transition-all duration-300 text-lg py-6 font-semibold rounded-lg',
                input: 'bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-emerald-500 rounded-lg',
                label: 'text-white',
                message: 'text-red-300',
              },
            }}
            providers={[]}
            redirectTo={`${window.location.origin}/home`}
            onlyThirdPartyProviders={false}
            localization={{
              variables: {
                sign_in: {
                  email_label: 'Email',
                  password_label: 'Senha',
                  button_label: 'Entrar',
                  loading_button_label: 'Entrando...',
                  link_text: 'Não tem uma conta? Cadastre-se',
                  email_input_placeholder: 'seu@email.com',
                  password_input_placeholder: '••••••••',
                },
                sign_up: {
                  email_label: 'Email',
                  password_label: 'Senha',
                  button_label: 'Criar Conta',
                  loading_button_label: 'Criando conta...',
                  link_text: 'Já tem uma conta? Faça login',
                  email_input_placeholder: 'seu@email.com',
                  password_input_placeholder: '••••••••',
                },
              },
            }}
          />

          {/* Link para Cadastro */}
          <div className="text-center mt-6">
            <p className="text-gray-300">
              Não tem uma conta?{' '}
              <button
                onClick={() => router.push('/signup')}
                className="text-emerald-300 hover:text-emerald-200 font-semibold transition-colors"
              >
                Cadastre-se
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}