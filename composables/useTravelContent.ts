import {articles as spanishArticles} from "~/data/articles";
import {destinations as spanishDestinations, homeDestinationIds} from "~/data/destinations";
import {englishArticles, englishDestinations} from "~/data/content.en";

export const useTravelContent = () => {
    const {locale} = useI18n();
    const articles = computed(() => locale.value === "en" ? englishArticles : spanishArticles);
    const destinations = computed(() => locale.value === "en" ? englishDestinations : spanishDestinations);

    return {
        articles,
        destinations,
        homeDestinations: computed(() => destinations.value.filter(({id}) => homeDestinationIds.includes(id))),
        findArticle: (slug: string) => articles.value.find((article) => article.slug === slug),
        findDestination: (slug: string) => destinations.value.find((destination) => destination.id === slug),
    };
};
