import type { TravelArticle } from "~/types/article";
import type { Destination } from "~/types/destination";
import { cityArticles } from "./city-stories";
import { planningArticles as spanishArticles } from "~/data/articles";
import { destinations as spanishDestinations } from "~/data/destinations";

const destinationCopy: Record<string, Pick<Destination, "nombre" | "pais" | "alt" | "descripcion" | "estancia" | "mejorEpoca" | "planes" | "stops">> = {
    paris: {nombre: "Paris", pais: "France", alt: "The Eiffel Tower above the Paris skyline", descripcion: "Walks along the Seine, small galleries and cafés overlooking the city.", estancia: "3–4 days", mejorEpoca: "Spring or autumn", planes: ["Walk across the Seine from Île de la Cité to the Latin Quarter.", "Save an early morning for Montmartre before its streets fill up.", "End the day at Trocadéro as the city lights come on."], stops: [{id: "ile-cite", title: "Île de la Cité", description: "Notre-Dame, the banks of the Seine and a natural place to begin."}, {id: "barrio-latino", title: "Latin Quarter", description: "Bookshops, gardens and small streets made for walking."}, {id: "montmartre", title: "Montmartre", description: "A morning of stairs, studios and rooftop views."}, {id: "marais", title: "Le Marais", description: "Courtyards, galleries and a long pause around Place des Vosges."}, {id: "trocadero", title: "Trocadéro", description: "The last light of the day opposite the Eiffel Tower."}]},
    rome: {nombre: "Rome", pais: "Italy", alt: "The Colosseum in Rome at sunset", descripcion: "Open-air history, lively squares and meals that always run long.", estancia: "3 days", mejorEpoca: "April, May or October", planes: ["Start early at the Colosseum, Forum and Palatine Hill.", "Walk slowly from Piazza Navona to the Pantheon.", "Cross into Trastevere and finish with a long dinner."], stops: [{id: "coliseo", title: "Colosseum and Forum", description: "Monumental ruins before the heat and queues arrive."}, {id: "panteon", title: "Pantheon", description: "A walk linking the historic squares of central Rome."}, {id: "trastevere", title: "Trastevere", description: "Lanes, small squares and dinner without watching the clock."}, {id: "vaticano", title: "Vatican City", description: "Museums and basilica on a route best booked ahead."}, {id: "villa-borghese", title: "Villa Borghese", description: "A green pause between visits."}]},
    tokyo: {nombre: "Tokyo", pais: "Japan", alt: "Tokyo skyscrapers and neon signs at night", descripcion: "Tradition and neon coexist in a city that can never be explored in only one way.", estancia: "5–6 days", mejorEpoca: "Spring or autumn", planes: ["Contrast Asakusa's temples with Shinjuku's neon.", "Explore Yanaka and its small shops early in the day.", "Reach an observation deck at sunset to understand the city's scale."], stops: [{id: "asakusa", title: "Asakusa", description: "Temples and shopping streets as the district wakes up."}, {id: "yanaka", title: "Yanaka", description: "Low houses, workshops and a more intimate Tokyo."}, {id: "shibuya", title: "Shibuya", description: "Crossings, rooftops and the contemporary pulse of the city."}, {id: "meiji", title: "Meiji Shrine", description: "A quiet walk among trees before reaching Harajuku."}, {id: "shinjuku", title: "Shinjuku", description: "Neon, alleys and an observation deck to end the day."}]},
    london: {nombre: "London", pais: "United Kingdom", alt: "Big Ben and the Houses of Parliament beside the Thames", descripcion: "Markets, museums and characterful neighbourhoods to explore without watching the clock.", estancia: "4 days", mejorEpoca: "May, June or September", planes: ["Follow the Thames from Westminster to Borough Market.", "Choose one major museum and leave room for a nearby neighbourhood.", "Save a morning for the stalls and façades of Notting Hill."], stops: [{id: "westminster", title: "Westminster", description: "Parliament, the abbey and the start of a walk by the Thames."}, {id: "borough-market", title: "Borough Market", description: "Food, industrial architecture and a lively atmosphere."}, {id: "south-kensington", title: "South Kensington", description: "Choose one museum and give it time."}, {id: "notting-hill", title: "Notting Hill", description: "Colourful façades and Portobello stalls early in the day."}, {id: "greenwich", title: "Greenwich", description: "A river boat, the park and views over London's skyline."}]},
    "new-york": {nombre: "New York", pais: "United States", alt: "The Empire State Building and New York skyline at dusk", descripcion: "Skyscrapers, endless neighbourhoods and an energy that changes at every corner.", estancia: "5 days", mejorEpoca: "May, June or October", planes: ["Cross Brooklyn Bridge early and have breakfast on the other side.", "Spend an afternoon in Central Park and one major museum.", "Watch night fall over Manhattan from an observation deck."], stops: [{id: "brooklyn-bridge", title: "Brooklyn Bridge", description: "Cross early towards DUMBO with Manhattan behind you."}, {id: "central-park", title: "Central Park", description: "A long pause between neighbourhoods and avenues."}, {id: "high-line", title: "High Line", description: "Architecture, elevated gardens and Manhattan's west side."}, {id: "lower-east-side", title: "Lower East Side", description: "Small shops, cafés and layers of immigrant history."}, {id: "top-of-the-rock", title: "Top of the Rock", description: "The skyline as night begins to fall."}]},
    barcelona: {nombre: "Barcelona", pais: "Spain", alt: "Aerial view of Barcelona's streets and buildings", descripcion: "Architecture, sea and streets with a life of their own between Eixample and the coast.", estancia: "3 days", mejorEpoca: "May, June or September", planes: ["Walk through Eixample following its modernist façades.", "Get lost in El Born and continue towards the seafront.", "Climb Montjuïc late in the day and watch the light change."], stops: [{id: "eixample", title: "Eixample", description: "A modernist route through courtyards, chamfered corners and grand façades."}, {id: "born", title: "El Born", description: "Medieval streets, small workshops and hidden squares."}, {id: "barceloneta", title: "Barceloneta", description: "From the market to the sea at the neighbourhood's pace."}, {id: "gracia", title: "Gràcia", description: "Local squares on a different scale from the monumental centre."}, {id: "montjuic", title: "Montjuïc", description: "Gardens, culture and the last light over city and port."}]},
    lisbon: {
        nombre: "Lisbon",
        pais: "Portugal",
        alt: "A yellow tram rounds a corner between Lisbon façades.",
        descripcion: "From Alfama’s lanes to the Tagus waterfront, the best reason to climb another hill is the view on the way down.",
        estancia: "3 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Climb through Alfama and pause at Santa Luzia to trace the rooftops down to the Tagus.",
            "Walk down from Chiado to Praça do Comércio and follow the arcades around the square.",
            "Leave an afternoon for Belém and take a pastel de nata down to the river.",
        ],
        stops: [
            { id: "alfama", title: "Alfama", description: "Narrow stairways and lines of washing on the way to the lookout." },
            { id: "santa-luzia", title: "Santa Luzia", description: "Tiled walls and a terrace above the rooftops." },
            { id: "chiado", title: "Chiado", description: "Bookshops and cafés between cobbled squares." },
            { id: "praca-comercio", title: "Praça do Comércio", description: "Walk beneath the arcades to the quayside." },
            { id: "belem", title: "Belém", description: "Follow the waterfront west of the city centre." },
        ],
    },
    marrakech: {
        nombre: "Marrakech",
        pais: "Morocco",
        alt: "The Koutoubia minaret framed by an arch and palm trees.",
        descripcion: "The Koutoubia minaret helps you find your bearings between the lanes of the medina and the squares where artisans work.",
        estancia: "3 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Start in the Koutoubia gardens and continue on foot to Jemaa el-Fna.",
            "Follow the sounds of the workshops through the souk to the dyers’ quarter.",
            "Spend a morning in Bahia Palace’s courtyards before walking into the Mellah.",
        ],
        stops: [
            { id: "koutoubia", title: "Koutoubia", description: "Circle the minaret through the gardens." },
            { id: "jemaa", title: "Jemaa el-Fna", description: "Return at dusk to see the square change pace." },
            { id: "souk", title: "Souk Semmarine", description: "A covered lane leading into the souks." },
            { id: "bahia", title: "Palais Bahia", description: "Wander between open courtyards and rooms with painted ceilings." },
            { id: "mellah", title: "Mellah", description: "Explore the lanes of the old Jewish quarter." },
        ],
    },
    istanbul: {
        nombre: "Istanbul",
        pais: "Türkiye",
        alt: "Galata Tower rises at the end of an Istanbul street.",
        descripcion: "Follow the city across the water, from the domes of Sultanahmet to Kadıköy’s markets, with a ferry ride in between.",
        estancia: "4 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Walk through Sultanahmet and head downhill into Gülhane Park.",
            "Cross Galata Bridge from Eminönü and climb towards the tower through Karaköy.",
            "Take a ferry to Kadıköy and walk through the market towards Moda.",
        ],
        stops: [
            { id: "sultanahmet", title: "Sultanahmet", description: "Stand between Hagia Sophia and the Blue Mosque." },
            { id: "gulhane", title: "Gülhane", description: "Shaded paths below the walls of Topkapı." },
            { id: "galata", title: "Galata", description: "Climb the streets that converge on the tower." },
            { id: "kadikoy", title: "Kadıköy", description: "Step off the ferry and find the pickle stalls near the market." },
            { id: "moda", title: "Moda", description: "Finish by the water on the Asian side." },
        ],
    },
    "athens": {
        nombre: "Athens",
        pais: "Greece",
        alt: "The Parthenon on the Acropolis in Athens.",
        descripcion: "From the marble of the Acropolis, the streets narrow into Plaka. Over the hill, Koukaki’s cafés are reason enough to linger.",
        estancia: "3 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Explore the southern slope of the Acropolis, then look closely at the reliefs in the museum.",
            "Follow Adrianou from Monastiraki to the first steps into Plaka.",
            "Climb Philopappos Hill for a side view of the Parthenon in the evening light.",
        ],
        stops: [
            {
                id: "acropolis",
                title: "Acropolis",
                description: "Pale stone and columns above the city.",
            },
            {
                id: "plaka",
                title: "Plaka",
                description: "Narrow lanes at the foot of the rock.",
            },
            {
                id: "monastiraki",
                title: "Monastiraki",
                description: "Market stalls, railway lines and busy squares meet here.",
            },
            {
                id: "koukaki",
                title: "Koukaki",
                description: "Stop at a pavement café south of the museum.",
            },
            {
                id: "filopapo",
                title: "Philopappos Hill",
                description: "Stone paths with views back to the Acropolis.",
            },
        ],
    },
    "prague": {
        nombre: "Prague",
        pais: "Czechia",
        alt: "People crossing Charles Bridge in Prague.",
        descripcion: "The Vltava joins the two halves of this walk. Towers and clocks line one bank, with baroque courtyards and little islands on the other.",
        estancia: "3 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Cross Charles Bridge early and take the steps down to Kampa.",
            "Climb Nerudova Street from Malá Strana to the castle courtyards.",
            "Leave Old Town Square by a side street and find your way back to the river.",
        ],
        stops: [
            {
                id: "charles-bridge",
                title: "Charles Bridge",
                description: "A gallery of statues between two towers.",
            },
            {
                id: "kampa",
                title: "Kampa",
                description: "A detour along a side channel of the Vltava.",
            },
            {
                id: "mala-strana",
                title: "Malá Strana",
                description: "Sloping streets with baroque doorways.",
            },
            {
                id: "hrad",
                title: "Prague Castle",
                description: "A chain of courtyards above the rooftops.",
            },
            {
                id: "old-town",
                title: "Old Town Square",
                description: "Walk beyond the clock to see the painted façades.",
            },
        ],
    },
    "copenhagen": {
        nombre: "Copenhagen",
        pais: "Denmark",
        alt: "Colourful houses along the Nyhavn canal.",
        descripcion: "Nyhavn’s quays open onto low bridges, brick courtyards and boats moored outside people’s homes.",
        estancia: "3 days",
        mejorEpoca: "Spring or summer",
        planes: [
            "Leave Nyhavn by the Inner Harbour Bridge and walk into Christianshavn.",
            "Take a picnic to the King’s Garden and walk around Rosenborg Castle.",
            "Cross to Islands Brygge for a waterfront view of the city.",
        ],
        stops: [
            {
                id: "nyhavn",
                title: "Nyhavn",
                description: "A quay lined with old wooden boats.",
            },
            {
                id: "christianshavn",
                title: "Christianshavn",
                description: "Quiet canals tucked behind the harbour.",
            },
            {
                id: "rosenborg",
                title: "Rosenborg",
                description: "Copper towers in the King’s Garden.",
            },
            {
                id: "torvehallerne",
                title: "Torvehallerne",
                description: "Two market halls to put together lunch.",
            },
            {
                id: "brygge",
                title: "Islands Brygge",
                description: "An open stretch of harbour for sitting in the sun.",
            },
        ],
    },
    "kyoto": {
        nombre: "Kyoto",
        pais: "Japan",
        alt: "A path between orange torii gates at Fushimi Inari.",
        descripcion: "Fushimi Inari’s gates and the banks of the Kamo can fill a day in Kyoto. Save another for the slopes of Higashiyama.",
        estancia: "4 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Start at Fushimi Inari and choose how far to climb before returning through the woods.",
            "Walk downhill from Kiyomizu-dera through the streets of Higashiyama.",
            "Finish beside the Kamo and look for dinner in the streets parallel to the river.",
        ],
        stops: [
            {
                id: "inari",
                title: "Fushimi Inari",
                description: "Vermilion gates mark the way uphill.",
            },
            {
                id: "kiyomizu",
                title: "Kiyomizu-dera",
                description: "A wooden terrace perched on the hillside.",
            },
            {
                id: "higashiyama",
                title: "Higashiyama",
                description: "Sloping lanes, deep eaves and pottery workshops.",
            },
            {
                id: "nishiki",
                title: "Nishiki Market",
                description: "Choose a stall and taste something at the counter.",
            },
            {
                id: "kamo",
                title: "Kamo River",
                description: "A level riverside walk after the hills.",
            },
        ],
    },
    "seoul": {
        nombre: "Seoul",
        pais: "South Korea",
        alt: "Gyeongbokgung’s tiled roofs beneath a wooded mountain in Seoul.",
        descripcion: "Mountains rise behind Gyeongbokgung’s gates. A few neighbourhoods away, steps lead below street level to the Cheonggyecheon stream.",
        estancia: "5 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Cross Gyeongbokgung’s courtyards and continue to Seochon’s workshops.",
            "Walk down to Cheonggyecheon and follow the water to a stairway near Gwangjang.",
            "Spend an afternoon around Insadong and stop at a teahouse.",
        ],
        stops: [
            {
                id: "gyeongbokgung",
                title: "Gyeongbokgung",
                description: "Successive courtyards frame the mountain.",
            },
            {
                id: "seochon",
                title: "Seochon",
                description: "Small workshops west of the palace.",
            },
            {
                id: "insadong",
                title: "Insadong",
                description: "Look for courtyards hidden behind shopfronts.",
            },
            {
                id: "cheonggyecheon",
                title: "Cheonggyecheon",
                description: "Follow the water below the traffic.",
            },
            {
                id: "gwangjang",
                title: "Gwangjang Market",
                description: "Mung bean pancakes sizzle on market griddles.",
            },
        ],
    },
    "mexico-city": {
        nombre: "Mexico City",
        pais: "Mexico",
        alt: "The Palacio de Bellas Artes in Mexico City.",
        descripcion: "From the centre’s volcanic-stone façades to Coyoacán’s squares, give each neighbourhood a day of its own.",
        estancia: "5 days",
        mejorEpoca: "Spring or winter",
        planes: [
            "Walk down Madero from the Zócalo to Bellas Artes and rest in the Alameda.",
            "Set aside a day for Chapultepec, alternating museum galleries with leafy paths.",
            "Start at Coyoacán market and walk between Plaza Hidalgo and Jardín Centenario.",
        ],
        stops: [
            {
                id: "zocalo",
                title: "Zócalo",
                description: "Find your bearings in the historic centre’s main square.",
            },
            {
                id: "bellas-artes",
                title: "Bellas Artes",
                description: "A colourful dome beside the Alameda.",
            },
            {
                id: "chapultepec",
                title: "Chapultepec",
                description: "Woodland, museums and paths beside the lake.",
            },
            {
                id: "roma-norte",
                title: "Roma Norte",
                description: "Walk among early twentieth-century façades.",
            },
            {
                id: "coyoacan",
                title: "Coyoacán",
                description: "A market and tree-shaded squares.",
            },
        ],
    },
    "buenos-aires": {
        nombre: "Buenos Aires",
        pais: "Argentina",
        alt: "Colourful façades and visitors in La Boca.",
        descripcion: "The scenery changes block by block. One trip can take in La Boca’s painted sheet metal and the bookshops along Corrientes.",
        estancia: "5 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Begin in Plaza de Mayo and follow the cobbled streets of San Telmo.",
            "Spend a morning on Caminito looking at façades and stepping into a workshop.",
            "Choose a stretch of Corrientes and pair a bookshop visit with a slice of pizza.",
        ],
        stops: [
            {
                id: "plaza-mayo",
                title: "Plaza de Mayo",
                description: "A starting point surrounded by historic buildings.",
            },
            {
                id: "san-telmo",
                title: "San Telmo",
                description: "Cobbles, a market and interior courtyards.",
            },
            {
                id: "caminito",
                title: "Caminito",
                description: "Painted sheet-metal houses in La Boca.",
            },
            {
                id: "corrientes",
                title: "Avenida Corrientes",
                description: "Theatre marquees and bookshops.",
            },
            {
                id: "palermo",
                title: "Palermo parks",
                description: "Lakes and paths for a slower afternoon.",
            },
        ],
    },
    "cape-town": {
        nombre: "Cape Town",
        pais: "South Africa",
        alt: "Visitors on a mountaintop in Cape Town.",
        descripcion: "The mountain helps you find your bearings even when cloud covers the summit. Below lie the houses of Bo-Kaap and the Sea Point promenade.",
        estancia: "5 days",
        mejorEpoca: "Spring or summer",
        planes: [
            "Pair a walk through Company’s Garden with the sloping streets of Bo-Kaap.",
            "Follow Sea Point along the water and choose a bench to watch the surf.",
            "Keep a clear morning for Table Mountain and save the harbour for when cloud rolls in.",
        ],
        stops: [
            {
                id: "table-mountain",
                title: "Table Mountain",
                description: "A plateau above the city and ocean.",
            },
            {
                id: "bo-kaap",
                title: "Bo-Kaap",
                description: "Painted houses on steep streets.",
            },
            {
                id: "companys-garden",
                title: "Company’s Garden",
                description: "Pause beneath tall trees in the city centre.",
            },
            {
                id: "sea-point",
                title: "Sea Point",
                description: "A promenade facing the Atlantic.",
            },
            {
                id: "waterfront",
                title: "V&A Waterfront",
                description: "Quays and docks at the foot of the city.",
            },
        ],
    },
    "sydney": {
        nombre: "Sydney",
        pais: "Australia",
        alt: "Sydney Opera House beside the harbour.",
        descripcion: "In Sydney a ferry doubles as a lookout. Between Circular Quay and Manly, office towers give way to headlands and beaches.",
        estancia: "5 days",
        mejorEpoca: "Spring or autumn",
        planes: [
            "Walk around the Opera House from Circular Quay and follow the gardens to Mrs Macquarie’s Point.",
            "Take the ferry to Manly and walk from the wharf across to the ocean beach.",
            "Explore the stairways and lanes of The Rocks before returning to the quay.",
        ],
        stops: [
            {
                id: "quay",
                title: "Circular Quay",
                description: "Watch the ferries set the harbour’s rhythm.",
            },
            {
                id: "opera",
                title: "Sydney Opera House",
                description: "Circle the roofs to see how their outline changes.",
            },
            {
                id: "gardens",
                title: "Royal Botanic Garden",
                description: "Tree-lined paths lead back to the bay.",
            },
            {
                id: "rocks",
                title: "The Rocks",
                description: "Stone steps near the harbour bridge.",
            },
            {
                id: "manly",
                title: "Manly",
                description: "Walk from the ferry landing to the surf.",
            },
        ],
    },
};

