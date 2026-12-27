<template>
    <div>
        <section id="destinos-home" class="mx-auto max-w-[90rem] scroll-mt-24 px-[clamp(1.25rem,5vw,5rem)] py-12 lg:py-16">
            <div class="mb-7 flex flex-wrap items-end justify-between gap-5">
                <div>
                    <h2 class="section-title text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{{ $t('home.destinationsTitle', homeDestinations.length) }}</h2>
                    <p class="mt-2 text-spain-ink/75">{{ $t('home.destinationsCopy') }}</p>
                </div>
                <div class="flex items-center gap-3">
                    <NuxtLink :to="localePath('/destinations')" class="mr-3 inline-flex items-center gap-3 py-2 font-bold text-spain-red hover:underline focus-visible:outline-spain-wine">
                        {{ $t('home.allDestinations') }}
                        <Icon name="mdi:arrow-right" class="size-5"/>
                    </NuxtLink>
                    <button
                        v-for="step in [-1, 1]" :key="step" type="button"
                        :aria-label="step < 0 ? $t('home.previousDestinations') : $t('home.moreDestinations')"
                        class="grid size-11 place-items-center rounded-full border border-spain-red text-spain-red focus-visible:outline-spain-wine hover:bg-spain-red hover:text-white lg:hidden"
                        @click="moveCarousel(step)"
                    >
                        <Icon :name="step < 0 ? 'mdi:arrow-left' : 'mdi:arrow-right'" class="size-5"/>
                    </button>
                </div>
            </div>

            <div ref="carousel" class="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 lg:grid lg:grid-cols-4 lg:overflow-visible">
                <article v-for="city in homeDestinations" :key="city.id" class="group flex w-[78vw] flex-col max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none">
                    <div class="relative isolate flex aspect-[4/5] flex-col overflow-hidden bg-spain-ink">
                        <OptimizedImage
                            :src="baseURL + city.imagen" :alt="city.alt" width="640" height="800" sizes="(min-width: 64rem) 24vw, 20rem"
                            loading="lazy" decoding="async" class="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                        />
                        <div class="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/15 to-transparent"/>
                        <span class="absolute top-4 left-4 bg-spain-yellow px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider">{{ city.estancia }}</span>
                        <div class="mt-auto flex items-end justify-between gap-1 p-5 text-white">
                            <div>
                                <p class="relative mb-2 font-mono text-xs uppercase tracking-wider">{{ city.pais }}</p>
                                <h3 class="text-[clamp(1.65rem,2.4vw,2.25rem)] font-bold leading-tight">
                                    <NuxtLink :to="localePath(`/destinations/${city.id}`)" class="after:absolute after:inset-0 focus-visible:after:outline-4 focus-visible:after:-outline-offset-4 focus-visible:after:outline-spain-yellow">
                                        {{ city.nombre }}
                                    </NuxtLink>
                                </h3>
                            </div>
                            <Icon name="mdi:arrow-top-right" class="pointer-events-none relative size-6 shrink-0"/>
                        </div>
                    </div>
                    <p class="mt-4 flex-1 leading-relaxed text-spain-ink/80">{{ city.descripcion }}</p>
                    <PhotoCredit :photo="city" class="mt-3 block text-spain-ink/70"/>
                </article>
            </div>
        </section>

        <section class="mx-auto max-w-[90rem] px-[clamp(1.25rem,5vw,5rem)] pb-16">
            <div class="flex flex-wrap items-center justify-between gap-3 border-t border-spain-sand pt-10 pb-6">
                <h2 class="section-title text-4xl font-bold tracking-tight sm:text-5xl">{{ $t('blog.selection') }}</h2>
                <NuxtLink :to="localePath('/blog')" class="inline-flex items-center gap-3 py-2 font-bold text-spain-red hover:underline focus-visible:outline-spain-wine">
                    {{ $t('blog.more') }} <Icon name="mdi:arrow-right" class="size-5"/>
                </NuxtLink>
            </div>
            <div class="grid gap-5 md:grid-cols-2">
                <JournalCard v-for="post in stories" :key="post.slug" :post="post" label-at-top class="min-h-80 lg:min-h-96"/>
            </div>
        </section>

        <section class="mx-auto max-w-[90rem] px-[clamp(1.25rem,5vw,5rem)] pb-8 lg:pb-12">
            <div class="grid grid-cols-[1fr_39%] items-center gap-x-4 gap-y-2 sm:gap-y-3 border-t border-spain-sand pt-7 sm:grid-cols-[minmax(0,0.7fr)_1fr] sm:gap-x-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-x-16 lg:pt-10">
                <AboutPhoto compact class="col-start-2 row-start-1 row-span-2 sm:col-start-1"/>
                <h2 class="section-title col-start-1 row-start-1 text-[clamp(1.8rem,8vw,2.25rem)] font-bold leading-tight tracking-tight self-end sm:col-start-2 lg:text-5xl">
                    {{ $t('home.aboutTitle') }}
                </h2>
                <div class="col-start-1 row-start-2 self-start sm:col-start-2">
                    <p class="max-w-xl text-pretty leading-relaxed text-spain-ink/80 sm:text-lg">
                        {{ $t('home.aboutCopy') }}
                    </p>
                    <NuxtLink :to="localePath('/about')" class="mt-2 inline-flex items-center gap-2 text-sm sm:text-base sm:gap-3 border-b border-spain-red py-3 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
                        {{ $t('home.aboutCta') }}
                        <Icon name="mdi:arrow-right" class="size-5"/>
                    </NuxtLink>
                </div>
            </div>
        </section>

        <button
            v-if="showBackTop" :aria-label="$t('common.backTop')"
            class="fixed right-6 bottom-8 z-10 rounded-full bg-spain-red p-3 text-white shadow-lg hover:bg-spain-wine"
            @click="scrollToTop"
        >
            <Icon name="mdi:arrow-up" class="size-6"/>
        </button>
    </div>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

