/**
 * Dataset oficial del Calendario de Adviento Navideño de ImArixu
 * 24 días (1 al 24 de diciembre) + Ticket Dorado + Reglas del evento
 */

export const CHANNEL_INFO = {
  name: 'ImArixu',
  twitchUrl: 'https://www.twitch.tv/imarixu',
  creatorCode: 'ARIXU',
  headline: 'CALENDARIO DE ADVIENTO',
  subheadline: '¡Descubre tu sorpresa cada día!',
  closingRibbon: '¡Que empiece la magia de la Navidad!'
};

export const TWITCH_PARTICIPATION_INFO = {
  kicker: 'Requisito para futuros días · Twitch Oficial',
  channelName: 'ImArixu',
  headlineLead: 'Para participar en futuros días tendrás que ser seguidor de más de 1 día en Twitch:',
  note: '¡Vente para Twitch! Además de poder participar en los próximos días del calendario, en Twitch hay mejores ventajas que en las demás plataformas.',
  perks: [
    { icon: 'shield', label: 'Seguidor +1 día en Twitch' },
    { icon: 'gift', label: 'Acceso a futuros sorteos' },
    { icon: 'trophy', label: 'Mejores ventajas que en otras plataformas' }
  ],
  ctaLabel: 'Seguir a ImArixu en Twitch'
};

export const DEFAULT_OPENED_DAYS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24
];

export const CATEGORIES = {
  setup: {
    id: 'setup',
    label: 'Decoración y Directo',
    shortLabel: 'Setup & Festivo',
    theme: 'setup',
    description: 'Mejoras navideñas para el setup y retos temáticos de Ari durante el stream.'
  },
  twitch: {
    id: 'twitch',
    label: 'Twitch & Subs',
    shortLabel: 'Twitch & Subs',
    theme: 'twitch',
    description: 'Privadas con suscriptores, regalos de sub y VIPs especiales de la comunidad.'
  },
  gold: {
    id: 'gold',
    label: 'Ticket Dorado y VIP',
    shortLabel: 'Ticket & VIP',
    theme: 'gold',
    description: 'Tickets Dorados acumulables y el gran Sorteo VIP del calendario.'
  },
  special: {
    id: 'special',
    label: 'Fortnite, Grinch y Gran Final',
    shortLabel: 'Fortnite & Especial',
    theme: 'frost',
    description: 'Premios de Fortnite (paVos, gestos y mochila), el castigo del Grinch y el gran cierre de las Gafas Horus X.'
  }
};

