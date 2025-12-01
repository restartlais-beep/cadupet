'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Camera, Edit, Heart, Calendar, Weight, Syringe, AlertCircle, PawPrint } from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilePage() {
  const router = useRouter();
  const { currentPet, profile } = useApp();
  const [photos, setPhotos] = useState<string[]>([]);

  const handleAddPhoto = () => {
    toast.info('Funcionalidade de upload de fotos em breve! 📸');
  };

  if (!currentPet || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <PawPrint className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Nenhum pet cadastrado</h2>
          <p className="text-gray-600 mb-6">Cadastre seu pet para começar!</p>
          <Button onClick={() => router.push('/onboarding')}>
            Cadastrar Pet
          </Button>
        </Card>
      </div>
    );
  }

  const getAgeGroupLabel = (ageGroup: string) => {
    switch (ageGroup) {
      case 'puppy': return '🐾 Filhote (0-1 ano)';
      case 'adult': return '🦴 Adulto (1-7 anos)';
      case 'senior': return '🎖️ Idoso (7+ anos)';
      default: return ageGroup;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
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
            <h1 className="text-xl font-bold">Perfil do Pet</h1>
            <p className="text-sm text-emerald-100">
              Informações de {currentPet.name}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
            title="Editar perfil (em breve)"
            onClick={() => toast.info('Edição de perfil em breve!')}
          >
            <Edit className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Pet Avatar */}
        <Card className="p-8 text-center bg-white/80 backdrop-blur-sm shadow-xl">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <PawPrint className="w-16 h-16 text-white" />
            </div>
            <Button
              size="icon"
              className="absolute bottom-2 right-2 rounded-full bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg"
              onClick={handleAddPhoto}
            >
              <Camera className="w-4 h-4" />
            </Button>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{currentPet.name}</h2>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
              {currentPet.species === 'dog' ? '🐕 Cão' : '🐱 Gato'}
            </span>
            <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
              {currentPet.breed}
            </span>
          </div>
        </Card>

        {/* Basic Info */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📋 Informações Básicas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-gray-600">Idade</p>
                <p className="font-semibold text-gray-900">{getAgeGroupLabel(currentPet.ageGroup)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
              <Weight className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-xs text-gray-600">Peso</p>
                <p className="font-semibold text-gray-900">{currentPet.weight} kg</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Health Info */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">💊 Informações de Saúde</h3>
          
          {/* Vaccines */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Syringe className="w-5 h-5 text-green-600" />
              <h4 className="font-semibold text-gray-900">Vacinas</h4>
            </div>
            {currentPet.currentVaccines && currentPet.currentVaccines.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {currentPet.currentVaccines.map((vaccine, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                  >
                    {vaccine}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">Nenhuma vacina registrada</p>
            )}
          </div>

          {/* Allergies */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h4 className="font-semibold text-gray-900">Alergias</h4>
            </div>
            {currentPet.allergies && currentPet.allergies.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {currentPet.allergies.map((allergy, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                  >
                    {allergy}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">Nenhuma alergia registrada</p>
            )}
          </div>

          {/* Medical Conditions */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-gray-900">Condições Médicas</h4>
            </div>
            {currentPet.medicalConditions && currentPet.medicalConditions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {currentPet.medicalConditions.map((condition, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                  >
                    {condition}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">Nenhuma condição médica registrada</p>
            )}
          </div>
        </Card>

        {/* Tutor Info */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">👤 Tutor</h3>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-gray-600">Nome</p>
              <p className="font-semibold text-gray-900">{profile.tutor.name}</p>
            </div>
            {profile.tutor.email && (
              <div>
                <p className="text-xs text-gray-600">E-mail</p>
                <p className="font-semibold text-gray-900">{profile.tutor.email}</p>
              </div>
            )}
            {profile.tutor.phone && (
              <div>
                <p className="text-xs text-gray-600">Telefone</p>
                <p className="font-semibold text-gray-900">{profile.tutor.phone}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Photo Album */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">📸 Álbum de Fotos</h3>
            <Button
              size="sm"
              onClick={handleAddPhoto}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
            >
              <Camera className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>
          {photos.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Camera className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">Nenhuma foto ainda</p>
              <p className="text-sm text-gray-400">Adicione fotos especiais de {currentPet.name}!</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className="aspect-square bg-gray-200 rounded-lg overflow-hidden"
                >
                  <img src={photo} alt={`Foto ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Edit Button */}
        <Button
          onClick={() => toast.info('Edição de perfil em breve!')}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
        >
          <Edit className="w-4 h-4 mr-2" />
          Editar Perfil
        </Button>
      </div>
    </div>
  );
}
