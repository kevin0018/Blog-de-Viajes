import type { TravelArticle } from "../types/article";
import type { Destination } from "../types/destination";

const stories = [
    {
        city: "kyoto",
        slug: "kyoto-beyond-the-torii",
        es: {
            titulo: "Kioto al otro lado de los torii",
            categoria: "A pie",
            resumen: "Una mañana en Fushimi Inari y una tarde junto al Kamo, con tiempo para cambiar de ritmo entre las dos.",
            introduccion: "En las fotos, Fushimi Inari parece un túnel interminable de puertas naranjas. A pie se nota otra cosa: el sendero gira, se abre al bosque y vuelve a cerrarse. Merece la pena mirar también los intervalos entre las puertas. Ahí empieza esta jornada, que termina en un paisaje mucho más abierto.",
            secciones: [
                {
                    titulo: "Elegir dónde dar la vuelta",
                    parrafos: [
                        "Antes de pasar bajo el primer torii, decide cuánto quieres caminar de vuelta. Los tramos más reconocibles aparecen pronto. Si te apetece seguir, deja que la pendiente marque el paso y guarda tiempo para detenerte donde el bosque vuelve a verse entre las columnas. No necesitas alcanzar una cima para disfrutar de la visita.",
                    ],
                },
                {
                    titulo: "Comer entre dos paseos",
                    parrafos: [
                        "Vuelve hacia el centro antes de escoger dónde comer. Así la pausa corta el desplazamiento en dos y la tarde empieza ya cerca del río. Si pasas por Nishiki, elige algo que te llame la atención y tómalo junto al puesto. Un solo bocado bien escogido puede ser mejor recuerdo que una lista entera de especialidades.",
                    ],
                },
                {
                    titulo: "Bajar hasta el agua",
                    parrafos: [
                        "Busca un puente sobre el Kamo y baja a la ribera. Desde abajo se ven las terrazas y las casas de la otra orilla de una manera que se pierde a pie de calle. Elige el siguiente puente como final del paseo. Si aún queda luz, siempre puedes dejarlo atrás y seguir hasta el próximo.",
                    ],
                },
            ],
        },
        en: {
            titulo: "Kyoto beyond the torii gates",
            categoria: "On foot",
            resumen: "Spend the morning at Fushimi Inari and the afternoon beside the Kamo, with a change of pace in between.",
            introduccion: "In photographs Fushimi Inari looks like an endless tunnel of orange gates. On foot you notice the gaps. The path bends, the forest opens up and the gates close around you again. Those intervals are worth looking at. They also give the morning a very different feel from the wide riverbank where the day ends.",
            secciones: [
                {
                    titulo: "Choose a turning point",
                    parrafos: [
                        "Before walking under the first gate, think about how far you want to walk back. The most recognisable stretches come early. If you continue uphill, leave time to stop where the forest shows through the columns. A good turning point is somewhere you would happily walk through a second time.",
                    ],
                },
                {
                    titulo: "Put lunch between the walks",
                    parrafos: [
                        "Head back towards the centre before choosing lunch. The break splits up the journey and leaves you near the river for the afternoon. If you pass through Nishiki, choose something that catches your eye and eat it by the stall. One memorable bite is a perfectly good reason to stop.",
                    ],
                },
                {
                    titulo: "Take the steps down to the water",
                    parrafos: [
                        "Find a bridge over the Kamo and take the steps down to the bank. From below you can see the terraces and houses opposite in a way that is easy to miss at street level. Pick the next bridge as your finish. If the light holds, simply walk past it and carry on to the next one.",
                    ],
                },
            ],
        },
    },
    {
        city: "mexico-city",
        slug: "mexico-city-centro-walk",
        es: {
            titulo: "Del Zócalo a la Alameda mirando hacia arriba",
            categoria: "Arquitectura",
            resumen: "Un paseo por Madero siguiendo tres materiales: la piedra volcánica, el azulejo y el mármol.",
            introduccion: "El trayecto entre el Zócalo y Bellas Artes cabe en una mañana. Lo difícil es avanzar sin pararse. Por encima de los escaparates de Madero hay balcones, relieves y cambios de material que cuentan más sobre la calle que el mapa. Lleva una pregunta sencilla para el paseo: ¿dónde cambia el color de la piedra?",
            secciones: [
                {
                    titulo: "Salir de la plaza despacio",
                    parrafos: [
                        "Antes de entrar en Madero, aléjate unos pasos de las fachadas para ver cómo cierran el Zócalo. Después cambia de escala. La piedra rojiza y porosa de algunos edificios del centro es tezontle. Fíjate en el contraste con los marcos más claros de puertas y ventanas cuando la plaza se estrecha en calle.",
                    ],
                },
                {
                    titulo: "Rodear la Casa de los Azulejos",
                    parrafos: [
                        "Al llegar a la Casa de los Azulejos, dobla la esquina en lugar de quedarte solo con la fachada de Madero. Vista de cerca, la superficie azul y blanca se rompe en pequeñas piezas. Desde la acera de enfrente, esas mismas piezas se leen como un único dibujo alrededor de las ventanas.",
                    ],
                },
                {
                    titulo: "Terminar bajo los árboles",
                    parrafos: [
                        "En Bellas Artes el mármol claro y la cúpula cambian de nuevo la paleta. Cruza hacia la Alameda Central y busca un banco antes de decidir si quieres entrar al palacio. El paseo ya tiene un buen final desde fuera: la cúpula reaparece entre los árboles según avanzas por los senderos.",
                    ],
                },
            ],
        },
        en: {
            titulo: "From the Zócalo to the Alameda, looking up",
            categoria: "Architecture",
            resumen: "Follow three materials along Madero, from volcanic stone to tiles and marble.",
            introduccion: "The walk between the Zócalo and Bellas Artes fits into a morning. The difficult part is moving without stopping. Above Madero’s shop windows, balconies, carved details and changes in material tell you more about the street than a map can. Take one question along: where does the stone change colour?",
            secciones: [
                {
                    titulo: "Leave the square slowly",
                    parrafos: [
                        "Before turning into Madero, step back far enough to see how the buildings enclose the Zócalo. Then change scale. The reddish, porous stone on some central façades is tezontle. Notice how the lighter door and window frames stand out as the broad square gives way to a street.",
                    ],
                },
                {
                    titulo: "Walk around the tiled house",
                    parrafos: [
                        "At the Casa de los Azulejos, turn the corner to see beyond the Madero façade. Up close, the blue and white surface breaks into individual tiles. From across the street those same pieces read as a single pattern wrapping around the windows.",
                    ],
                },
                {
                    titulo: "Finish under the trees",
                    parrafos: [
                        "At Bellas Artes the pale marble and dome change the palette again. Head into the Alameda Central and find a bench before deciding whether to go inside the palace. The walk has a good ending outdoors too: the dome keeps reappearing between the trees as you move along the paths.",
                    ],
                },
            ],
        },
    },
    {
        city: "sydney",
        slug: "sydney-from-the-ferry",
        es: {
            titulo: "Sídney desde la cubierta del ferri a Manly",
            categoria: "Por el agua",
            resumen: "Cómo convertir el trayecto entre Circular Quay y la playa en el mejor paseo de la jornada.",
            introduccion: "En el mapa, Manly parece una excursión a la playa. El detalle importante es la línea de agua que hay que cruzar para llegar. Desde el ferri, los edificios que dominan Circular Quay se separan poco a poco hasta que entiendes la forma del puerto. Conviene empezar a mirar antes de que el barco se mueva.",
            secciones: [
                {
                    titulo: "Una referencia en cada orilla",
                    parrafos: [
                        "Localiza el puente y la Ópera desde el muelle. Cuando el ferri salga, vuelve a buscarlos sin moverte de sitio. La distancia cambia enseguida la relación entre ambos. Si quieres hacer una foto, espera a que entre un poco de agua en el encuadre: así también se entiende desde dónde mirabas.",
                    ],
                },
                {
                    titulo: "Caminar de puerto a océano",
                    parrafos: [
                        "En Manly baja por The Corso hacia la playa. Es un paseo corto con una transición llamativa: a un lado quedan el muelle y el agua resguardada, al otro llegan las olas de mar abierto. Haz una pausa en el paseo marítimo antes de elegir si giras hacia Shelly Beach o te quedas frente a la arena.",
                    ],
                },
                {
                    titulo: "Guardar algo para la vuelta",
                    parrafos: [
                        "Consulta las salidas de regreso antes de instalarte en la playa. A la vuelta, prueba otro lado del barco. Esta vez la escena final es la llegada a Circular Quay: las cubiertas blancas se superponen, los muelles ganan detalle y, casi sin darte cuenta, vuelves a estar en medio de la ciudad.",
                    ],
                },
            ],
        },
        en: {
            titulo: "Sydney from the deck of the Manly ferry",
            categoria: "On the water",
            resumen: "Make the journey between Circular Quay and the beach a walk worth taking in its own right.",
            introduccion: "On the map Manly looks like a beach outing. The interesting part is the stretch of water you cross to get there. From the ferry the buildings around Circular Quay gradually pull apart until the shape of the harbour makes sense. Start looking before the boat moves.",
            secciones: [
                {
                    titulo: "Pick two landmarks",
                    parrafos: [
                        "Find the bridge and the Opera House from the wharf. Once the ferry leaves, look for them again without changing seats. Distance quickly changes how they sit together. If you take a photograph, leave some water in the frame. Later it will remind you where you were standing.",
                    ],
                },
                {
                    titulo: "Walk from harbour to ocean",
                    parrafos: [
                        "From Manly Wharf follow The Corso towards the beach. It is a short walk with a striking change at the end. Behind you are the landing and sheltered water. Ahead is open surf. Pause on the promenade before deciding whether to turn towards Shelly Beach or stay by the sand.",
                    ],
                },
                {
                    titulo: "Save a view for the return",
                    parrafos: [
                        "Check the return departures before settling on the beach. On the way back try another side of the boat. Now the final scene is the approach to Circular Quay. The white roofs overlap, the wharves sharpen into view and almost before you notice you are in the middle of the city again.",
                    ],
                },
            ],
        },
    },
    {
        city: "buenos-aires",
        slug: "buenos-aires-by-neighbourhood",
        es: {
            titulo: "Tres barrios para leer Buenos Aires a pie",
            categoria: "Barrios",
            resumen: "La Boca, San Telmo y Corrientes proponen tres paseos distintos para repartir durante la escapada.",
            introduccion: "Hay una manera fácil de acabar mirando más el móvil que Buenos Aires: intentar unir todos sus iconos en una sola caminata. Prueba a dividir el viaje por escenas. Una mañana para el color de las fachadas, otra para los patios y una tarde para los libros. Cada paseo admite su propio ritmo.",
            secciones: [
                {
                    titulo: "La Boca en dos escalas",
                    parrafos: [
                        "Recorre Caminito una primera vez mirando los frentes completos. Después vuelve por el mismo tramo y acércate a los detalles: las juntas de la chapa, las puertas de madera y los colores que se encuentran en una esquina. Repetir esos pocos metros permite ver mucho más que alargar el recorrido por inercia.",
                    ],
                },
                {
                    titulo: "San Telmo detrás de una puerta",
                    parrafos: [
                        "En San Telmo, toma el mercado como punto de orientación y deja margen para los desvíos. Desde la calle se ven zaguanes y patios que pasan inadvertidos al caminar deprisa. Entra donde esté abierto al público y vuelve a la plaza Dorrego para comparar el silencio de esos interiores con la vida de las terrazas.",
                    ],
                },
                {
                    titulo: "Una noche en Corrientes",
                    parrafos: [
                        "Guarda Corrientes para la tarde. El tramo de los teatros se entiende mejor cuando empiezan a destacar las marquesinas. Entra en una librería, elige un estante al azar y termina con una porción de pizza en la barra. Los tres gestos caben en unas pocas manzanas.",
                    ],
                },
            ],
        },
        en: {
            titulo: "Three neighbourhood walks in Buenos Aires",
            categoria: "Neighbourhoods",
            resumen: "Spread three very different walks around La Boca, San Telmo and Corrientes across your stay.",
            introduccion: "Trying to join every landmark into one walk is a good way to spend Buenos Aires looking at your phone. Divide the trip into scenes instead. Give one morning to painted façades, another to courtyards and an evening to books. Each walk works at a different pace.",
            secciones: [
                {
                    titulo: "Look at La Boca twice",
                    parrafos: [
                        "Walk along Caminito once looking at whole façades. On the way back look closer: the joins in the sheet metal, the wooden doors, the two colours that meet at a corner. Covering the same few metres twice reveals more than extending the walk just to cover ground.",
                    ],
                },
                {
                    titulo: "Step inside San Telmo",
                    parrafos: [
                        "Use the market as your landmark in San Telmo and allow for detours. Doorways reveal entrance halls and courtyards that are easy to miss at speed. Step into those open to visitors, then return to Plaza Dorrego. The café tables sound quite different after a quiet courtyard.",
                    ],
                },
                {
                    titulo: "Spend an evening on Corrientes",
                    parrafos: [
                        "Save Corrientes for late afternoon. The theatre stretch comes into its own as the marquees begin to stand out. Walk into a bookshop, pick a shelf at random and finish with a slice of pizza at the counter. You can do all three within a few blocks.",
                    ],
                },
            ],
        },
    },
    {
        city: "copenhagen",
        slug: "copenhagen-harbour-walk",
        es: {
            titulo: "Copenhague de muelle en muelle",
            categoria: "Cuaderno de paseo",
            resumen: "Desde las fachadas de Nyhavn hasta los canales de Christianshavn por el puente del puerto interior.",
            introduccion: "Nyhavn se fotografía casi siempre desde el mismo sitio. Para cambiar la vista basta con seguir caminando hacia la desembocadura del canal. Allí se abre el puerto interior y aparece un puente que permite continuar al otro lado. El paseo funciona incluso si solo tienes una tarde.",
            secciones: [
                {
                    titulo: "Empezar mirando los barcos",
                    parrafos: [
                        "Antes de levantar la cámara hacia las fachadas, mira los cascos amarrados al muelle. Su altura ayuda a entender la escala de las casas y de los antiguos almacenes. Un poco más adelante, date la vuelta. Desde el extremo del canal las filas de tejados se ven juntas en vez de casa por casa.",
                    ],
                },
                {
                    titulo: "Cruzar sin prisa",
                    parrafos: [
                        "Usa el lado peatonal del Inderhavnsbroen. A mitad del puente deja pasar un barco bajo la mirada y localiza la orilla por la que acabas de caminar. Es un buen momento para elegir el regreso: puedes volver por el mismo puente o continuar por los canales hasta otra conexión con el centro.",
                    ],
                },
                {
                    titulo: "Cambiar de orilla en Christianshavn",
                    parrafos: [
                        "Al llegar a Christianshavn, sigue una calle paralela al agua y cambia de orilla en el siguiente puente pequeño. Desde un lado se ven las ventanas; desde el otro, los barcos que antes quedaban bajo tus pies. Para terminar, busca un banco frente al canal y guarda el mapa un rato.",
                    ],
                },
            ],
        },
        en: {
            titulo: "Copenhagen, one quay at a time",
            categoria: "Walking notes",
            resumen: "Walk from Nyhavn’s painted houses to Christianshavn’s quieter canals by way of the Inner Harbour Bridge.",
            introduccion: "Nyhavn tends to be photographed from the same spot. To change the view, keep walking towards the mouth of the canal. The inner harbour opens up and a bridge gives you a way across. The whole walk works even if you only have an afternoon.",
            secciones: [
                {
                    titulo: "Start with the boats",
                    parrafos: [
                        "Before aiming your camera at the houses, look at the hulls moored along the quay. Their height gives the houses and old warehouses a sense of scale. A little further on, turn around. From the end of the canal the rows of roofs come together in a way they never do house by house.",
                    ],
                },
                {
                    titulo: "Take your time crossing",
                    parrafos: [
                        "Use the pedestrian side of Inderhavnsbroen. Halfway across, watch a boat pass and pick out the quay you just walked along. This is a good point to choose a return route. Retrace the bridge later or continue along the canals to another crossing back to the centre.",
                    ],
                },
                {
                    titulo: "Switch banks in Christianshavn",
                    parrafos: [
                        "Once in Christianshavn, follow a street beside the water and switch banks at the next small bridge. One side gives you a view of the windows, the other of boats that were just below your feet. Finish on a bench facing the canal and put the map away for a while.",
                    ],
                },
            ],
        },
    },
];

export function cityArticles(locale: "es" | "en", destinations: readonly Destination[]): TravelArticle[] {
    return stories.map((story) => {
        const city = destinations.find(({id}) => id === story.city);
        if (!city) throw new Error(`Unknown destination for article ${story.slug}: ${story.city}`);

        return {
            ...story[locale],
            slug: story.slug,
            destinationId: city.id,
            imagen: city.imagen,
            alt: city.alt,
            autor: city.autor,
            creditoAutorUrl: city.creditoAutorUrl,
            creditoUnsplashUrl: city.creditoUnsplashUrl,
        };
    });
}
