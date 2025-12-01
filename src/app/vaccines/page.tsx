'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Calendar, Syringe, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Vaccine {
  id: string;
  name: string;
  description: string;
  ageGroup: string;
  frequency: string;
  nextDue?: Date;
  status: 'done' | 'pending' | 'overdue';
}

export default function VaccinesPage() {
  const router = useRouter();
  const { currentPet } = useApp();

  const getDogVaccines = (): Vaccine[] => [
    {
      id: 'v8-v10-1',
      name: 'V8 ou V10 - 1ª dose',
      description: 'Proteção contra cinomose, parvovirose, hepatite, leptospirose, etc.',
      ageGroup: '6-8 semanas',
      frequency: 'Dose única',
      status: 'done',
    },
    {
      id: 'v8-v10-2',
      name: 'V8 ou V10 - 2ª dose',
      description: 'Reforço da primeira dose',
      ageGroup: '9-12 semanas',
      frequency: 'Dose única',
      status: 'done',
    },
    {
      id: 'v8-v10-3',
      name: 'V8 ou V10 - 3ª dose',
      description: 'Reforço final do protocolo inicial',
      ageGroup: '12-16 semanas',
      frequency: 'Dose única',
      status: 'pending',
    },
    {
      id: 'rabies',
      name: 'Antirrábica',
      description: 'Proteção contra raiva (obrigatória por lei)',
      ageGroup: 'A partir de 16 semanas',
      frequency: 'Anual',
      status: 'pending',
    },
    {
      id: 'v8-v10-annual',
      name: 'V8 ou V10 - Reforço anual',
      description: 'Reforço anual para manter imunização',
      ageGroup: 'Adultos',
      frequency: 'Anual',
      status: 'pending',
    },
    {
      id: 'kennel-cough',
      name: 'Gripe Canina (Tosse dos Canis)',
      description: 'Recomendada para cães que frequentam creches, hotéis ou parques',
      ageGroup: 'Opcional',
      frequency: 'Anual',
      status: 'pending',
    },
    {
      id: 'giardia',
      name: 'Giardíase',
      description: 'Proteção contra giárdia (parasita intestinal)',
      ageGroup: 'Opcional',
      frequency: 'Anual',
      status: 'pending',
    },
  ];

  const getCatVaccines = (): Vaccine[] => [
    {
      id: 'v3-1',
      name: 'V3 (Tríplice Felina) - 1ª dose',
      description: 'Proteção contra rinotraqueíte, calicivirose e panleucopenia',
      ageGroup: '6-8 semanas',
      frequency: 'Dose única',
      status: 'done',
    },
    {
      id: 'v3-2',
      name: 'V3 (Tríplice Felina) - 2ª dose',
      description: 'Reforço da primeira dose',
      ageGroup: '9-12 semanas',
      frequency: 'Dose única',
      status: 'done',
    },
    {
      id: 'v3-3',
      name: 'V3 (Tríplice Felina) - 3ª dose',
      description: 'Reforço final do protocolo inicial',
      ageGroup: '12-16 semanas',
      frequency: 'Dose única',
      status: 'pending',
    },
    {
      id: 'rabies-cat',
      name: 'Antirrábica',
      description: 'Proteção contra raiva (obrigatória por lei)',
      ageGroup: 'A partir de 16 semanas',
      frequency: 'Anual',
      status: 'pending',
    },
    {
      id: 'v4-v5',
      name: 'V4 ou V5 (Quádrupla/Quíntupla)',
      description: 'Inclui proteção contra leucemia felina (FeLV) e/ou clamidiose',
      ageGroup: 'Opcional',
      frequency: 'Anual',
      status: 'pending',
    },
    {
      id: 'v3-annual',
      name: 'V3 - Reforço anual',
      description: 'Reforço anual para manter imunização',
      ageGroup: 'Adultos',
      frequency: 'Anual',
      status: 'pending',
    },
  ];

  const getDeworming = () => [
    {
      id: 'deworming-puppy',
      name: 'Vermífugo - Filhotes',
      description: 'A cada 15 dias até 3 meses, depois mensal até 6 meses',
      frequency: 'Quinzenal/Mensal',
      weight: 'Dose conforme peso',
    },
    {
      id: 'deworming-adult',
      name: 'Vermífugo - Adultos',
      description: 'Manutenção da saúde intestinal',
      frequency: 'A cada 3-6 meses',
      weight: 'Dose conforme peso',
    },
  ];

  const vaccines = currentPet?.species === 'dog' ? getDogVaccines() : getCatVaccines();
  const deworming = getDeworming();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'done':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'bg-green-50 border-green-200';
      case 'pending':
        return 'bg-yellow-50 border-yellow-200';
      case 'overdue':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-4 shadow-lg">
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
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Syringe className="w-5 h-5" />
              Vacinas e Vermífugos
            </h1>
            <p className="text-sm text-purple-100">
              {currentPet ? `Calendário de ${currentPet.name}` : 'Calendário de vacinação'}
            </p>
          </div>
        </div>
      </div>

      {/* Pet Info */}
      {currentPet && (
        <div className="max-w-4xl mx-auto p-4">
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-purple-600" />
              <div>
                <p className="font-semibold text-gray-900">
                  Calendário personalizado para {currentPet.name}
                </p>
                <p className="text-sm text-gray-600">
                  {currentPet.species === 'dog' ? 'Cão' : 'Gato'} • {currentPet.breed}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Vaccines Section */}
      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Syringe className="w-6 h-6 text-purple-600" />
            Vacinas
          </h2>
          <div className="space-y-3">
            {vaccines.map((vaccine, index) => (
              <Card
                key={vaccine.id}
                className={`p-5 ${getStatusColor(vaccine.status)} animate-in fade-in slide-in-from-bottom`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">{getStatusIcon(vaccine.status)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{vaccine.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        vaccine.status === 'done' ? 'bg-green-200 text-green-800' :
                        vaccine.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                        'bg-red-200 text-red-800'
                      }`}>
                        {vaccine.status === 'done' ? '✓ Aplicada' :
                         vaccine.status === 'pending' ? '⏳ Pendente' :
                         '⚠️ Atrasada'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{vaccine.description}</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-2 py-1 bg-white rounded-full text-gray-700 font-medium">
                        📅 {vaccine.ageGroup}
                      </span>
                      <span className="px-2 py-1 bg-white rounded-full text-gray-700 font-medium">
                        🔄 {vaccine.frequency}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Deworming Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            💊 Vermífugos
          </h2>
          <div className="space-y-3">
            {deworming.map((item, index) => (
              <Card
                key={item.id}
                className="p-5 bg-blue-50 border-blue-200 animate-in fade-in slide-in-from-bottom"
                style={{ animationDelay: `${(vaccines.length + index) * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <span className="text-2xl">💊</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-700 mb-2">{item.description}</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-2 py-1 bg-white rounded-full text-gray-700 font-medium">
                        🔄 {item.frequency}
                      </span>
                      <span className="px-2 py-1 bg-white rounded-full text-gray-700 font-medium">
                        ⚖️ {item.weight}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Weight-based Dosage Guide */}
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">📊 Guia de Dosagem por Peso</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>• <strong>Até 5kg:</strong> Consulte veterinário para dose exata</p>
            <p>• <strong>5-10kg:</strong> Dose padrão conforme bula do vermífugo</p>
            <p>• <strong>10-20kg:</strong> Dose intermediária</p>
            <p>• <strong>Acima de 20kg:</strong> Dose para cães grandes</p>
            <p className="text-xs text-gray-600 italic mt-3">
              * Sempre consulte seu veterinário para dosagem precisa baseada no peso atual do seu pet
            </p>
          </div>
        </Card>

        {/* Important Notes */}
        <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">⚠️ Informações Importantes</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Mantenha a carteira de vacinação sempre atualizada</li>
            <li>• Vacinas devem ser aplicadas apenas por veterinários</li>
            <li>• Aguarde 7-10 dias após vacinação para banhos e passeios em locais públicos</li>
            <li>• Vermífugos devem ser dados em jejum ou conforme orientação veterinária</li>
            <li>• Filhotes precisam de protocolo mais frequente de vermifugação</li>
            <li>• Antirrábica é obrigatória por lei em todo o Brasil</li>
          </ul>
        </Card>
      </div>

      {/* Disclaimer */}
      <div className="max-w-4xl mx-auto p-4 pb-8">
        <p className="text-center text-xs text-gray-500 italic">
          * Consulte sempre seu veterinário para o calendário específico do seu pet. 
          Este é um guia geral e pode variar conforme região e condições de saúde.
        </p>
      </div>
    </div>
  );
}
