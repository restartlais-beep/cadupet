'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Bell, Moon, Globe, HelpCircle, Shield, Trash2, LogOut, Info } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const router = useRouter();
  const { profile } = useApp();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('pt-BR');

  const handleClearData = () => {
    if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
      localStorage.clear();
      toast.success('Dados limpos com sucesso!');
      setTimeout(() => {
        router.push('/');
        window.location.reload();
      }, 1000);
    }
  };

  const handleLogout = () => {
    if (confirm('Deseja sair do aplicativo?')) {
      localStorage.removeItem('petcare-onboarded');
      toast.success('Até logo!');
      setTimeout(() => {
        router.push('/');
        window.location.reload();
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-gray-800 text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/home')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-bold">Configurações</h1>
            <p className="text-sm text-gray-300">
              Personalize sua experiência
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Account Info */}
        <Card className="p-6 bg-white shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">👤 Conta</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Nome</p>
              <p className="font-semibold text-gray-900">{profile?.tutor.name || 'Não informado'}</p>
            </div>
            {profile?.tutor.email && (
              <div>
                <p className="text-sm text-gray-600">E-mail</p>
                <p className="font-semibold text-gray-900">{profile.tutor.email}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-600">Pets cadastrados</p>
              <p className="font-semibold text-gray-900">{profile?.pets.length || 0}</p>
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6 bg-white shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-600" />
            Notificações
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label htmlFor="notifications" className="text-base font-medium">
                  Ativar notificações
                </Label>
                <p className="text-sm text-gray-600">
                  Receba lembretes de vacinas, consultas e medicações
                </p>
              </div>
              <Switch
                id="notifications"
                checked={notifications}
                onCheckedChange={(checked) => {
                  setNotifications(checked);
                  toast.success(checked ? 'Notificações ativadas' : 'Notificações desativadas');
                }}
              />
            </div>
          </div>
        </Card>

        {/* Appearance */}
        <Card className="p-6 bg-white shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Moon className="w-5 h-5 text-indigo-600" />
            Aparência
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label htmlFor="darkMode" className="text-base font-medium">
                  Modo escuro
                </Label>
                <p className="text-sm text-gray-600">
                  Ativar tema escuro (em breve)
                </p>
              </div>
              <Switch
                id="darkMode"
                checked={darkMode}
                onCheckedChange={(checked) => {
                  setDarkMode(checked);
                  toast.info('Modo escuro em breve!');
                }}
                disabled
              />
            </div>
          </div>
        </Card>

        {/* Language */}
        <Card className="p-6 bg-white shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Idioma
          </h3>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Idioma atual</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇧🇷</span>
              <span className="font-semibold text-gray-900">Português (Brasil)</span>
            </div>
            <p className="text-xs text-gray-500 italic">Outros idiomas em breve</p>
          </div>
        </Card>

        {/* Help & Support */}
        <Card className="p-6 bg-white shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-green-600" />
            Ajuda & Suporte
          </h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => toast.info('Central de ajuda em breve!')}
            >
              <Info className="w-4 h-4 mr-2" />
              Central de Ajuda
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => toast.info('Tutorial em breve!')}
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Tutorial do App
            </Button>
          </div>
        </Card>

        {/* Privacy */}
        <Card className="p-6 bg-white shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-orange-600" />
            Privacidade & Dados
          </h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => toast.info('Política de privacidade em breve!')}
            >
              <Shield className="w-4 h-4 mr-2" />
              Política de Privacidade
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleClearData}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar Todos os Dados
            </Button>
          </div>
        </Card>

        {/* About */}
        <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Sobre o App</h3>
          <p className="text-sm text-gray-700 mb-3">
            <strong>Cuidados Pet - Guia Inteligente</strong>
          </p>
          <p className="text-sm text-gray-600 mb-2">
            Versão 1.0.0
          </p>
          <p className="text-xs text-gray-500 italic">
            Seu assistente inteligente para cuidar do seu melhor amigo. 
            Este aplicativo não substitui consultas veterinárias.
          </p>
        </Card>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sair do Aplicativo
        </Button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 pb-4">
          Feito com ❤️ para tutores e seus pets
        </p>
      </div>
    </div>
  );
}
