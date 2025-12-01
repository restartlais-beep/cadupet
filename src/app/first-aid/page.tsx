'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, AlertTriangle, Heart, Droplet, Flame, Zap, Pill, Phone } from 'lucide-react';

interface EmergencyGuide {
  id: string;
  title: string;
  icon: any;
  color: string;
  symptoms: string[];
  whatToDo: string[];
  whatNotToDo: string[];
  whenToSeekVet: string;
  isEmergency: boolean;
}

export default function FirstAidPage() {
  const router = useRouter();
  const { currentPet } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const emergencyGuides: EmergencyGuide[] = [
    {
      id: 'choking',
      title: 'Engasgo',
      icon: AlertTriangle,
      color: 'from-red-500 to-rose-600',
      symptoms: [
        'Dificuldade para respirar',
        'Tosse intensa',
        'Patas no focinho',
        'Língua azulada',
        'Desespero',
      ],
      whatToDo: [
        '1. Mantenha a calma',
        '2. Abra a boca e verifique se vê o objeto',
        '3. Se visível, tente remover com cuidado (use pinça se possível)',
        '4. Para cães: Manobra de Heimlich - pressione abdômen abaixo das costelas',
        '5. Para gatos: Segure de cabeça para baixo e dê tapinhas nas costas',
        '6. Ligue para veterinário IMEDIATAMENTE',
      ],
      whatNotToDo: [
        'Não enfie a mão na garganta sem ver o objeto',
        'Não use força excessiva',
        'Não perca tempo - procure ajuda profissional',
      ],
      whenToSeekVet: 'IMEDIATAMENTE - É uma emergência!',
      isEmergency: true,
    },
    {
      id: 'poisoning',
      title: 'Envenenamento',
      icon: Pill,
      color: 'from-purple-500 to-pink-600',
      symptoms: [
        'Vômito súbito',
        'Diarreia',
        'Salivação excessiva',
        'Tremores',
        'Convulsões',
        'Fraqueza',
      ],
      whatToDo: [
        '1. Identifique a substância ingerida',
        '2. Ligue IMEDIATAMENTE para veterinário ou centro de controle de intoxicações',
        '3. NÃO induza vômito sem orientação',
        '4. Leve a embalagem do produto ao veterinário',
        '5. Mantenha o pet aquecido',
        '6. Anote horário da ingestão',
      ],
      whatNotToDo: [
        'Não induza vômito (pode piorar)',
        'Não dê leite (não neutraliza veneno)',
        'Não espere sintomas aparecerem',
        'Não perca tempo pesquisando na internet',
      ],
      whenToSeekVet: 'IMEDIATAMENTE - Cada minuto conta!',
      isEmergency: true,
    },
    {
      id: 'bleeding',
      title: 'Sangramento',
      icon: Droplet,
      color: 'from-red-600 to-rose-700',
      symptoms: [
        'Sangue visível',
        'Ferida aberta',
        'Sangramento nasal',
        'Sangue nas fezes/urina',
      ],
      whatToDo: [
        '1. Use luvas se possível',
        '2. Pressione o local com gaze limpa por 5-10 minutos',
        '3. Se sangramento intenso: aplique torniquete acima do ferimento',
        '4. Mantenha o pet calmo e deitado',
        '5. Não remova a gaze se encharcar - adicione mais por cima',
        '6. Procure veterinário imediatamente',
      ],
      whatNotToDo: [
        'Não use algodão (gruda na ferida)',
        'Não limpe feridas profundas',
        'Não aplique pomadas sem orientação',
      ],
      whenToSeekVet: 'Imediatamente se sangramento intenso ou não parar em 10 minutos',
      isEmergency: true,
    },
    {
      id: 'heatstroke',
      title: 'Insolação',
      icon: Flame,
      color: 'from-orange-500 to-red-600',
      symptoms: [
        'Respiração ofegante intensa',
        'Salivação excessiva',
        'Fraqueza',
        'Vômito',
        'Temperatura corporal elevada',
        'Gengivas vermelhas',
      ],
      whatToDo: [
        '1. Leve para local fresco e ventilado',
        '2. Ofereça água fresca (não gelada)',
        '3. Molhe com água morna (não gelada) - patas, barriga, axilas',
        '4. Use ventilador',
        '5. Coloque toalhas úmidas',
        '6. Procure veterinário URGENTE',
      ],
      whatNotToDo: [
        'Não use água gelada (choque térmico)',
        'Não force a beber',
        'Não deixe em local fechado',
      ],
      whenToSeekVet: 'URGENTE - Pode ser fatal!',
      isEmergency: true,
    },
    {
      id: 'seizure',
      title: 'Convulsão',
      icon: Zap,
      color: 'from-yellow-500 to-orange-600',
      symptoms: [
        'Tremores incontroláveis',
        'Perda de consciência',
        'Salivação',
        'Movimentos de pedalar',
        'Perda de controle de esfíncteres',
      ],
      whatToDo: [
        '1. Mantenha a calma',
        '2. Afaste objetos que possam machucar',
        '3. NÃO segure a língua',
        '4. Diminua luzes e ruídos',
        '5. Cronometre a duração',
        '6. Após convulsão: mantenha em local calmo',
        '7. Ligue para veterinário',
      ],
      whatNotToDo: [
        'Não coloque a mão na boca',
        'Não jogue água',
        'Não tente segurar o pet',
      ],
      whenToSeekVet: 'Imediatamente se durar mais de 5 minutos ou repetir',
      isEmergency: true,
    },
    {
      id: 'trauma',
      title: 'Trauma/Atropelamento',
      icon: Heart,
      color: 'from-red-700 to-rose-800',
      symptoms: [
        'Ferimentos visíveis',
        'Dificuldade para se mover',
        'Sangramento',
        'Respiração difícil',
        'Dor intensa',
      ],
      whatToDo: [
        '1. Avalie a cena - sua segurança primeiro',
        '2. Aproxime-se com cuidado (pet pode morder de dor)',
        '3. Imobilize se possível',
        '4. Use tábua/cobertor como maca',
        '5. Mantenha aquecido',
        '6. Transporte IMEDIATAMENTE ao veterinário',
      ],
      whatNotToDo: [
        'Não mova se suspeitar de fratura na coluna',
        'Não dê água ou comida',
        'Não tente tratar ferimentos graves',
      ],
      whenToSeekVet: 'IMEDIATAMENTE - Emergência máxima!',
      isEmergency: true,
    },
  ];

  const filteredGuides = emergencyGuides.filter(guide =>
    guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guide.symptoms.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const [selectedGuide, setSelectedGuide] = useState<EmergencyGuide | null>(null);

  if (selectedGuide) {
    const Icon = selectedGuide.icon;
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-rose-50">
        {/* Header */}
        <div className={`bg-gradient-to-r ${selectedGuide.color} text-white p-4 shadow-lg`}>
          <div className="max-w-7xl mx-auto flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedGuide(null)}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-xl font-bold flex items-center gap-2">
                <Icon className="w-5 h-5" />
                {selectedGuide.title}
              </h1>
              {selectedGuide.isEmergency && (
                <p className="text-sm text-red-100 font-semibold">
                  ⚠️ EMERGÊNCIA - Ação imediata necessária
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Content - Layout lado a lado */}
        <div className="max-w-7xl mx-auto p-4">
          {/* Emergency Call */}
          <Card className="p-4 bg-red-100 border-red-300 mb-4">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-red-600" />
              <div className="flex-1">
                <p className="font-bold text-red-900">Ligue para seu veterinário AGORA!</p>
                <p className="text-sm text-red-700">Ou procure clínica 24h mais próxima</p>
              </div>
            </div>
          </Card>

          {/* Grid Layout - 2 colunas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Coluna Esquerda */}
            <div className="space-y-4">
              {/* Symptoms */}
              <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3">🔍 Sintomas</h2>
                <ul className="space-y-2">
                  {selectedGuide.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span className="text-gray-700">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* What to Do */}
              <Card className="p-6 bg-green-50 border-green-200">
                <h2 className="text-lg font-bold text-green-900 mb-3">✅ O que fazer</h2>
                <ol className="space-y-3">
                  {selectedGuide.whatToDo.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 flex-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>

            {/* Coluna Direita */}
            <div className="space-y-4">
              {/* What NOT to Do */}
              <Card className="p-6 bg-red-50 border-red-200">
                <h2 className="text-lg font-bold text-red-900 mb-3">❌ O que NÃO fazer</h2>
                <ul className="space-y-2">
                  {selectedGuide.whatNotToDo.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">✗</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* When to Seek Vet */}
              <Card className="p-6 bg-orange-50 border-orange-200">
                <h2 className="text-lg font-bold text-orange-900 mb-2">🏥 Quando procurar veterinário</h2>
                <p className="text-gray-700 font-semibold">{selectedGuide.whenToSeekVet}</p>
              </Card>

              {/* Disclaimer */}
              <Card className="p-4 bg-yellow-50 border-yellow-200">
                <p className="text-sm text-yellow-900 text-center">
                  ⚠️ <strong>Importante:</strong> Estas são orientações gerais de primeiros socorros. 
                  Sempre procure um veterinário em situações de emergência. Este app não substitui atendimento profissional.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-rose-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-rose-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/home')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Primeiros Socorros
            </h1>
            <p className="text-sm text-red-100">
              Orientações para emergências
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-7xl mx-auto p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por sintoma ou emergência..."
            className="pl-10 bg-white shadow-lg"
          />
        </div>
      </div>

      {/* Emergency Alert */}
      <div className="max-w-7xl mx-auto px-4 mb-4">
        <Card className="p-4 bg-red-100 border-red-300">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-red-900 mb-1">⚠️ Em caso de emergência:</p>
              <p className="text-sm text-red-700">
                Ligue IMEDIATAMENTE para seu veterinário ou clínica 24h. 
                Use este guia apenas como orientação inicial enquanto busca ajuda profissional.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Guides Grid - 3 colunas em desktop */}
      <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGuides.map((guide, index) => {
          const Icon = guide.icon;
          return (
            <Card
              key={guide.id}
              className="p-6 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedGuide(guide)}
            >
              <div className="flex items-start gap-4">
                <div className={`bg-gradient-to-br ${guide.color} p-4 rounded-2xl shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {guide.symptoms.slice(0, 2).join(', ')}...
                  </p>
                  {guide.isEmergency && (
                    <span className="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
                      EMERGÊNCIA
                    </span>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="max-w-7xl mx-auto p-4">
        <p className="text-center text-xs text-gray-500 italic">
          * Este aplicativo não substitui consultas veterinárias. Em emergências, procure atendimento profissional imediatamente.
        </p>
      </div>
    </div>
  );
}
