<template>
    <PageBackdrop :photo="harbour" shaded>
        <div class="mx-auto my-auto grid w-full py-4 sm:py-8 lg:py-16 min-w-0 max-w-md items-center gap-7 sm:max-w-xl lg:max-w-6xl lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div class="min-w-0 text-white">
                <h1 class="mx-auto max-w-xl text-6xl font-bold leading-none text-balance sm:text-7xl lg:mx-0 lg:text-[clamp(4.5rem,7.5vw,6rem)]">
                    {{ $t('contact.title') }}
                </h1>
                <p class="mx-auto mt-5 max-w-lg text-base leading-7 text-pretty sm:text-lg lg:mx-0">
                    {{ $t('contact.lead') }}
                </p>
            </div>

            <aside class="w-full min-w-0 contact-postcard border border-spain-sand bg-spain-surface p-7 sm:p-12">
                <h2 class="text-2xl font-bold text-spain-wine sm:text-3xl">{{ $t('contact.cardTitle') }}</h2>
                <p class="mt-3 text-sm leading-6 text-spain-ink/70 sm:text-base">
                    {{ $t('contact.cardCopy') }}
                </p>

                <div class="mt-8 grid gap-4">
                    <a
                        href="https://github.com/kevin0018"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-12 items-center justify-center gap-2 bg-spain-red px-6 py-3 font-semibold text-white transition-colors hover:bg-spain-wine"
                    >
                        <Icon name="mdi:github" class="h-5 w-5"/>
                        {{ $t('contact.profile') }}
                    </a>
                    <a
                        href="https://github.com/kevin0018/Blog-de-Viajes/issues/new"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-12 items-center justify-center gap-2 border border-spain-red px-6 py-3 font-semibold text-spain-red transition-colors hover:bg-spain-yellow/20"
                    >
                        <Icon name="mdi:map-marker-plus-outline" class="h-5 w-5"/>
                        {{ $t('contact.suggest') }}
                    </a>
                </div>
            </aside>
        </div>
    </PageBackdrop>
</template>

<script setup lang="ts">
import { toSiteUrl } from "~/utils/site";
definePageMeta({photoBackdrop: true});

const {findDestination} = useTravelContent();
const harbour = computed(() => findDestination("copenhagen"));
const {locale} = useI18n();

useSeoMeta({
    title: computed(() => locale.value === "en" ? "Contact and collaboration · Travel Journal" : "Contacto y colaboración · Blog de Viajes"),
    description: computed(() => locale.value === "en" ? "Review the code, suggest a destination or contact Kevin Hernández through GitHub." : "Consulta el código, propón un destino o contacta con Kevin Hernández a través de GitHub."),
    ogTitle: computed(() => locale.value === "en" ? "Contact and collaboration" : "Contacto y colaboración"),
    ogDescription: computed(() => locale.value === "en" ? "Open source, destination suggestions and conversation about the project." : "Código abierto, propuestas de destinos y conversación sobre el proyecto."),
    ogImage: toSiteUrl("assets/images/header-bg-1920.webp"),
    ogType: "website",
    twitterCard: "summary_large_image",
});

useJsonLd({
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contacto y colaboración",
    url: toSiteUrl("contact"),
});
</script>

<style scoped>
.contact-postcard {
    border-top: .65rem solid transparent;
    border-image: repeating-linear-gradient(125deg, var(--color-spain-red) 0 1rem, var(--color-spain-paper) 1rem 2rem, var(--color-spain-yellow) 2rem 3rem, var(--color-spain-paper) 3rem 4rem) 10 0 0;
    box-shadow: .5rem .5rem 0 var(--color-spain-sand);
}
</style>
