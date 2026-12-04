/**
 * Dataset modular del Calendario de Adviento Navideño de ImArixu (días 1 al 24 de diciembre).
 * Balanceado en 5 categorías con regla estricta de cero repeticiones consecutivas
 * y premios económicos realistas pensados para disfrutarse en directo en Twitch.
 */

export const CHANNEL_INFO = {
  name: 'ImArixu',
  displayName: 'ImArixu',
  twitchUrl: 'https://www.twitch.tv/imarixu',
  handle: 'twitch.tv/imarixu',
  eventTitle: 'Calendario de Adviento',
  seasonLabel: 'Edición Navidad · Días 1 al 24',
  monthIndex: 11, // Diciembre (base 0)
};

export const PRIZE_CATEGORIES = {
  fortnite: {
    id: 'fortnite',
    label: 'Fortnite Económico',
    shortLabel: 'Fortnite',
    accent: 'emerald',
    icon: 'pickaxe',
    description:
      'Regalos de tienda en rangos económicos: gestos, bailes, envoltorios, picos o skins puntuales de 800 pavos.',
    budgetNote: '200 – 800 Pavos',
  },
  subs: {
    id: 'subs',
    label: 'Twitch & Modo Subs',
    shortLabel: 'Modo Subs',
    accent: 'twitch',
    icon: 'crown',
    description:
      'Suscripciones regaladas, rondas con ventaja en Modo Subs, prioridad en cola y decisiones exclusivas del directo.',
    budgetNote: 'Comunidad Twitch',
  },
  community: {
    id: 'community',
    label: 'Chat & Privadas',
    shortLabel: 'Chat & Privadas',
    accent: 'frost',
    icon: 'users',
    description:
      'Partidas privadas navideñas con el chat, elegir caída o combo de Ari y retos colaborativos en directo.',
    budgetNote: 'Abierto al chat',
  },
  ticket: {
    id: 'ticket',
    label: 'Ticket Dorado',
    shortLabel: 'Ticket Dorado',
    accent: 'gold',
    icon: 'ticket',
    description:
      'Participaciones directas (+1 o +2) acumulables para el gran sorteo del Ticket Dorado al final del Adviento.',
    budgetNote: 'Sorteo Final',
  },
  dynamic: {
    id: 'dynamic',
    label: 'Dinámica Especial',
    shortLabel: 'Dinámica',
    accent: 'crimson',
    icon: 'flame',
    description:
      'Duelos navideños, retos de puntería/creatividad, comodines sorpresa y reacciones a clips de la comunidad.',
    budgetNote: 'Evento en vivo',
  },
};

