<template>
  <Teleport to="body">
    <Transition name="ambis-drawer">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex"
        role="dialog"
        aria-modal="true"
        aria-label="Menu Navigasi AmbisKu"
      >
        <!-- Backdrop -->
        <button
          type="button"
          aria-label="Tutup menu"
          class="fixed inset-0 m-0 h-full w-full cursor-pointer border-0 bg-black/45 p-0"
          @click="emit('close')"
        />

        <!-- Left Full-Height Drawer -->
        <aside
          class="relative z-10 flex h-full w-[82%] max-w-[320px] flex-col justify-between overflow-y-auto rounded-r-[28px] border-0 border-r-[1.5px] border-solid border-ambis-ink bg-ambis-surface px-4 pb-5 pt-6"
        >
          <div>
            <!-- Top Brand Row -->
            <div class="mb-5 flex items-center justify-between">
              <span
                class="neo-border inline-flex items-center rounded-pill bg-ambis-hero-bg px-4 py-1.5 text-[15px] font-extrabold leading-none text-ambis-ink"
              >
                AmbisKu
              </span>
              <button
                type="button"
                aria-label="Tutup drawer menu"
                class="neo-border neo-shadow m-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-ambis-surface p-0 text-ambis-ink transition-transform active:translate-x-[1px] active:translate-y-[1px]"
                @click="emit('close')"
              >
                <X :size="18" :stroke-width="2.2" />
              </button>
            </div>

            <!-- Profile Summary Card -->
            <button
              type="button"
              class="neo-border mb-5 flex w-full cursor-pointer items-center gap-3 rounded-[18px] bg-ambis-surface p-3 text-left transition-colors active:bg-ambis-canvas"
              @click="navigateTo('/tabs/profile')"
            >
              <span
                class="neo-border neo-shadow flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ambis-hero-bg text-[14px] font-extrabold text-ambis-ink"
              >
                {{ appStore.user.initials }}
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-[14px] font-extrabold leading-tight text-ambis-ink">
                  {{ appStore.user.shortName }}
                </span>
                <span class="mt-0.5 block truncate text-[11.5px] font-medium text-ambis-muted">
                  {{ appStore.user.major }} • Sem. {{ appStore.user.semester }}
                </span>
              </span>
            </button>

            <!-- Navigation Menu Items -->
            <nav class="flex flex-col gap-2.5" aria-label="Menu Samping">
              <button
                v-for="item in menuItems"
                :key="item.key"
                type="button"
                class="neo-border m-0 flex w-full cursor-pointer items-center justify-between rounded-[16px] px-3.5 py-2.5 text-left transition-transform active:translate-y-[1px]"
                :class="isItemActive(item) ? 'bg-ambis-hero-bg' : 'bg-ambis-surface'"
                @click="handleMenuClick(item)"
              >
                <span class="flex min-w-0 items-center gap-3">
                  <span
                    class="neo-border flex h-8 w-8 shrink-0 items-center justify-center"
                    :class="item.key === 'home' ? 'rounded-[10px]' : 'rounded-full'"
                    :style="{ backgroundColor: item.iconBg }"
                  >
                    <component
                      :is="item.icon"
                      :size="16"
                      :stroke-width="2.1"
                      class="text-ambis-ink"
                    />
                  </span>
                  <span class="truncate text-[13.5px] font-bold text-ambis-ink">
                    {{ item.label }}
                  </span>
                </span>

                <span
                  v-if="item.badge"
                  class="neo-border inline-flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-full bg-ambis-fab-bg px-1.5 text-[11px] font-extrabold leading-none text-ambis-ink"
                >
                  {{ item.badge }}
                </span>
                <ChevronRight
                  v-else
                  :size="16"
                  :stroke-width="2.2"
                  class="shrink-0 text-ambis-ink"
                />
              </button>
            </nav>
          </div>

          <!-- Footer Info -->
          <div class="mt-6">
            <div class="neo-border rounded-[16px] bg-ambis-pill-lime p-3">
              <div class="flex items-start gap-2.5">
                <WifiOff :size="16" :stroke-width="2.2" class="mt-0.5 shrink-0 text-ambis-ink" />
                <div>
                  <p class="m-0 text-[12.5px] font-extrabold leading-tight text-ambis-ink">
                    Mode Offline-First Aktif
                  </p>
                  <p class="m-0 mt-0.5 text-[11px] font-medium leading-snug text-ambis-muted-hero">
                    100% data lokal tersimpan aman
                  </p>
                </div>
              </div>
            </div>

            <p class="m-0 mt-3 text-center text-[11px] font-semibold text-ambis-muted">
              AmbisKu v1.0.0 • Kelompok 2
            </p>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { type Component } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { toastController } from '@ionic/vue';
