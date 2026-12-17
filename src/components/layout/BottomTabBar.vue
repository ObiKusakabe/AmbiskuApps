<template>
  <nav
    class="fixed bottom-0 left-0 right-0 z-50 mx-auto h-[86px] w-full max-w-[430px] select-none"
    aria-label="Navigasi Utama"
  >
    <!-- Notched White Bar Background + Crisp 1.5px Ink Border -->
    <svg
      class="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 390 86"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M 0 20 H 146 C 158 20 163 48 195 48 C 227 48 232 20 244 20 H 390 V 86 H 0 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 0 20 H 146 C 158 20 163 48 195 48 C 227 48 232 20 244 20 H 390"
        fill="none"
        stroke="#18181B"
        stroke-width="1.5"
      />
    </svg>

    <!-- Tab Buttons Grid -->
    <div class="relative z-10 grid h-full grid-cols-5 items-end pb-[8px] pt-[20px]">
      <!-- Beranda -->
      <button
        type="button"
        class="flex flex-col items-center justify-center gap-1 bg-transparent p-0"
        @click="go('/tabs/home')"
      >
        <span
          class="flex h-[28px] w-[46px] items-center justify-center rounded-pill transition-colors"
          :class="isActive('/tabs/home') ? 'bg-ambis-hero-bg neo-border' : 'bg-transparent'"
        >
          <Home
            :size="18"
            :stroke-width="isActive('/tabs/home') ? 2.2 : 1.8"
            :class="isActive('/tabs/home') ? 'text-ambis-ink' : 'text-ambis-muted'"
          />
        </span>
        <span
          class="text-[10.5px] leading-none"
          :class="isActive('/tabs/home') ? 'font-bold text-ambis-ink' : 'font-medium text-ambis-muted'"
        >
          Beranda
        </span>
      </button>

      <!-- Vault -->
      <button
        type="button"
        class="flex flex-col items-center justify-center gap-1 bg-transparent p-0"
        @click="go('/tabs/vault')"
      >
        <span
          class="flex h-[28px] w-[46px] items-center justify-center rounded-pill transition-colors"
          :class="isActive('/tabs/vault') ? 'bg-ambis-hero-bg neo-border' : 'bg-transparent'"
        >
          <Folder
            :size="18"
            :stroke-width="isActive('/tabs/vault') ? 2.2 : 1.8"
            :class="isActive('/tabs/vault') ? 'text-ambis-ink' : 'text-ambis-muted'"
          />
        </span>
        <span
          class="text-[10.5px] leading-none"
          :class="isActive('/tabs/vault') ? 'font-bold text-ambis-ink' : 'font-medium text-ambis-muted'"
        >
          Vault
        </span>
      </button>

      <!-- Center FAB Spacer (FAB is positioned above notch) -->
      <div class="relative flex items-center justify-center">
        <button
          type="button"
          aria-label="Ruang Fokus"
          class="neo-border neo-shadow absolute -top-[44px] flex h-[56px] w-[56px] items-center justify-center rounded-full bg-ambis-fab-bg transition-transform active:translate-x-[1.5px] active:translate-y-[1.5px]"
          :class="isActive('/tabs/focus') ? 'ring-2 ring-ambis-hero-bg ring-offset-2' : ''"
          @click="go('/tabs/focus')"
        >
          <Timer :size="24" :stroke-width="2.2" class="text-ambis-ink" />
        </button>
      </div>

      <!-- Tugas -->
      <button
        type="button"
        class="flex flex-col items-center justify-center gap-1 bg-transparent p-0"
        @click="go('/tabs/tasks')"
      >
        <span
          class="flex h-[28px] w-[46px] items-center justify-center rounded-pill transition-colors"
          :class="isActive('/tabs/tasks') ? 'bg-ambis-hero-bg neo-border' : 'bg-transparent'"
        >
          <CheckSquare
            :size="18"
            :stroke-width="isActive('/tabs/tasks') ? 2.2 : 1.8"
            :class="isActive('/tabs/tasks') ? 'text-ambis-ink' : 'text-ambis-muted'"
          />
        </span>
        <span
          class="text-[10.5px] leading-none"
          :class="isActive('/tabs/tasks') ? 'font-bold text-ambis-ink' : 'font-medium text-ambis-muted'"
        >
          Tugas
        </span>
      </button>

      <!-- Profil -->
      <button
        type="button"
        class="flex flex-col items-center justify-center gap-1 bg-transparent p-0"
        @click="go('/tabs/profile')"
      >
        <span
          class="flex h-[28px] w-[46px] items-center justify-center rounded-pill transition-colors"
          :class="isActive('/tabs/profile') ? 'bg-ambis-hero-bg neo-border' : 'bg-transparent'"
        >
          <User
            :size="18"
            :stroke-width="isActive('/tabs/profile') ? 2.2 : 1.8"
            :class="isActive('/tabs/profile') ? 'text-ambis-ink' : 'text-ambis-muted'"
          />
        </span>
        <span
          class="text-[10.5px] leading-none"
          :class="isActive('/tabs/profile') ? 'font-bold text-ambis-ink' : 'font-medium text-ambis-muted'"
        >
          Profil
        </span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { Home, Folder, Timer, CheckSquare, User } from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();

function isActive(prefix: string): boolean {
  return route.path.startsWith(prefix);
}

function go(path: string) {
  if (route.path !== path) {
    router.push(path);
  }
}
</script>
