<template>
    <section class="mx-auto max-w-[90rem] px-[clamp(1.25rem,5vw,5rem)] pb-20">
        <header class="relative flex items-center justify-between gap-6 py-8 lg:py-12">
            <div>
                <h1 class="text-balance text-[clamp(3.2rem,7.2vw,7.2rem)] font-bold leading-none tracking-[-0.06em]">
                    {{ $t('blog.title') }} <em class="text-spain-red">{{ $t('blog.accent') }}</em>
                </h1>
                <p class="mt-5 max-w-2xl text-pretty leading-relaxed text-spain-ink/75 sm:text-lg">
                    {{ $t('blog.intro') }}
                </p>
            </div>
            <JournalStamp class="hidden shrink-0 text-spain-red md:block md:w-40"/>
        </header>

        <div class="mb-6 flex flex-wrap items-center gap-x-4 border-y border-spain-sand md:gap-x-9">
            <button
                v-for="filter in filters" :key="filter" type="button" :aria-pressed="selected === filter"
                class="min-h-12 border-b-2 border-transparent focus-visible:outline-spain-wine text-sm font-bold transition-colors hover:text-spain-red aria-pressed:border-spain-red aria-pressed:text-spain-red sm:text-base"
                @click="selected = filter"
            >
                {{ $t(`blog.${filter}`) }}
            </button>
            <span aria-live="polite" class="sr-only ml-auto py-3 sm:not-sr-only sm:ml-auto font-mono text-xs uppercase tracking-widest">
                {{ posts.length }} {{ $t('blog.reads') }}
            </span>
        </div>

        <div class="journal-grid grid gap-4">
            <JournalCard v-for="(post, index) in posts" :key="post.slug" :post="post" :featured="index === 0"/>
        </div>

        <div class="mt-10 flex justify-center">
            <NuxtLink :to="localePath('/destinations')" class="inline-flex items-center gap-4 rounded-full bg-spain-red focus-visible:outline-spain-wine px-6 py-3.5 font-bold text-white hover:bg-spain-wine">
                {{ $t('blog.browse') }} <Icon name="mdi:arrow-right" class="size-5"/>
            </NuxtLink>
        </div>
    </section>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

const localePath = useLocalePath();
const {locale, t} = useI18n();
const {articles} = useTravelContent();
const filters = ["all", "cities", "planning"] as const;
const selected = useState<typeof filters[number]>("journal:filter", () => "all");
const posts = computed(() => articles.value.filter(post =>
    selected.value === "all" || Boolean(post.destinationId) === (selected.value === "cities"),
));

useSeoMeta({
    title: computed(() => locale.value === "en" ? "Travel advice and notes · Travel Journal" : "Consejos y notas de viaje · Blog de Viajes"),
    description: computed(() => t("blog.intro")),
    ogTitle: computed(() => locale.value === "en" ? "Travel advice and notes" : "Consejos y notas de viaje"),
    ogDescription: computed(() => locale.value === "en" ? "Practical stories for making better travel decisions." : "Artículos prácticos para preparar viajes con mejores decisiones."),
    ogImage: computed(() => toSiteUrl(articles.value[0]?.imagen)),
    ogType: "website",
    twitterCard: "summary_large_image",
});

useJsonLd({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${t("blog.title")} ${t("blog.accent")}`,
    url: toSiteUrl(locale.value === "en" ? "en/blog" : "blog"),
    blogPost: articles.value.map((article) => ({
        "@type": "BlogPosting",
        headline: article.titulo,
        url: toSiteUrl(`${locale.value === "en" ? "en/" : ""}blog/${article.slug}`),
    })),
});
</script>

<style scoped>
.journal-grid > article { min-height: 19rem; }
.journal-grid > article:first-child { min-height: 30rem; }

@media (min-width: 48rem) {
    .journal-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .journal-grid > article:first-child { grid-column: span 2; }
    .journal-grid > article:nth-child(6) { grid-column: span 2; }
}

@media (min-width: 64rem) {
    .journal-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
    .journal-grid > article { grid-column: span 5; min-height: 17rem; }
    .journal-grid > article:first-child { grid-column: span 7; grid-row: span 2; }
    .journal-grid > article:nth-child(4),
    .journal-grid > article:nth-child(5) { grid-column: span 6; min-height: 23rem; }
    .journal-grid > article:nth-child(n+6) { grid-column: span 4; min-height: 21rem; }
}
</style>
