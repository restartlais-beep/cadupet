'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, Pet, Reminder } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';

interface AppContextType {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  currentPet: Pet | null;
  setCurrentPet: (petId: string) => void;
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, 'id'>) => void;
  completeReminder: (id: string) => void;
  deleteReminder: (id: string) => void;
  isOnboarded: boolean;
  completeOnboarding: () => void;
  user: User | null;
  logout: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Verificar autenticação e carregar dados
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);

      if (session?.user) {
        await loadUserData(session.user.id);
      } else {
        // Carregar dados locais se não logado
        loadLocalData();
      }
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);

        if (session?.user) {
          await loadUserData(session.user.id);
        } else {
          setProfileState(null);
          setIsOnboarded(false);
          loadLocalData();
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const loadUserData = async (userId: string) => {
    try {
      // Carregar perfil
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (profileError && profileError.code !== 'PGRST116') {
        console.error('Erro ao carregar perfil:', profileError);
        return;
      }

      if (profileData) {
        // Carregar pets
        const { data: petsData, error: petsError } = await supabase
          .from('pets')
          .select('*')
          .eq('profile_id', userId);

        if (petsError) {
          console.error('Erro ao carregar pets:', petsError);
          return;
        }

        const pets: Pet[] = petsData.map(pet => ({
          id: pet.id,
          name: pet.name,
          species: pet.species,
          breed: pet.breed,
          ageGroup: pet.age_group,
          weight: pet.weight,
          allergies: pet.allergies || [],
          medicalConditions: pet.medical_conditions || [],
          currentVaccines: pet.current_vaccines || [],
        }));

        const userProfile: UserProfile = {
          tutor: {
            id: profileData.id,
            name: profileData.name,
            email: profileData.email,
            phone: profileData.phone,
          },
          pets,
          currentPetId: pets[0]?.id,
        };

        setProfileState(userProfile);
        setIsOnboarded(true);
      }
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
    }
  };

  const loadLocalData = () => {
    const savedProfile = localStorage.getItem('petcare-profile');
    const savedReminders = localStorage.getItem('petcare-reminders');
    const savedOnboarding = localStorage.getItem('petcare-onboarded');

    if (savedProfile) {
      setProfileState(JSON.parse(savedProfile));
    }
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders));
    }
    if (savedOnboarding) {
      setIsOnboarded(true);
    }
  };

  const setProfile = (newProfile: UserProfile) => {
    setProfileState(newProfile);
    if (!user) {
      // Salvar localmente se não logado
      localStorage.setItem('petcare-profile', JSON.stringify(newProfile));
    }
  };

  const currentPet = profile?.pets.find(p => p.id === profile.currentPetId) || profile?.pets[0] || null;

  const setCurrentPet = (petId: string) => {
    if (profile) {
      const updated = { ...profile, currentPetId: petId };
      setProfile(updated);
    }
  };

  const addReminder = (reminder: Omit<Reminder, 'id'>) => {
    const newReminder = {
      ...reminder,
      id: Date.now().toString(),
    };
    const updated = [...reminders, newReminder];
    setReminders(updated);
    localStorage.setItem('petcare-reminders', JSON.stringify(updated));
  };

  const completeReminder = (id: string) => {
    const updated = reminders.map(r =>
      r.id === id ? { ...r, completed: true } : r
    );
    setReminders(updated);
    localStorage.setItem('petcare-reminders', JSON.stringify(updated));
  };

  const deleteReminder = (id: string) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    localStorage.setItem('petcare-reminders', JSON.stringify(updated));
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
    if (!user) {
      localStorage.setItem('petcare-onboarded', 'true');
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setProfileState(null);
    setReminders([]);
    setIsOnboarded(false);
    localStorage.removeItem('petcare-profile');
    localStorage.removeItem('petcare-reminders');
    localStorage.removeItem('petcare-onboarded');
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        currentPet,
        setCurrentPet,
        reminders,
        addReminder,
        completeReminder,
        deleteReminder,
        isOnboarded,
        completeOnboarding,
        user,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}