export const CALENDAR_DAYS = [
  {
    day: 1,
    dateLabel: '1 de diciembre',
    title: 'YA ABIERTO',
    shortTitle: 'YA ABIERTO',
    category: 'setup',
    theme: 'opened-gold',
    icon: 'openedStar',
    defaultOpened: true,
    hidePrize: true,
    valueTag: null,
    badge: 'YA ABIERTO',
    ticketEntries: 0,
    isFinale: false,
    description: 'Esta casilla ya ha sido abierta.',
    howToParticipate: [],
    announcement:
      '🎄✨ ¡El Día 1 del Calendario de Adviento de ImArixu ya está abierto! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 2,
    dateLabel: '2 de diciembre',
    title: 'YA ABIERTO',
    shortTitle: 'YA ABIERTO',
    category: 'twitch',
    theme: 'opened-gold',
    icon: 'openedStar',
    defaultOpened: true,
    hidePrize: true,
    valueTag: null,
    badge: 'YA ABIERTO',
    ticketEntries: 0,
    isFinale: false,
    description: 'Esta casilla ya ha sido abierta.',
    howToParticipate: [],
    announcement:
      '🎄✨ ¡El Día 2 del Calendario de Adviento de ImArixu ya está abierto! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 3,
    dateLabel: '3 de diciembre',
    title: 'YA ABIERTO',
    shortTitle: 'YA ABIERTO',
    category: 'special',
    theme: 'opened-gold',
    icon: 'openedStar',
    defaultOpened: true,
    hidePrize: true,
    valueTag: null,
    badge: 'YA ABIERTO',
    ticketEntries: 0,
    isFinale: false,
    description: 'Esta casilla ya ha sido abierta.',
    howToParticipate: [],
    announcement:
      '🎄✨ ¡El Día 3 del Calendario de Adviento de ImArixu ya está abierto! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 4,
    dateLabel: '4 de diciembre',
    title: 'YA ABIERTO',
    shortTitle: 'YA ABIERTO',
    category: 'gold',
    theme: 'opened-gold',
    icon: 'openedStar',
    defaultOpened: true,
    hidePrize: true,
    valueTag: null,
    badge: 'YA ABIERTO',
    ticketEntries: 0,
    isFinale: false,
    description: 'Esta casilla ya ha sido abierta.',
    howToParticipate: [],
    announcement:
      '🎄✨ ¡El Día 4 del Calendario de Adviento de ImArixu ya está abierto! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 5,
    dateLabel: '5 de diciembre',
    title: 'YA ABIERTO',
    shortTitle: 'YA ABIERTO',
    category: 'setup',
    theme: 'opened-gold',
    icon: 'openedStar',
    defaultOpened: true,
    hidePrize: true,
    valueTag: null,
    badge: 'YA ABIERTO',
    ticketEntries: 0,
    isFinale: false,
    description: 'Esta casilla ya ha sido abierta.',
    howToParticipate: [],
    announcement:
      '🎄✨ ¡El Día 5 del Calendario de Adviento de ImArixu ya está abierto! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 6,
    dateLabel: '6 de diciembre',
    title: 'Skin navideña todo el directo',
    shortTitle: 'Skin navideña todo el directo',
    category: 'setup',
    theme: 'setup',
    icon: 'santaCharacter',
    defaultOpened: true,
    valueTag: null,
    badge: 'Reto en Directo',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Look 100% festivo desde la primera partida hasta el cierre! Ari jugará absolutamente todo el stream equipada con skin navideña y el chat podrá proponer combos invernales.',
    howToParticipate: [
      'Entra al directo del 6 de diciembre desde el calentamiento inicial.',
      'Propón tu skin o combo navideño favorito en el chat para inspirar a Ari.',
      'Si entras a partida o escuadrón, ¡ponte también tu mejor outfit navideño!'
    ],
    announcement:
      '🎅❄️ ¡Día 6 del Adviento de ImArixu! Hoy toca Skin navideña todo el directo: partidas a tope de espíritu navideño con el chat 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 7,
    dateLabel: '7 de diciembre',
    title: '500 Pavos',
    shortTitle: '500 Pavos',
    category: 'special',
    theme: 'frost',
    icon: 'vbucksStack',
    defaultOpened: true,
    winner: 'Piyuyin6',
    valueTag: '500 V',
    badge: 'Premio Fortnite',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Primer gran botín de paVos del Adviento! Se sortea un regalo de tienda de Fortnite valorado en 500 paVos (gesto, pico o envoltorio) entre los asistentes del directo.',
    howToParticipate: [
      'Participar en directo cuando Ari active el sorteo o comando de la casilla en Twitch.',
      'Tener a ImArixu agregada como amiga en Epic Games con al menos 48 horas de antelación.',
      'Responder en el chat si sales ganador para recibir tu regalo de 500 paVos de la tienda.'
    ],
    announcement:
      '💎❄️ ¡Día 7 del Calendario de Adviento de ImArixu! ¡500 Pavos sorteados en directo! El ganador ha sido Piyuyin6 🎉 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 8,
    dateLabel: '8 de diciembre',
    title: 'Privada con subs especial',
    shortTitle: 'Privada con subs especial',
    category: 'twitch',
    theme: 'twitch',
    icon: 'twitchSquad',
    defaultOpened: true,
    valueTag: null,
    badge: 'Especial Subs',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Tarde de risas y acción exclusiva! Abrimos partida privada especial con suscriptores del canal, con dinámicas navideñas, reglas divertidas y momentazos para el recuerdo.',
    howToParticipate: [
      'Tener suscripción activa en el canal de Twitch de ImArixu.',
      'Estar atento al código o invitación de la privada que se compartirá en directo.',
      'Seguir las normas de buen rollo y las reglas especiales que marque Ari en cada ronda.'
    ],
    announcement:
      '💜🎄 ¡Día 8 del Calendario de Adviento de ImArixu! Hoy abrimos Privada con subs especial en directo. ¡Prepara tu pico y vente al stream! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 9,
    dateLabel: '9 de diciembre',
    title: 'Regalo 1 sub',
    shortTitle: 'Regalo 1 sub',
    category: 'twitch',
    theme: 'twitch',
    icon: 'purpleSubGift',
    defaultOpened: true,
    winner: 'xVania06',
    valueTag: null,
    badge: '1 Sub',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Regalo navideño directo a la comunidad de Twitch! Se regala 1 suscripción al canal de ImArixu durante el directo para disfrutar de emotes, stream sin anuncios y acceso a privadas.',
    howToParticipate: [
      'Seguir el canal de Twitch de ImArixu y estar presente durante la emisión del 9 de diciembre.',
      'Participar en el sorteo o dinámica de chat que lance Ari al abrir la casilla.',
      'Si resultas ganador, recibirás tu suscripción regalada directamente en Twitch.'
    ],
    announcement:
      '💜🎁 ¡Día 9 del Calendario de Adviento de ImArixu! ¡Regalo de 1 sub sorteado en directo! El ganador ha sido xVania06 🎉 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 10,
    dateLabel: '10 de diciembre',
    title: 'Ticket Dorado',
    shortTitle: 'Ticket Dorado',
    category: 'gold',
    theme: 'gold',
    icon: 'goldenTicket',
    defaultOpened: true,
    winner: 'strikev24',
    valueTag: null,
    badge: 'Ticket 1 de 3',
    ticketEntries: 1,
    isFinale: false,
    description:
      '¡Aparece el primero de los 3 Tickets Dorados del calendario! Ganar o desbloquear un Ticket Dorado te suma una participación privilegiada extra para el gran sorteo especial del Adviento.',
    howToParticipate: [
      'Estar presente en el directo del 10 de diciembre cuando se active la dinámica del Ticket Dorado.',
      'Participar con el comando o reto que indique Ari en el chat de Twitch.',
      'Tu Ticket Dorado quedará anotado por el equipo de moderación para el sorteo final.'
    ],
    announcement:
      '🎫✨ ¡DÍA DE TICKET DORADO! Día 10 del Calendario de Adviento de ImArixu: ¡Primer Ticket Dorado entregado en directo! El ganador ha sido strikev24 🎉 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 11,
    dateLabel: '11 de diciembre',
    title: 'Grinch (Castigo navideño)',
    shortTitle: 'Grinch (Castigo navideño)',
    category: 'special',
    theme: 'grinch',
    icon: 'grinchSanta',
    defaultOpened: true,
    valueTag: null,
    badge: 'Castigo',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Oh no, se ha colado el Grinch en el calendario! Hoy no hay paz navideña: Ari tendrá que cumplir un castigo navideño divertido y en directo decidido para poner a prueba su paciencia y sacar risas al chat.',
    howToParticipate: [
      'Vente al directo del 11 de diciembre para descubrir qué travesura trae el Grinch.',
      'Acompaña y anima (o mete un poquito de presión sana) desde el chat durante el castigo.',
      'Prepara el botón de clip porque esta casilla promete momentazos épicos.'
    ],
    announcement:
      '😈🎄 ¡Cuidado que llegó el Grinch! Día 11 del Calendario de Adviento de ImArixu: hoy toca Grinch (Castigo navideño) en directo. ¡No te pierdas las risas! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 12,
    dateLabel: '12 de diciembre',
    title: '500 Pavos',
    shortTitle: '500 Pavos',
    category: 'special',
    theme: 'frost',
    icon: 'vbucksStack',
    defaultOpened: true,
    winner: 'lLucasMZl',
    valueTag: '500 V',
    badge: 'Ecuador · 500 V',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Llegamos al ecuador del calendario a lo grande! Segunda entrega de 500 paVos en formato regalo de tienda de Fortnite para celebrar que ya pasamos la mitad de diciembre.',
    howToParticipate: [
      'Entra al directo del 12 de diciembre y participa cuando Ari lance el sorteo en el chat.',
      'Asegúrate de llevar al menos 48 horas como amigo/a en Epic Games para recibir el regalo.',
      'Si resultas ganador, elige tu objeto de hasta 500 paVos disponible en la tienda.'
    ],
    announcement:
      '💎❄️ ¡Ecuador del Calendario de Adviento de ImArixu! Día 12: ¡500 Pavos sorteados en directo! El ganador ha sido lLucasMZl 🎉 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 13,
    dateLabel: '13 de diciembre',
    title: 'Mochila',
    shortTitle: 'Mochila',
    category: 'special',
    theme: 'frost',
    icon: 'fortniteBackpack',
    defaultOpened: true,
    valueTag: null,
    badge: 'Premio Fortnite',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Nuevo combo para tu taquilla! Se sortea una Mochila (accesorio mochilero) de la tienda de Fortnite entre los asistentes del directo para llevar el espíritu navideño a la espalda.',
    howToParticipate: [
      'Entra al directo del 13 de diciembre y participa cuando Ari lance el sorteo de la casilla en el chat.',
      'Asegúrate de llevar al menos 48 horas como amigo/a de ImArixu en Epic Games para poder recibir el regalo.',
      'Si resultas ganador, responde en el chat para recibir tu mochila de la tienda de Fortnite.'
    ],
    announcement:
      '🎒❄️ ¡Día 13 del Calendario de Adviento de ImArixu! ¡Hoy sorteamos una Mochila de Fortnite en directo! Recuerda tener 48h de amistad en Epic y vente a probar suerte 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 14,
    dateLabel: '14 de diciembre',
    title: 'Gorrito Navideño',
    shortTitle: 'Gorrito Navideño',
    category: 'setup',
    theme: 'setup',
    icon: 'santaHat',
    defaultOpened: true,
    valueTag: null,
    badge: 'Accesorio en Cámara',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Modo Papá Noel activado! Ari se pone el clásico gorrito navideño durante el directo para contagiar las vibes de diciembre en cada partida y cada charla con el chat.',
    howToParticipate: [
      'Acompaña a ImArixu en el stream del 14 de diciembre para ver el estreno del gorrito.',
      'Saca capturas y clips festivos mientras Ari juega con el look navideño.',
      'Comparte tu espíritu navideño en el chat con emotes y buena vibra.'
    ],
    announcement:
      '🎅✨ ¡Día 14 del Calendario de Adviento de ImArixu! Hoy se desbloquea el Gorrito Navideño en cámara durante el directo 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 15,
    dateLabel: '15 de diciembre',
    title: 'Los Reyes Magos (3 personas tienen VIP 1 Día)',
    shortTitle: 'Los Reyes Magos (3 VIP 1 Día)',
    category: 'twitch',
    theme: 'twitch',
    icon: 'threeKings',
    defaultOpened: true,
    valueTag: null,
    badge: '3 VIPs · 1 Día',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Los Tres Reyes Magos se adelantan en el canal de ImArixu! Tres personas del chat recibirán el emblema VIP de Twitch durante 1 día entero para lucir diamante en la comunidad.',
    howToParticipate: [
      'Estar activo/a en el chat de Twitch durante el directo del 15 de diciembre.',
      'Participar en la dinámica o sorteo relámpago de los 3 Reyes Magos.',
      'Los 3 ganadores recibirán su insignia VIP durante 24 horas para disfrutar de sus ventajas.'
    ],
    announcement:
      '👑✨ ¡Día 15 del Calendario de Adviento de ImArixu! Llegan Los Reyes Magos: ¡3 personas del chat conseguirán VIP por 1 Día en directo! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 16,
    dateLabel: '16 de diciembre',
    title: 'Ticket Dorado',
    shortTitle: 'Ticket Dorado',
    category: 'gold',
    theme: 'gold',
    icon: 'goldenTicket',
    defaultOpened: true,
    valueTag: null,
    badge: 'Ticket 2 de 3',
    ticketEntries: 1,
    isFinale: false,
    description:
      '¡Segunda oportunidad de oro! El Ticket Dorado número 2 sale a escena para dar otra participación especial acumulable rumbo al sorteo más esperado del calendario.',
    howToParticipate: [
      'Conéctate al stream del 16 de diciembre y permanece atento a la apertura de la casilla.',
      'Participa en el sorteo o reto del chat indicado por ImArixu.',
      'Quien consiga este segundo Ticket Dorado suma una papeleta dorada oficial al registro.'
    ],
    announcement:
      '🎫🌟 ¡SEGUNDO TICKET DORADO EN JUEGO! Día 16 del Calendario de Adviento de ImArixu en directo. ¡Ven a por tu pase dorado! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 17,
    dateLabel: '17 de diciembre',
    title: 'Privada con subs',
    shortTitle: 'Privada con subs',
    category: 'twitch',
    theme: 'twitch',
    icon: 'twitchSquad',
    defaultOpened: true,
    valueTag: null,
    badge: 'Comunidad Subs',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Vuelven las partidas privadas con suscriptores! Un rato de pura comunidad para compartir lobby con Ari, competir de buen rollo y celebrar que ya estamos en la recta final de diciembre.',
    howToParticipate: [
      'Contar con suscripción activa en el canal de Twitch de ImArixu.',
      'Seguir las instrucciones y claves de acceso que se darán en vivo durante el stream.',
      'Respetar las reglas de la sala para que todas las rondas sean rápidas y súper divertidas.'
    ],
    announcement:
      '💜🎮 ¡Día 17 del Adviento de ImArixu! Hoy toca Privada con subs en directo. ¡Prepárate para entrar al lobby con el escuadrón del canal! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 18,
    dateLabel: '18 de diciembre',
    title: 'SORTEO VIP',
    shortTitle: 'SORTEO VIP',
    category: 'gold',
    theme: 'gold',
    icon: 'goldenCrown',
    defaultOpened: true,
    valueTag: null,
    badge: 'Especial VIP',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Llega uno de los días más codiciados del tablón! Sorteo especial de un puesto VIP en el canal de ImArixu para coronar a un miembro de la comunidad con la insignia real del chat.',
    howToParticipate: [
      'Entra al directo del 18 de diciembre y sigue la cuenta atrás del SORTEO VIP.',
      'Usa el comando de participación en el chat cuando Ari abra las inscripciones.',
      'Debes estar presente en el stream al anunciarse el ganador para reclamar tu corona VIP.'
    ],
    announcement:
      '👑✨ ¡DÍA DE SORTEO VIP! Casilla 18 del Calendario de Adviento de ImArixu: hoy coronamos a un nuevo VIP en directo. ¡No faltes! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 19,
    dateLabel: '19 de diciembre',
    title: '800 Pavos',
    shortTitle: '800 Pavos',
    category: 'special',
    theme: 'frost',
    icon: 'vbucksStack',
    defaultOpened: true,
    valueTag: '800 V',
    badge: 'Premio Fortnite',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Subimos el nivel en la recta final hacia Nochebuena! Se sortea un regalo de tienda de Fortnite valorado en 800 paVos (skin, pico o gesto especial) entre los asistentes del directo.',
    howToParticipate: [
      'Conéctate al directo del 19 de diciembre y participa cuando Ari active el sorteo en el chat de Twitch.',
      'Tener a ImArixu agregada en Epic Games con al menos 48 horas de antelación (norma oficial de regalos).',
      'Si sales ganador, elige en el chat tu regalo de hasta 800 paVos disponible en la tienda.'
    ],
    announcement:
      '💎🎄 ¡Día 19 del Calendario de Adviento de ImArixu! ¡Hoy sorteamos 800 Pavos en directo en plena recta final! Recuerda tener 48h de amistad en Epic y pásate por Twitch 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 20,
    dateLabel: '20 de diciembre',
    title: 'Gesto de Fortnite',
    shortTitle: 'Gesto de Fortnite',
    category: 'special',
    theme: 'frost',
    icon: 'emoteDance',
    defaultOpened: true,
    valueTag: null,
    badge: 'Premio Fortnite',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡Arrancamos los últimos cinco días del calendario con ritmo! Se sortea un Gesto de la tienda de Fortnite entre los asistentes del directo para celebrar la recta final hacia Nochebuena.',
    howToParticipate: [
      'Participar en directo el 20 de diciembre cuando Ari active el sorteo o comando de la casilla en Twitch.',
      'Tener a ImArixu agregada como amiga en Epic Games con al menos 48 horas de antelación.',
      'Responder en el chat si sales ganador para elegir y recibir tu gesto de la tienda de Fortnite.'
    ],
    announcement:
      '💃🎄 ¡Día 20 del Calendario de Adviento de ImArixu! ¡Hoy sorteamos un Gesto de Fortnite en directo para arrancar los últimos 5 días hacia Nochebuena! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 21,
    dateLabel: '21 de diciembre',
    title: '+1 Decoración al set up',
    shortTitle: '+1 Decoración al set up',
    category: 'setup',
    theme: 'setup',
    icon: 'redGoldGift',
    defaultOpened: true,
    valueTag: null,
    badge: 'Setup Navideño',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡El toque festivo final para el escenario! El setup de ImArixu suma una nueva pieza decorativa estrenada en cámara junto al chat para dejarlo radiante rumbo a Nochebuena.',
    howToParticipate: [
      'Conéctate al stream del 21 de diciembre para ver el unboxing del nuevo adorno.',
      'Vota con el chat dónde encaja mejor dentro del fondo de cámara.',
      'Sigue atento porque mañana llega el último Ticket Dorado del calendario.'
    ],
    announcement:
      '🎁🎄 ¡Día 21 del Adviento de ImArixu! Sumamos +1 Decoración al set up en directo. ¡Ven a ver cómo queda el rincón navideño! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 22,
    dateLabel: '22 de diciembre',
    title: 'Ticket Dorado',
    shortTitle: 'Ticket Dorado',
    category: 'gold',
    theme: 'gold',
    icon: 'goldenTicket',
    defaultOpened: true,
    valueTag: null,
    badge: 'Ticket 3 de 3',
    ticketEntries: 1,
    isFinale: false,
    description:
      '¡Último Ticket Dorado de todo el Calendario de Adviento! La tercera y definitiva llave dorada antes de llegar al gran cierre de Nochebuena.',
    howToParticipate: [
      'No te pierdas el directo del 22 de diciembre para optar al 3.º y último Ticket Dorado.',
      'Participa en el chat cuando Ari dé la señal de apertura de la casilla.',
      'El ganador cerrará el listado oficial de Tickets Dorados para la gran resolución.'
    ],
    announcement:
      '🎫✨ ¡ÚLTIMO TICKET DORADO DEL CALENDARIO! Día 22 del Adviento de ImArixu en directo: última oportunidad de conseguirlo 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 23,
    dateLabel: '23 de diciembre',
    title: 'Gesto',
    shortTitle: 'Gesto',
    category: 'special',
    theme: 'frost',
    icon: 'emoteDance',
    defaultOpened: true,
    valueTag: null,
    badge: 'Víspera · Fortnite',
    ticketEntries: 0,
    isFinale: false,
    description:
      '¡A celebrar la víspera de Nochebuena con ritmo! Se sortea un Gesto de la tienda de Fortnite entre los asistentes del directo para calentar motores antes del gran premio del Día 24.',
    howToParticipate: [
      'Participar en directo el 23 de diciembre cuando Ari active el sorteo o comando de la casilla en Twitch.',
      'Tener a ImArixu agregada como amiga en Epic Games con al menos 48 horas de antelación.',
      'Responder en el chat si sales ganador para elegir y recibir tu gesto de la tienda de Fortnite.'
    ],
    announcement:
      '💃🎄 ¡Víspera de Nochebuena! Día 23 del Calendario de Adviento de ImArixu: ¡hoy sorteamos un Gesto de Fortnite en directo antes del gran cierre de mañana! 👉 https://www.twitch.tv/imarixu'
  },
  {
    day: 24,
    dateLabel: '24 de diciembre',
    title: 'SORTEO Gafas Horus X',
    shortTitle: 'SORTEO Gafas Horus X',
    category: 'special',
    theme: 'finale',
    icon: 'horusXGlasses',
    defaultOpened: true,
    valueTag: 'HORUS X',
    badge: 'GRAN PREMIO FINAL',
    ticketEntries: 0,
    isFinale: true,
    description:
      '¡EL GRAN FINAL DE NOCHEBUENA! Cerramos los 24 días del Calendario de Adviento de ImArixu por todo lo alto con el sorteo de unas Gafas Horus X para proteger tu vista y subir de nivel tu setup.',
    howToParticipate: [
      'Estar presente en el directo especial de cierre en Twitch cuando se celebre el sorteo final.',
      'Ser seguidor de más de 1 día en Twitch (ImArixu) y responder en el chat si sales ganador para coordinar la entrega de tus Gafas Horus X.',
      'Quienes hayan conseguido Tickets Dorados los días 10, 16 o 22 contarán con su ventaja especial confirmada por moderación.'
    ],
    announcement:
      '🌟🎄 ¡GRAN FINAL DE NOCHEBUENA! Día 24 del Calendario de Adviento de ImArixu: hoy celebramos el SORTEO de unas Gafas Horus X en directo. ¡¡Felices Fiestas y mucha suerte!! 👉 https://www.twitch.tv/imarixu'
  }
];

