<template>
    <div class="app-wrapper" :class="{'photo-layout': route.meta.photoBackdrop}">
        <AppHeader :home="homePage" :photographic="route.meta.photoBackdrop" />
        <main>
            <NuxtPage />
        </main>
        <AppFooter />
    </div>
</template>

<script setup>
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";

const route = useRoute();
const localeRoutePath = computed(() => route.path.replace(/^\/en(?=\/|$)/, "") || "/");
const head = useLocaleHead({seo: true});
useHead(() => ({
    htmlAttrs: head.value.htmlAttrs,
    link: head.value.link,
    meta: head.value.meta,
}));
const homePage = computed(() => localeRoutePath.value === "/");
</script>

<style>
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
}

.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

/* The page photograph spans the masthead, main content and footer. */
.photo-layout {
  position: relative;
  isolation: isolate;
  background: var(--color-spain-ink);
}

.photo-layout > main {
  display: grid;
}

.photo-layout > footer {
  background: rgb(18 14 11 / 74%);
  border-top: 1px solid rgb(255 255 255 / 28%);
}
</style>