export const CALENDAR_DAYS = [
  {
    day: 1,
    dateLabel: '1 DIC',
    title: 'Gesto Navideño de Inauguración',
    shortTitle: 'Gesto de Inauguración',
    subtitle: 'Arrancamos diciembre regalando un gesto o baile de tienda en directo',
    category: 'fortnite',
    tierLabel: '200 – 500 Pavos',
    isSpecial: true,
    specialTag: 'Inauguración',
    tileVariant: 'starlight',
    icon: 'music',
    description:
      'Abrimos la primera casilla del Adviento celebrándolo como toca: un gesto o baile económico de la tienda del día de Fortnite (entre 200 y 500 pavos) para estrenar diciembre bailando en el lobby con toda la comunidad.',
    conditions: [
      'Estar presente en el directo de ImArixu en el momento del sorteo.',
      'Tener a Ari agregada en Epic Games al menos 48h antes para recibir el regalo.',
      'Elección entre los gestos o bailes disponibles en tienda (200–500 pavos).',
    ],
    ticketEntries: 0,
    announcement:
      '🎄 ¡DÍA 1 DEL ADVIENTO DE IMARIXU! Abrimos diciembre con la casilla de Inauguración: sorteamos un gesto o baile de Fortnite (200-500 pavos) en directo. ¡Pásate por el stream y celebramos el arranque juntos! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      '¡Qué ganas tenía de abrir la primera casilla! Empezamos fuerte pero con cabeza: un bailecito guapo de tienda para calentar motores todo diciembre.',
  },
  {
    day: 2,
    dateLabel: '2 DIC',
    title: 'Privadas Navideñas con el Chat',
    shortTitle: 'Privadas con el Chat',
    subtitle: 'Sesión abierta de partidas privadas temáticas junto a toda la comunidad',
    category: 'community',
    tierLabel: 'Abierto al chat',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'aurora',
    icon: 'users',
    description:
      'Hoy mandan las risas en grupo: abrimos código de partidas privadas en directo con normas festivas (solo armas navideñas, zona final a pico o escondite invernal) para que todo el chat pueda caer con Ari.',
    conditions: [
      'El código de la privada se comparte en directo durante la sesión.',
      'Respetar las reglas de cada ronda (sin matar antes de la señal de inicio).',
      'Rotación abierta para que entren tantos seguidores como sea posible.',
    ],
    ticketEntries: 0,
    announcement:
      '❄️ ¡DÍA 2 DEL ADVIENTO! Hoy toca tarde de Privadas Navideñas con todo el chat en el directo de ImArixu. Prepara tu mejor skin invernal y únete a las rondas especiales 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Las privadas con el chat siempre acaban en caos absoluto y carcajadas. Traed skins navideñas que hoy vamos a tope.',
  },
  {
    day: 3,
    dateLabel: '3 DIC',
    title: 'Primer Ticket Dorado (+1)',
    shortTitle: '+1 Ticket Dorado',
    subtitle: 'Estrenamos el bote del gran sorteo final con tu primera participación',
    category: 'ticket',
    tierLabel: '+1 Participación',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'crest',
    icon: 'ticket',
    description:
      'Aparece el primer Ticket Dorado del calendario. Quien se lleve la casilla de hoy suma +1 participación directa y acumulable para el sorteo especial de cierre de Adviento, donde todo se decide.',
    conditions: [
      'Participación gratuita escribiendo la palabra clave del día en el chat.',
      'Las participaciones se registran a nombre de tu usuario de Twitch.',
      'Se acumula con el resto de Tickets Dorados que consigas hasta el día 24.',
    ],
    ticketEntries: 1,
    announcement:
      '✨ ¡DÍA 3 DEL ADVIENTO! Hoy sale el primer TICKET DORADO (+1 participación) para el sorteo final de Navidad en el canal de ImArixu. ¡No te quedes sin tu entrada! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Ojo con estos tickets que al final del mes marcan la diferencia. El primero siempre da buena suerte.',
  },
  {
    day: 4,
    dateLabel: '4 DIC',
    title: 'Duelo 1v1 Navideño en Directo',
    shortTitle: 'Duelo 1v1 Navideño',
    subtitle: 'Mini torneo relámpago 1v1 contra Ari o entre valientes del chat',
    category: 'dynamic',
    tierLabel: 'Reto en directo',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ribbon',
    icon: 'flame',
    description:
      'Mapa invernal de 1v1, rondas cortas y mucha adrenalina. Varios elegidos del chat se miden en duelos amistosos contra ImArixu con armas temáticas y el ganador del día se lleva mención de honor y prioridad en la siguiente partida.',
    conditions: [
      'Inscripción rápida en el chat durante el bloque de dinámica en vivo.',
      'Rondas rápidas al mejor de 3 para dar turno a varios participantes.',
      'Juego limpio y buen rollo: aquí se viene a pasarlo bien.',
    ],
    ticketEntries: 0,
    announcement:
      '🔥 ¡DÍA 4 DEL ADVIENTO! Hoy toca Duelo 1v1 Navideño en directo con ImArixu. ¿Te atreves a entrar al mapa y aguantarle la ronda al chat? Te esperamos 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Aviso que hoy voy sin piedad... bueno, si fallo tres escopetazos seguidos hacemos como que no ha pasado nada.',
  },
  {
    day: 5,
    dateLabel: '5 DIC',
    title: 'Envoltorio o Estela de Tienda',
    shortTitle: 'Envoltorio o Estela',
    subtitle: 'Detalle estético económico para darle brillo navideño a tus armas o caída',
    category: 'fortnite',
    tierLabel: '300 – 500 Pavos',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ornate',
    icon: 'palette',
    description:
      'Segundo regalo de Fortnite del calendario, perfecto para personalizar tu taquilla: un envoltorio de armas o una estela de caída de la tienda diaria (entre 300 y 500 pavos) elegida por la persona ganadora.',
    conditions: [
      'Seguir el canal y estar activo en el directo durante el sorteo.',
      'Cumplir el requisito de 48 horas de amistad en Epic Games.',
      'Aplicable a envoltorios o estelas disponibles en tienda (300–500 pavos).',
    ],
    ticketEntries: 0,
    announcement:
      '🎁 ¡DÍA 5 DEL ADVIENTO! Toca toque estético en Fortnite: regalamos un envoltorio o estela de tienda (300-500 pavos) en directo en el canal de ImArixu 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Un buen envoltorio cambia por completo el combo de cualquier skin. ¡A ver qué nos trae hoy la tienda!',
  },
  {
    day: 6,
    dateLabel: '6 DIC',
    title: 'Sub Regalada + Pase Modo Subs',
    shortTitle: 'Sub + Pase Modo Subs',
    subtitle: 'Especial Puente con 1 suscripción regalada y ventaja directa en Modo Subs',
    category: 'subs',
    tierLabel: '1 Sub + Ventaja',
    isSpecial: true,
    specialTag: 'Especial Puente',
    tileVariant: 'crest',
    icon: 'crown',
    description:
      'Celebramos el Puente de diciembre con casilla especial de Twitch: regalamos 1 suscripción al canal durante el directo y activamos una ronda especial de Modo Subs con pase prioritario y ventaja temática para quienes apoyan el stream.',
    conditions: [
      'La suscripción regalada se sortea en directo entre el chat activo.',
      'El pase especial da acceso directo a la siguiente sesión de Modo Subs.',
      'Compatible con cualquier seguidor que aún no tenga suscripción activa.',
    ],
    ticketEntries: 0,
    announcement:
      '👑 ¡DÍA 6 · ESPECIAL PUENTE! Abrimos casilla dorada de Twitch en ImArixu: 1 suscripción regalada en directo + ronda especial con ventaja en Modo Subs. ¡Vente a celebrarlo! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Casilla de puente para agradecer todo el cariño que dais cada tarde. ¡Hoy toca mimar a la comunidad de Twitch!',
  },
  {
    day: 7,
    dateLabel: '7 DIC',
    title: 'Reto de Puntería y Creatividad',
    shortTitle: 'Reto Puntería Creativa',
    subtitle: 'Circuito relámpago de aim, parkour invernal o construcción exprés',
    category: 'dynamic',
    tierLabel: 'Prueba creativa',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ornate',
    icon: 'target',
    description:
      'Cambiamos el ritmo con un circuito creativo navideño en directo: prueba contrarreloj de puntería y construcción rápida donde Ari intenta batir el tiempo objetivo que marque el chat antes de que se agote el cronómetro.',
    conditions: [
      'El chat vota al inicio si el reto es de puntería, parkour o construcción.',
      'Si Ari falla la marca, cumple una pequeña penitencia divertida en lobby.',
      'Quienes acierten el tiempo final en chat se llevan saludo y mención destacada.',
    ],
    ticketEntries: 0,
    announcement:
      '🎯 ¡DÍA 7 DEL ADVIENTO! Hoy ponemos a prueba los reflejos en directo con el Reto de Puntería y Construcción Creativa en ImArixu. ¿Superará Ari la marca del chat? 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'No me pongáis tiempos imposibles que os conozco... aunque si me picáis me lo tomo en serio.',
  },
  {
    day: 8,
    dateLabel: '8 DIC',
    title: 'El Chat Controla el Combo de Ari',
    shortTitle: 'Chat Elige Combo de Ari',
    subtitle: 'Vosotros decidís skin, caída, armas permitidas y reglas de la partida',
    category: 'community',
    tierLabel: 'Decide el chat',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ribbon',
    icon: 'wand',
    description:
      'Hoy el mando creativo lo tiene la comunidad al 100%: mediante encuestas rápidas en directo elegís el combo completo de taquilla de Ari, el punto exacto del mapa donde cae y la restricción de armas para intentar sacar la Victoria Magistral.',
    conditions: [
      'Encuestas abiertas para todo el chat directamente en Twitch.',
      'Se aplican las elecciones durante un bloque de 3 partidas seguidas.',
      'Nada de sabotajes imposibles: el reto tiene que ser jugable y divertido.',
    ],
    ticketEntries: 0,
    announcement:
      '🪄 ¡DÍA 8 DEL ADVIENTO! Hoy mandáis vosotros: el chat elige el combo, la caída y las armas de ImArixu en directo. ¡Ven a votar la combinación más loca! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Me da un poco de miedo dejaros mi taquilla y mi caída en vuestras manos, pero confío en vuestro criterio navideño.',
  },
  {
    day: 9,
    dateLabel: '9 DIC',
    title: 'Pico Invernal de Tienda',
    shortTitle: 'Pico Invernal (500-800)',
    subtitle: 'Regalo económico de Fortnite para estrenar herramienta de recolección',
    category: 'fortnite',
    tierLabel: '500 – 800 Pavos',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'aurora',
    icon: 'snowflake',
    description:
      'Llega el primer pico del calendario: un pico económico de la tienda diaria de Fortnite (entre 500 y 800 pavos) sorteado en vivo para darle un toque fresco y limpio a tus partidas de invierno.',
    conditions: [
      'Participación en directo durante la apertura de la casilla del día 9.',
      'Amistad confirmada en Epic Games con al menos 48h de antelación.',
      'Válido para cualquier pico disponible en tienda dentro del rango 500–800 pavos.',
    ],
    ticketEntries: 0,
    announcement:
      '❄️ ¡DÍA 9 DEL ADVIENTO! Hoy sorteamos un Pico económico de Fortnite (500-800 pavos) en el directo de ImArixu. ¡Pásate por el chat y prueba suerte! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Hay picos de 500 y 800 pavos que son una auténtica joya, limpísimos para jugar. ¡Suerte a todo el chat!',
  },
  {
    day: 10,
    dateLabel: '10 DIC',
    title: 'Segundo Ticket Dorado (+1)',
    shortTitle: '+1 Ticket Dorado',
    subtitle: 'Nueva oportunidad para sumar papeletas al sorteo de fin de calendario',
    category: 'ticket',
    tierLabel: '+1 Participación',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'crest',
    icon: 'star',
    description:
      'Alcanzamos la decena con otro Ticket Dorado en juego. Suma +1 participación oficial para el sorteo especial de fin de Adviento y aumenta tus opciones de llevarte el premio dorado.',
    conditions: [
      'Estar conectado en el stream de ImArixu cuando se active la casilla.',
      'Confirmar tu participación con el comando habilitado en el chat.',
      'Totalmente acumulable si ya conseguiste el Ticket Dorado del día 3.',
    ],
    ticketEntries: 1,
    announcement:
      '⭐ ¡DÍA 10 DEL ADVIENTO! Segundo TICKET DORADO (+1 participación) disponible hoy en el directo de ImArixu. Cada entrada cuenta para el sorteo final 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Diez días ya juntos y esto solo acaba de coger ritmo. ¡A por esa segunda participación dorada!',
  },
  {
    day: 11,
    dateLabel: '11 DIC',
    title: 'Ronda con Ventaja en Modo Subs',
    shortTitle: 'Ronda Ventaja Modo Subs',
    subtitle: 'Bloque exclusivo de partidas con rol especial y comodín para suscriptores',
    category: 'subs',
    tierLabel: 'Exclusivo Subs',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'aurora',
    icon: 'shield',
    description:
      'Jornada dedicada a los suscriptores del canal: activamos Modo Subs con rondas especiales donde cada sub puede elegir una ventaja divertida (drop protegido, primera elección de loot o revancha garantizada).',
    conditions: [
      'Disponible para suscriptores activos del canal (incluidos Prime y regalos).',
      'Cola organizada por orden de llegada en el chat del directo.',
      'Rotación justa para que todos los subs conectados jueguen su ronda.',
    ],
    ticketEntries: 0,
    announcement:
      '🛡️ ¡DÍA 11 DEL ADVIENTO! Hoy activamos Modo Subs con ronda de ventajas exclusivas junto a ImArixu. ¡Gracias por apoyar el canal cada mes! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'El Modo Subs es vuestro rincón especial del canal y en Navidad toca darle un puntito extra de mimo.',
  },
  {
    day: 12,
    dateLabel: '12 DIC',
    title: 'Pico Destacado del Ecuador',
    shortTitle: 'Pico Especial Ecuador',
    subtitle: 'Celebramos la mitad del Adviento con un pico destacado de tienda',
    category: 'fortnite',
    tierLabel: '500 – 800 Pavos',
    isSpecial: true,
    specialTag: 'Ecuador',
    tileVariant: 'starlight',
    icon: 'pickaxe',
    description:
      'Llegamos exactamente al ecuador del Calendario de Adviento (12 de 24) y lo celebramos con casilla especial: otro pico de la tienda de Fortnite de hasta 800 pavos para premiar a la comunidad en el ecuador del evento.',
    conditions: [
      'Estar en directo durante la celebración del Ecuador del Adviento.',
      'Tener la amistad en Epic Games activa desde hace mínimo 48 horas.',
      'El ganador elige su pico favorito disponible en tienda (500–800 pavos).',
    ],
    ticketEntries: 0,
    announcement:
      '🌟 ¡DÍA 12 · ECUADOR DEL ADVIENTO! Ya vamos por la mitad y en el canal de ImArixu lo celebramos regalando un Pico de Fortnite (500-800 pavos) en directo 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      '¡Mitad del calendario superada! Gracias por estar cada día abriendo casillas conmigo, hoy toca pico guapo para celebrarlo.',
  },
  {
    day: 13,
    dateLabel: '13 DIC',
    title: 'Comodín de Intercambio Sorpresa',
    shortTitle: 'Comodín Intercambio',
    subtitle: 'Ruleta de sobres navideños: ¿te quedas tu premio o lo cambias al azar?',
    category: 'dynamic',
    tierLabel: 'Evento sorpresa',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'crest',
    icon: 'dice',
    description:
      'Dinámica de pura tensión divertida en directo: sacamos 3 sobres navideños secretos (retos de Ari, ventajas de partida, mención VIP o mini detalle del canal) y el concursante decide si se queda su sobre o activa el comodín de intercambio.',
    conditions: [
      'Se eligen varios participantes del chat mediante sorteo rápido en vivo.',
      'Cada jugador tiene una única oportunidad de usar el comodín de cambio.',
      'Todas las recompensas son realizables en el mismo directo sin coste extra.',
    ],
    ticketEntries: 0,
    announcement:
      '🎲 ¡DÍA 13 DEL ADVIENTO! Hoy toca Comodín de Intercambio Sorpresa en el directo de ImArixu: 3 sobres secretos y una decisión imposible. ¿Cambiarías o te plantarías? 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Esta dinámica da unos momentazos tremendos en chat. Cuando todo el mundo grita "¡CAMBIA, CAMBIA!" es cine.',
  },
  {
    day: 14,
    dateLabel: '14 DIC',
    title: 'Escuadrones Rotativos con el Chat',
    shortTitle: 'Squads con el Chat',
    subtitle: 'Partidas en escuadrón por turnos abiertos para jugar juntos en directo',
    category: 'community',
    tierLabel: 'Escuadrones chat',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ornate',
    icon: 'gamepad',
    description:
      'Nada de jugar sola en domingo invernal: montamos escuadrones rotativos con el chat durante el directo. Cada dos partidas cambiamos de compañeros para que todo el mundo tenga oportunidad de compartir squad con Ari.',
    conditions: [
      'Apuntarse en la lista de cola del chat cuando se abra la casilla.',
      'Turnos de 2 partidas por grupo para dar paso a más seguidores.',
      'Comunicación respetuosa (con micro opcional o pings en partida).',
    ],
    ticketEntries: 0,
    announcement:
      '🎮 ¡DÍA 14 DEL ADVIENTO! Hoy jugamos Escuadrones Rotativos con el chat en ImArixu. Prepara tu drop y vente a compartir squad navideño 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Me encanta hacer squads con vosotros, siempre descubro a gente con un aim increíble... y a otros que nos tiramos por el barranco juntos.',
  },
  {
    day: 15,
    dateLabel: '15 DIC',
    title: 'Tercer Ticket Dorado (+1)',
    shortTitle: '+1 Ticket Dorado',
    subtitle: 'Último Ticket individual antes de entrar en la recta final de Navidad',
    category: 'ticket',
    tierLabel: '+1 Participación',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ribbon',
    icon: 'ticket',
    description:
      'Tercera oportunidad del calendario para conseguir +1 Ticket Dorado. Es la última casilla de ticket individual antes del gran empujón de la Recta Final, así que merece muchísimo la pena estar presente.',
    conditions: [
      'Participar en la activación diaria en el chat de ImArixu.',
      'Solo se permite una cuenta de Twitch por persona para mantener la igualdad.',
      'Se suma directamente a tu marcador acumulado del Ticket Dorado.',
    ],
    ticketEntries: 1,
    announcement:
      '✨ ¡DÍA 15 DEL ADVIENTO! Tercer TICKET DORADO (+1 participación) en juego hoy en el directo de ImArixu. ¡Cada vez queda menos para el gran sorteo! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Quien lleve ya varios tickets acumulados va volando hacia el sorteo final. ¡No dejéis escapar este!',
  },
  {
    day: 16,
    dateLabel: '16 DIC',
    title: 'Suscripción Regalada en Directo',
    shortTitle: '1 Sub Regalada en Vivo',
    subtitle: 'Regalamos 1 suscripción de Twitch para disfrutar emotes y sin anuncios',
    category: 'subs',
    tierLabel: '1 Sub Regalada',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'starlight',
    icon: 'twitch',
    description:
      'Casilla clásica y muy querida por la comunidad: durante el directo regalamos 1 suscripción de Twitch al canal para que un miembro del chat estrene emblema, emotes navideños y acceso a todas las ventajas de Modo Subs.',
    conditions: [
      'Estar siguiendo el canal y participando activamente en el chat.',
      'La suscripción se entrega en vivo durante la apertura de la casilla.',
      'Permite participar al instante en los siguientes días de Modo Subs.',
    ],
    ticketEntries: 0,
    announcement:
      '💜 ¡DÍA 16 DEL ADVIENTO! Hoy regalamos 1 suscripción de Twitch en directo en el canal de ImArixu para estrenar emblema y disfrutar del Modo Subs 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Ver a alguien estrenar su sub en pleno diciembre siempre hace muchísima ilusión. ¡A ver a quién le toca hoy!',
  },
  {
    day: 17,
    dateLabel: '17 DIC',
    title: 'Gala de Clips Navideños del Chat',
    shortTitle: 'Reacción a Clips Chat',
    subtitle: 'Reaccionamos y votamos los momentos más épicos y divertidos del canal',
    category: 'dynamic',
    tierLabel: 'Comunidad & Clips',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'crest',
    icon: 'video',
    description:
      'Tarde de mantita y risas: recopilamos los mejores clips del año y momentos navideños enviados por la comunidad para verlos juntos en directo. El chat vota el Clip de Oro de la Navidad con mención especial en Discord y stream.',
    conditions: [
      'Enviar clips del canal de ImArixu o jugadas navideñas aptas para Twitch.',
      'Votación final en directo mediante encuesta abierta en el chat.',
      'Sin contenido ofensivo ni música con copyright para poder verlo sin cortes.',
    ],
    ticketEntries: 0,
    announcement:
      '🎬 ¡DÍA 17 DEL ADVIENTO! Hoy celebramos la Gala de Reacción a Clips Navideños del Chat en ImArixu. Prepara tus mejores clips que vamos a llorar de risa 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Sé perfectamente que vais a sacar mis peores fails del año... y sinceramente no me voy a quejar porque nos vamos a reír muchísimo.',
  },
  {
    day: 18,
    dateLabel: '18 DIC',
    title: 'Doble Ticket Dorado (+2)',
    shortTitle: 'Doble Ticket Dorado (+2)',
    subtitle: 'Casilla estelar de Recta Final con doble participación para el sorteo',
    category: 'ticket',
    tierLabel: '+2 Participaciones',
    isSpecial: true,
    specialTag: 'Recta Final',
    tileVariant: 'ornate',
    icon: 'ticket',
    description:
      'Entramos oficialmente en la última semana de Adviento con el tesoro más buscado del calendario: ¡DOBLE Ticket Dorado (+2 participaciones directas)! El impulso perfecto para dar un salto gigante antes del sorteo final.',
    conditions: [
      'Casilla especial abierta durante el directo de Recta Final en Twitch.',
      'Aporta +2 participaciones acumulables para el sorteo del Ticket Dorado.',
      'Abierto tanto a seguidores como a suscriptores presentes en el stream.',
    ],
    ticketEntries: 2,
    announcement:
      '🎟️✨ ¡DÍA 18 · RECTA FINAL DEL ADVIENTO! Hoy se abre la casilla más jugosa del bote: DOBLE TICKET DORADO (+2 participaciones) en el directo de ImArixu 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      '¡Última semana ya! Si todavía no tenías ticket o quieres asegurar ventaja, hoy es EL día para estar en el chat.',
  },
  {
    day: 19,
    dateLabel: '19 DIC',
    title: 'Prioridad de Squad y Privada Subs',
    shortTitle: 'Prioridad Squad Subs',
    subtitle: 'Acceso preferente de suscriptores para escuadrones y salas especiales',
    category: 'subs',
    tierLabel: 'Prioridad Subs',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'aurora',
    icon: 'trophy',
    description:
      'Reservamos los primeros asientos del lobby para nuestros suscriptores: prioridad directa en los escuadrones del día y acceso anticipado al código de las salas privadas navideñas junto a Ari.',
    conditions: [
      'Suscripción activa en twitch.tv/imarixu en el momento del directo.',
      'Acceso anticipado al código de sala antes de abrir plazas restantes.',
      'Rotación fluida para garantizar partidas a todos los subs conectados.',
    ],
    ticketEntries: 0,
    announcement:
      '🏆 ¡DÍA 19 DEL ADVIENTO! Hoy los suscriptores tienen Prioridad de Squad y Sala Privada en el directo de ImArixu. ¡Nos vemos en el autobús de batalla! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'En plena recta final toca recompensar a quienes lleváis todo el mes aguantando mis estrategias improvisadas en squad.',
  },
  {
    day: 20,
    dateLabel: '20 DIC',
    title: 'Baile o Gesto Navideño de Tienda',
    shortTitle: 'Baile / Gesto Fortnite',
    subtitle: 'Segundo gesto económico de Fortnite para celebrar las fiestas en el lobby',
    category: 'fortnite',
    tierLabel: '200 – 500 Pavos',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ribbon',
    icon: 'music',
    description:
      'Vuelve la música a la isla: sorteamos nuestro segundo gesto o baile económico de Fortnite (entre 200 y 500 pavos) directamente desde la tienda del día para llenar el lobby de espíritu festivo.',
    conditions: [
      'Estar conectado al directo de ImArixu durante la ronda de sorteo.',
      'Cumplir las 48 horas previas de amistad en Epic Games.',
      'Elegible cualquier gesto o baile de tienda en el tramo 200–500 pavos.',
    ],
    ticketEntries: 0,
    announcement:
      '🎶 ¡DÍA 20 DEL ADVIENTO! Toca ritmo en Fortnite: sorteamos un Baile o Gesto económico de tienda (200-500 pavos) en directo con ImArixu 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Ya estamos a cuatro días de Nochebuena y la tienda de diciembre siempre saca bailes chulísimos por 200 o 500 pavos.',
  },
  {
    day: 21,
    dateLabel: '21 DIC',
    title: 'Misión Cooperativa de Navidad',
    shortTitle: 'Reto Co-op Navideño',
    subtitle: 'Objetivo común entre Ari y el chat para desbloquear celebración grupal',
    category: 'community',
    tierLabel: 'Misión en equipo',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ornate',
    icon: 'tree',
    description:
      'Hoy remamos todos en la misma dirección: fijamos un reto cooperativo de invierno (conseguir victoria sin escudo grande, llegar al top 3 solo con armas grises o completar una lista de desafíos del chat) jugando en equipo.',
    conditions: [
      'El chat propone y vota la misión cooperativa al arrancar el bloque.',
      'Participan voluntarios del chat en equipo junto a ImArixu.',
      'Si completamos la misión, cerramos con foto grupal navideña en creativo.',
    ],
    ticketEntries: 0,
    announcement:
      '🎄 ¡DÍA 21 DEL ADVIENTO! Hoy nos unimos en la Misión Cooperativa de Navidad en el canal de ImArixu. ¿Conseguiremos superar el reto en equipo? 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Cuando nos organizamos somos imparables... durante los primeros dos minutos de partida al menos.',
  },
  {
    day: 22,
    dateLabel: '22 DIC',
    title: 'Trivia Relámpago y Minijuegos',
    shortTitle: 'Trivia y Minijuegos',
    subtitle: 'Preguntas rápidas de Fortnite, cultura gamer, Navidad y lore del canal',
    category: 'dynamic',
    tierLabel: 'Trivia relámpago',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'crest',
    icon: 'bell',
    description:
      '¡Pon a prueba tu rapidez en el teclado! Sesión de trivia navideña y minijuegos rápidos en el chat sobre Fortnite, tradiciones de invierno y momentos míticos de ImArixu, con marcador en directo y podio final.',
    conditions: [
      'Abierto a todo el chat sin necesidad de entrar al juego.',
      'Suma puntos la primera respuesta correcta que aparezca en el chat.',
      '10 rondas rápidas + desempate final para coronar al campeón del día.',
    ],
    ticketEntries: 0,
    announcement:
      '🔔 ¡DÍA 22 DEL ADVIENTO! Llega la Trivia Relámpago y Minijuegos Navideños en el directo de ImArixu. ¿Cuánto sabes de Fortnite y del canal? 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'Voy a colar un par de preguntas sobre momentos históricos del canal para ver quién presta atención de verdad.',
  },
  {
    day: 23,
    dateLabel: '23 DIC',
    title: 'Modo Subs: Temática Pre-Nochebuena',
    shortTitle: 'Subs Eligen Temática',
    subtitle: 'Los suscriptores diseñan el reto y la temática especial de la víspera',
    category: 'subs',
    tierLabel: 'Voto Modo Subs',
    isSpecial: false,
    specialTag: null,
    tileVariant: 'ribbon',
    icon: 'heart',
    description:
      'En la víspera de Nochebuena cedemos el timón a los suscriptores: mediante propuesta y votación en Modo Subs elegís la temática del directo, el reto principal de la tarde y la playlist festiva para despedir la cuenta atrás.',
    conditions: [
      'Propuestas y votación reservadas a suscriptores activos del canal.',
      'El reto elegido se juega íntegramente durante el directo del día 23.',
      'Todo el chat disfruta y anima la previa de Nochebuena en directo.',
    ],
    ticketEntries: 0,
    announcement:
      '❤️ ¡DÍA 23 DEL ADVIENTO! Previa de Nochebuena en ImArixu: hoy los suscriptores deciden el reto y la temática especial del directo en Modo Subs 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      'A un solo día del gran cierre... ¡sorprendedme con una temática bien navideña para disfrutar la previa juntos!',
  },
  {
    day: 24,
    dateLabel: '24 DIC',
    title: 'Gran Cierre: Skin Económica (800 Pavos)',
    shortTitle: 'Skin Económica (800)',
    subtitle: 'Broche de oro de Nochebuena con nuestra skin estrella de 800 pavos',
    category: 'fortnite',
    tierLabel: '800 Pavos · Cierre',
    isSpecial: true,
    specialTag: 'Gran Nochebuena',
    tileVariant: 'starlight',
    icon: 'gift',
    description:
      '¡Feliz Nochebuena! Cerramos las 24 casillas del Calendario de Adviento de ImArixu por todo lo alto pero fieles a nuestro balance: regalamos la gran Skin Económica de 800 pavos de la tienda de Fortnite, acompañada de la celebración final y el repaso de Tickets Dorados.',
    conditions: [
      'Sorteo principal celebrado en directo durante el especial de Nochebuena.',
      'Imprescindible tener mínimo 48h de amistad en Epic Games con ImArixu.',
      'Válida para cualquier skin económica de 800 pavos disponible en tienda.',
    ],
    ticketEntries: 0,
    announcement:
      '🎁🎄 ¡DÍA 24 · GRAN NOCHEBUENA! Cerramos el Calendario de Adviento de ImArixu sorteando una Skin Económica de Fortnite (800 pavos) + especial de cierre en directo. ¡Felices fiestas a toda la comunidad! 👉 https://www.twitch.tv/imarixu',
    streamerNote:
      '¡Lo conseguimos, 24 días abriendo casillas juntos! Gracias de corazón por hacer de esta Navidad algo tan bonito en el canal. ¡Feliz Nochebuena a todos!',
  },
];