const { app: { baseURL } } = useRuntimeConfig();
const localePath = useLocalePath();
const { locale } = useI18n();
const { homeDestinations, articles } = useTravelContent();
const stories = computed(() => articles.value.filter(post => ["sydney-from-the-ferry", "pack-light"].includes(post.slug)));

useSeoMeta({
    title: computed(() => locale.value === "en" ? "Travel Journal · Guides and escapes at your own pace" : "Blog de Viajes · Guías y escapadas a tu ritmo"),
    description: computed(() => locale.value === "en" ? "Discover destinations, read practical advice and build an itinerary you can save and share." : "Descubre destinos, lee consejos prácticos y construye un itinerario que puedes guardar y compartir."),
    ogTitle: computed(() => locale.value === "en" ? "Travel Journal · Guides and escapes at your own pace" : "Blog de Viajes · Guías y escapadas a tu ritmo"),
    ogDescription: computed(() => locale.value === "en" ? "Destinations, stories and a planner for creating an escape at your own pace." : "Destinos, lecturas y un planificador para preparar escapadas a tu ritmo."),
    ogImage: toSiteUrl("assets/images/lisbon.jpg"),
    ogType: "website",
    twitterCard: "summary_large_image",
});

useJsonLd({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: locale.value === "en" ? "Travel Journal" : "Blog de Viajes",
    url: toSiteUrl(locale.value === "en" ? "en" : ""),
    description: locale.value === "en" ? "City guides, travel advice and an itinerary planner." : "Guías de ciudades, consejos de viaje y un planificador de itinerarios.",
    author: { "@type": "Person", name: "Kevin Hernández" },
});

const carousel = ref<HTMLElement | null>(null);
const motion = (): ScrollBehavior => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
const moveCarousel = (step: number) => {
    const list = carousel.value;
    if (!list) return;
    const [first, second] = list.children;
    if (!first || !second) return;
    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({ left: step * distance, behavior: motion() });
};

const showBackTop = ref(false);
const updateBackTop = () => {
    showBackTop.value = window.scrollY > 300;
};
const scrollToTop = () => window.scrollTo({ top: 0, behavior: motion() });
onMounted(() => window.addEventListener("scroll", updateBackTop, {passive: true}));
onBeforeUnmount(() => window.removeEventListener("scroll", updateBackTop));
</script>
