export const SITE_URL = "https://kevin0018.github.io/Blog-de-Viajes/";

export const toSiteUrl = (path = "") => new URL(path.replace(/^\//, ""), SITE_URL).toString();

export function localizedPagePaths(
    destinations: readonly {id: string}[],
    articles: readonly {slug: string}[],
) {
    const paths = [
        "/", "/blog", "/destinations", "/about", "/contact",
        ...articles.map(({slug}) => `/blog/${slug}`),
        ...destinations.map(({id}) => `/destinations/${id}`),
    ];
    return [...paths, ...paths.map(path => path === "/" ? "/en" : `/en${path}`)];
}
