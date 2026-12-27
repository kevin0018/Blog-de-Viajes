<template>
    <nav class="relative mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-[clamp(1.25rem,5vw,5rem)] sm:h-20">
        <nuxt-link
            :to="localePath('/')"
            :aria-label="$t('nav.home')"
            class="flex items-center gap-3 transition-opacity hover:opacity-75"
        >
            <img
                :src="`${baseURL}assets/images/logo-viajes.svg`"
                alt=""
                width="40"
                height="40"
                class="h-10 w-10"
            >
            <span class="font-display text-2xl font-bold sm:text-3xl tracking-tight">{{ $t('brand') }}</span>
        </nuxt-link>

        <div class="hidden items-center gap-8 font-medium lg:flex">
            <nuxt-link
                v-for="link in links"
                :key="link.to"
                :to="link.to"
                active-class="underline underline-offset-8"
                class="transition-colors hover:text-spain-yellow"
            >
                {{ link.label }}
            </nuxt-link>
            <nuxt-link :to="switchLocalePath(otherLocale)" class="rounded-full border border-white/40 px-3 py-1 font-mono text-xs" :aria-label="$t('language.switchTo')">{{ otherLocale.toUpperCase() }}</nuxt-link>
        </div>

        <button
            :aria-label="$t('nav.open')"
            :aria-expanded="menuOpen"
            aria-controls="mobile-navigation"
            class="flex h-12 w-12 touch-manipulation items-center justify-center rounded-full transition-colors active:bg-white/15 lg:hidden"
            @click="$emit('toggle', $event)"
        >
            <Icon
                :name="menuOpen ? 'mdi:close' : 'mdi:menu'"
                class="h-6 w-6"
            />
        </button>
    </nav>
</template>

<script setup lang="ts">
defineProps<{links: {to: string; label: string}[]; menuOpen: boolean}>();
defineEmits<{toggle: [event: MouseEvent]}>();
const {app: {baseURL}} = useRuntimeConfig();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const {locale} = useI18n();
const otherLocale = computed(() => locale.value === "es" ? "en" : "es");
</script>
