/* Traducción completa ES/EN del Torneo Cementos Cosmos Benalmádena.
   Diccionario de cadenas exactas + patrones para el contenido dinámico
   (calendario, equipos, En directo). Los nombres propios de equipos,
   clubes, pabellones y personas no se traducen. */
(function () {
  "use strict";

  var DICT = {
    "En Instagram": "On Instagram",
    "Ver en Instagram": "View on Instagram",
    "Lo último de": "The latest from",
    /* Menú y cabecera */
    "Saltar al contenido": "Skip to content",
    "Abrir menú": "Open menu",
    "Cerrar menú": "Close menu",
    "Ampliar foto": "Enlarge photo",
    "Cerrar": "Close",
    "Principal": "Main",
    "Inicio": "Home",
    "Noticias": "News",
    "Historia": "History",
    "Sedes": "Venues",
    "Participantes": "Teams",
    "Calendario": "Schedule",
    "Clasificaciones": "Standings",
    "En directo": "Live",
    "Alojamiento": "Accommodation",
    "Ediciones": "Past editions",
    "Palmarés": "Roll of honour",
    "Tienda": "Shop",
    "Imágenes": "Photos",
    "Patrocinadores": "Sponsors",
    "Contacto": "Contact",
    "Torneo Cementos Cosmos Benalmádena 2027, inicio": "Torneo Cementos Cosmos Benalmádena 2027, home",
    "Área de Deporte, Ayuntamiento de Benalmádena": "Sports Department, Benalmádena Town Council",
    "Ayuntamiento de Benalmádena": "Benalmádena Town Council",
    "Diputación de Málaga": "Málaga Provincial Council",
    "FAB Baloncesto Andalucía": "FAB Andalusian Basketball Federation",

    /* Títulos y descripciones */
    "Alojamiento · Torneo Cementos Cosmos Benalmádena 2027": "Accommodation · Torneo Cementos Cosmos Benalmádena 2027",
    "Calendario · Torneo Cementos Cosmos Benalmádena 2027": "Schedule · Torneo Cementos Cosmos Benalmádena 2027",
    "Clasificaciones · Torneo Cementos Cosmos Benalmádena 2027": "Standings · Torneo Cementos Cosmos Benalmádena 2027",
    "Categoría femenina 2027 · Torneo Cementos Cosmos Benalmádena 2027": "Girls' category 2027 · Torneo Cementos Cosmos Benalmádena 2027",
    "Categoría masculina 2027 · Torneo Cementos Cosmos Benalmádena 2027": "Boys' category 2027 · Torneo Cementos Cosmos Benalmádena 2027",
    "Contacto · Torneo Cementos Cosmos Benalmádena 2027": "Contact · Torneo Cementos Cosmos Benalmádena 2027",
    "Ediciones anteriores · Torneo Cementos Cosmos Benalmádena 2027": "Past editions · Torneo Cementos Cosmos Benalmádena 2027",
    "En directo · Torneo Cementos Cosmos Benalmádena 2027": "Live · Torneo Cementos Cosmos Benalmádena 2027",
    "Historia · Torneo Cementos Cosmos Benalmádena 2027": "History · Torneo Cementos Cosmos Benalmádena 2027",
    "Imágenes · Torneo Cementos Cosmos Benalmádena 2027": "Photos · Torneo Cementos Cosmos Benalmádena 2027",
    "Noticias · Torneo Cementos Cosmos Benalmádena 2027": "News · Torneo Cementos Cosmos Benalmádena 2027",
    "Palmarés · Torneo Cementos Cosmos Benalmádena 2027": "Roll of honour · Torneo Cementos Cosmos Benalmádena 2027",
    "Patrocinadores · Torneo Cementos Cosmos Benalmádena 2027": "Sponsors · Torneo Cementos Cosmos Benalmádena 2027",
    "Página no encontrada · Torneo Cementos Cosmos Benalmádena 2027": "Page not found · Torneo Cementos Cosmos Benalmádena 2027",
    "Sedes · Torneo Cementos Cosmos Benalmádena 2027": "Venues · Torneo Cementos Cosmos Benalmádena 2027",
    "Tienda · Torneo Cementos Cosmos Benalmádena 2027": "Shop · Torneo Cementos Cosmos Benalmádena 2027",
    "Alojamiento del XXI Torneo Cementos Cosmos Benalmádena 2027 en el Hotel Meliá Holiday World Resort.": "Accommodation for the 21st Torneo Cementos Cosmos Benalmádena 2027 at the Hotel Meliá Holiday World Resort.",
    "Calendario del XXI Torneo Cementos Cosmos Benalmádena 2027, del 25 al 28 de febrero.": "Schedule for the 21st Torneo Cementos Cosmos Benalmádena 2027, from 25 to 28 February.",
    "Clasificaciones por grupos del XXI Torneo Cementos Cosmos Benalmádena 2027, actualizadas con los resultados.": "Group standings for the 21st Torneo Cementos Cosmos Benalmádena 2027, updated with the results.",
    "Categoría femenina del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Girls' category at the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Categoría masculina del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Boys' category at the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Contacto del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Contact the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Ediciones anteriores del Torneo Cementos Cosmos Benalmádena.": "Past editions of the Torneo Cementos Cosmos Benalmádena.",
    "Equipos participantes, categoría masculina y femenina, del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Teams taking part, boys' and girls' categories, at the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Historia del XXI Torneo Cementos Cosmos Benalmádena 2027.": "History of the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Imágenes del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Photos from the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Organizadores, patrocinadores y colaborador del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Organisers, sponsors and partner of the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Palmarés del Torneo Cementos Cosmos Benalmádena 2027.": "Roll of honour of the Torneo Cementos Cosmos Benalmádena 2027.",
    "Partidos en directo y finales de otras ediciones del Torneo Cementos Cosmos Benalmádena.": "Live games and finals from past editions of the Torneo Cementos Cosmos Benalmádena.",
    "Página no encontrada del sitio del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Page not found on the 21st Torneo Cementos Cosmos Benalmádena 2027 website.",
    "Sedes del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Venues for the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "Tienda del XXI Torneo Cementos Cosmos Benalmádena 2027.": "Shop of the 21st Torneo Cementos Cosmos Benalmádena 2027.",
    "XXI Torneo Cementos Cosmos Benalmádena 2027. Baloncesto del 25 al 28 de febrero de 2027 en Benalmádena (Málaga).": "21st Torneo Cementos Cosmos Benalmádena 2027. Basketball from 25 to 28 February 2027 in Benalmádena (Málaga).",

    /* Inicio */
    "Del 25 al 28 de febrero de 2027": "25 to 28 February 2027",
    "Cuenta atrás hasta el 25 de febrero de 2027": "Countdown to 25 February 2027",
    "Días": "Days",
    "Horas": "Hours",
    "Minutos": "Minutes",
    "Segundos": "Seconds",
    "Fecha de inicio alcanzada": "The tournament has started",
    "Bienvenidos a la página web oficial del Torneo Cementos Cosmos Benalmádena, el mejor torneo de categoría Preinfantil a nivel nacional.": "Welcome to the official website of the Torneo Cementos Cosmos Benalmádena, Spain's leading U13 (pre-infantil) basketball tournament.",
    "25–28 de febrero de 2027 · Benalmádena (Málaga)": "25–28 February 2027 · Benalmádena (Málaga)",

    /* Noticias */
    "Aquí publicaremos las novedades del XXI Torneo Cementos Cosmos Benalmádena: equipos confirmados, calendario, resultados y todo lo que vaya pasando hasta el 25 de febrero de 2027.": "This is where we will post the latest news from the 21st Torneo Cementos Cosmos Benalmádena: confirmed teams, schedule, results and everything leading up to 25 February 2027.",
    "Muy pronto, las primeras noticias.": "First news coming very soon.",
    "Estamos preparando la XXI edición. Vuelve por aquí para no perderte nada.": "We are getting the 21st edition ready. Check back here so you don't miss a thing.",

    /* Historia */
    "El torneo nació en 2005–2006 impulsado por el Club Baloncesto El Palo junto a la cementera FYM, con la idea de celebrar el Día de Andalucía y la Semana Blanca alrededor del baloncesto base. Daniel Agudo figura como uno de sus fundadores. En 2026 se celebró su XX edición, por lo que 2027 será la XXI.": "The tournament was founded in 2005–2006 by Club Baloncesto El Palo together with the FYM cement company, with the idea of celebrating Andalusia Day and the Semana Blanca school break through youth basketball. Daniel Agudo is one of its founders. Its 20th edition was held in 2026, so 2027 will be the 21st.",
    "Origen y evolución de sedes": "Origins and venues over the years",
    "Hasta 2015:": "Up to 2015:",
    "pabellón de La Mosca (El Palo, Málaga).": "the La Mosca sports hall (El Palo, Málaga).",
    "2016 y 2017:": "2016 and 2017:",
    "Torneo FYM Rincón de la Victoria, entre La Mosca y el pabellón Rubén Ruzafa.": "Torneo FYM Rincón de la Victoria, shared between La Mosca and the Rubén Ruzafa sports hall.",
    "XIII Torneo FYM Nerja, en La Mosca, Nerja y el IES Sierra Almijara.": "13th Torneo FYM Nerja, played at La Mosca, in Nerja and at IES Sierra Almijara school.",
    "Desde 2019:": "Since 2019:",
    "se asentó en Benalmádena (Arroyo de la Miel, Ramón Rico y La Mosca, sumando Los Guindos desde 2023), organizado por CB El Palo, CB Benalmádena y el Ayuntamiento de Benalmádena con la colaboración de la FAB.": "the tournament settled in Benalmádena (Arroyo de la Miel, Ramón Rico and La Mosca, with Los Guindos added from 2023), organised by CB El Palo, CB Benalmádena and Benalmádena Town Council, with the support of the FAB.",
    "De Torneo FYM a Torneo Cementos Cosmos Benalmádena": "From Torneo FYM to Torneo Cementos Cosmos Benalmádena",
    "Durante su etapa original fue adoptando el nombre del grupo propietario de la cementera:": "In its early years it took the name of the group that owned the cement factory:",
    "y": "and",
    "FYM HeidelbergCement (desde 2017)": "FYM HeidelbergCement (from 2017)",
    "En noviembre de 2022, Votorantim Cimentos (matriz de Cementos Cosmos) compró la fábrica de La Araña.": "In November 2022, Votorantim Cimentos (the parent company of Cementos Cosmos) bought the La Araña factory.",
    "A partir de la XVII edición (2023), el torneo pasó a llamarse": "From the 17th edition (2023) onwards, the tournament has been called the",
    "Evolución de las categorías": "How the categories evolved",
    "En sus primeros años fue cambiando de categoría y formato: en 2011 se jugó en infantil femenino, en 2012 en cadete y minibasket masculino, y en 2013 con 10 equipos masculinos y femeninos por el 25.º aniversario del CB El Palo.": "In its first years the age group and format kept changing: in 2011 it was played as U14 girls, in 2012 as U16 and U12 boys, and in 2013 with 10 boys' and girls' teams to mark the 25th anniversary of CB El Palo.",
    "2014 (IX edición):": "2014 (9th edition):",
    "se fijó de forma permanente en categoría preinfantil masculino, arrancando con 8 equipos andaluces.": "it settled permanently on the U13 boys' category, starting out with 8 Andalusian teams.",
    "En 2019 se disputaron amistosos femeninos y en": "Girls' friendly games were played in 2019, and in",
    "se estrenó la categoría preinfantil femenina oficial con 8 equipos.": "the official U13 girls' category made its debut with 8 teams.",
    "Desde 2022": "Since 2022",
    "cuenta con 16 equipos masculinos y 16 femeninos.": "it has featured 16 boys' teams and 16 girls' teams.",
    "El parón por el COVID y la consolidación internacional": "The COVID break and international consolidation",
    "2020 (XV edición):": "2020 (15th edition):",
    "se jugó a finales de febrero, apenas dos semanas antes del confinamiento, estrenando la categoría femenina oficial.": "it was played in late February, barely two weeks before lockdown, with the official girls' category making its debut.",
    "no se celebró debido a la pandemia de COVID-19, siendo el único parón en su historia reciente.": "it was not held because of the COVID-19 pandemic, the only break in its recent history.",
    "2022 (XVI edición):": "2022 (16th edition):",
    "el torneo regresó del 10 al 13 de marzo ya con formato de 32 equipos (16 masculinos y 16 femeninos).": "the tournament returned from 10 to 13 March, now with a 32-team format (16 boys' and 16 girls' teams).",
    "Salto internacional (2024–2026):": "Going international (2024–2026):",
    "consolidado como el «Campeonato de España oficioso» de la categoría preinfantil, abrió las puertas a clubes europeos con la llegada del Alba de Berlín (2024 y 2025), Žalgiris (2025 y 2026) y Fenerbahçe (2026), superando los 550 jugadores.": "established as the unofficial Spanish Championship of the U13 category, it opened its doors to European clubs with the arrival of Alba Berlin (2024 and 2025), Žalgiris (2025 and 2026) and Fenerbahçe (2026), bringing together more than 550 players.",
    "Cantera de talentos:": "A breeding ground for talent:",
    "por sus pistas han pasado jugadores y jugadoras que posteriormente llegaron a la élite profesional o destacaron a nivel mundial, como la base Aina Hinojosa, participante en la edición de 2022 antes de proclamarse campeona mundial de The One de Jordan Brand.": "its courts have hosted players who later reached the professional elite or stood out worldwide, such as point guard Aina Hinojosa, who played in the 2022 edition before becoming world champion of Jordan Brand's The One tournament.",

    /* Sedes */
    "Sedes del torneo.": "Tournament venues.",
    "Sede del torneo en Benalmádena.": "Tournament venue in Benalmádena.",
    "Sede del torneo en Málaga.": "Tournament venue in Málaga.",
    "Dirección": "Address",

    /* Participantes y equipos */
    "Participantes 2027": "Teams 2027",
    "Estos son los equipos participantes en el Torneo Cementos Cosmos Benalmádena 2027.": "These are the teams taking part in the Torneo Cementos Cosmos Benalmádena 2027.",
    "Categoría:": "Category:",
    "Categoría": "Category",
    "Todos": "All",
    "Masculina": "Boys",
    "Femenina": "Girls",
    "Categoría masculina": "Boys' category",
    "Categoría femenina": "Girls' category",
    "Categoría Masculina": "Boys' category",
    "Categoría Femenina": "Girls' category",
    "Categoría masculina 2027": "Boys' category 2027",
    "Categoría femenina 2027": "Girls' category 2027",
    "Activa JavaScript para ver los equipos.": "Enable JavaScript to see the teams.",
    "Próximamente más equipos": "More teams coming soon",
    "Plantilla": "Squad",
    "Equipo": "Team",
    "Escudo pendiente": "Crest to come",
    "Foto pendiente": "Photo to come",

    /* Calendario */
    "25, 26, 27 y 28 de febrero de 2027": "25, 26, 27 and 28 February 2027",
    "Calendario de prueba (edición 2024)": "Test schedule (2024 edition)",
    "Activa JavaScript para ver el calendario.": "Enable JavaScript to see the schedule.",
    "Grupos": "Groups",
    "Clasificación de cada grupo con los resultados del calendario.": "Standings for each group from the schedule results.",
    "Activa JavaScript para ver las clasificaciones.": "Enable JavaScript to see the standings.",
    "PJ": "P",
    "PG": "W",
    "PP": "L",
    "PF": "PF",
    "PC": "PA",
    "Dif": "Diff",
    "Pts": "Pts",
    "Puntos de clasificación: 2 por victoria y 1 por derrota. La clasificación se actualiza una vez los partidos vayan finalizando. En algunos casos puede tardar y se actualizará al final de cada jornada.": "Standings points: 2 for a win and 1 for a loss. The standings are updated as matches finish. In some cases this may take a while and they will be updated at the end of each round of games.",
    "Día": "Day",
    "Jueves 25": "Thursday 25",
    "Viernes 26": "Friday 26",
    "Sábado 27": "Saturday 27",
    "Domingo 28": "Sunday 28",
    "Grupo": "Group",
    "Cruces": "Knockout rounds",
    "Clasificación": "Placement games",
    "Final": "Final",
    "Pendiente": "To be played",
    "¿Quién crees que ganará?": "Who do you think will win?",
    "¡Vota a los mejores del TCCB2027!": "Vote for the best of TCCB2027!",
    "¿Cuál es la mejor afición del Torneo?": "Which team has the best fans?",
    "¿Quién será el campeón masculino?": "Who will be the boys' champion?",
    "¿Quién será el campeón femenino?": "Who will be the girls' champion?",
    "Votar": "Vote",
    "Elige un equipo": "Pick a team",
    "Afición": "Best fans",
    "Campeón masc.": "Boys' champion",
    "Campeón fem.": "Girls' champion",
    "No hay partidos con ese filtro.": "No games match that filter.",
    "3º-4º": "3rd–4th place", "3º-4º FEM": "3rd–4th place · Girls",
    "5º-6º": "5th–6th place", "5º-6º FEM": "5th–6th place · Girls",
    "7º-8º": "7th–8th place", "7º-8º FEM": "7th–8th place · Girls",
    "9º-10º": "9th–10th place", "9º-10º FEM": "9th–10th place · Girls",
    "11º-12º": "11th–12th place", "11º-12º FEM": "11th–12th place · Girls",
    "13º-14º": "13th–14th place", "13º-14º FEM": "13th–14th place · Girls",
    "15º-16º": "15th–16th place", "15º-16º FEM": "15th–16th place · Girls",
    "FINAL FEM": "GIRLS' FINAL",

    /* En directo */
    "Sigue los partidos del torneo en directo y revive las finales de otras ediciones en nuestra televisión.": "Watch the tournament games live and relive the finals from past editions on our TV.",
    "Partido del Torneo Cementos Cosmos": "Torneo Cementos Cosmos game",
    "Cuando empiece el torneo, aquí se verán los partidos en directo.": "When the tournament starts, the live games will be shown here.",
    "Partidos en directo": "Live games",
    "Los enlaces de los partidos en directo de la edición 2027 aparecerán aquí. Pulsa en un partido y se reproducirá en la televisión de arriba.": "Links to the live games of the 2027 edition will appear here. Tap a game and it will play on the TV above.",
    "Próximamente: los directos del torneo se anunciarán aquí.": "Coming soon: the tournament live streams will be announced here.",
    "Finales de otras ediciones": "Finals from past editions",
    "Revive las finales de ediciones anteriores del Torneo Cementos Cosmos.": "Relive the finals from previous editions of the Torneo Cementos Cosmos.",
    "Próximamente: estamos preparando las finales de otras ediciones.": "Coming soon: we are preparing the finals from past editions.",
    "▶ Ver en la tele": "▶ Watch on TV",

    /* Alojamiento */
    "El alojamiento del torneo es el Hotel Meliá Holiday World Resort, en Benalmádena.": "The tournament hotel is the Hotel Meliá Holiday World Resort, in Benalmádena.",
    "Web del Hotel Meliá Holiday World Resort": "Hotel Meliá Holiday World Resort website",

    /* Ediciones, imágenes, tienda */
    "Ediciones anteriores": "Past editions",
    "Texto pendiente": "Text to come",
    "Edición pendiente": "Edition to come",
    "Ver fotos en Flickr": "See photos on Flickr",
    "Producto 1": "Product 1",
    "Producto 2": "Product 2",
    "Producto 3": "Product 3",
    "Producto 4": "Product 4",

    /* Palmarés */
    "Palmarés por ediciones (2014 – 2026)": "Roll of honour by edition (2014 – 2026)",
    "Edición / Año": "Edition / Year",
    "Nombre del torneo": "Tournament name",
    "Campeón masculino": "Boys' champions",
    "Campeón femenino": "Girls' champions",
    "Sin verificar": "Unverified",
    "No se celebró por el COVID": "Not held due to COVID",

    /* Patrocinadores */
    "Organizan": "Organised by",
    "Patrocinan": "Sponsored by",
    "Colabora": "With the support of",

    /* Contacto */
    "Dirección General": "Tournament Director",
    "Comunicación y Prensa": "Communications and Press",

    /* 404 */
    "Página no encontrada": "Page not found",
    "Esa dirección no está en el sitio.": "That page does not exist on this site.",
    "Volver al inicio": "Back to home"
  };

  /* Patrones para cadenas dinámicas con partes variables. */
  var PATTERNS = [
    [/^Grupo ([A-D])$/, "Group $1"],
    [/^Pista (.+)$/, "Court $1"],
    [/^Escudo de (.+)$/, "Crest of $1"],
    [/^Final masculina · Edición ([IVX]+)$/, "Boys' final · $1 edition"],
    [/^Final femenina · Edición ([IVX]+)$/, "Girls' final · $1 edition"],
    [/^Final masculina · ([IVX]+) Torneo FYM Benalmádena$/, "Boys' final · $1 Torneo FYM Benalmádena"],
    [/^Final femenina · ([IVX]+) Torneo FYM Benalmádena$/, "Girls' final · $1 Torneo FYM Benalmádena"],
    [/^Final · ([IVX]+) Torneo FYM Benalmádena$/, "Final · $1 Torneo FYM Benalmádena"],
    [/^Masculina · Grupo ([A-D]) · Pista (.+)$/, "Boys · Group $1 · Court $2"],
    [/^Femenina · Grupo ([A-D]) · Pista (.+)$/, "Girls · Group $1 · Court $2"],
    [/^Masculina · Grupo ([A-D])$/, "Boys · Group $1"],
    [/^Femenina · Grupo ([A-D])$/, "Girls · Group $1"],
    [/^Masculina · (.+) · Pista (.+)$/, "Boys · $1 · Court $2"],
    [/^Femenina · (.+) · Pista (.+)$/, "Girls · $1 · Court $2"],
    [/^Masculina · (.+)$/, "Boys · $1"],
    [/^Femenina · (.+)$/, "Girls · $1"],
    [/^Ganador ([A-ZÑ]) - Ganador ([A-ZÑ])$/, "Winner $1 - Winner $2"],
    [/^Perdedor ([A-ZÑ]) - Perdedor ([A-ZÑ])$/, "Loser $1 - Loser $2"],
    [/^\(([A-ZÑ])\) 1º Gr ([A-D]) - 2º Gr ([A-D])$/, "($1) 1st Group $2 - 2nd Group $3"],
    [/^\(([A-ZÑ])\) 3º Gr ([A-D]) - 4º Gr ([A-D])$/, "($1) 3rd Group $2 - 4th Group $3"],
    [/^(\d+)º-(\d+)º FEM$/, "$1th–$2th place · Girls"],
    [/^(\d+)º-(\d+)º$/, "$1th–$2th place"],
    [/^FINAL FEM$/, "GIRLS' FINAL"]
  ];

  /* Meta line del calendario: las fases van dentro de la cadena compuesta. */
  var PHASES = { "Grupos": "Groups", "Cruces": "Knockout rounds", "Clasificación": "Placement games", "Final": "Final" };

  function translateString(s) {
    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(s)) {
        var out = s.replace(PATTERNS[i][0], PATTERNS[i][1]);
        /* Traduce la fase si quedó dentro (p. ej. "Boys · Cruces · Court 1"). */
        Object.keys(PHASES).forEach(function (es) {
          out = out.split(" · " + es + " · ").join(" · " + PHASES[es] + " · ");
          if (out.slice(-(es.length + 3)) === " · " + es) out = out.slice(0, -(es.length)) + PHASES[es];
        });
        return out;
      }
    }
    return null;
  }

  var lang = "es";
  try {
    lang = localStorage.getItem("tccb-lang") === "en" ? "en" : "es";
  } catch (e) { /* sin almacenamiento: español por defecto */ }

  var originals = new WeakMap();   /* nodo de texto -> texto original */
  var attrOriginals = new WeakMap(); /* elemento -> {atributo: original} */
  var ATTRS = ["alt", "aria-label", "title", "placeholder", "data-label"];
  var applying = false;

  function translateTextNode(node) {
    var original = originals.get(node);
    if (original === undefined) {
      original = node.nodeValue;
      originals.set(node, original);
    }
    if (lang === "es") {
      if (node.nodeValue !== original) node.nodeValue = original;
      return;
    }
    var trimmed = original.replace(/\s+/g, " ").trim();
    if (!trimmed) return;
    var en = translateString(trimmed);
    if (en === null) return;
    var lead = original.match(/^\s*/)[0];
    var tail = original.match(/\s*$/)[0];
    var next = lead + en + tail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    var stored = attrOriginals.get(el);
    if (!stored) { stored = {}; attrOriginals.set(el, stored); }
    ATTRS.forEach(function (attr) {
      if (!el.hasAttribute || !el.hasAttribute(attr)) return;
      if (!(attr in stored)) stored[attr] = el.getAttribute(attr);
      if (lang === "es") {
        if (el.getAttribute(attr) !== stored[attr]) el.setAttribute(attr, stored[attr]);
        return;
      }
      var en = translateString(stored[attr].replace(/\s+/g, " ").trim());
      if (en !== null && el.getAttribute(attr) !== en) el.setAttribute(attr, en);
    });
    /* Meta description */
    if (el.tagName === "META" && el.getAttribute("name") === "description") {
      if (!("content" in stored)) stored.content = el.getAttribute("content");
      if (lang === "es") el.setAttribute("content", stored.content);
      else {
        var en2 = translateString(stored.content.trim());
        if (en2 !== null) el.setAttribute("content", en2);
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && (n.tagName === "SCRIPT" || n.tagName === "STYLE")) return NodeFilter.FILTER_REJECT;
        if (n.nodeType === 3 && n.parentNode && (n.parentNode.tagName === "SCRIPT" || n.parentNode.tagName === "STYLE")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) translateTextNode(node);
      else translateAttrs(node);
    }
    if (root.nodeType === 1) translateAttrs(root);
  }

  /* Frase de visitas: se reordena en inglés conservando el número. */
  var visitsOriginalHTML = null;
  function applyVisitsPhrase() {
    var phrase = document.querySelector(".visits-phrase");
    if (!phrase) return;
    if (visitsOriginalHTML === null) visitsOriginalHTML = phrase.innerHTML;
    var num = phrase.querySelector(".visits-number");
    var numText = num ? num.textContent : "…";
    if (lang === "en") {
      phrase.innerHTML = '<span class="visits-number" id="visits-number"></span> friends of the<br>Torneo Cementos Cosmos Benalmádena have visited us.';
      phrase.querySelector(".visits-number").textContent = numText;
    } else {
      phrase.innerHTML = visitsOriginalHTML;
      var restored = phrase.querySelector(".visits-number");
      if (restored) restored.textContent = numText;
    }
  }

  function applyLang() {
    applying = true;
    if (typeof observer !== "undefined") observer.disconnect();
    document.documentElement.lang = lang;
    walk(document);
    applyVisitsPhrase();
    updateSelector();
    applying = false;
    if (typeof observer !== "undefined" && document.body) {
      observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "es";
    try { localStorage.setItem("tccb-lang", lang); } catch (e) {}
    applyLang();
  }

  /* Selector ES | EN en la cabecera */
  var selector = null;
  function buildSelector() {
    var tools = document.querySelector(".header-tools");
    if (!tools || selector) return;
    selector = document.createElement("div");
    selector.className = "lang-switch";
    selector.setAttribute("role", "group");
    selector.setAttribute("aria-label", "Idioma / Language");
    ["es", "en"].forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-btn";
      btn.dataset.lang = code;
      btn.innerHTML = '<span class="lang-flag" aria-hidden="true">' + (code === "es" ? "🇪🇸" : "🇬🇧") + '</span>' + code.toUpperCase();
      btn.setAttribute("aria-label", code === "es" ? "Español" : "English");
      btn.addEventListener("click", function () { setLang(code); });
      selector.appendChild(btn);
    });
    var toggle = tools.querySelector(".nav-toggle");
    if (toggle) tools.insertBefore(selector, toggle);
    else tools.appendChild(selector);
    updateSelector();
  }

  function updateSelector() {
    if (!selector) return;
    selector.querySelectorAll(".lang-btn").forEach(function (btn) {
      var on = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* Contenido dinámico: equipos, calendario, vídeos, menú, contador. */
  var observer = new MutationObserver(function (mutations) {
    if (applying) return;
    if (lang !== "en") {
      mutations.forEach(function (m) {
        if (m.type === "characterData") originals.set(m.target, m.target.nodeValue);
      });
      return;
    }
    applying = true;
    mutations.forEach(function (m) {
      if (m.type === "characterData") {
        /* Texto nuevo generado por la web: se toma como original en español. */
        originals.set(m.target, m.target.nodeValue);
        translateTextNode(m.target);
      }
      m.addedNodes.forEach(function (n) { walk(n); });
    });
    applying = false;
  });

  function start() {
    buildSelector();
    applyLang();
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }

  document.documentElement.lang = lang;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
    /* Traduce sobre la marcha mientras se parsea, para evitar el fogonazo en español. */
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  } else {
    start();
  }

  window.TCCB_I18N = { setLang: setLang, getLang: function () { return lang; } };
})();