export const FORTNITE_BUDGET_TIERS = [
  {
    id: 'emotes',
    title: 'Gestos y Bailes',
    range: '200 – 500 Pavos',
    icon: 'music',
    countInCalendar: 2,
    days: [1, 20],
    examples: 'Bailes festivos, gestos de saludo, emotes divertidos de lobby.',
    description:
      'Detalles ágiles y muy disfrutables para celebrar victorias y echarse unas risas en la isla sin disparar el presupuesto.',
  },
  {
    id: 'wraps',
    title: 'Envoltorios y Estelas',
    range: '300 – 500 Pavos',
    icon: 'palette',
    countInCalendar: 1,
    days: [5],
    examples: 'Envoltorios animados de invierno, texturas brillantes o estelas de caída.',
    description:
      'Personalización limpia y versátil que combina con cualquier taquilla y da un toque navideño a tus armas.',
  },
  {
    id: 'pickaxes',
    title: 'Picos Económicos',
    range: '500 – 800 Pavos',
    icon: 'pickaxe',
    countInCalendar: 2,
    days: [9, 12],
    examples: 'Picos minimalistas, estilos invernales y herramientas limpias de tienda.',
    description:
      'Uno de los cosméticos más útiles del juego: los ves en cada partida y hay opciones espectaculares por 500 o 800 pavos.',
  },
  {
    id: 'skins',
    title: 'Skin Económica Destacada',
    range: '800 Pavos',
    icon: 'gift',
    countInCalendar: 1,
    days: [24],
    examples: 'Skins clásicas o navideñas de 800 pavos disponibles en la tienda del día.',
    description:
      'Reservada exclusivamente para el gran broche de Nochebuena: memorable, justa y 100% realista para un canal cercano.',
  },
];

