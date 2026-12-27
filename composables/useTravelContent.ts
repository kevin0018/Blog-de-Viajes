import {articles as spanishArticles} from "~/data/articles";
import {destinations as spanishDestinations, coverDestinationIds, homeDestinationIds} from "~/data/destinations";
import {englishArticles, englishDestinations} from "~/data/content.en";
import {formatDurations} from "~/utils/itinerary";

export const useTravelContent = () => {
    const {locale, localeProperties} = useI18n();
    const articles = computed(() => locale.value === "en" ? englishArticles : spanishArticles);
    const destinations = computed(() => locale.value === "en" ? englishDestinations : spanishDestinations);

    const findDestination = (slug: string) => destinations.value.find((destination) => destination.id === slug);

    return {
        articles,
        durationChoices: computed(() => formatDurations(localeProperties.value.language ?? locale.value)),
        destinations,
        coverDestinations: computed(() => coverDestinationIds.map(findDestination).filter(city => city !== undefined)),
        homeDestinations: computed(() => destinations.value.filter(({id}) => homeDestinationIds.includes(id))),
        findArticle: (slug: string) => articles.value.find((article) => article.slug === slug),
        findDestination,
    };
};
