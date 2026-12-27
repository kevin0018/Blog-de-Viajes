<template>
    <header ref="headerElement" class="relative" :class="photographic ? 'bg-black/65' : 'bg-spain-paper'">
        <div class="text-white" :class="home ? 'absolute inset-x-0 top-0 z-10' : {'bg-spain-red': !photographic}">
            <AppMasthead :inert="showStickyHeader" :links="navLinks" :menu-open="mobileMenuOpen" @toggle="toggleMobileMenu"/>
        </div>
        <TravelCover v-if="home"/>
    </header>
    <transition name="sticky-nav">
        <header v-if="showStickyHeader" class="fixed inset-x-0 top-0 z-[60] text-white shadow-md" :class="photographic ? 'bg-spain-ink/95' : 'bg-spain-red'">
            <AppMasthead :links="navLinks" :menu-open="mobileMenuOpen" @toggle="toggleMobileMenu"/>
        </header>
    </transition>
    <Teleport to="body">
        <transition name="mobile-sheet">
            <div
                v-if="mobileMenuOpen"
                class="fixed inset-0 z-[100] lg:hidden"
                @keydown.esc="closeMobileMenu"
            >
                <button
                    type="button"
                    class="absolute inset-0 h-full w-full bg-spain-ink/70 backdrop-blur-[3px]"
                    :aria-label="$t('nav.close')"
                    @click="closeMobileMenu"
                />

                <section
                    id="mobile-navigation"
                    ref="mobileMenuPanel"
                    class="mobile-menu-panel absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-[2rem] border-t border-spain-sand bg-spain-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 text-spain-ink shadow-2xl"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="mobile-navigation-title"
                    @keydown.tab="trapMobileMenuFocus"
                >
                    <span class="mx-auto block h-1 w-10 rounded-full bg-spain-sand" aria-hidden="true"/>

                    <header class="mt-4 flex items-center gap-3 border-b border-spain-sand pb-5">
                        <img
                            :src="`${baseURL}assets/images/logo-viajes.svg`"
                            alt=""
                            width="44"
                            height="44"
                            class="h-11 w-11"
                        >
                        <div class="min-w-0 flex-1">
                            <p class="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-spain-red">
                                {{ $t('nav.menuKicker') }}
                            </p>
                            <h2 id="mobile-navigation-title" class="mt-1 text-2xl font-bold leading-none text-spain-wine">
                                {{ $t('nav.menuTitle') }}
                            </h2>
                        </div>
                        <button
                            ref="mobileMenuCloseButton"
                            type="button"
                            class="flex h-12 w-12 shrink-0 touch-manipulation items-center justify-center rounded-full border border-spain-sand bg-spain-surface text-spain-wine transition-colors active:bg-spain-yellow/25"
                            :aria-label="$t('nav.close')"
                            @click="closeMobileMenu"
                        >
                            <Icon name="mdi:close" class="h-6 w-6"/>
                        </button>
                    </header>

                    <nav class="mt-4" :aria-label="$t('nav.menuTitle')">
                        <ul class="grid gap-2">
                            <li v-for="link in navLinks" :key="link.to">
                                <nuxt-link
                                    :to="link.to"
                                    class="group flex min-h-[4.5rem] touch-manipulation items-center gap-4 rounded-2xl border border-spain-sand bg-spain-surface px-4 py-3 transition-[background-color,transform] active:scale-[0.985] active:bg-spain-yellow/15"
                                    @click="closeMobileMenu"
                                >
                                    <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-spain-wine text-white">
                                        <Icon :name="link.icon" class="h-6 w-6"/>
                                    </span>
                                    <span class="min-w-0 flex-1">
                                        <span class="block text-lg font-bold leading-tight text-spain-wine">{{ link.label }}</span>
                                        <span class="mt-1 block text-sm leading-5 text-spain-ink/60">{{ link.hint }}</span>
                                    </span>
                                    <Icon name="mdi:chevron-right" class="h-6 w-6 shrink-0 text-spain-red"/>
                                </nuxt-link>
                            </li>
                        </ul>
                    </nav>

                    <nuxt-link
                        :to="switchLocalePath(otherLocale)" :lang="otherLocale" :hreflang="otherLocale"
                        class="mt-4 flex min-h-14 touch-manipulation items-center justify-between rounded-2xl bg-spain-yellow px-5 font-semibold text-spain-ink transition-transform active:scale-[0.985]"
                        @click="closeMobileMenu"
                    >
                        <span class="inline-flex items-center gap-3">
                            <Icon name="mdi:translate" class="h-6 w-6"/>
                            {{ $t('language.switchTo') }}
                        </span>
                        <span class="font-mono text-xs uppercase tracking-[0.16em]">{{ otherLocale.toUpperCase() }}</span>
                    </nuxt-link>
                </section>
            </div>
        </transition>
    </Teleport>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