export const EVENT_RULES = [
  {
    id: 'daily-opening',
    number: '01',
    title: 'Apertura diaria en directo',
    icon: 'calendar',
    summary: 'Cada casilla del 1 al 24 de diciembre se desbloquea y celebra junto al chat en twitch.tv/imarixu.',
    detail:
      'Si algún día no hay directo, la casilla correspondiente se abre y resuelve en el siguiente stream para que nunca se pierda ningún premio.',
  },
  {
    id: 'epic-48h',
    number: '02',
    title: 'Regla de 48h de amistad en Epic Games',
    icon: 'shield',
    summary: 'Fortnite exige llevar al menos 48 horas como amigos en Epic Games para poder enviar regalos de tienda.',
    detail:
      'Agrega la cuenta indicada por ImArixu cuanto antes y asegúrate de tener activada la recepción de regalos en los ajustes de tu cuenta.',
  },
  {
    id: 'shop-budget',
    number: '03',
    title: 'Premios económicos y tienda del día',
    icon: 'pickaxe',
    summary: 'Todos los regalos de Fortnite respetan los rangos anunciados (200 a 800 pavos) sobre la tienda disponible.',
    detail:
      'No se canjean por dinero en efectivo ni tarjetas externas; el ganador elige un artículo válido dentro del tramo de la casilla.',
  },
  {
    id: 'golden-ticket',
    number: '04',
    title: 'Participaciones del Ticket Dorado',
    icon: 'ticket',
    summary: 'Hay 5 participaciones repartidas en 4 días del calendario (+1 en los días 3, 10 y 15; +2 en el día 18).',
    detail:
      'Todas las participaciones ganadas se anotan por usuario de Twitch y entran juntas en el sorteo especial de cierre del Adviento.',
  },
  {
    id: 'subs-and-chat',
    number: '05',
    title: 'Equilibrio entre chat abierto y Modo Subs',
    icon: 'users',
    summary: 'La gran mayoría de casillas están abiertas a todos los seguidores; 5 días celebran ventajas de Modo Subs.',
    detail:
      'Las suscripciones regaladas durante el propio calendario dan acceso inmediato a las rondas y votaciones de Modo Subs.',
  },
  {
    id: 'fair-play',
    number: '06',
    title: 'Buen rollo y juego limpio en comunidad',
    icon: 'heart',
    summary: 'El objetivo del Adviento es disfrutar diciembre juntos con respeto, humor y cero toxicidad.',
    detail:
      'No se permiten multicuentas ni trampas en sorteos o privadas; el equipo de moderación velará por que todos participen en igualdad.',
  },
];

