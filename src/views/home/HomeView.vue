<template>
  <ion-page>
    <ion-content
      :fullscreen="true"
      :scroll-events="true"
      @ionScroll="onContentScroll"
    >
      <div class="ambis-scroll-body overflow-x-hidden px-5 pt-2">
        <!-- Hide-on-Scroll Header -->
        <header
          class="sticky top-0 z-30 -mx-5 mb-4 flex items-center justify-between bg-ambis-canvas px-5 py-3 transition-transform duration-200 ease-out"
          :class="isHeaderHidden ? '-translate-y-full' : 'translate-y-0'"
        >
          <div class="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Buka menu navigasi"
              class="m-0 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-ambis-ink active:bg-ambis-track/60"
              @click="isDrawerOpen = true"
            >
              <Menu :size="22" :stroke-width="2.4" />
            </button>

            <div class="min-w-0">
              <h1 class="m-0 text-[22px] font-extrabold leading-none text-ambis-ink">
                Halo,
              </h1>
              <p class="m-0 mt-1 truncate text-[12.5px] font-medium leading-none text-ambis-muted">
                {{ appStore.user.shortName }}
              </p>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              aria-label="Streak belajar"
              class="m-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
              @click="showHeaderToast(`Streak aktif ${appStore.user.streakDays} hari berturut-turut!`)"
            >
              <Award
                :size="22"
                :stroke-width="2"
                class="text-ambis-ink"
                fill="var(--ambis-fab-bg)"
              />
            </button>

            <button
              type="button"
              aria-label="Notifikasi"
              class="m-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0"
              @click="showHeaderToast('3 pengingat tugas aktif minggu ini.')"
            >
              <Bell
                :size="21"
                :stroke-width="2"
                class="text-ambis-ink"
                fill="var(--ambis-hero-bg)"
              />
            </button>

            <button
              type="button"
              aria-label="Buka profil"
              class="neo-border neo-shadow m-0 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-ambis-hero-bg p-0 text-[13px] font-extrabold text-ambis-ink transition-transform active:translate-x-[1px] active:translate-y-[1px]"
              @click="router.push('/tabs/profile')"
            >
              {{ appStore.user.initials }}
            </button>
          </div>
        </header>

        <!-- Hero Progress Card (Flat Soft Neo-Brutalism) -->
        <section class="neo-hero-card mb-5 flex items-center gap-4 p-[16px]">
          <!-- Multi-segment SVG Circular Progress Ring -->
          <div class="relative h-[92px] w-[92px] shrink-0">
            <svg viewBox="0 0 100 100" class="h-full w-full" aria-hidden="true">
              <!-- Outer ink border -->
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="#FFFFFF"
                stroke="#18181B"
                stroke-width="2"
              />
              <!-- Track -->
              <circle
                cx="50"
                cy="50"
                r="37"
                fill="none"
                stroke="#E4E4E7"
                stroke-width="14"
              />
              <!-- 4 course segments -->
              <g transform="rotate(-90 50 50)">
                <circle
                  v-for="seg in heroSegments"
                  :key="seg.id"
                  cx="50"
                  cy="50"
                  r="37"
                  fill="none"
                  :stroke="seg.color"
                  stroke-width="14"
                  stroke-linecap="butt"
                  :stroke-dasharray="seg.dashArray"
                  :stroke-dashoffset="seg.dashOffset"
                />
              </g>
              <!-- Crisp dividers between segments -->
              <line
                v-for="angle in segmentDividers"
                :key="angle"
                x1="50"
                y1="20"
                x2="50"
                y2="6"
                stroke="#18181B"
                stroke-width="1.6"
                :transform="`rotate(${angle} 50 50)`"
              />
              <!-- Inner white circle with ink border -->
              <circle
                cx="50"
                cy="50"
                r="29"
                fill="#FFFFFF"
                stroke="#18181B"
                stroke-width="1.8"
              />
            </svg>
            <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-[19px] font-extrabold leading-none text-ambis-ink">
                {{ averageProgress }}%
              </span>
              <span class="mt-0.5 text-[10px] font-semibold leading-none text-ambis-muted-hero">
                Selesai
              </span>
            </div>
          </div>

          <div class="min-w-0 flex-1">
            <h2 class="m-0 text-[17px] font-extrabold leading-tight text-ambis-ink">
              Progres Belajar
            </h2>
            <p class="m-0 mt-1 text-[12px] font-medium leading-snug text-ambis-muted-hero">
              Ringkasan target fokus &amp; tugasmu minggu ini
            </p>
            <div
              class="neo-border mt-2.5 inline-flex max-w-full items-center gap-1.5 rounded-pill bg-ambis-surface px-2.5 py-1 text-[11px] font-bold leading-none text-ambis-ink"
            >
              <Flame
                :size="13"
                :stroke-width="2"
                class="shrink-0 text-ambis-ink"
                fill="var(--ambis-fab-bg)"
              />
              <span class="truncate">Streak {{ appStore.user.streakDays }} Hari</span>
              <span aria-hidden="true">•</span>
              <Coins
                :size="13"
                :stroke-width="2"
                class="shrink-0 text-ambis-ink"
                fill="var(--ambis-hero-bg)"
              />
              <span class="shrink-0">{{ appStore.user.aiCoins }} Koin</span>
            </div>
          </div>
        </section>

        <!-- Borderless 2x2 Mini Progress Rings -->
        <section class="mb-6 grid grid-cols-2 gap-x-4 gap-y-3.5" aria-label="Progres per mata kuliah">
          <button
            v-for="course in appStore.courses"
            :key="course.id"
            type="button"
            class="m-0 flex min-w-0 cursor-pointer items-center gap-2.5 border-0 bg-transparent p-0 text-left"
            @click="openCourse(course.id)"
          >
            <svg viewBox="0 0 40 40" class="h-[38px] w-[38px] shrink-0" aria-hidden="true">
              <circle
                cx="20"
                cy="20"
                r="15.5"
                fill="none"
                stroke="#E4E4E7"
                stroke-width="5.5"
              />
              <circle
                cx="20"
                cy="20"
                r="15.5"
                fill="none"
                stroke="#18181B"
                stroke-width="7.2"
                stroke-linecap="round"
                transform="rotate(-90 20 20)"
                :stroke-dasharray="miniRingCircumference"
                :stroke-dashoffset="getMiniRingOffset(course.progress)"
              />
              <circle
                cx="20"
                cy="20"
                r="15.5"
                fill="none"
                :stroke="course.accentVar"
                stroke-width="4.4"
                stroke-linecap="round"
                transform="rotate(-90 20 20)"
                :stroke-dasharray="miniRingCircumference"
                :stroke-dashoffset="getMiniRingOffset(course.progress)"
              />
            </svg>
            <span class="min-w-0">
              <span class="block text-[12.5px] font-bold leading-tight text-ambis-ink">
                {{ course.name }}
              </span>
              <span class="mt-0.5 block text-[11.5px] font-medium leading-none text-ambis-muted">
                {{ course.progress }}%
              </span>
            </span>
          </button>
        </section>

        <!-- Semua Mata Kuliah Carousel (Full-Bleed Horizontal Scroll) -->
        <section class="mb-6">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="m-0 text-[15px] font-extrabold text-ambis-ink">
              Semua Mata Kuliah
            </h2>
            <button
              type="button"
              class="m-0 inline-flex cursor-pointer items-center gap-0.5 border-0 bg-transparent p-0 text-[11.5px] font-semibold text-ambis-muted"
              @click="router.push('/tabs/vault')"
            >
              <span>Lihat Vault</span>
              <ChevronRight :size="14" :stroke-width="2.2" />
            </button>
          </div>

          <div class="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
            <button
              v-for="course in appStore.courses"
              :key="course.id"
              type="button"
              class="neo-border m-0 flex h-[148px] w-[134px] min-w-[134px] shrink-0 cursor-pointer flex-col justify-between rounded-card p-3.5 text-left transition-transform active:scale-[0.98]"
              :style="{ backgroundColor: course.surfaceVar }"
              @click="openCourse(course.id)"
            >
              <span class="neo-badge-circle">
                <!-- Duotone inline SVG focal badge per course -->
                <svg
                  v-if="course.id === 'course-1'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="4" y="12" width="4" height="8" rx="1" fill="#DDD6FE" stroke="#18181B" stroke-width="1.8" />
                  <rect x="10" y="7" width="4" height="13" rx="1" fill="#7C3AED" stroke="#18181B" stroke-width="1.8" />
                  <rect x="16" y="4" width="4" height="16" rx="1" fill="#DDD6FE" stroke="#18181B" stroke-width="1.8" />
                </svg>
                <svg
                  v-else-if="course.id === 'course-2'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#7DD3FC" stroke="#18181B" stroke-width="1.8" />
                  <path d="M5 6.5V12C5 13.55 8.13 14.8 12 14.8C15.87 14.8 19 13.55 19 12V6.5" fill="#0EA5E9" fill-opacity="0.3" stroke="#18181B" stroke-width="1.8" />
                  <path d="M5 12V17.5C5 19.05 8.13 20.3 12 20.3C15.87 20.3 19 19.05 19 17.5V12" fill="#7DD3FC" fill-opacity="0.45" stroke="#18181B" stroke-width="1.8" />
                </svg>
                <svg
                  v-else-if="course.id === 'course-3'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="5" y="3.5" width="14" height="17" rx="2.5" fill="#BEF264" stroke="#18181B" stroke-width="1.8" />
                  <rect x="8" y="6.5" width="8" height="3.5" rx="0.8" fill="#FFFFFF" stroke="#18181B" stroke-width="1.5" />
                  <circle cx="9.2" cy="13.5" r="1" fill="#18181B" />
                  <circle cx="12" cy="13.5" r="1" fill="#18181B" />
                  <circle cx="14.8" cy="13.5" r="1" fill="#18181B" />
                  <circle cx="9.2" cy="17" r="1" fill="#18181B" />
                  <circle cx="12" cy="17" r="1" fill="#18181B" />
                  <circle cx="14.8" cy="17" r="1" fill="#18181B" />
                </svg>
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 18H15M10 21H14M12 3.5C8.69 3.5 6 6.19 6 9.5C6 11.75 7.24 13.71 9.07 14.74C9.64 15.06 10 15.66 10 16.32V17H14V16.32C14 15.66 14.36 15.06 14.93 14.74C16.76 13.71 18 11.75 18 9.5C18 6.19 15.31 3.5 12 3.5Z"
                    fill="#FED7AA"
                    stroke="#18181B"
                    stroke-width="1.8"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>

              <div>
                <p class="m-0 text-[13px] font-bold leading-tight text-ambis-ink">
                  {{ course.name }}
                </p>
                <p class="m-0 mt-1.5 inline-flex items-center gap-0.5 text-[11px] font-semibold text-ambis-muted-hero">
                  <span>Mulai Belajar</span>
                  <ChevronRight :size="12" :stroke-width="2.4" />
                </p>
              </div>
            </button>
          </div>
        </section>

        <!-- Tugas Prioritas -->
        <section>
          <div class="mb-3 flex items-center justify-between">
            <h2 class="m-0 text-[15px] font-extrabold text-ambis-ink">
              Tugas Prioritas
            </h2>
            <button
              type="button"
              class="neo-btn-lime m-0 cursor-pointer px-3.5 py-1.5 text-[11.5px] leading-none"
              @click="router.push('/tabs/tasks')"
            >
              + Tugas
            </button>
          </div>

          <div class="flex flex-col gap-3">
            <article
              v-for="task in priorityTasks"
              :key="task.id"
              class="neo-card flex items-center justify-between gap-3 p-3.5"
            >
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <span
                    class="h-2.5 w-2.5 shrink-0 rounded-full"
                    :style="{ backgroundColor: task.accentVar }"
                    aria-hidden="true"
                  />
                  <h3 class="m-0 truncate text-[13.5px] font-bold leading-tight text-ambis-ink">
                    {{ task.title }}
                  </h3>
                </div>
                <p class="m-0 mt-1 text-[11.5px] font-medium leading-snug text-ambis-muted">
                  {{ task.subtitle }}
                </p>
                <p class="m-0 mt-0.5 text-[11.5px] font-medium leading-snug text-ambis-muted">
                  {{ task.meta }}
                </p>
              </div>

              <button
                type="button"
                class="neo-btn-lime m-0 flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full p-0 text-[11px] font-extrabold leading-none"
                @click="router.push('/tabs/focus')"
              >
                Start
              </button>
            </article>
          </div>
        </section>
      </div>
    </ion-content>

    <DrawerMenuModal
      :is-open="isDrawerOpen"
      @close="isDrawerOpen = false"
    />
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonContent, IonPage, toastController, type ScrollCustomEvent } from '@ionic/vue';
import { Award, Bell, ChevronRight, Coins, Flame, Menu } from 'lucide-vue-next';
import { useAppStore } from '@/stores/useAppStore';
import DrawerMenuModal from '@/components/modals/DrawerMenuModal.vue';