export const TICKET_DORADO_INFO = {
  title: 'Ticket Dorado de ImArixu',
  subtitle: 'Tres llaves doradas repartidas durante diciembre para potenciar tus opciones en el gran cierre',
  totalTickets: 3,
  ticketDays: [10, 16, 22],
  vipDay: 18,
  finaleDay: 24,
  summary:
    'A lo largo del calendario aparecen exactamente 3 Tickets Dorados (días 10, 16 y 22 de diciembre). Cada Ticket Dorado otorga una participación privilegiada extra registrada por moderación para el sorteo especial de cierre y las Gafas Horus X del Día 24.',
  milestones: [
    {
      day: 10,
      label: 'Ticket Dorado #1',
      detail: 'Primera llave dorada del calendario. Se entrega en directo durante el stream del 10 de diciembre.'
    },
    {
      day: 16,
      label: 'Ticket Dorado #2',
      detail: 'Segunda oportunidad dorada en pleno ecuador del Adviento para reforzar tus opciones.'
    },
    {
      day: 18,
      label: 'SORTEO VIP Especial',
      detail: 'Jornada dorada destacada donde se sortea una insignia VIP para brillar en el chat de Twitch.'
    },
    {
      day: 22,
      label: 'Ticket Dorado #3',
      detail: 'Último Ticket Dorado disponible antes de cerrar la lista definitiva rumbo a Nochebuena.'
    },
    {
      day: 24,
      label: 'GRAN FINAL · Gafas Horus X',
      detail: 'Gran cierre del Calendario de Adviento con el sorteo de unas Gafas Horus X.'
    }
  ]
};

