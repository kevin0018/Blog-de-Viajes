<template>
    <nav class="relative mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-3 sm:px-[clamp(1.25rem,5vw,5rem)] sm:h-20">
        <nuxt-link
            :to="localePath('/')"
            :aria-label="$t('nav.home')"
            class="flex items-center gap-2 sm:gap-3 transition-opacity hover:opacity-75"
        >
            <img
                :src="`${baseURL}assets/images/logo-viajes.svg`"
                alt=""
                width="40"
                height="40"
                class="size-8 sm:size-10"
            >
            <span class="font-display text-[clamp(1.0625rem,5.5vw,1.5rem)] font-bold sm:text-3xl tracking-tight">{{ $t('brand') }}</span>
        </nuxt-link>

        <div class="ml-auto hidden items-center gap-8 font-medium lg:flex">
            <nuxt-link
                v-for="link in links"
                :key="link.to"
                :to="link.to"
                active-class="underline underline-offset-8"
                class="transition-colors hover:text-spain-yellow"
            >
                {{ link.label }}
            </nuxt-link>
        </div>

        <div role="group" :aria-label="$t('language.label')" class="language-switch ml-auto flex shrink-0 items-center font-mono text-sm lg:ml-8">
            <template v-for="{code, name} in locales" :key="code">
                <span v-if="code === locale" aria-current="true" class="grid size-11 place-items-center font-bold underline decoration-spain-yellow decoration-2 underline-offset-[6px]">
                    <span aria-hidden="true">{{ code.toUpperCase() }}</span>
                    <span class="sr-only">{{ name }}</span>
                </span>
                <NuxtLink
                    v-else
                    :to="languagePath(code)" :lang="code" :hreflang="code"
                    :aria-label="$t('language.switchTo')" :title="name"
                    class="grid size-11 touch-manipulation place-items-center rounded-full hover:bg-white/15 hover:text-spain-yellow"
                >
                    {{ code.toUpperCase() }}
                </NuxtLink>
            </template>
        </div>

        <button
            :aria-label="$t('nav.open')"
            :aria-expanded="menuOpen"
            aria-controls="mobile-navigation"
            class="flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-full transition-colors active:bg-white/15 lg:hidden"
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
const {locale, locales} = useI18n();
const mounted = ref(false);
onMounted(() => { mounted.value = true; });

function languagePath(code: "es" | "en") {
    const path = switchLocalePath(code);
    // Prerendered pages know neither the visitor's query nor the fragment.
    return mounted.value ? path : path.split(/[?#]/, 1)[0]!;
}
</script>

<style scoped>
.language-switch {
    background: linear-gradient(currentColor, currentColor) center / 1px .8rem no-repeat;
}
</style>