import {
  Bell,
  ChevronRight,
  Folder,
  Home,
  Shield,
  SlidersHorizontal,
  WifiOff,
  X,
} from 'lucide-vue-next';
import { useAppStore } from '@/stores/useAppStore';

interface DrawerMenuItem {
  key: 'home' | 'vault' | 'reminders' | 'settings' | 'security';
  label: string;
  path: string;
  icon: Component;
  iconBg: string;
  badge?: number;
  fallbackMessage?: string;
}

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const menuItems: DrawerMenuItem[] = [
  {
    key: 'home',
    label: 'Beranda',
    path: '/tabs/home',
    icon: Home,
    iconBg: '#FFFFFF',
  },
  {
    key: 'vault',
    label: 'Laci Digital (Vault)',
    path: '/tabs/vault',
    icon: Folder,
    iconBg: 'var(--course-1-surface)',
  },
  {
    key: 'reminders',
    label: 'Pengingat Tugas',
    path: '/reminders',
    icon: Bell,
    iconBg: 'var(--course-4-surface)',
    badge: 3,
    fallbackMessage: 'Halaman Pengingat Tugas belum tersedia di branch ini.',
  },
  {
    key: 'settings',
    label: 'Pengaturan Aplikasi',
    path: '/settings',
    icon: SlidersHorizontal,
    iconBg: 'var(--ambis-pill-lime)',
    fallbackMessage: 'Halaman Pengaturan Aplikasi belum tersedia di branch ini.',
  },
  {
    key: 'security',
    label: 'Keamanan & Logout',
    path: '/security',
    icon: Shield,
    iconBg: 'var(--course-2-surface)',
    fallbackMessage: 'Halaman Keamanan & Logout belum tersedia di branch ini.',
  },
];

function isItemActive(item: DrawerMenuItem): boolean {
  return route.path.startsWith(item.path);
}

async function showUnavailableToast(message: string) {
  const toast = await toastController.create({
    message,
    duration: 2200,
    position: 'bottom',
    cssClass: 'ambis-toast',
  });
  await toast.present();
}

function navigateTo(path: string) {
  emit('close');
  if (route.path !== path) {
    router.push(path);
  }
}

async function handleMenuClick(item: DrawerMenuItem) {
  const resolved = router.resolve(item.path);
  const exists = resolved.matched.length > 0;
  emit('close');

  if (exists) {
    if (route.path !== item.path) {
      await router.push(item.path);
    }
    return;
  }

  await showUnavailableToast(item.fallbackMessage || 'Halaman belum tersedia.');
}
</script>

<style scoped>
.ambis-drawer-enter-active,
.ambis-drawer-leave-active {
  transition: opacity 0.2s ease;
}

.ambis-drawer-enter-active aside,
.ambis-drawer-leave-active aside {
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.ambis-drawer-enter-from,
.ambis-drawer-leave-to {
  opacity: 0;
}

.ambis-drawer-enter-from aside,
.ambis-drawer-leave-to aside {
  transform: translateX(-100%);
}
</style>
