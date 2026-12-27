<template>
    <article class="mx-auto max-w-[90rem] px-[clamp(1.25rem,5vw,5rem)] pb-16">
        <NuxtLink :to="localePath('/blog')" class="my-4 inline-flex items-center gap-2 py-2 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
            <Icon name="mdi:arrow-left" class="size-5"/> {{ $t('blog.back') }}
        </NuxtLink>
        <header class="grid items-center gap-8 border-b border-spain-sand pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-16">
            <div>
                <p class="editorial-label">
                    {{ city ? city.nombre + ' · ' : '' }}{{ article.categoria }}
                </p>
                <h1 class="mt-5 text-balance text-[clamp(2.6rem,5vw,5rem)] font-bold leading-[1.03] tracking-[-0.045em]">
                    {{ article.titulo }}
                </h1>
                <p class="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-spain-ink/80 lg:text-xl">
                    {{ article.introduccion }}
                </p>
                <NuxtLink :to="guidePath" class="mt-6 inline-flex items-center gap-3 border-b border-spain-red py-2 font-bold text-spain-red hover:text-spain-wine focus-visible:outline-spain-wine">
                    <Icon name="mdi:map-marker-path" class="size-5"/>{{ guideLabel }}<Icon name="mdi:arrow-right" class="size-5"/>
                </NuxtLink>
            </div>
            <figure>
                <OptimizedImage
                    :src="baseURL + article.imagen" :alt="article.alt" width="960" height="960" sizes="(min-width: 64rem) 45vw, 100vw"
                    fetchpriority="high" decoding="async" class="aspect-[4/3] w-full object-cover lg:aspect-square"
                />
                <figcaption class="mt-2 text-right text-spain-ink/70">
                    <PhotoCredit :photo="article"/>
                </figcaption>
            </figure>
        </header>

        <div class="mx-auto grid max-w-6xl gap-10 py-12 md:grid-cols-[minmax(12rem,1fr)_minmax(0,2.4fr)] lg:gap-20 lg:py-20">
            <nav class="self-start md:sticky md:top-28" :aria-label="$t('blog.contents')">
                <p class="editorial-label mb-4">{{ $t('blog.contents') }}</p>
                <ol>
                    <li v-for="(section, index) in article.secciones" :key="section.titulo" class="border-b border-spain-sand">
                        <a :href="`#section-${index + 1}`" class="flex items-baseline gap-4 py-3 hover:text-spain-red focus-visible:outline-spain-wine">
                            <span class="font-mono text-xs text-spain-red">{{ String(index + 1).padStart(2, '0') }}</span>
                            {{ section.titulo }}
                        </a>
                    </li>
                </ol>
            </nav>
            <div class="max-w-[42rem] space-y-12">
                <section v-for="(section, index) in article.secciones" :id="`section-${index + 1}`" :key="section.titulo" class="scroll-mt-28 focus-visible:outline-spain-wine" tabindex="-1">
                    <h2 class="text-balance text-3xl font-bold leading-tight text-spain-wine sm:text-4xl">{{ section.titulo }}</h2>
                    <div class="mt-5 space-y-4 text-lg leading-[1.8] sm:text-xl">
                        <p v-for="paragraph in section.parrafos" :key="paragraph">{{ paragraph }}</p>
                    </div>
                    <ul v-if="section.puntos" class="mt-6 grid gap-3 border-l-4 border-spain-yellow bg-spain-surface p-6">
                        <li v-for="point in section.puntos" :key="point" class="flex gap-3 leading-7">
                            <Icon name="mdi:check" class="mt-1 size-5 shrink-0 text-spain-red"/>
                            <span>{{ point }}</span>
                        </li>
                    </ul>
                </section>
                <NuxtLink :to="guidePath" class="inline-flex items-center gap-4 rounded-full bg-spain-red px-6 py-3.5 font-bold text-white hover:bg-spain-wine focus-visible:outline-spain-wine">
                    {{ guideLabel }} <Icon name="mdi:arrow-right" class="size-5"/>
                </NuxtLink>
            </div>
        </div>

        <aside v-if="nextPost" class="border-t border-spain-sand pt-8">
            <NuxtLink :to="localePath(`/blog/${nextPost.slug}`)" class="group flex focus-visible:outline-spain-wine items-center justify-between gap-6">
                <div>
                    <p class="editorial-label">{{ $t('blog.next') }}</p>
                    <h2 class="mt-3 text-balance text-3xl leading-tight group-hover:text-spain-red focus-visible:outline-spain-wine sm:text-5xl">{{ nextPost.titulo }}</h2>
                </div>
                <Icon name="mdi:arrow-right" class="size-10 shrink-0 text-spain-red transition-transform group-hover:translate-x-1"/>
            </NuxtLink>
        </aside>
    </article>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";

const route = useRoute();
const localePath = useLocalePath();
const {locale, t} = useI18n();
const { app: { baseURL } } = useRuntimeConfig();
const slug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug;
const {articles, findArticle, findDestination} = useTravelContent();
const initialArticle = findArticle(slug ?? "");

if (!initialArticle) {
    throw createError({
        statusCode: 404,
        statusMessage: t("blog.notFound"),
    });
}
const article = computed(() => findArticle(slug ?? "")!);

const city = computed(() => article.value.destinationId && findDestination(article.value.destinationId));
const guidePath = computed(() => localePath(city.value ? `/destinations/${city.value.id}` : "/destinations"));
const guideLabel = computed(() => city.value ? t("blog.guide", {city: city.value.nombre}) : t("blog.browse"));
const nextPost = computed(() => {
    const index = articles.value.findIndex(post => post.slug === slug);
    return articles.value[(index + 1) % articles.value.length];
});

useSeoMeta({
    title: computed(() => `${article.value.titulo} · ${locale.value === "en" ? "Travel Journal" : "Blog de Viajes"}`),
    description: computed(() => article.value.resumen),
    ogTitle: computed(() => article.value.titulo),
    ogDescription: computed(() => article.value.resumen),
    ogImage: computed(() => toSiteUrl(article.value.imagen)),
    ogType: "article",
    twitterCard: "summary_large_image",
});

useJsonLd([
    {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.value!.titulo,
        description: article.value!.resumen,
        image: toSiteUrl(article.value!.imagen),
        mainEntityOfPage: toSiteUrl(`${locale.value === "en" ? "en/" : ""}blog/${article.value!.slug}`),
        author: { "@type": "Person", name: "Kevin Hernández" },
        inLanguage: locale.value,
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: t("nav.home"), item: toSiteUrl(locale.value === "en" ? "en" : "") },
            { "@type": "ListItem", position: 2, name: t("nav.blog"), item: toSiteUrl(`${locale.value === "en" ? "en/" : ""}blog`) },
            { "@type": "ListItem", position: 3, name: article.value!.titulo, item: toSiteUrl(`${locale.value === "en" ? "en/" : ""}blog/${article.value!.slug}`) },
        ],
    },
]);
</script>
