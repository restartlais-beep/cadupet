'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Plus, Calendar, Bell, Trash2, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function RemindersPage() {
  const router = useRouter();
  const { currentPet, reminders, addReminder, completeReminder, deleteReminder } = useApp();
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'vaccine' | 'medication' | 'appointment' | 'grooming' | 'other'>('vaccine');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = () => {
    if (!title.trim() || !date) {
      toast.error('Preencha título e data');
      return;
    }

    const reminderDate = new Date(`${date}T${time || '09:00'}`);

    addReminder({
      title: title.trim(),
      description: description.trim(),
      type,
      date: reminderDate,
      completed: false,
    });

    toast.success('Lembrete criado com sucesso! 🔔');
    
    // Reset form
    setTitle('');
    setDescription('');
    setType('vaccine');
    setDate('');
    setTime('');
    setShowForm(false);
  };

  const handleComplete = (id: string) => {
    completeReminder(id);
    toast.success('Lembrete marcado como concluído! ✅');
  };

  const handleDelete = (id: string) => {
    deleteReminder(id);
    toast.success('Lembrete removido');
  };

  const getTypeInfo = (type: string) => {
    switch (type) {
      case 'vaccine':
        return { label: '💉 Vacina', color: 'bg-purple-100 text-purple-700 border-purple-200' };
      case 'medication':
        return { label: '💊 Medicação', color: 'bg-blue-100 text-blue-700 border-blue-200' };
      case 'appointment':
        return { label: '🏥 Consulta', color: 'bg-red-100 text-red-700 border-red-200' };
      case 'grooming':
        return { label: '✂️ Banho/Tosa', color: 'bg-teal-100 text-teal-700 border-teal-200' };
      default:
        return { label: '📌 Outro', color: 'bg-gray-100 text-gray-700 border-gray-200' };
    }
  };

  const sortedReminders = [...reminders].sort((a, b) => {
    // Completed last
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    // Sort by date
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  const upcomingReminders = sortedReminders.filter(r => !r.completed && new Date(r.date) >= new Date());
  const pastReminders = sortedReminders.filter(r => !r.completed && new Date(r.date) < new Date());
  const completedReminders = sortedReminders.filter(r => r.completed);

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
              <Bell className="w-5 h-5" />
              Lembretes Inteligentes
            </h1>
            <p className="text-sm text-purple-100">
              {currentPet ? `Cuidados de ${currentPet.name}` : 'Organize os cuidados'}
            </p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-white text-purple-600 hover:bg-purple-50"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo
          </Button>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="max-w-4xl mx-auto p-4">
          <Card className="p-6 bg-white shadow-xl animate-in fade-in slide-in-from-top duration-300">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Criar Novo Lembrete</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Vacina antirrábica"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="type">Tipo *</Label>
                <Select value={type} onValueChange={(v: any) => setType(v)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vaccine">💉 Vacina</SelectItem>
                    <SelectItem value="medication">💊 Medicação</SelectItem>
                    <SelectItem value="appointment">🏥 Consulta</SelectItem>
                    <SelectItem value="grooming">✂️ Banho/Tosa</SelectItem>
                    <SelectItem value="other">📌 Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Data *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="time">Horário</Label>
                  <Input
                    id="time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detalhes adicionais..."
                  className="mt-1"
                  rows={3}
                />
              </div>

              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                >
                  Criar Lembrete
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Reminders List */}
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Upcoming */}
        {upcomingReminders.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              Próximos ({upcomingReminders.length})
            </h2>
            <div className="space-y-3">
              {upcomingReminders.map((reminder, index) => {
                const typeInfo = getTypeInfo(reminder.type);
                const reminderDate = new Date(reminder.date);
                const isToday = reminderDate.toDateString() === new Date().toDateString();
                const daysUntil = Math.ceil((reminderDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

                return (
                  <Card
                    key={reminder.id}
                    className={`p-4 animate-in fade-in slide-in-from-bottom ${
                      isToday ? 'border-2 border-orange-400 bg-orange-50' : 'bg-white'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-gray-900">{reminder.title}</h3>
                            {reminder.description && (
                              <p className="text-sm text-gray-600 mt-1">{reminder.description}</p>
                            )}
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${typeInfo.color}`}>
                            {typeInfo.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {reminderDate.toLocaleDateString('pt-BR')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {reminderDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          {isToday && (
                            <span className="px-2 py-1 bg-orange-200 text-orange-800 rounded-full text-xs font-bold">
                              HOJE!
                            </span>
                          )}
                          {!isToday && daysUntil <= 7 && (
                            <span className="text-orange-600 font-semibold">
                              Em {daysUntil} {daysUntil === 1 ? 'dia' : 'dias'}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => handleComplete(reminder.id)}
                          className="text-green-600 hover:bg-green-50"
                          title="Marcar como concluído"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => handleDelete(reminder.id)}
                          className="text-red-600 hover:bg-red-50"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Past Due */}
        {pastReminders.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-red-700 mb-3 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Atrasados ({pastReminders.length})
            </h2>
            <div className="space-y-3">
              {pastReminders.map((reminder) => {
                const typeInfo = getTypeInfo(reminder.type);
                const reminderDate = new Date(reminder.date);

                return (
                  <Card key={reminder.id} className="p-4 bg-red-50 border-red-200">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-gray-900">{reminder.title}</h3>
                            {reminder.description && (
                              <p className="text-sm text-gray-600 mt-1">{reminder.description}</p>
                            )}
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${typeInfo.color}`}>
                            {typeInfo.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-red-600 font-semibold">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {reminderDate.toLocaleDateString('pt-BR')}
                          </span>
                          <span>⚠️ ATRASADO</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => handleComplete(reminder.id)}
                          className="text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => handleDelete(reminder.id)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Completed */}
        {completedReminders.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-green-700 mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Concluídos ({completedReminders.length})
            </h2>
            <div className="space-y-3">
              {completedReminders.map((reminder) => {
                const typeInfo = getTypeInfo(reminder.type);
                const reminderDate = new Date(reminder.date);

                return (
                  <Card key={reminder.id} className="p-4 bg-green-50 border-green-200 opacity-75">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-gray-900 line-through">{reminder.title}</h3>
                            {reminder.description && (
                              <p className="text-sm text-gray-600 mt-1">{reminder.description}</p>
                            )}
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${typeInfo.color}`}>
                            {typeInfo.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {reminderDate.toLocaleDateString('pt-BR')}
                          </span>
                          <span className="text-green-600 font-semibold flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" />
                            Concluído
                          </span>
                        </div>
                      </div>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => handleDelete(reminder.id)}
                        className="text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {reminders.length === 0 && (
          <Card className="p-12 text-center bg-white/80 backdrop-blur-sm">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhum lembrete ainda</h3>
            <p className="text-gray-600 mb-6">
              Crie lembretes para vacinas, consultas, medicações e muito mais!
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeiro Lembrete
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
