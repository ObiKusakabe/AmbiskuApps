import { defineStore } from 'pinia';
import { ref } from 'vue';
import { localStore } from '@/services/storage/localStore';

export interface Course {
  id: string;
  name: string;
  accentVar: string;
  surfaceVar: string;
  progress: number;
  pdfCount: number;
}

export interface UserProfile {
  name: string;
  shortName: string;
  initials: string;
  major: string;
  semester: number;
  email: string;
  streakDays: number;
  aiCoins: number;
}

export const useAppStore = defineStore('app', () => {
  const user = ref<UserProfile>({
    name: 'Roby Rachmat Firdaus',
    shortName: 'Roby Rachmat',
    initials: 'RF',
    major: 'Administrasi Bisnis',
    semester: 5,
    email: 'roby.adbis@kampus.ac.id',
    streakDays: 7,
    aiCoins: 45,
  });

  const courses = ref<Course[]>([
    {
      id: 'course-1',
      name: 'Manajemen Pemasaran',
      accentVar: 'var(--course-1-accent)',
      surfaceVar: 'var(--course-1-surface)',
      progress: 30,
      pdfCount: 4,
    },
    {
      id: 'course-2',
      name: 'Sistem Informasi',
      accentVar: 'var(--course-2-accent)',
      surfaceVar: 'var(--course-2-surface)',
      progress: 45,
      pdfCount: 3,
    },
    {
      id: 'course-3',
      name: 'Riset Operasi',
      accentVar: 'var(--course-3-accent)',
      surfaceVar: 'var(--course-3-surface)',
      progress: 55,
      pdfCount: 2,
    },
    {
      id: 'course-4',
      name: 'Kewirausahaan',
      accentVar: 'var(--course-4-accent)',
      surfaceVar: 'var(--course-4-surface)',
      progress: 90,
      pdfCount: 5,
    },
  ]);

  // Hybrid Magic AI state: 1x Free Trial via Supabase Edge Function + BYOK Google AI Studio
  const freeAiTrialUsed = ref<boolean>(false);
  const userGeminiApiKey = ref<string>('');
  const hydrated = ref<boolean>(false);

  async function hydrate() {
    if (hydrated.value) return;
    freeAiTrialUsed.value = await localStore.get<boolean>('freeAiTrialUsed', false);
    userGeminiApiKey.value = await localStore.get<string>('userGeminiApiKey', '');
    user.value = await localStore.get<UserProfile>(
    'userProfile',
    user.value
  );

    hydrated.value = true;
  }

  async function markFreeAiTrialUsed() {
    freeAiTrialUsed.value = true;
    await localStore.set('freeAiTrialUsed', true);
  }

  async function setUserGeminiApiKey(key: string) {
    userGeminiApiKey.value = key.trim();
    await localStore.set('userGeminiApiKey', userGeminiApiKey.value);
  }
  async function addCoins(amount: number) {
  if (amount <= 0) return;

  user.value.aiCoins += amount;

  await localStore.set('userProfile', user.value);
}
  return {
    user,
    courses,
    freeAiTrialUsed,
    userGeminiApiKey,
    hydrated,
    hydrate,
    markFreeAiTrialUsed,
    setUserGeminiApiKey,
    addCoins,
  };
});
