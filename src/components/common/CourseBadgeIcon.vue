<template>
  <!-- Manajemen Pemasaran: Bar Chart -->
  <svg
    v-if="courseId === 'course-1'"
    viewBox="0 0 24 24"
    class="h-5 w-5"
    fill="none"
    aria-hidden="true"
  >
    <rect x="4" y="12" width="4" height="8" rx="1" fill="#DDD6FE" stroke="#18181B" stroke-width="1.8" />
    <rect x="10" y="7" width="4" height="13" rx="1" fill="#7C3AED" stroke="#18181B" stroke-width="1.8" />
    <rect x="16" y="4" width="4" height="16" rx="1" fill="#DDD6FE" stroke="#18181B" stroke-width="1.8" />
  </svg>

  <!-- Sistem Informasi: Database Cylinder -->
  <svg
    v-else-if="courseId === 'course-2'"
    viewBox="0 0 24 24"
    class="h-5 w-5"
    fill="none"
    aria-hidden="true"
  >
    <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#7DD3FC" stroke="#18181B" stroke-width="1.8" />
    <path d="M5 6.5V12C5 13.55 8.13 14.8 12 14.8C15.87 14.8 19 13.55 19 12V6.5" fill="#0EA5E9" fill-opacity="0.3" stroke="#18181B" stroke-width="1.8" />
    <path d="M5 12V17.5C5 19.05 8.13 20.3 12 20.3C15.87 20.3 19 19.05 19 17.5V12" fill="#7DD3FC" fill-opacity="0.45" stroke="#18181B" stroke-width="1.8" />
  </svg>

  <!-- Riset Operasi: Calculator -->
  <svg
    v-else-if="courseId === 'course-3'"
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

  <!-- Kewirausahaan (default): Lightbulb -->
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
</template>

<script setup lang="ts">
defineProps<{
  courseId: string;
}>();
</script>