interface PriorityTaskItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  accentVar: string;
}

const router = useRouter();
const appStore = useAppStore();

const isDrawerOpen = ref(false);
const isHeaderHidden = ref(false);
const lastScrollTop = ref(0);

// Ring constants
const heroRadius = 37;
const heroCircumference = 2 * Math.PI * heroRadius;
const miniRingCircumference = 2 * Math.PI * 15.5;

const averageProgress = computed(() => {
  if (appStore.courses.length === 0) return 0;
  const total = appStore.courses.reduce((sum, course) => sum + course.progress, 0);
  return Math.round(total / appStore.courses.length);
});

const heroSegments = computed(() => {
  const courses = appStore.courses;
  if (courses.length === 0) return [];
  const totalProgress = courses.reduce((sum, c) => sum + c.progress, 0);
  if (totalProgress <= 0) return [];

  let offset = 0;
  return courses.map((course) => {
    const portion = course.progress / totalProgress;
    const length = portion * heroCircumference;
    const segment = {
      id: course.id,
      color: course.accentVar,
      dashArray: `${length} ${heroCircumference}`,
      dashOffset: -offset,
    };
    offset += length;
    return segment;
  });
});

const segmentDividers = computed(() => {
  const courses = appStore.courses;
  if (courses.length <= 1) return [];
  const totalProgress = courses.reduce((sum, c) => sum + c.progress, 0);
  if (totalProgress <= 0) return [];

  let cumulative = 0;
  return courses.map((course) => {
    const angle = (cumulative / totalProgress) * 360;
    cumulative += course.progress;
    return angle;
  });
});