defineProps({home: Boolean, photographic: Boolean});
const {destinations} = useTravelContent();
const { app: { baseURL } } = useRuntimeConfig();
const route = useRoute();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const {locale, t} = useI18n();
const otherLocale = computed(() => locale.value === "es" ? "en" : "es");

const mobileMenuOpen = ref(false);
const showStickyHeader = ref(false);
const headerElement = ref(null);
const mobileMenuCloseButton = ref(null);
const mobileMenuPanel = ref(null);
const mobileMenuTrigger = ref(null);

const navLinks = computed(() => [
    {label: t("nav.destinations"), hint: t("nav.destinationsHint", {count: destinations.value.length}), icon: "mdi:map-marker-path", to: localePath("/destinations")},
    {label: t("nav.blog"), hint: t("nav.blogHint"), icon: "mdi:notebook-outline", to: localePath("/blog")},
    {label: t("nav.about"), hint: t("nav.aboutHint"), icon: "mdi:account-outline", to: localePath("/about")},
    {label: t("nav.contact"), hint: t("nav.contactHint"), icon: "mdi:message-text-outline", to: localePath("/contact")},
]);

const closeMobileMenu = () => {
    mobileMenuOpen.value = false;
};

const toggleMobileMenu = (event) => {
    if (!mobileMenuOpen.value) {
        mobileMenuTrigger.value = event.currentTarget;
    }
    mobileMenuOpen.value = !mobileMenuOpen.value;
};

const trapMobileMenuFocus = (event) => {
    const focusable = [...(mobileMenuPanel.value?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? [])];
    const first = focusable[0];
    const last = focusable.at(-1);

    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
    }
};

const updateStickyHeader = () => {
    const headerHeight = headerElement.value?.offsetHeight ?? 0;
    const shouldShow = window.scrollY > Math.max(headerHeight - 64, 160);

    showStickyHeader.value = shouldShow;

};

onMounted(() => {
    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, {passive: true});
    window.addEventListener("resize", updateStickyHeader);
});

onBeforeUnmount(() => {
    window.removeEventListener("scroll", updateStickyHeader);
    window.removeEventListener("resize", updateStickyHeader);
    document.body.style.overflow = "";
    document.querySelector(".app-wrapper")?.removeAttribute("inert");
});

watch(() => route.path, async () => {
    closeMobileMenu();
    await nextTick();
    updateStickyHeader();
});

watch(mobileMenuOpen, async (isOpen) => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const appWrapper = document.querySelector(".app-wrapper");
    if (isOpen) {
        appWrapper?.setAttribute("inert", "");
        await nextTick();
        mobileMenuCloseButton.value?.focus();
    } else {
        appWrapper?.removeAttribute("inert");
        await nextTick();
        mobileMenuTrigger.value?.focus();
    }
});
</script>

<style scoped>
.mobile-sheet-enter-active,
.mobile-sheet-leave-active {
    transition: opacity 220ms ease-out;
}

.mobile-sheet-enter-active .mobile-menu-panel,
.mobile-sheet-leave-active .mobile-menu-panel {
    transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-sheet-enter-from,
.mobile-sheet-leave-to {
    opacity: 0;
}

.mobile-sheet-enter-from .mobile-menu-panel,
.mobile-sheet-leave-to .mobile-menu-panel {
    transform: translateY(100%);
}

.sticky-nav-enter-active,
.sticky-nav-leave-active {
    transition: transform 0.3s ease, opacity 0.3s ease;
}

.sticky-nav-enter-from,
.sticky-nav-leave-to {
    transform: translateY(-100%);
    opacity: 0;
}

</style>
