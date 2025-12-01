'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Send, Mic, Image as ImageIcon, AlertTriangle, Info, CheckCircle, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

type MessageType = 'user' | 'assistant';
type UrgencyLevel = 'info' | 'warning' | 'alert' | 'emergency';

interface Message {
  id: string;
  type: MessageType;
  content: string;
  urgency?: UrgencyLevel;
  timestamp: Date;
}

export default function ChatPage() {
  const router = useRouter();
  const { currentPet } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: `Olá! Sou o assistente inteligente do ${currentPet?.name || 'seu pet'}. 🐾\n\nEstou aqui para ajudar com:\n• Dúvidas sobre comportamento\n• Cuidados diários\n• Sinais de alerta\n• Primeiros socorros\n\n⚠️ **Importante:** Não substituo consultas veterinárias. Em emergências, procure um veterinário imediatamente!\n\nComo posso ajudar você hoje?`,
      urgency: 'info',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const analyzeUrgency = (message: string): UrgencyLevel => {
    const emergencyKeywords = ['sangue', 'convulsão', 'envenenamento', 'atropelado', 'não respira', 'desmaio', 'engasgado'];
    const alertKeywords = ['vomito', 'diarreia', 'febre', 'dor', 'gemendo', 'tremendo', 'não come'];
    const warningKeywords = ['arranhão', 'coceira', 'espirro', 'tosse', 'cansado'];

    const lowerMessage = message.toLowerCase();

    if (emergencyKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return 'emergency';
    }
    if (alertKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return 'alert';
    }
    if (warningKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return 'warning';
    }
    return 'info';
  };

  const generateResponse = (userMessage: string, urgency: UrgencyLevel): string => {
    const petName = currentPet?.name || 'seu pet';
    const species = currentPet?.species === 'dog' ? 'cão' : 'gato';

    // Respostas baseadas em urgência
    if (urgency === 'emergency') {
      return `🚨 **EMERGÊNCIA DETECTADA**\n\n**AÇÃO IMEDIATA NECESSÁRIA:**\n\n1. **Mantenha a calma** - seu pet precisa de você tranquilo\n2. **Procure um veterinário IMEDIATAMENTE** ou ligue para uma clínica 24h\n3. **Não tente tratar em casa** - situações graves precisam de profissionais\n\n**Enquanto isso:**\n• Mantenha ${petName} aquecido e confortável\n• Não dê comida ou água\n• Observe os sintomas para relatar ao veterinário\n• Se possível, tenha alguém dirigindo enquanto você cuida do pet\n\n⚠️ **Tempo é crucial em emergências!**`;
    }

    if (urgency === 'alert') {
      return `⚠️ **SINAL DE ALERTA**\n\nIdentifiquei sintomas que merecem atenção:\n\n**Recomendações:**\n1. **Monitore ${petName} de perto** nas próximas horas\n2. **Anote os sintomas:** frequência, intensidade, duração\n3. **Consulte um veterinário** se:\n   • Os sintomas piorarem\n   • Durarem mais de 24 horas\n   • ${petName} parecer muito desconfortável\n\n**Cuidados imediatos:**\n• Ofereça água fresca\n• Mantenha em local tranquilo\n• Evite alimentos por 2-3 horas se houver vômito\n• Observe comportamento e apetite\n\n💡 Quer que eu explique mais sobre algum sintoma específico?`;
    }

    if (urgency === 'warning') {
      return `💛 **ATENÇÃO**\n\nVi que ${petName} está apresentando alguns sintomas. Vamos avaliar:\n\n**Orientações:**\n• Sintomas leves são comuns, mas precisam monitoramento\n• Mantenha ${petName} confortável e hidratado\n• Observe se há piora nas próximas 12-24h\n\n**Quando procurar veterinário:**\n• Se os sintomas persistirem por mais de 2 dias\n• Se houver piora significativa\n• Se ${petName} parar de comer/beber\n\n**Dicas de cuidado:**\n• Ambiente calmo e limpo\n• Água sempre disponível\n• Evite estresse adicional\n\nPosso ajudar com mais alguma dúvida sobre ${petName}?`;
    }

    // Respostas informativas gerais
    const responses = {
      alimentacao: `🍽️ **Alimentação para ${species}s**\n\n**Dicas importantes:**\n• Ração de qualidade adequada à idade\n• Água fresca sempre disponível\n• Evite: chocolate, cebola, alho, uvas, abacate\n• Petiscos: máximo 10% da dieta diária\n\n**Para ${petName} (${currentPet?.ageGroup}):**\n${currentPet?.ageGroup === 'puppy' ? '• 3-4 refeições por dia\n• Ração para filhotes\n• Suplementação se recomendado pelo vet' : currentPet?.ageGroup === 'senior' ? '• 2 refeições por dia\n• Ração para idosos (menos calórica)\n• Considere suplementos articulares' : '• 2 refeições por dia\n• Ração para adultos\n• Controle de peso'}`,

      comportamento: `🐾 **Comportamento de ${species}s**\n\n**Sinais de ${species} feliz:**\n${species === 'cão' ? '• Cauda abanando\n• Orelhas relaxadas\n• Brincalhão e ativo\n• Busca interação' : '• Ronrona\n• Cauda ereta\n• Amassa com as patas\n• Pisca lentamente'}\n\n**Sinais de estresse:**\n• Isolamento\n• Agressividade\n• Perda de apetite\n• Comportamento destrutivo\n\n💡 Quer dicas específicas sobre algum comportamento de ${petName}?`,

      higiene: `🛁 **Higiene para ${species}s**\n\n**Banho:**\n${species === 'cão' ? '• A cada 15-30 dias\n• Use shampoo específico\n• Seque bem as orelhas' : '• Raramente necessário (se limpam)\n• Apenas se muito sujo\n• Use produtos específicos'}\n\n**Escovação:**\n• Diária para pelos longos\n• 2-3x/semana para pelos curtos\n• Remove pelos mortos e estimula pele\n\n**Outros cuidados:**\n• Corte de unhas mensal\n• Limpeza de ouvidos semanal\n• Escovação dental 3x/semana\n• Vermífugo a cada 3-6 meses`,

      vacinas: `💉 **Vacinação para ${species}s**\n\n**Vacinas essenciais:**\n${species === 'cão' ? '• V8 ou V10 (múltipla)\n• Antirrábica\n• Gripe canina (opcional)\n• Giárdia (opcional)' : '• V3, V4 ou V5 (múltipla)\n• Antirrábica\n• Leucemia felina (opcional)'}\n\n**Calendário:**\n• Filhotes: 3 doses (45, 60, 90 dias)\n• Reforço anual\n• Antirrábica anual\n\n⚠️ Mantenha a carteirinha atualizada!\n\n${currentPet?.currentVaccines?.length ? `\n**Vacinas de ${petName}:**\n${currentPet.currentVaccines.map(v => `• ${v}`).join('\n')}` : ''}`,
    };

    // Detecta o tema da pergunta
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes('comer') || lowerMessage.includes('comida') || lowerMessage.includes('ração')) {
      return responses.alimentacao;
    }
    if (lowerMessage.includes('comportamento') || lowerMessage.includes('late') || lowerMessage.includes('mia')) {
      return responses.comportamento;
    }
    if (lowerMessage.includes('banho') || lowerMessage.includes('higiene') || lowerMessage.includes('escova')) {
      return responses.higiene;
    }
    if (lowerMessage.includes('vacina') || lowerMessage.includes('vacinação')) {
      return responses.vacinas;
    }

    // Resposta padrão
    return `Entendi sua dúvida sobre ${petName}! 🐾\n\nPara te ajudar melhor, posso fornecer informações sobre:\n\n• **Alimentação** - dieta adequada e petiscos\n• **Comportamento** - entender sinais e atitudes\n• **Higiene** - banho, escovação e cuidados\n• **Vacinas** - calendário e importância\n• **Saúde** - sintomas e quando procurar vet\n\nSobre o que você gostaria de saber mais?`;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simula processamento da IA
    await new Promise(resolve => setTimeout(resolve, 1500));

    const urgency = analyzeUrgency(userMessage.content);
    const response = generateResponse(userMessage.content, urgency);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: response,
      urgency,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);

    // Notificação para emergências
    if (urgency === 'emergency') {
      toast.error('EMERGÊNCIA DETECTADA! Procure um veterinário imediatamente!', {
        duration: 10000,
      });
    }
  };

  const getUrgencyIcon = (urgency?: UrgencyLevel) => {
    switch (urgency) {
      case 'emergency':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />;
      case 'warning':
        return <Info className="w-5 h-5 text-yellow-600" />;
      default:
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
    }
  };

  const getUrgencyColor = (urgency?: UrgencyLevel) => {
    switch (urgency) {
      case 'emergency':
        return 'bg-red-50 border-red-200';
      case 'alert':
        return 'bg-orange-50 border-orange-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-emerald-50 border-emerald-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-4 shadow-lg">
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
              <Sparkles className="w-5 h-5" />
              Assistente IA 24h
            </h1>
            <p className="text-sm text-emerald-100">
              {currentPet ? `Cuidando de ${currentPet.name}` : 'Tire suas dúvidas'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-4xl mx-auto w-full">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom duration-300`}
          >
            <Card
              className={`max-w-[85%] md:max-w-[70%] p-4 ${
                message.type === 'user'
                  ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white'
                  : `${getUrgencyColor(message.urgency)} border`
              }`}
            >
              {message.type === 'assistant' && message.urgency && (
                <div className="flex items-center gap-2 mb-2">
                  {getUrgencyIcon(message.urgency)}
                  <span className="text-xs font-semibold uppercase text-gray-700">
                    {message.urgency === 'emergency' ? 'Emergência' :
                     message.urgency === 'alert' ? 'Alerta' :
                     message.urgency === 'warning' ? 'Atenção' : 'Informação'}
                  </span>
                </div>
              )}
              <p className="whitespace-pre-line text-sm leading-relaxed">
                {message.content}
              </p>
              <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-emerald-100' : 'text-gray-500'}`}>
                {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </Card>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-in fade-in duration-300">
            <Card className="max-w-[85%] md:max-w-[70%] p-4 bg-white/80 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                <span className="text-sm text-gray-600">Analisando...</span>
              </div>
            </Card>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="shrink-0"
            title="Enviar áudio (em breve)"
            disabled
          >
            <Mic className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0"
            title="Enviar foto (em breve)"
            disabled
          >
            <ImageIcon className="w-5 h-5" />
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Digite sua dúvida..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          * Não substitui consultas veterinárias
        </p>
      </div>
    </div>
  );
}