export const EVENT_RULES = [
  {
    id: 'live',
    icon: 'twitch',
    title: 'Participación en vivo en Twitch (Seguidor +1 día)',
    text: 'Para participar en los futuros días del calendario deberás ser seguidor de más de 1 día en Twitch (ImArixu) y estar presente en el chat en twitch.tv/imarixu cuando se revele cada casilla. ¡Vente a Twitch, donde además hay mejores ventajas que en las demás plataformas!'
  },
  {
    id: 'epic-48h',
    icon: 'shield',
    title: 'Regla de 48 horas en Epic Games (regalos de Fortnite)',
    text: 'Por normativa oficial de Fortnite, para recibir cualquiera de los regalos de tienda —500 Pavos (días 7 y 12), Mochila (día 13), 800 Pavos (día 19) o Gesto (días 20 y 23)— es imprescindible llevar al menos 48 horas como amigo/a de Ari en Epic Games.'
  },
  {
    id: 'tickets',
    icon: 'ticket',
    title: 'Tickets Dorados acumulables (Días 10, 16 y 22)',
    text: 'Los 3 Tickets Dorados quedan anotados por Ari y su equipo de moderación. Son personales e intransferibles, y suman ventaja extra en el gran sorteo final del calendario.'
  },
  {
    id: 'vip-subs',
    icon: 'trophy',
    title: 'Privadas con Subs, Reyes Magos y Sorteo VIP',
    text: 'Las privadas de los días 8 y 17 son exclusivas para suscriptores activos. El día 9 se regala 1 suscripción, el día 15 se entregan 3 VIPs de 1 día (Reyes Magos) y el día 18 se celebra el SORTEO VIP.'
  },
  {
    id: 'fairplay',
    icon: 'gift',
    title: 'Buen rollo y transparencia',
    text: 'No se permiten multicuentas ni trampas en sorteos. Si un ganador no responde en el tiempo indicado en directo o no cumple los requisitos, se volverá a sortear al instante para que ningún premio se quede sin dueño.'
  }
];
