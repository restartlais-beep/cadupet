'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, BookOpen, Heart, AlertTriangle, Package, Sparkles } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  icon: any;
  color: string;
  summary: string;
  content: {
    section: string;
    points: string[];
  }[];
}

export default function EducationalPage() {
  const router = useRouter();
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const articles: Article[] = [
    {
      id: 'urgency-emergency',
      title: 'Urgência x Emergência: Qual a diferença?',
      icon: AlertTriangle,
      color: 'from-red-500 to-rose-600',
      summary: 'Entenda quando seu pet precisa de atendimento imediato e quando pode esperar algumas horas.',
      content: [
        {
          section: '🚨 EMERGÊNCIA - Atendimento IMEDIATO',
          points: [
            'Dificuldade respiratória grave',
            'Sangramento intenso que não para',
            'Convulsões prolongadas (mais de 5 minutos)',
            'Trauma grave (atropelamento, queda de altura)',
            'Envenenamento confirmado ou suspeito',
            'Abdômen distendido e dor intensa (possível torção gástrica)',
            'Inconsciência ou desmaio',
            'Temperatura muito alta (acima de 40°C) ou muito baixa',
          ],
        },
        {
          section: '⚠️ URGÊNCIA - Atendimento em até 24h',
          points: [
            'Vômitos frequentes (mais de 3x em 24h)',
            'Diarreia com sangue',
            'Não come ou bebe há mais de 24h',
            'Dificuldade para urinar',
            'Ferimentos que precisam de pontos',
            'Dor moderada persistente',
            'Olho vermelho ou fechado',
            'Claudicação (mancar) sem melhora',
          ],
        },
        {
          section: '📅 CONSULTA REGULAR - Pode agendar',
          points: [
            'Vacinas e check-ups de rotina',
            'Problemas de pele leves',
            'Mudanças graduais de comportamento',
            'Orientações sobre alimentação',
            'Tosa de unhas',
            'Limpeza de ouvidos',
          ],
        },
      ],
    },
    {
      id: 'pain-signs',
      title: 'Como saber se meu pet está com dor',
      icon: Heart,
      color: 'from-orange-500 to-red-600',
      summary: 'Pets não falam, mas demonstram dor através de sinais comportamentais. Aprenda a identificá-los.',
      content: [
        {
          section: '🐕 Sinais em Cães',
          points: [
            'Gemidos, choramingos ou uivos',
            'Agressividade incomum (rosnar quando tocado)',
            'Lamber excessivamente uma área específica',
            'Postura curvada ou rígida',
            'Dificuldade para levantar ou deitar',
            'Respiração ofegante sem exercício',
            'Perda de apetite',
            'Isolamento (se esconder)',
            'Tremores',
            'Orelhas para trás e olhar triste',
          ],
        },
        {
          section: '🐱 Sinais em Gatos',
          points: [
            'Parar de se limpar (pelos opacos)',
            'Mudança na postura ao sentar (posição de esfinge)',
            'Evitar pular ou subir',
            'Agressividade ao ser tocado',
            'Vocalização excessiva (miados diferentes)',
            'Pupilas dilatadas',
            'Respiração rápida',
            'Esconder-se mais que o normal',
            'Mudança nos hábitos da caixa de areia',
            'Cauda baixa e orelhas achatadas',
          ],
        },
        {
          section: '🏥 O que fazer',
          points: [
            'NÃO dê medicamentos humanos (podem ser tóxicos)',
            'Observe e anote os sintomas',
            'Verifique se há ferimentos visíveis',
            'Mantenha o pet em local calmo e confortável',
            'Procure veterinário o mais rápido possível',
            'Leve histórico de quando começou e o que mudou',
          ],
        },
      ],
    },
    {
      id: 'infection-signs',
      title: 'Principais sinais de infecção',
      icon: AlertTriangle,
      color: 'from-purple-500 to-pink-600',
      summary: 'Infecções podem ser graves se não tratadas. Saiba identificar os sinais precoces.',
      content: [
        {
          section: '🌡️ Sinais Gerais de Infecção',
          points: [
            'Febre (temperatura acima de 39.5°C)',
            'Letargia e fraqueza',
            'Perda de apetite',
            'Vômitos ou diarreia',
            'Desidratação (gengivas secas)',
            'Respiração acelerada',
            'Tremores ou calafrios',
          ],
        },
        {
          section: '🩹 Infecção em Feridas',
          points: [
            'Vermelhidão ao redor do ferimento',
            'Inchaço e calor local',
            'Secreção amarelada ou esverdeada (pus)',
            'Mau cheiro',
            'Dor ao tocar',
            'Ferida não cicatriza ou piora',
            'Febre',
          ],
        },
        {
          section: '👂 Infecção de Ouvido',
          points: [
            'Coçar excessivamente a orelha',
            'Balançar a cabeça frequentemente',
            'Secreção escura ou com mau cheiro',
            'Vermelhidão no canal auditivo',
            'Dor ao tocar a orelha',
            'Perda de equilíbrio (casos graves)',
          ],
        },
        {
          section: '👁️ Infecção Ocular',
          points: [
            'Olho vermelho',
            'Secreção amarelada ou esverdeada',
            'Olho fechado ou semicerrado',
            'Inchaço ao redor do olho',
            'Sensibilidade à luz',
            'Coçar o olho com a pata',
          ],
        },
        {
          section: '🚨 Quando procurar veterinário',
          points: [
            'Febre persistente por mais de 24h',
            'Secreção com pus',
            'Piora dos sintomas',
            'Dor intensa',
            'Recusa alimentar por mais de 24h',
            'Qualquer infecção em filhotes ou idosos (mais vulneráveis)',
          ],
        },
      ],
    },
    {
      id: 'first-aid-kit',
      title: 'Como montar um kit de primeiros socorros',
      icon: Package,
      color: 'from-teal-500 to-cyan-600',
      summary: 'Tenha sempre à mão os itens essenciais para emergências com seu pet.',
      content: [
        {
          section: '🏥 Itens Essenciais',
          points: [
            'Gaze estéril (várias unidades)',
            'Atadura de crepe',
            'Esparadrapo hipoalergênico',
            'Algodão',
            'Luvas descartáveis',
            'Tesoura de ponta romba',
            'Pinça',
            'Termômetro digital',
            'Seringa (sem agulha) para administrar líquidos',
            'Manta térmica ou toalha',
          ],
        },
        {
          section: '💊 Medicamentos (com orientação veterinária)',
          points: [
            'Soro fisiológico 0.9%',
            'Solução antisséptica (clorexidina)',
            'Pomada cicatrizante (prescrita pelo vet)',
            'Colírio lubrificante',
            'Medicamentos de uso contínuo do seu pet',
            'NUNCA inclua medicamentos humanos sem prescrição',
          ],
        },
        {
          section: '📋 Documentos e Informações',
          points: [
            'Carteira de vacinação',
            'Histórico médico',
            'Lista de medicações em uso',
            'Alergias conhecidas',
            'Telefone do veterinário',
            'Endereço de clínicas 24h próximas',
            'Telefone de emergência veterinária',
          ],
        },
        {
          section: '🛠️ Outros Itens Úteis',
          points: [
            'Focinheira (mesmo pets dóceis podem morder com dor)',
            'Cobertor ou toalha grande (para transporte)',
            'Lanterna',
            'Coleira e guia extras',
            'Caixa de transporte',
            'Água potável',
            'Tigela dobrável',
          ],
        },
        {
          section: '⚠️ Dicas Importantes',
          points: [
            'Verifique validade dos itens a cada 6 meses',
            'Mantenha o kit em local de fácil acesso',
            'Todos da casa devem saber onde está',
            'Leve o kit em viagens',
            'Tenha um kit menor no carro',
            'Aprenda técnicas básicas de primeiros socorros',
          ],
        },
      ],
    },
    {
      id: 'prevention',
      title: 'Prevenção: O melhor remédio',
      icon: Sparkles,
      color: 'from-green-500 to-emerald-600',
      summary: 'Prevenir é sempre melhor e mais barato que remediar. Veja como manter seu pet saudável.',
      content: [
        {
          section: '💉 Vacinação em Dia',
          points: [
            'Siga rigorosamente o calendário vacinal',
            'Reforços anuais são essenciais',
            'Vacinas protegem contra doenças graves e fatais',
            'Antirrábica é obrigatória por lei',
            'Mantenha carteira de vacinação atualizada',
          ],
        },
        {
          section: '💊 Controle de Parasitas',
          points: [
            'Vermífugo a cada 3-6 meses',
            'Antipulgas mensal',
            'Carrapatos transmitem doenças graves',
            'Filhotes precisam vermifugação mais frequente',
            'Use produtos recomendados pelo veterinário',
          ],
        },
        {
          section: '🍽️ Alimentação Adequada',
          points: [
            'Ração de qualidade apropriada para idade e porte',
            'Evite comida humana (muitos alimentos são tóxicos)',
            'Água fresca sempre disponível',
            'Controle de peso (obesidade causa doenças)',
            'Petiscos com moderação (máximo 10% da dieta)',
          ],
        },
        {
          section: '🏃 Exercício Regular',
          points: [
            'Passeios diários para cães',
            'Brincadeiras interativas para gatos',
            'Exercício previne obesidade',
            'Estimulação mental é tão importante quanto física',
            'Adapte atividades à idade e condição física',
          ],
        },
        {
          section: '🏥 Check-ups Regulares',
          points: [
            'Consulta anual para pets adultos',
            'Semestral para filhotes e idosos',
            'Exames de sangue anuais após 7 anos',
            'Limpeza dental profissional quando necessário',
            'Detecção precoce salva vidas',
          ],
        },
        {
          section: '🏠 Ambiente Seguro',
          points: [
            'Remova plantas tóxicas',
            'Guarde produtos de limpeza em local seguro',
            'Proteja janelas e sacadas',
            'Cuidado com fios elétricos',
            'Mantenha lixo inacessível',
            'Verifique portões e cercas',
          ],
        },
      ],
    },
  ];

  if (selectedArticle) {
    const Icon = selectedArticle.icon;
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {/* Header */}
        <div className={`bg-gradient-to-r ${selectedArticle.color} text-white p-4 shadow-lg`}>
          <div className="max-w-4xl mx-auto flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedArticle(null)}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-xl font-bold flex items-center gap-2">
                <Icon className="w-5 h-5" />
                {selectedArticle.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto p-4 space-y-4">
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <p className="text-gray-700 leading-relaxed">{selectedArticle.summary}</p>
          </Card>

          {selectedArticle.content.map((section, index) => (
            <Card
              key={index}
              className="p-6 bg-white shadow-lg animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">{section.section}</h2>
              <ul className="space-y-3">
                {section.points.map((point, pIndex) => (
                  <li key={pIndex} className="flex items-start gap-3">
                    <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}

          <Card className="p-4 bg-yellow-50 border-yellow-200">
            <p className="text-sm text-yellow-900 text-center">
              ⚠️ <strong>Lembre-se:</strong> Este conteúdo é educativo. 
              Sempre consulte um veterinário para diagnóstico e tratamento adequados.
            </p>
          </Card>
        </div>
      </div>
    );
  }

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
              Conteúdos Educativos
            </h1>
            <p className="text-sm text-blue-100">
              Aprenda a cuidar melhor do seu pet
            </p>
          </div>
        </div>
      </div>

      {/* Intro */}
      <div className="max-w-4xl mx-auto p-4">
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">Conhecimento é Cuidado</h2>
              <p className="text-gray-700">
                Quanto mais você sabe sobre a saúde do seu pet, melhor pode cuidar dele. 
                Explore nossos artigos e aprenda a identificar problemas precocemente.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Articles Grid */}
      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {articles.map((article, index) => {
          const Icon = article.icon;
          return (
            <Card
              key={article.id}
              className="p-6 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] bg-white/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedArticle(article)}
            >
              <div className="flex items-start gap-4">
                <div className={`bg-gradient-to-br ${article.color} p-4 rounded-2xl shadow-lg flex-shrink-0`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {article.summary}
                  </p>
                  <div className="mt-3">
                    <span className="text-sm text-blue-600 font-semibold hover:underline">
                      Ler artigo completo →
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="max-w-4xl mx-auto p-4 pb-8">
        <p className="text-center text-xs text-gray-500 italic">
          * Os conteúdos são informativos e não substituem consulta veterinária profissional.
        </p>
      </div>
    </div>
  );
}