const priorityTasks: PriorityTaskItem[] = [
  {
    id: 'task-priority-1',
    title: 'Review Modul Manajemen Pemasaran',
    subtitle: 'Pertemuan 01 • 1/3 Sub-tugas',
    meta: '25 Menit/Sesi • Besok, 23:59',
    accentVar: 'var(--course-1-accent)',
  },
  {
    id: 'task-priority-2',
    title: 'Ringkas Bab 4 Riset Operasi',
    subtitle: 'Pertemuan 04 • 0/2 Sub-tugas',
    meta: '25 Menit/Sesi • Lusa, 17:00',
    accentVar: 'var(--course-3-accent)',
  },
];

function getMiniRingOffset(progress: number): number {
  const clamped = Math.max(0, Math.min(100, progress));
  return miniRingCircumference * (1 - clamped / 100);
}

function onContentScroll(event: ScrollCustomEvent) {
  const scrollTop = event.detail.scrollTop;
  if (scrollTop <= 16) {
    isHeaderHidden.value = false;
  } else if (scrollTop > lastScrollTop.value + 6) {
    isHeaderHidden.value = true;
  } else if (scrollTop < lastScrollTop.value - 6) {
    isHeaderHidden.value = false;
  }
  lastScrollTop.value = scrollTop;
}

function openCourse(courseId: string) {
  if (router.hasRoute('CourseDetail')) {
    router.push(`/vault/${courseId}`);
    return;
  }
  router.push('/tabs/vault');
}

async function showHeaderToast(message: string) {
  const toast = await toastController.create({
    message,
    duration: 2000,
    position: 'top',
  });
  await toast.present();
}
</script>