export const SUBS_AND_TICKET_INFO = {
  ticketHeadline: 'Sorteo del Ticket Dorado',
  ticketSubtitle: 'Acumula participaciones a lo largo de diciembre para el sorteo especial de cierre',
  ticketExplanation:
    'Durante el Calendario de Adviento escondemos 4 casillas de Ticket Dorado que suman un total de 5 participaciones directas. Cada vez que ganas una de estas casillas en directo, tu nombre entra en el bote final (y si ganas más de una, multiplicas tus probabilidades).',
  totalTicketEntries: 5,
  ticketDays: [
    { day: 3, dateLabel: '3 DIC', entries: 1, label: 'Primer Ticket Dorado (+1)' },
    { day: 10, dateLabel: '10 DIC', entries: 1, label: 'Segundo Ticket Dorado (+1)' },
    { day: 15, dateLabel: '15 DIC', entries: 1, label: 'Tercer Ticket Dorado (+1)' },
    { day: 18, dateLabel: '18 DIC', entries: 2, label: 'Recta Final · Doble Ticket (+2)', isSpecial: true },
  ],
  howToParticipate: [
    {
      title: 'Abierto a seguidores y subs',
      description:
        'Cualquier persona presente en el directo de ImArixu durante los días 3, 10, 15 y 18 puede participar gratis desde el chat.',
      icon: 'users',
    },
    {
      title: 'Participaciones acumulables',
      description:
        'Cada ticket ganado suma entradas reales a tu usuario de Twitch; el día 18 otorga doble participación (+2) de golpe.',
      icon: 'sparkles',
    },
    {
      title: 'Resolución transparente en directo',
      description:
        'El sorteo especial del Ticket Dorado se realiza en vivo al finalizar el calendario para que toda la comunidad celebre al ganador.',
      icon: 'trophy',
    },
  ],
  finalDrawNote:
    'El sorteo del Ticket Dorado se celebrará en directo en twitch.tv/imarixu al concluir el calendario, reuniendo todas las participaciones acumuladas durante diciembre.',

  subsHeadline: 'Modo Subs & Comunidad Twitch',
  subsSubtitle: '5 casillas dedicadas a agradecer el apoyo mensual con subs regaladas y ventajas reales',
  subsDescription:
    'Apoyar el canal con tu suscripción (normal, Prime o regalada) desbloquea rondas con ventaja, prioridad en escuadrones y voz directa en retos navideños, además de que el propio calendario regala suscripciones para que más gente del chat se sume.',
  subsDays: [
    { day: 6, dateLabel: '6 DIC', label: 'Sub Regalada + Pase Modo Subs', isSpecial: true },
    { day: 11, dateLabel: '11 DIC', label: 'Ronda con Ventaja en Modo Subs', isSpecial: false },
    { day: 16, dateLabel: '16 DIC', label: '1 Suscripción Regalada en Directo', isSpecial: false },
    { day: 19, dateLabel: '19 DIC', label: 'Prioridad de Squad y Privada Subs', isSpecial: false },
    { day: 23, dateLabel: '23 DIC', label: 'Subs Eligen Temática Pre-Nochebuena', isSpecial: false },
  ],
  subsBenefits: [
    {
      title: 'Rondas con ventaja en Modo Subs',
      description: 'Acceso a partidas especiales donde los subs eligen ventaja divertida o revancha.',
      icon: 'shield',
    },
    {
      title: 'Prioridad en squads y privadas',
      description: 'Turnos preferentes en escuadrones con Ari y acceso anticipado a códigos de sala.',
      icon: 'trophy',
    },
    {
      title: 'Decisión de retos y temáticas',
      description: 'Voz y voto en la preparación del especial de víspera de Nochebuena (día 23).',
      icon: 'crown',
    },
    {
      title: 'Suscripciones regaladas en vivo',
      description: 'Los días 6 y 16 regalamos subs directamente en el chat para ampliar la familia.',
      icon: 'twitch',
    },
  ],
};