export const englishDestinations: readonly Destination[] = spanishDestinations.map((destination) => ({...destination, ...destinationCopy[destination.id]}));

export const englishArticles: readonly TravelArticle[] = [
    ...cityArticles("en", englishDestinations),
    {...spanishArticles[0]!, titulo: "Travel on a budget without giving up the trip", resumen: "A practical way to decide where to save and which experiences are worth keeping.", introduccion: "Travelling on a limited budget is not about always choosing the cheapest option. It is about knowing which parts matter to you, giving them a figure and cutting what barely changes the experience.", categoria: "Planning", alt: "Phone and notebook used to plan a travel budget", secciones: [{titulo: "Start with a complete limit", parrafos: ["Before searching for flights, decide how much you can spend on the entire trip. Include transport, accommodation, food, tickets, local travel and a small buffer for surprises.", "Splitting the budget into categories stops an attractive hotel deal from consuming the rest of the plan."]}, {titulo: "Choose your priorities", parrafos: ["Keep more money for one or two experiences that truly define the destination and simplify everything else."], puntos: ["Well-connected accommodation to reduce local travel.", "Free activities grouped by neighbourhood.", "One main experience booked in advance."]}, {titulo: "Make decisions before leaving", parrafos: ["Note how much you can spend each day and which payments are already covered. That context reduces impulse decisions without turning the trip into a permanent spreadsheet."]}]},
    {...spanishArticles[1]!, titulo: "How to choose your next destination", resumen: "A guide to comparing cities by available time, pace and the experience you want.", introduccion: "The list of possible places often grows faster than your holiday allowance. Choosing becomes easier when each destination is measured against the real conditions of the trip, not only its photographs.", categoria: "Destinations", alt: "A city sign pointing towards different travel directions", secciones: [{titulo: "Begin with the days you have", parrafos: ["A weekend favours compact cities and direct connections. With five or six days, you can take longer journeys or combine two bases without spending the whole trip in transit."]}, {titulo: "Define the pace you want", parrafos: ["Not every trip needs a long list. Decide whether you want to walk and discover, focus on culture, rest, or alternate intense days with free time."], puntos: ["A compact city for a short break.", "Varied neighbourhoods for travelling without a rigid itinerary.", "Nearby nature to alternate city and outdoors."]}, {titulo: "Compare the whole journey", parrafos: ["Consider arrival times, airport transfers, climate and the cost of moving around. The best destination is not always the cheapest flight, but the one that makes the most of your time and budget."]}]},
    {...spanishArticles[2]!, titulo: "Pack light for any city break", resumen: "A simple system for carrying less, finding everything quickly and adapting to the weather.", introduccion: "Light luggage reduces waiting, makes transfers easier and leaves room for a change of plan. The key is not carrying very little, but choosing clothes that work together and objects that solve more than one need.", categoria: "Advice", alt: "Luggage ready beside the entrance to an accommodation", secciones: [{titulo: "Pack outfits, not garments", parrafos: ["Lay out complete combinations and remove anything that only works with one of them. A limited palette lets you repeat layers without growing the luggage."]}, {titulo: "Work in layers", parrafos: ["A light layer, a warm one and outer protection adapt better to temperature changes than one bulky garment. Check the forecast shortly before leaving and adjust the outfit, not the whole suitcase."], puntos: ["Broken-in shoes suitable for walking.", "A light bag for laundry or purchases.", "All chargers grouped in one pouch."]}, {titulo: "Check what is hard to replace", parrafos: ["Documents, medication and specific essentials deserve one last check. Everyday items can usually be bought at the destination; personal essentials should travel with you from the start."]}]}
];
