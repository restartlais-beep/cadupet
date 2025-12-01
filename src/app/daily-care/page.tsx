'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, BookOpen, CheckCircle, Circle, Sparkles } from 'lucide-react';

interface CareTask {
  id: string;
  title: string;
  description: string;
  frequency: string;
  completed?: boolean;
}

interface CareCategory {
  id: string;
  title: string;
  icon: string;
  tasks: CareTask[];
}

export default function DailyCarePage() {
  const router = useRouter();
  const { currentPet } = useApp();
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const getDailyCare = (): CareCategory[] => {
    const species = currentPet?.species || 'dog';
    const ageGroup = currentPet?.ageGroup || 'adult';

    const baseCategories: CareCategory[] = [
      {
        id: 'feeding',
        title: '🍽️ Alimentação',
        icon: '🍽️',
        tasks: [
          {
            id: 'morning-meal',
            title: 'Refeição da manhã',
            description: ageGroup === 'puppy' 
              ? 'Ração para filhotes - porção adequada ao peso'
              : 'Ração de qualidade - porção adequada ao peso',
            frequency: 'Diário - Manhã',
          },
          {
            id: 'evening-meal',
            title: 'Refeição da tarde/noite',
            description: 'Manter horário regular das refeições',
            frequency: 'Diário - Tarde/Noite',
          },
          {
            id: 'fresh-water',
            title: 'Água fresca',
            description: 'Trocar água e limpar o recipiente',
            frequency: 'Diário - 2-3x',
          },
        ],
      },
      {
        id: 'hygiene',
        title: '🛁 Higiene',
        icon: '🛁',
        tasks: species === 'dog' ? [
          {
            id: 'brush',
            title: 'Escovação',
            description: 'Escovar pelos para remover sujeira e pelos mortos',
            frequency: 'Diário ou 3x/semana',
          },
          {
            id: 'paws',
            title: 'Limpeza de patas',
            description: 'Limpar patas após passeios',
            frequency: 'Após cada passeio',
          },
          {
            id: 'teeth',
            title: 'Escovação dental',
            description: 'Escovar dentes com pasta específica',
            frequency: '3x por semana',
          },
        ] : [
          {
            id: 'brush',
            title: 'Escovação',
            description: 'Escovar pelos (gatos se limpam, mas escovação ajuda)',
            frequency: '2-3x por semana',
          },
          {
            id: 'litter',
            title: 'Limpeza da caixa de areia',
            description: 'Remover fezes e trocar areia',
            frequency: 'Diário',
          },
          {
            id: 'teeth',
            title: 'Escovação dental',
            description: 'Escovar dentes com pasta específica',
            frequency: '3x por semana',
          },
        ],
      },
      {
        id: 'exercise',
        title: species === 'dog' ? '🦴 Exercícios' : '🎾 Brincadeiras',
        icon: species === 'dog' ? '🦴' : '🎾',
        tasks: species === 'dog' ? [
          {
            id: 'walk-morning',
            title: 'Passeio matinal',
            description: ageGroup === 'puppy' 
              ? 'Passeio curto (15-20 min) para socialização'
              : ageGroup === 'senior'
              ? 'Passeio leve (20-30 min) respeitando limitações'
              : 'Passeio moderado (30-45 min)',
            frequency: 'Diário - Manhã',
          },
          {
            id: 'walk-evening',
            title: 'Passeio noturno',
            description: 'Passeio para exercício e necessidades',
            frequency: 'Diário - Tarde/Noite',
          },
          {
            id: 'play',
            title: 'Tempo de brincadeira',
            description: 'Brincar com bola, cabo de guerra, etc.',
            frequency: 'Diário - 20-30 min',
          },
        ] : [
          {
            id: 'play-hunt',
            title: 'Brincadeira de caça',
            description: 'Varinha, laser ou brinquedos que estimulem instinto de caça',
            frequency: 'Diário - 15-20 min',
          },
          {
            id: 'play-interactive',
            title: 'Brinquedos interativos',
            description: 'Brinquedos com petiscos, arranhadores',
            frequency: 'Diário',
          },
          {
            id: 'enrichment',
            title: 'Enriquecimento ambiental',
            description: 'Caixas, prateleiras, esconderijos',
            frequency: 'Sempre disponível',
          },
        ],
      },
      {
        id: 'health',
        title: '💊 Saúde',
        icon: '💊',
        tasks: [
          {
            id: 'check-behavior',
            title: 'Observar comportamento',
            description: 'Verificar se está ativo, comendo bem, sem sinais de dor',
            frequency: 'Diário',
          },
          {
            id: 'check-body',
            title: 'Verificação física',
            description: 'Checar olhos, orelhas, pele, pelos',
            frequency: 'Diário',
          },
          ...(currentPet?.medicalConditions && currentPet.medicalConditions.length > 0 ? [{
            id: 'medication',
            title: 'Medicação',
            description: `Administrar medicamentos para: ${currentPet.medicalConditions.join(', ')}`,
            frequency: 'Conforme prescrição',
          }] : []),
        ],
      },
    ];

    // Adiciona tarefas específicas para filhotes
    if (ageGroup === 'puppy') {
      baseCategories.push({
        id: 'training',
        title: '🎓 Treinamento',
        icon: '🎓',
        tasks: [
          {
            id: 'socialization',
            title: 'Socialização',
            description: 'Expor a novos ambientes, pessoas e sons',
            frequency: 'Diário - 10-15 min',
          },
          {
            id: 'basic-commands',
            title: 'Comandos básicos',
            description: 'Treinar: senta, fica, vem',
            frequency: 'Diário - 5-10 min',
          },
          {
            id: 'potty-training',
            title: 'Treino de higiene',
            description: species === 'dog' 
              ? 'Levar ao local correto após refeições e sono'
              : 'Reforçar uso da caixa de areia',
            frequency: 'Várias vezes ao dia',
          },
        ],
      });
    }

    // Adiciona tarefas específicas para idosos
    if (ageGroup === 'senior') {
      baseCategories.push({
        id: 'senior-care',
        title: '🎖️ Cuidados Especiais',
        icon: '🎖️',
        tasks: [
          {
            id: 'joint-care',
            title: 'Cuidado com articulações',
            description: 'Massagem suave, cama confortável',
            frequency: 'Diário',
          },
          {
            id: 'monitor-health',
            title: 'Monitoramento extra',
            description: 'Observar mobilidade, apetite, comportamento',
            frequency: 'Diário',
          },
          {
            id: 'comfort',
            title: 'Conforto',
            description: 'Ambiente aquecido, fácil acesso a água e comida',
            frequency: 'Sempre',
          },
        ],
      });
    }

    return baseCategories;
  };

  const categories = getDailyCare();
  const totalTasks = categories.reduce((sum, cat) => sum + cat.tasks.length, 0);
  const completedCount = completedTasks.size;
  const progress = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 shadow-lg">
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
              <BookOpen className="w-5 h-5" />
              Cuidados Diários
            </h1>
            <p className="text-sm text-blue-100">
              {currentPet ? `Rotina personalizada para ${currentPet.name}` : 'Rotina de cuidados'}
            </p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-4xl mx-auto p-4">
        <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Progresso de Hoje</h2>
              <p className="text-sm text-gray-600">
                {completedCount} de {totalTasks} tarefas concluídas
              </p>
            </div>
            <div className="text-3xl font-bold text-blue-600">
              {Math.round(progress)}%
            </div>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </Card>
      </div>

      {/* Pet Info */}
      {currentPet && (
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <Card className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="font-semibold text-gray-900">
                  Rotina personalizada para {currentPet.name}
                </p>
                <p className="text-sm text-gray-600">
                  {currentPet.species === 'dog' ? 'Cão' : 'Gato'} • {' '}
                  {currentPet.ageGroup === 'puppy' ? 'Filhote' : 
                   currentPet.ageGroup === 'senior' ? 'Idoso' : 'Adulto'} • {' '}
                  {currentPet.breed}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Categories */}
      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {categories.map((category, catIndex) => (
          <Card
            key={category.id}
            className="p-6 bg-white/80 backdrop-blur-sm shadow-lg animate-in fade-in slide-in-from-bottom"
            style={{ animationDelay: `${catIndex * 100}ms` }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">{category.icon}</span>
              {category.title}
            </h3>
            <div className="space-y-3">
              {category.tasks.map((task) => {
                const isCompleted = completedTasks.has(task.id);
                return (
                  <div
                    key={task.id}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer hover:shadow-md ${
                      isCompleted
                        ? 'bg-green-50 border-green-300'
                        : 'bg-white border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => toggleTask(task.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {isCompleted ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold mb-1 ${isCompleted ? 'text-green-900 line-through' : 'text-gray-900'}`}>
                          {task.title}
                        </h4>
                        <p className={`text-sm mb-2 ${isCompleted ? 'text-green-700' : 'text-gray-600'}`}>
                          {task.description}
                        </p>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          isCompleted
                            ? 'bg-green-200 text-green-800'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {task.frequency}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      {/* Tips */}
      <div className="max-w-4xl mx-auto p-4">
        <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">💡 Dicas Importantes</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Mantenha uma rotina consistente - pets adoram previsibilidade</li>
                <li>• Adapte as atividades ao clima e condição física do seu pet</li>
                <li>• Observe mudanças de comportamento - podem indicar problemas de saúde</li>
                <li>• Recompense bons comportamentos com carinho e petiscos</li>
                {currentPet?.ageGroup === 'senior' && (
                  <li>• Pets idosos precisam de mais paciência e cuidados especiais</li>
                )}
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {/* Disclaimer */}
      <div className="max-w-4xl mx-auto p-4 pb-8">
        <p className="text-center text-xs text-gray-500 italic">
          * Adapte a rotina conforme necessário. Consulte seu veterinário para orientações específicas.
        </p>
      </div>
    </div>
  );
}
