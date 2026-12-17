/**
 * Biblioteca de ilustraciones SVG festivas e iconos de interfaz
 * Calendario de Adviento Navideño de ImArixu
 */

export const ILLUSTRATIONS = {
  /**
   * 1. Medalla navideña dorada/roja con estrella brillante (días ya abiertos 1-4)
   */
  openedStar: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-openedStar-ribbon" x1="28" y1="8" x2="68" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4B5C"/>
        <stop offset="55%" stop-color="#D61F33"/>
        <stop offset="100%" stop-color="#8F0E1D"/>
      </linearGradient>
      <radialGradient id="ill-openedStar-medal" cx="44%" cy="36%" r="62%">
        <stop offset="0%" stop-color="#FFF4B8"/>
        <stop offset="38%" stop-color="#FFD24C"/>
        <stop offset="78%" stop-color="#E59A17"/>
        <stop offset="100%" stop-color="#A86107"/>
      </radialGradient>
      <linearGradient id="ill-openedStar-inner" x1="24" y1="30" x2="72" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#D92338"/>
        <stop offset="100%" stop-color="#8A1020"/>
      </linearGradient>
      <linearGradient id="ill-openedStar-star" x1="48" y1="38" x2="48" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFDF0"/>
        <stop offset="45%" stop-color="#FFE169"/>
        <stop offset="100%" stop-color="#F29F05"/>
      </linearGradient>
    </defs>
    <!-- Destellos de fondo -->
    <circle cx="48" cy="56" r="34" fill="#FFD452" opacity="0.18"/>
    <!-- Cintas superiores -->
    <path d="M26 10H44L50 32H34L26 10Z" fill="url(#ill-openedStar-ribbon)" stroke="#6B0A16" stroke-width="2" stroke-linejoin="round"/>
    <path d="M70 10H52L46 32H62L70 10Z" fill="url(#ill-openedStar-ribbon)" stroke="#6B0A16" stroke-width="2" stroke-linejoin="round"/>
    <path d="M31 10H38L43 29H36L31 10Z" fill="#FFD966" opacity="0.7"/>
    <path d="M65 10H58L53 29H60L65 10Z" fill="#FFD966" opacity="0.7"/>
    <!-- Enganche dorado -->
    <rect x="41" y="25" width="14" height="8" rx="4" fill="#FFD24C" stroke="#8C5105" stroke-width="2"/>
    <!-- Cuerpo exterior medalla -->
    <circle cx="48" cy="57" r="29" fill="url(#ill-openedStar-medal)" stroke="#8C5105" stroke-width="2.5"/>
    <circle cx="48" cy="57" r="23" fill="url(#ill-openedStar-inner)" stroke="#FFE484" stroke-width="2"/>
    <!-- Borde punteado festivo -->
    <circle cx="48" cy="57" r="20" stroke="#FFD966" stroke-width="1.4" stroke-dasharray="2.5 4.2" opacity="0.8"/>
    <!-- Estrella central -->
    <path d="M48 39L52.6 49.4L64 50.6L55.4 58.1L57.9 69.2L48 63.4L38.1 69.2L40.6 58.1L32 50.6L43.4 49.4L48 39Z" fill="url(#ill-openedStar-star)" stroke="#8C5105" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M48 42.5L51 49.8L48 56.5L45 49.8L48 42.5Z" fill="#FFFFFF" opacity="0.65"/>
    <!-- Destellos -->
    <path d="M16 32L18.2 37.8L24 40L18.2 42.2L16 48L13.8 42.2L8 40L13.8 37.8L16 32Z" fill="#FFF3B0"/>
    <path d="M81 26L82.7 30.3L87 32L82.7 33.7L81 38L79.3 33.7L75 32L79.3 30.3L81 26Z" fill="#FFE066"/>
    <circle cx="80" cy="74" r="2.6" fill="#FFF5C2"/>
  </svg>`,

  /**
   * 2. Árbol de Navidad verde con estrella dorada, guirnalda y bolas rojas/doradas
   */
  christmasTree: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-christmasTree-foliage1" x1="48" y1="18" x2="48" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#35C46C"/>
        <stop offset="52%" stop-color="#1A8C4A"/>
        <stop offset="100%" stop-color="#0D5730"/>
      </linearGradient>
      <linearGradient id="ill-christmasTree-foliage2" x1="30" y1="26" x2="66" y2="78" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#48DB7F"/>
        <stop offset="100%" stop-color="#13703B"/>
      </linearGradient>
      <linearGradient id="ill-christmasTree-trunk" x1="42" y1="76" x2="54" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#9A5B2C"/>
        <stop offset="100%" stop-color="#5E3114"/>
      </linearGradient>
      <linearGradient id="ill-christmasTree-star" x1="48" y1="6" x2="48" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF8C4"/>
        <stop offset="50%" stop-color="#FFD23F"/>
        <stop offset="100%" stop-color="#E58E0B"/>
      </linearGradient>
    </defs>
    <!-- Base nevada -->
    <ellipse cx="48" cy="87" rx="26" ry="5.5" fill="#E8F6FF" opacity="0.9"/>
    <!-- Tronco -->
    <rect x="41" y="75" width="14" height="12" rx="3" fill="url(#ill-christmasTree-trunk)" stroke="#47230C" stroke-width="2"/>
    <!-- Capa inferior -->
    <path d="M48 44L78 76C79.5 77.6 78.4 80 76.2 80H19.8C17.6 80 16.5 77.6 18 76L48 44Z" fill="url(#ill-christmasTree-foliage1)" stroke="#0A4023" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Capa media -->
    <path d="M48 30L72 60C73.4 61.7 72.2 64 70 64H26C23.8 64 22.6 61.7 24 60L48 30Z" fill="url(#ill-christmasTree-foliage2)" stroke="#0A4023" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Capa superior -->
    <path d="M48 18L65 44C66.2 45.8 64.9 48 62.8 48H33.2C31.1 48 29.8 45.8 31 44L48 18Z" fill="url(#ill-christmasTree-foliage1)" stroke="#0A4023" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Guirnaldas doradas -->
    <path d="M35 42C42 46 53 45 60 39" stroke="#FFE066" stroke-width="3" stroke-linecap="round"/>
    <path d="M29 58C40 64 56 62 67 54" stroke="#FFE066" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M23 73C38 80 58 78 72 69" stroke="#FFE066" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Bolas navideñas -->
    <circle cx="42" cy="36" r="4.2" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="40.8" cy="34.8" r="1.2" fill="#FFD1D6"/>
    <circle cx="55" cy="48" r="4.5" fill="#FFD23F" stroke="#8C5105" stroke-width="1.4"/>
    <circle cx="53.7" cy="46.8" r="1.3" fill="#FFFBE0"/>
    <circle cx="35" cy="56" r="4.6" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="33.7" cy="54.7" r="1.3" fill="#FFD1D6"/>
    <circle cx="62" cy="67" r="4.8" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="60.6" cy="65.7" r="1.3" fill="#FFD1D6"/>
    <circle cx="47" cy="70" r="4.8" fill="#FFD23F" stroke="#8C5105" stroke-width="1.4"/>
    <circle cx="45.7" cy="68.7" r="1.3" fill="#FFFBE0"/>
    <circle cx="30" cy="72" r="4.2" fill="#46D6FF" stroke="#0F5475" stroke-width="1.4"/>
    <circle cx="28.8" cy="70.8" r="1.2" fill="#E3F9FF"/>
    <!-- Estrella superior -->
    <path d="M48 6L51.3 13L59 14L53.3 19.2L54.8 26.8L48 23L41.2 26.8L42.7 19.2L37 14L44.7 13L48 6Z" fill="url(#ill-christmasTree-star)" stroke="#8F5105" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Lucecitas -->
    <circle cx="54" cy="34" r="2" fill="#FFF6B8"/>
    <circle cx="45" cy="52" r="2.1" fill="#FFF6B8"/>
    <circle cx="38" cy="66" r="2" fill="#FFF6B8"/>
  </svg>`,

  /**
   * 3. Personaje gamer/avatar simpático con gorro de Papá Noel y bufanda festiva
   */
  santaCharacter: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-santaCharacter-hat" x1="24" y1="10" x2="72" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4757"/>
        <stop offset="60%" stop-color="#D61F33"/>
        <stop offset="100%" stop-color="#8F0E1D"/>
      </linearGradient>
      <linearGradient id="ill-santaCharacter-skin" x1="48" y1="34" x2="48" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFE4CC"/>
        <stop offset="100%" stop-color="#F7C29B"/>
      </linearGradient>
      <linearGradient id="ill-santaCharacter-hoodie" x1="20" y1="68" x2="76" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#2BB669"/>
        <stop offset="100%" stop-color="#116638"/>
      </linearGradient>
      <linearGradient id="ill-santaCharacter-scarf" x1="24" y1="66" x2="72" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF3D52"/>
        <stop offset="100%" stop-color="#B31426"/>
      </linearGradient>
    </defs>
    <!-- Hombros / suéter navideño -->
    <path d="M18 88C19 73 30 66 48 66C66 66 77 73 78 88H18Z" fill="url(#ill-santaCharacter-hoodie)" stroke="#0B3D22" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Cascos gaming festivos -->
    <rect x="19" y="44" width="10" height="19" rx="5" fill="#9146FF" stroke="#3D127A" stroke-width="2"/>
    <rect x="67" y="44" width="10" height="19" rx="5" fill="#9146FF" stroke="#3D127A" stroke-width="2"/>
    <rect x="22" y="48" width="4" height="11" rx="2" fill="#D5B5FF"/>
    <rect x="70" y="48" width="4" height="11" rx="2" fill="#D5B5FF"/>
    <!-- Cara -->
    <circle cx="48" cy="51" r="21" fill="url(#ill-santaCharacter-skin)" stroke="#8C5332" stroke-width="2.2"/>
    <!-- Flequillo castaño simpático -->
    <path d="M29 44C32 34 64 34 67 44C62 40 56 41 51 38C45 42 36 40 29 44Z" fill="#5A331C"/>
    <!-- Ojos expresivos -->
    <circle cx="40" cy="52" r="3.4" fill="#231829"/>
    <circle cx="56" cy="52" r="3.4" fill="#231829"/>
    <circle cx="38.9" cy="50.8" r="1.2" fill="#FFFFFF"/>
    <circle cx="54.9" cy="50.8" r="1.2" fill="#FFFFFF"/>
    <!-- Mejillas rosadas -->
    <ellipse cx="34" cy="57" rx="3.6" ry="2.2" fill="#FF8598" opacity="0.65"/>
    <ellipse cx="62" cy="57" rx="3.6" ry="2.2" fill="#FF8598" opacity="0.65"/>
    <!-- Sonrisa alegre -->
    <path d="M42 59.5C44.5 63 51.5 63 54 59.5" stroke="#7A2D24" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Micrófono gamer -->
    <path d="M25 60C28 65 36 65 42 63" stroke="#2C2240" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="43" cy="63" r="2.6" fill="#3B2D59" stroke="#D5B5FF" stroke-width="1"/>
    <!-- Bufanda navideña -->
    <rect x="27" y="66" width="42" height="12" rx="6" fill="url(#ill-santaCharacter-scarf)" stroke="#6E0B17" stroke-width="2"/>
    <path d="M55 74H65V88L60 85L55 88V74Z" fill="url(#ill-santaCharacter-scarf)" stroke="#6E0B17" stroke-width="2" stroke-linejoin="round"/>
    <line x1="36" y1="67" x2="36" y2="77" stroke="#FFD966" stroke-width="2.5"/>
    <line x1="48" y1="67" x2="48" y2="77" stroke="#FFD966" stroke-width="2.5"/>
    <line x1="56" y1="81" x2="64" y2="81" stroke="#FFD966" stroke-width="2.4"/>
    <!-- Gorro de Papá Noel -->
    <path d="M25 38C28 19 47 10 66 17C73 20 79 26 81 33C73 29 66 29 60 33C51 28 36 31 25 38Z" fill="url(#ill-santaCharacter-hat)" stroke="#700B17" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Borde de peluche blanco -->
    <rect x="22" y="33" width="52" height="11" rx="5.5" fill="#FFFDF9" stroke="#CBD6E2" stroke-width="2"/>
    <!-- Pompón -->
    <circle cx="80" cy="34" r="6.5" fill="#FFFDF9" stroke="#CBD6E2" stroke-width="2"/>
    <!-- Brillo festivo -->
    <path d="M16 18L17.8 22.2L22 24L17.8 25.8L16 30L14.2 25.8L10 24L14.2 22.2L16 18Z" fill="#FFE270"/>
  </svg>`,

  /**
   * 4. Grupo de 3 siluetas/avatares en morado Twitch vibrante con brillo y emblema Twitch
   */
  twitchSquad: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-twitchSquad-glow" cx="50%" cy="48%" r="48%">
        <stop offset="0%" stop-color="#C99BFF" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#772CE8" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ill-twitchSquad-main" x1="48" y1="30" x2="48" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#B983FF"/>
        <stop offset="55%" stop-color="#9146FF"/>
        <stop offset="100%" stop-color="#5A1DB8"/>
      </linearGradient>
      <linearGradient id="ill-twitchSquad-side" x1="20" y1="38" x2="20" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#A66BFF"/>
        <stop offset="100%" stop-color="#4A1799"/>
      </linearGradient>
    </defs>
    <circle cx="48" cy="52" r="40" fill="url(#ill-twitchSquad-glow)"/>
    <!-- Avatar izquierdo -->
    <circle cx="24" cy="48" r="10.5" fill="url(#ill-twitchSquad-side)" stroke="#2F0D66" stroke-width="2"/>
    <path d="M9 80C10 67 16 61 24 61C32 61 38 67 39 80H9Z" fill="url(#ill-twitchSquad-side)" stroke="#2F0D66" stroke-width="2" stroke-linejoin="round"/>
    <!-- Avatar derecho -->
    <circle cx="72" cy="48" r="10.5" fill="url(#ill-twitchSquad-side)" stroke="#2F0D66" stroke-width="2"/>
    <path d="M57 80C58 67 64 61 72 61C80 61 86 67 87 80H57Z" fill="url(#ill-twitchSquad-side)" stroke="#2F0D66" stroke-width="2" stroke-linejoin="round"/>
    <!-- Avatar central destacado -->
    <circle cx="48" cy="43" r="13" fill="url(#ill-twitchSquad-main)" stroke="#260A54" stroke-width="2.2"/>
    <path d="M28 84C29.5 68 37.5 60 48 60C58.5 60 66.5 68 68 84H28Z" fill="url(#ill-twitchSquad-main)" stroke="#260A54" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Brillo en avatares -->
    <path d="M41 37C44 34 50 33.5 54 36" stroke="#EAD9FF" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Emblema Twitch flotante arriba -->
    <path d="M37 10H61V25L55 31H48L43 35V31H37V10Z" fill="#9146FF" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M41 13.5H57.5V23.5L53.5 27.5H47L43.5 30.5V27.5H41V13.5Z" fill="#FFFFFF"/>
    <rect x="46.5" y="16.8" width="2.8" height="6.8" rx="1" fill="#772CE8"/>
    <rect x="52" y="16.8" width="2.8" height="6.8" rx="1" fill="#772CE8"/>
    <!-- Destellos -->
    <path d="M16 22L17.8 26.2L22 28L17.8 29.8L16 34L14.2 29.8L10 28L14.2 26.2L16 22Z" fill="#FFE270"/>
    <path d="M80 20L81.6 23.6L85 25L81.6 26.4L80 30L78.4 26.4L75 25L78.4 23.6L80 20Z" fill="#D9B8FF"/>
  </svg>`,

  /**
   * 5. Pilas de monedas/paVos estilo Fortnite (plateado/azul brillante con letra V y destellos)
   */
  vbucksStack: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-vbucksStack-rim" x1="16" y1="20" x2="80" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="45%" stop-color="#BCE8FF"/>
        <stop offset="100%" stop-color="#4A8BC2"/>
      </linearGradient>
      <radialGradient id="ill-vbucksStack-face" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#8AF0FF"/>
        <stop offset="48%" stop-color="#25A4F5"/>
        <stop offset="100%" stop-color="#114C99"/>
      </radialGradient>
      <linearGradient id="ill-vbucksStack-stack" x1="18" y1="54" x2="54" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#D8F3FF"/>
        <stop offset="50%" stop-color="#76B7E6"/>
        <stop offset="100%" stop-color="#2F669E"/>
      </linearGradient>
    </defs>
    <!-- Pila trasera izquierda -->
    <rect x="14" y="65" width="32" height="10" rx="5" fill="url(#ill-vbucksStack-stack)" stroke="#184375" stroke-width="2"/>
    <rect x="14" y="56" width="32" height="10" rx="5" fill="url(#ill-vbucksStack-stack)" stroke="#184375" stroke-width="2"/>
    <rect x="14" y="47" width="32" height="10" rx="5" fill="url(#ill-vbucksStack-stack)" stroke="#184375" stroke-width="2"/>
    <ellipse cx="30" cy="47" rx="16" ry="5.5" fill="#C4EEFF" stroke="#184375" stroke-width="2"/>
    <!-- Pila trasera derecha -->
    <rect x="52" y="69" width="30" height="9" rx="4.5" fill="url(#ill-vbucksStack-stack)" stroke="#184375" stroke-width="2"/>
    <rect x="52" y="61" width="30" height="9" rx="4.5" fill="url(#ill-vbucksStack-stack)" stroke="#184375" stroke-width="2"/>
    <ellipse cx="67" cy="61" rx="15" ry="5" fill="#C4EEFF" stroke="#184375" stroke-width="2"/>
    <!-- Moneda principal protagonista -->
    <circle cx="52" cy="47" r="27" fill="url(#ill-vbucksStack-rim)" stroke="#143D73" stroke-width="2.5"/>
    <circle cx="52" cy="47" r="21.5" fill="url(#ill-vbucksStack-face)" stroke="#E3F8FF" stroke-width="2"/>
    <!-- Rayas diagonales de brillo -->
    <path d="M39 33L47 28L64 59L56 64L39 33Z" fill="#FFFFFF" opacity="0.16"/>
    <!-- Letra V icónica -->
    <path d="M40 35H47.2L52 50.8L56.8 35H64L55.6 60H48.4L40 35Z" fill="#FFFFFF" stroke="#143D73" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Barras horizontales estilo moneda -->
    <line x1="41" y1="45" x2="63" y2="45" stroke="#B6F4FF" stroke-width="1.5" opacity="0.7"/>
    <!-- Destellos -->
    <path d="M22 18L24.5 24.5L31 27L24.5 29.5L22 36L19.5 29.5L13 27L19.5 24.5L22 18Z" fill="#FFF2A6"/>
    <path d="M82 19L83.8 23.2L88 25L83.8 26.8L82 31L80.2 26.8L76 25L80.2 23.2L82 19Z" fill="#8AF0FF"/>
    <circle cx="80" cy="46" r="2.8" fill="#FFFFFF"/>
  </svg>`,

  /**
   * 6. Caja de regalo roja brillante con cinta y lazo dorado
   */
  redGoldGift: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-redGoldGift-box" x1="20" y1="36" x2="76" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4757"/>
        <stop offset="55%" stop-color="#D61E31"/>
        <stop offset="100%" stop-color="#8C0D1B"/>
      </linearGradient>
      <linearGradient id="ill-redGoldGift-lid" x1="16" y1="26" x2="80" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF5E6C"/>
        <stop offset="100%" stop-color="#B81628"/>
      </linearGradient>
      <linearGradient id="ill-redGoldGift-gold" x1="36" y1="12" x2="60" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF5B8"/>
        <stop offset="45%" stop-color="#FFD23F"/>
        <stop offset="100%" stop-color="#D9820B"/>
      </linearGradient>
    </defs>
    <!-- Sombra suave -->
    <ellipse cx="48" cy="86" rx="30" ry="5" fill="#1C0B0F" opacity="0.26"/>
    <!-- Lazo dorado superior -->
    <path d="M48 31C38 14 22 15 24 27C25.5 34 38 34 48 31Z" fill="url(#ill-redGoldGift-gold)" stroke="#8A4F04" stroke-width="2" stroke-linejoin="round"/>
    <path d="M48 31C58 14 74 15 72 27C70.5 34 58 34 48 31Z" fill="url(#ill-redGoldGift-gold)" stroke="#8A4F04" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="48" cy="30" r="5.5" fill="#FFE478" stroke="#8A4F04" stroke-width="2"/>
    <!-- Cuerpo caja -->
    <rect x="20" y="42" width="56" height="42" rx="6" fill="url(#ill-redGoldGift-box)" stroke="#690813" stroke-width="2.2"/>
    <!-- Cinta vertical -->
    <rect x="42" y="42" width="12" height="42" fill="url(#ill-redGoldGift-gold)" stroke="#8A4F04" stroke-width="1.8"/>
    <!-- Cinta horizontal -->
    <rect x="20" y="58" width="56" height="10" fill="url(#ill-redGoldGift-gold)" stroke="#8A4F04" stroke-width="1.8"/>
    <!-- Tapa -->
    <rect x="15" y="30" width="66" height="15" rx="5" fill="url(#ill-redGoldGift-lid)" stroke="#690813" stroke-width="2.2"/>
    <rect x="42" y="30" width="12" height="15" fill="url(#ill-redGoldGift-gold)" stroke="#8A4F04" stroke-width="1.8"/>
    <!-- Reflejos -->
    <rect x="24" y="34" width="13" height="3.5" rx="1.75" fill="#FFA8B1" opacity="0.75"/>
    <path d="M78 14L79.8 18.2L84 20L79.8 21.8L78 26L76.2 21.8L72 20L76.2 18.2L78 14Z" fill="#FFF0A0"/>
    <circle cx="17" cy="20" r="2.5" fill="#FFE066"/>
  </svg>`,

  /**
   * 7. Ticket dorado de coleccionista con bordes troquelados, estrella central y destellos
   */
  goldenTicket: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-goldenTicket-bg" x1="12" y1="22" x2="84" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF7BA"/>
        <stop offset="32%" stop-color="#FFD94A"/>
        <stop offset="68%" stop-color="#F5A614"/>
        <stop offset="100%" stop-color="#B86B04"/>
      </linearGradient>
      <linearGradient id="ill-goldenTicket-shine" x1="22" y1="24" x2="72" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.75"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="#FFF2A8" stop-opacity="0.5"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-11 48 48)">
      <!-- Cuerpo del ticket con muescas laterales -->
      <path d="M12 29H84V40C79.5 40 76 43.6 76 48C76 52.4 79.5 56 84 56V67H12V56C16.5 56 20 52.4 20 48C20 43.6 16.5 40 12 40V29Z" fill="url(#ill-goldenTicket-bg)" stroke="#7D4602" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Marco interior -->
      <rect x="23" y="34" width="50" height="28" rx="4" fill="url(#ill-goldenTicket-shine)" stroke="#8F5104" stroke-width="1.6"/>
      <!-- Líneas de troquelado -->
      <line x1="27" y1="36" x2="27" y2="60" stroke="#8F5104" stroke-width="1.4" stroke-dasharray="3 3"/>
      <line x1="69" y1="36" x2="69" y2="60" stroke="#8F5104" stroke-width="1.4" stroke-dasharray="3 3"/>
      <!-- Estrella central -->
      <path d="M48 37L51.1 43.8L58.5 44.6L53 49.5L54.6 56.8L48 53.1L41.4 56.8L43 49.5L37.5 44.6L44.9 43.8L48 37Z" fill="#FFFCE0" stroke="#8F5104" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Detalles laterales -->
      <circle cx="33.5" cy="48" r="2.2" fill="#8F5104"/>
      <circle cx="62.5" cy="48" r="2.2" fill="#8F5104"/>
    </g>
    <!-- Destellos mágicos -->
    <path d="M18 16L20.5 22.5L27 25L20.5 27.5L18 34L15.5 27.5L9 25L15.5 22.5L18 16Z" fill="#FFF7B8"/>
    <path d="M80 62L82 67L87 69L82 71L80 76L78 71L73 69L78 67L80 62Z" fill="#FFE066"/>
    <circle cx="76" cy="20" r="3" fill="#FFF6C4"/>
  </svg>`,

  /**
   * 8. Rostro travieso verde estilo Grinch navideño con sonrisa pícara y gorro de Papá Noel rojo
   */
  grinchSanta: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-grinchSanta-face" cx="44%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#A8F056"/>
        <stop offset="58%" stop-color="#5EC42B"/>
        <stop offset="100%" stop-color="#2B7A14"/>
      </radialGradient>
      <linearGradient id="ill-grinchSanta-hat" x1="22" y1="8" x2="78" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4757"/>
        <stop offset="65%" stop-color="#CC1B2E"/>
        <stop offset="100%" stop-color="#870D1A"/>
      </linearGradient>
    </defs>
    <!-- Pelo peludo lateral -->
    <path d="M22 57L16 62L23 65L18 71L27 72L25 78L35 76C39 82 57 82 61 76L71 78L69 72L78 71L73 65L80 62L74 57C76 47 72 37 64 34H32C24 37 20 47 22 57Z" fill="url(#ill-grinchSanta-face)" stroke="#1B4F0C" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Cejas traviesas -->
    <path d="M29 48L44 53" stroke="#18470A" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M67 48L52 53" stroke="#18470A" stroke-width="3.4" stroke-linecap="round"/>
    <!-- Ojos amarillos pícaros -->
    <ellipse cx="38" cy="56" rx="6" ry="4.2" fill="#FFF04D" stroke="#1B4F0C" stroke-width="1.8"/>
    <ellipse cx="58" cy="56" rx="6" ry="4.2" fill="#FFF04D" stroke="#1B4F0C" stroke-width="1.8"/>
    <circle cx="39" cy="56" r="2.2" fill="#C71E2E"/>
    <circle cx="57" cy="56" r="2.2" fill="#C71E2E"/>
    <circle cx="38.2" cy="55.1" r="0.9" fill="#FFFFFF"/>
    <circle cx="56.2" cy="55.1" r="0.9" fill="#FFFFFF"/>
    <!-- Naricita traviesa -->
    <path d="M45 62C47 60 49 60 51 62C49.8 64.2 46.2 64.2 45 62Z" fill="#235C11"/>
    <!-- Gran sonrisa pícara -->
    <path d="M29 66C37 76 59 76 67 66" stroke="#17450A" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M28 65L31 68" stroke="#17450A" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M68 65L65 68" stroke="#17450A" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Gorro de Papá Noel inclinado -->
    <path d="M23 36C27 17 48 8 68 15C75 18 81 24 83 31C75 27 67 28 61 32C51 27 34 30 23 36Z" fill="url(#ill-grinchSanta-hat)" stroke="#6B0A16" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="21" y="32" width="54" height="11" rx="5.5" fill="#FFFDF9" stroke="#C5D2DE" stroke-width="2"/>
    <circle cx="82" cy="33" r="6.5" fill="#FFFDF9" stroke="#C5D2DE" stroke-width="2"/>
    <!-- Chispa traviesa -->
    <path d="M16 20L17.6 23.8L21.5 25.4L17.6 27L16 30.8L14.4 27L10.5 25.4L14.4 23.8L16 20Z" fill="#C7FF6B"/>
  </svg>`,

  /**
   * 9. Bastón de caramelo clásico rojo y blanco con lacito verde y bayas de acebo
   */
  candyCane: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <clipPath id="ill-candyCane-clip">
        <path d="M40 83C36 83 33 79.8 33 76V34C33 21.5 42.5 13 54.5 13C66.5 13 75 21.5 75 33C75 37 71.8 40 68 40C64 40 61 37 61 33C61 29.2 58.3 26.5 54.5 26.5C50.7 26.5 47 29.5 47 34V76C47 79.8 44 83 40 83Z"/>
      </clipPath>
      <linearGradient id="ill-candyCane-leaf" x1="20" y1="42" x2="60" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#3BD173"/>
        <stop offset="100%" stop-color="#117038"/>
      </linearGradient>
    </defs>
    <!-- Base blanca del bastón -->
    <path d="M40 83C36 83 33 79.8 33 76V34C33 21.5 42.5 13 54.5 13C66.5 13 75 21.5 75 33C75 37 71.8 40 68 40C64 40 61 37 61 33C61 29.2 58.3 26.5 54.5 26.5C50.7 26.5 47 29.5 47 34V76C47 79.8 44 83 40 83Z" fill="#FFFDF9"/>
    <!-- Franjas rojas recortadas -->
    <g clip-path="url(#ill-candyCane-clip)">
      <path d="M22 28L52 8L60 16L30 36Z" fill="#E62236"/>
      <path d="M52 10L82 26L76 35L46 19Z" fill="#E62236"/>
      <path d="M26 46L56 32L60 41L30 55Z" fill="#E62236"/>
      <path d="M26 62L56 48L60 57L30 71Z" fill="#E62236"/>
      <path d="M26 78L56 64L60 73L30 87Z" fill="#E62236"/>
      <!-- Reflejo vertical brillante -->
      <path d="M37 33V77" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
    </g>
    <!-- Contorno del bastón -->
    <path d="M40 83C36 83 33 79.8 33 76V34C33 21.5 42.5 13 54.5 13C66.5 13 75 21.5 75 33C75 37 71.8 40 68 40C64 40 61 37 61 33C61 29.2 58.3 26.5 54.5 26.5C50.7 26.5 47 29.5 47 34V76C47 79.8 44 83 40 83Z" stroke="#8A101E" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Hojas de acebo y lacito verde -->
    <path d="M40 50C31 44 21 44 17 51C24 55 31 57 40 53Z" fill="url(#ill-candyCane-leaf)" stroke="#0B4723" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M41 51C50 45 60 45 64 52C57 56 50 58 41 54Z" fill="url(#ill-candyCane-leaf)" stroke="#0B4723" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M36 55L27 68L35 66L40 56Z" fill="#1F9950" stroke="#0B4723" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M44 55L53 68L45 66L40 56Z" fill="#1F9950" stroke="#0B4723" stroke-width="1.6" stroke-linejoin="round"/>
    <!-- Bayas rojas brillantes -->
    <circle cx="40" cy="52" r="4.3" fill="#FF2E44" stroke="#7A0A17" stroke-width="1.6"/>
    <circle cx="35.5" cy="55.5" r="3.4" fill="#FF2E44" stroke="#7A0A17" stroke-width="1.5"/>
    <circle cx="44.5" cy="55.5" r="3.4" fill="#FF2E44" stroke="#7A0A17" stroke-width="1.5"/>
    <circle cx="38.8" cy="50.8" r="1.2" fill="#FFD1D6"/>
    <!-- Destello -->
    <path d="M22 20L23.8 24.2L28 26L23.8 27.8L22 32L20.2 27.8L16 26L20.2 24.2L22 20Z" fill="#FFE680"/>
  </svg>`,

  /**
   * 10. Gorro de Papá Noel rojo terciopelo con borde de peluche blanco y pompón
   */
  santaHat: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-santaHat-velvet" x1="20" y1="16" x2="78" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4B5C"/>
        <stop offset="52%" stop-color="#D61E31"/>
        <stop offset="100%" stop-color="#870B18"/>
      </linearGradient>
      <linearGradient id="ill-santaHat-fur" x1="16" y1="60" x2="78" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="65%" stop-color="#F2F7FC"/>
        <stop offset="100%" stop-color="#D4E2F0"/>
      </linearGradient>
    </defs>
    <!-- Sombra bajo el gorro -->
    <ellipse cx="46" cy="81" rx="31" ry="5" fill="#1C0A0F" opacity="0.24"/>
    <!-- Cuerpo del gorro terciopelo -->
    <path d="M18 64C20 34 40 16 62 20C74 22 83 33 84 48C76 41 68 41 63 47C63 53 64 58 66 64H18Z" fill="url(#ill-santaHat-velvet)" stroke="#690813" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Pliegue suave de luz -->
    <path d="M29 53C33 34 46 25 60 27" stroke="#FF8591" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/>
    <!-- Pompón esponjoso -->
    <circle cx="81" cy="51" r="9.5" fill="url(#ill-santaHat-fur)" stroke="#A9BCD1" stroke-width="2.2"/>
    <circle cx="78.5" cy="48.5" r="2.8" fill="#FFFFFF"/>
    <!-- Borde de peluche mullido -->
    <path d="M15 68C15 62.5 19.5 58 25 58H67C72.5 58 77 62.5 77 68C77 73.5 72.5 78 67 78H25C19.5 78 15 73.5 15 68Z" fill="url(#ill-santaHat-fur)" stroke="#A9BCD1" stroke-width="2.2"/>
    <path d="M24 64C28 62.5 34 62.5 38 64" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M48 64C53 62.5 60 62.5 65 64" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Destellos -->
    <path d="M24 18L26.2 23.2L31.5 25.4L26.2 27.6L24 32.8L21.8 27.6L16.5 25.4L21.8 23.2L24 18Z" fill="#FFF0A0"/>
    <circle cx="74" cy="20" r="2.6" fill="#FFE066"/>
  </svg>`,

  /**
   * 11. Silueta elegante de los Tres Reyes Magos caminando bajo la estrella de Belén brillante
   */
  threeKings: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-threeKings-sky" cx="50%" cy="32%" r="58%">
        <stop offset="0%" stop-color="#3F2D8C"/>
        <stop offset="65%" stop-color="#1E154A"/>
        <stop offset="100%" stop-color="#100A2B"/>
      </radialGradient>
      <linearGradient id="ill-threeKings-star" x1="48" y1="8" x2="48" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFDF0"/>
        <stop offset="55%" stop-color="#FFE066"/>
        <stop offset="100%" stop-color="#F29F05"/>
      </linearGradient>
      <linearGradient id="ill-threeKings-dune" x1="12" y1="68" x2="84" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#D99B38"/>
        <stop offset="100%" stop-color="#874F10"/>
      </linearGradient>
    </defs>
    <!-- Medallón cielo nocturno -->
    <circle cx="48" cy="48" r="41" fill="url(#ill-threeKings-sky)" stroke="#FFD559" stroke-width="2.6"/>
    <!-- Rayos de la estrella de Belén -->
    <path d="M48 22L28 62H68L48 22Z" fill="#FFE27A" opacity="0.14"/>
    <!-- Estrella de Belén -->
    <path d="M48 9L50.8 18.8L60 21.5L50.8 24.2L48 35L45.2 24.2L36 21.5L45.2 18.8L48 9Z" fill="url(#ill-threeKings-star)"/>
    <circle cx="24" cy="27" r="1.6" fill="#FFF3B0"/>
    <circle cx="71" cy="29" r="1.8" fill="#FFF3B0"/>
    <circle cx="31" cy="38" r="1.2" fill="#D5C7FF"/>
    <circle cx="67" cy="40" r="1.3" fill="#D5C7FF"/>
    <!-- Rey Mago izquierdo -->
    <path d="M27 52L29 48L31 52L33 49L33 54H27V52Z" fill="#FFD95E"/>
    <circle cx="30" cy="57" r="3.4" fill="#F5C76B"/>
    <path d="M23 76L26 60H34L37 76H23Z" fill="#9146FF" stroke="#240D4D" stroke-width="1.4" stroke-linejoin="round"/>
    <!-- Rey Mago central -->
    <path d="M44 47L46.5 42.5L48 46.5L49.5 42.5L52 47V50H44V47Z" fill="#FFE066"/>
    <circle cx="48" cy="53.5" r="3.8" fill="#FFE2A3"/>
    <path d="M40 76L43 57.5H53L56 76H40Z" fill="#E62B45" stroke="#4D0A15" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M46 58H50L51 75H45L46 58Z" fill="#FFD95E" opacity="0.85"/>
    <!-- Rey Mago derecho -->
    <path d="M63 52L65 48L67 52L69 49L69 54H63V52Z" fill="#FFD95E"/>
    <circle cx="66" cy="57" r="3.4" fill="#E3AD5B"/>
    <path d="M59 76L62 60H70L73 76H59Z" fill="#27A866" stroke="#0C4527" stroke-width="1.4" stroke-linejoin="round"/>
    <!-- Duna dorada -->
    <path d="M12 72C26 67 68 67 84 72C77 83 63 89 48 89C33 89 19 83 12 72Z" fill="url(#ill-threeKings-dune)"/>
  </svg>`,

  /**
   * 12. Corona dorada real con gemas rojas/turquesas y destellos para SORTEO VIP
   */
  goldenCrown: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-goldenCrown-gold" x1="16" y1="22" x2="80" y2="78" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF7BA"/>
        <stop offset="35%" stop-color="#FFD43B"/>
        <stop offset="72%" stop-color="#EB980A"/>
        <stop offset="100%" stop-color="#9E5603"/>
      </linearGradient>
      <linearGradient id="ill-goldenCrown-band" x1="18" y1="62" x2="78" y2="78" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFE066"/>
        <stop offset="50%" stop-color="#E58E09"/>
        <stop offset="100%" stop-color="#965003"/>
      </linearGradient>
    </defs>
    <!-- Halo brillante -->
    <circle cx="48" cy="52" r="36" fill="#FFD95E" opacity="0.2"/>
    <!-- Puntas de la corona -->
    <path d="M16 66L12 33L31 48L48 22L65 48L84 33L80 66H16Z" fill="url(#ill-goldenCrown-gold)" stroke="#7A4102" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Perlas en puntas -->
    <circle cx="12" cy="30" r="4.5" fill="#FFF3B0" stroke="#7A4102" stroke-width="2"/>
    <circle cx="48" cy="19" r="5.5" fill="#FFF3B0" stroke="#7A4102" stroke-width="2"/>
    <circle cx="84" cy="30" r="4.5" fill="#FFF3B0" stroke="#7A4102" stroke-width="2"/>
    <!-- Banda inferior -->
    <rect x="16" y="62" width="64" height="15" rx="5" fill="url(#ill-goldenCrown-band)" stroke="#7A4102" stroke-width="2.4"/>
    <!-- Gemas reales -->
    <path d="M48 42L54 50L48 58L42 50L48 42Z" fill="#FF334B" stroke="#7A0B18" stroke-width="1.6"/>
    <path d="M48 45L51 50L48 53L45 50L48 45Z" fill="#FFB3BC"/>
    <circle cx="30" cy="69.5" r="4" fill="#2EE0D2" stroke="#0C6660" stroke-width="1.5"/>
    <circle cx="48" cy="69.5" r="4.4" fill="#FF334B" stroke="#7A0B18" stroke-width="1.5"/>
    <circle cx="66" cy="69.5" r="4" fill="#2EE0D2" stroke="#0C6660" stroke-width="1.5"/>
    <!-- Destellos -->
    <path d="M25 14L27 19L32 21L27 23L25 28L23 23L18 21L23 19L25 14Z" fill="#FFF6BA"/>
    <path d="M74 12L75.8 16.2L80 18L75.8 19.8L74 24L72.2 19.8L68 18L72.2 16.2L74 12Z" fill="#FFE066"/>
  </svg>`,

  /**
   * 13. Caja de regalo morada Twitch vibrante con lazo dorado reluciente
   */
  purpleSubGift: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-purpleSubGift-box" x1="20" y1="36" x2="76" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#B074FF"/>
        <stop offset="52%" stop-color="#9146FF"/>
        <stop offset="100%" stop-color="#5317B0"/>
      </linearGradient>
      <linearGradient id="ill-purpleSubGift-lid" x1="15" y1="28" x2="81" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#C69AFF"/>
        <stop offset="100%" stop-color="#772CE8"/>
      </linearGradient>
      <linearGradient id="ill-purpleSubGift-gold" x1="36" y1="12" x2="60" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF7BA"/>
        <stop offset="45%" stop-color="#FFD43B"/>
        <stop offset="100%" stop-color="#D9820B"/>
      </linearGradient>
    </defs>
    <!-- Sombra suave -->
    <ellipse cx="48" cy="86" rx="30" ry="5" fill="#180833" opacity="0.28"/>
    <!-- Lazo dorado -->
    <path d="M48 31C38 14 22 15 24 27C25.5 34 38 34 48 31Z" fill="url(#ill-purpleSubGift-gold)" stroke="#854B04" stroke-width="2" stroke-linejoin="round"/>
    <path d="M48 31C58 14 74 15 72 27C70.5 34 58 34 48 31Z" fill="url(#ill-purpleSubGift-gold)" stroke="#854B04" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="48" cy="30" r="5.5" fill="#FFE680" stroke="#854B04" stroke-width="2"/>
    <!-- Cuerpo caja -->
    <rect x="20" y="42" width="56" height="42" rx="6" fill="url(#ill-purpleSubGift-box)" stroke="#330C70" stroke-width="2.2"/>
    <!-- Cinta dorada -->
    <rect x="42" y="42" width="12" height="42" fill="url(#ill-purpleSubGift-gold)" stroke="#854B04" stroke-width="1.8"/>
    <rect x="20" y="58" width="56" height="10" fill="url(#ill-purpleSubGift-gold)" stroke="#854B04" stroke-width="1.8"/>
    <!-- Tapa -->
    <rect x="15" y="30" width="66" height="15" rx="5" fill="url(#ill-purpleSubGift-lid)" stroke="#330C70" stroke-width="2.2"/>
    <rect x="42" y="30" width="12" height="15" fill="url(#ill-purpleSubGift-gold)" stroke="#854B04" stroke-width="1.8"/>
    <!-- Estrellita Sub en el centro -->
    <path d="M48 56.5L50 61L54.8 61.5L51.2 64.6L52.2 69.2L48 66.8L43.8 69.2L44.8 64.6L41.2 61.5L46 61L48 56.5Z" fill="#FFFFFF" stroke="#5317B0" stroke-width="1.4" stroke-linejoin="round"/>
    <!-- Destellos -->
    <path d="M18 16L19.8 20.2L24 22L19.8 23.8L18 28L16.2 23.8L12 22L16.2 20.2L18 16Z" fill="#E3C8FF"/>
    <path d="M80 18L81.6 21.6L85 23L81.6 24.4L80 28L78.4 24.4L75 23L78.4 21.6L80 18Z" fill="#FFE680"/>
  </svg>`,

  /**
   * 14. Bola de Navidad roja brillante con banda dorada y reflejo de cristal
   */
  redGoldBauble: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-redGoldBauble-sphere" cx="36%" cy="34%" r="64%">
        <stop offset="0%" stop-color="#FF7A85"/>
        <stop offset="35%" stop-color="#E61E34"/>
        <stop offset="78%" stop-color="#A60E20"/>
        <stop offset="100%" stop-color="#6B0713"/>
      </radialGradient>
      <linearGradient id="ill-redGoldBauble-gold" x1="18" y1="48" x2="78" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF5B8"/>
        <stop offset="50%" stop-color="#FFD23F"/>
        <stop offset="100%" stop-color="#C97808"/>
      </linearGradient>
    </defs>
    <!-- Anilla superior -->
    <circle cx="48" cy="14" r="6" stroke="#FFD447" stroke-width="3"/>
    <!-- Casquillo dorado -->
    <rect x="38" y="18" width="20" height="10" rx="3" fill="url(#ill-redGoldBauble-gold)" stroke="#824903" stroke-width="2"/>
    <!-- Esfera roja -->
    <circle cx="48" cy="56" r="31" fill="url(#ill-redGoldBauble-sphere)" stroke="#630812" stroke-width="2.4"/>
    <!-- Banda dorada central curva -->
    <path d="M18 52C32 59 64 59 78 52V62C64 69 32 69 18 62V52Z" fill="url(#ill-redGoldBauble-gold)" stroke="#824903" stroke-width="1.6"/>
    <!-- Motivos en la banda -->
    <circle cx="32" cy="59.5" r="2.2" fill="#9E1020"/>
    <circle cx="48" cy="61.5" r="2.6" fill="#9E1020"/>
    <circle cx="64" cy="59.5" r="2.2" fill="#9E1020"/>
    <!-- Estrellitas doradas -->
    <path d="M48 35L49.7 39L54 39.5L50.8 42.3L51.8 46.5L48 44.3L44.2 46.5L45.2 42.3L42 39.5L46.3 39L48 35Z" fill="#FFF3B0"/>
    <!-- Reflejo de cristal -->
    <ellipse cx="33" cy="40" rx="6.5" ry="11" transform="rotate(26 33 40)" fill="#FFFFFF" opacity="0.45"/>
    <circle cx="27" cy="50" r="2.2" fill="#FFFFFF" opacity="0.55"/>
    <!-- Destellos -->
    <path d="M77 24L78.8 28.2L83 30L78.8 31.8L77 36L75.2 31.8L71 30L75.2 28.2L77 24Z" fill="#FFF1A6"/>
  </svg>`,

  /**
   * 15. Silueta/busto festivo de skin navideña invernal con bufanda y gorro + insignia 1500 V integrada
   */
  skin1500v: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-skin1500v-aura" cx="50%" cy="42%" r="48%">
        <stop offset="0%" stop-color="#7EE8FF" stop-opacity="0.5"/>
        <stop offset="60%" stop-color="#3B82F6" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ill-skin1500v-coat" x1="20" y1="54" x2="76" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#48C6FF"/>
        <stop offset="55%" stop-color="#1D70D6"/>
        <stop offset="100%" stop-color="#123A82"/>
      </linearGradient>
      <linearGradient id="ill-skin1500v-hat" x1="28" y1="10" x2="74" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4B5C"/>
        <stop offset="100%" stop-color="#A61124"/>
      </linearGradient>
      <linearGradient id="ill-skin1500v-badge" x1="16" y1="70" x2="80" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF5B8"/>
        <stop offset="45%" stop-color="#FFD43B"/>
        <stop offset="100%" stop-color="#E58E09"/>
      </linearGradient>
    </defs>
    <!-- Aura legendaria -->
    <circle cx="48" cy="44" r="40" fill="url(#ill-skin1500v-aura)"/>
    <!-- Abrigo invernal épico -->
    <path d="M20 75C22 59 32 53 48 53C64 53 74 59 76 75H20Z" fill="url(#ill-skin1500v-coat)" stroke="#0B2459" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Cuello de peluche -->
    <path d="M31 55C36 60 60 60 65 55" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
    <!-- Rostro estilizado de skin -->
    <circle cx="48" cy="40" r="15.5" fill="#FFE6D1" stroke="#8A5233" stroke-width="2"/>
    <!-- Visor / gafas invernales cool -->
    <rect x="35" y="34" width="26" height="9" rx="4.5" fill="#183266" stroke="#7EE8FF" stroke-width="1.8"/>
    <path d="M39 36.5H50" stroke="#A6F4FF" stroke-width="2" stroke-linecap="round"/>
    <path d="M43 48C45.5 50.5 50.5 50.5 53 48" stroke="#8A3429" stroke-width="2" stroke-linecap="round"/>
    <!-- Bufanda festiva roja y dorada -->
    <rect x="31" y="52" width="34" height="9.5" rx="4.75" fill="#E62236" stroke="#6E0B17" stroke-width="1.8"/>
    <line x1="41" y1="53" x2="41" y2="61" stroke="#FFD95E" stroke-width="2.2"/>
    <line x1="55" y1="53" x2="55" y2="61" stroke="#FFD95E" stroke-width="2.2"/>
    <!-- Gorro navideño épico -->
    <path d="M31 28C34 14 50 8 66 15C72 18 76 23 77 29C70 25 63 26 57 29C49 25 39 26 31 28Z" fill="url(#ill-skin1500v-hat)" stroke="#6E0B17" stroke-width="2" stroke-linejoin="round"/>
    <rect x="29" y="25" width="38" height="8.5" rx="4.25" fill="#FFFFFF" stroke="#C5D4E3" stroke-width="1.8"/>
    <circle cx="77" cy="29" r="5" fill="#FFFFFF" stroke="#C5D4E3" stroke-width="1.8"/>
    <!-- Insignia dorada 1500 V integrada -->
    <rect x="14" y="69" width="68" height="20" rx="10" fill="url(#ill-skin1500v-badge)" stroke="#7D4602" stroke-width="2.2"/>
    <text x="48" y="83" text-anchor="middle" fill="#4A1F00" font-family="'Fredoka', 'Segoe UI', sans-serif" font-size="13.5" font-weight="800" letter-spacing="0.4">1500 V</text>
    <!-- Destellos -->
    <path d="M16 20L18.2 25.2L23.5 27.4L18.2 29.6L16 34.8L13.8 29.6L8.5 27.4L13.8 25.2L16 20Z" fill="#FFF3A8"/>
    <path d="M81 42L82.7 46.2L87 48L82.7 49.8L81 54L79.3 49.8L75 48L79.3 46.2L81 42Z" fill="#8AF0FF"/>
  </svg>`,

  /**
   * 15b. Gafas gaming Horus X con cristales filtro luz azul ámbar/cian, montura negra mate e insignia dorada HORUS X
   */
  horusXGlasses: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-horusx-aura" cx="50%" cy="44%" r="48%">
        <stop offset="0%" stop-color="#FFE066" stop-opacity="0.5"/>
        <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ill-horusx-frame" x1="12" y1="28" x2="84" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#3B4254"/>
        <stop offset="50%" stop-color="#181C26"/>
        <stop offset="100%" stop-color="#0B0D14"/>
      </linearGradient>
      <linearGradient id="ill-horusx-lens" x1="16" y1="32" x2="44" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF3B0"/>
        <stop offset="48%" stop-color="#FFB703"/>
        <stop offset="100%" stop-color="#FB8500"/>
      </linearGradient>
      <linearGradient id="ill-horusx-badge" x1="12" y1="68" x2="84" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF5B8"/>
        <stop offset="45%" stop-color="#FFD43B"/>
        <stop offset="100%" stop-color="#E58E09"/>
      </linearGradient>
    </defs>
    <!-- Aura festiva -->
    <circle cx="48" cy="44" r="40" fill="url(#ill-horusx-aura)"/>
    <!-- Patillas en perspectiva -->
    <path d="M13 38L24 27C26 25 29 25 32 27" stroke="#181C26" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M83 38L72 27C70 25 67 25 64 27" stroke="#181C26" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 35.5L23.5 28" stroke="#FFB703" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M80 35.5L72.5 28" stroke="#FFB703" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Montura principal -->
    <path d="M10 38.5C10 34.5 13 32 17.5 32H37.5C41.5 32 44.5 34.8 45.2 38.5H50.8C51.5 34.8 54.5 32 58.5 32H78.5C83 32 86 34.5 86 38.5V43.5C86 52.5 79.5 58 70.5 58H62C54.5 58 51.5 52.5 50.6 46.2H45.4C44.5 52.5 41.5 58 34 58H25.5C16.5 58 10 52.5 10 43.5V38.5Z" fill="url(#ill-horusx-frame)" stroke="#64748B" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Lente izquierdo (filtro luz azul ámbar) -->
    <path d="M14.5 39C14.5 36.8 16.3 35.5 18.8 35.5H36.8C39.8 35.5 41.8 37.5 41.8 40.5V43.2C41.8 49.5 38.2 54 32.5 54H24.5C18.2 54 14.5 49.5 14.5 43.2V39Z" fill="url(#ill-horusx-lens)" stroke="#FFD166" stroke-width="1.2"/>
    <!-- Lente derecho (filtro luz azul ámbar) -->
    <path d="M54.2 40.5C54.2 37.5 56.2 35.5 59.2 35.5H77.2C79.7 35.5 81.5 36.8 81.5 39V43.2C81.5 49.5 77.8 54 71.5 54H63.5C57.8 54 54.2 49.5 54.2 43.2V40.5Z" fill="url(#ill-horusx-lens)" stroke="#FFD166" stroke-width="1.2"/>
    <!-- Reflejos antirreflejo azul/blanco en lentes -->
    <path d="M19.5 50.5L28 38.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
    <path d="M26 51.5L32.5 42.2" stroke="#7EE8FF" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
    <path d="M59.5 50.5L68 38.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
    <path d="M66 51.5L72.5 42.2" stroke="#7EE8FF" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
    <!-- Detalle dorado en bisagras -->
    <rect x="11.2" y="36.2" width="2.4" height="5" rx="1.2" fill="#FFD43B"/>
    <rect x="82.4" y="36.2" width="2.4" height="5" rx="1.2" fill="#FFD43B"/>
    <!-- Insignia dorada HORUS X integrada -->
    <rect x="11" y="68" width="74" height="20" rx="10" fill="url(#ill-horusx-badge)" stroke="#7D4602" stroke-width="2.2"/>
    <text x="48" y="81.8" text-anchor="middle" fill="#4A1F00" font-family="'Fredoka', 'Segoe UI', sans-serif" font-size="11.5" font-weight="800" letter-spacing="0.6">HORUS X</text>
    <!-- Destellos -->
    <path d="M48 11L50.2 16.2L55.5 18.4L50.2 20.6L48 25.8L45.8 20.6L40.5 18.4L45.8 16.2L48 11Z" fill="#FFF3A8"/>
    <path d="M14 19L15.6 22.8L19.5 24.4L15.6 26L14 29.8L12.4 26L8.5 24.4L12.4 22.8L14 19Z" fill="#8AF0FF"/>
    <path d="M83 19L84.6 22.8L88.5 24.4L84.6 26L83 29.8L81.4 26L77.5 24.4L81.4 22.8L83 19Z" fill="#FFF3A8"/>
  </svg>`,

  /**
   * 16. Lazo rojo navideño compacto para el borde superior central de cada tarjeta
   */
  redBow: `<svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-redBow-main" x1="6" y1="4" x2="58" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF5263"/>
        <stop offset="52%" stop-color="#D91E32"/>
        <stop offset="100%" stop-color="#8A0C1B"/>
      </linearGradient>
      <linearGradient id="ill-redBow-center" x1="26" y1="8" x2="38" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF6B79"/>
        <stop offset="100%" stop-color="#A61122"/>
      </linearGradient>
    </defs>
    <!-- Colitas del lazo -->
    <path d="M27 17L17 30L24 27L27 30L31 18Z" fill="url(#ill-redBow-main)" stroke="#690813" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M37 17L47 30L40 27L37 30L33 18Z" fill="url(#ill-redBow-main)" stroke="#690813" stroke-width="1.5" stroke-linejoin="round"/>
    <!-- Lazadas -->
    <path d="M31 15C22 3 7 3 8 14C9 22 21 22 31 17Z" fill="url(#ill-redBow-main)" stroke="#690813" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M33 15C42 3 57 3 56 14C55 22 43 22 33 17Z" fill="url(#ill-redBow-main)" stroke="#690813" stroke-width="1.6" stroke-linejoin="round"/>
    <!-- Pliegues interiores -->
    <path d="M16 11C20 10.5 24 12 27 14" stroke="#FF99A3" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M48 11C44 10.5 40 12 37 14" stroke="#FF99A3" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Nudo central -->
    <rect x="26.5" y="10" width="11" height="11" rx="4.5" fill="url(#ill-redBow-center)" stroke="#690813" stroke-width="1.6"/>
    <circle cx="30.5" cy="13.5" r="1.4" fill="#FFD966"/>
  </svg>`,

  /**
   * 17. Gorro de Papá Noel grande inclinado para la esquina del cartel de madera
   */
  headerSantaHat: `<svg viewBox="0 0 110 90" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-headerSantaHat-red" x1="18" y1="8" x2="94" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF5263"/>
        <stop offset="50%" stop-color="#D91E32"/>
        <stop offset="100%" stop-color="#870B18"/>
      </linearGradient>
      <linearGradient id="ill-headerSantaHat-fur" x1="8" y1="44" x2="80" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="65%" stop-color="#F2F7FC"/>
        <stop offset="100%" stop-color="#D2E0EE"/>
      </linearGradient>
    </defs>
    <!-- Gorro inclinado con caída alegre -->
    <path d="M18 48C28 18 58 6 82 18C96 25 103 40 100 57C91 49 82 47 75 53C72 59 71 65 71 71L18 48Z" fill="url(#ill-headerSantaHat-red)" stroke="#630812" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M34 40C44 23 62 17 78 23" stroke="#FF929D" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>
    <!-- Pompón esponjoso -->
    <circle cx="96" cy="60" r="11" fill="url(#ill-headerSantaHat-fur)" stroke="#9FB4C9" stroke-width="2.4"/>
    <circle cx="93" cy="56.5" r="3.2" fill="#FFFFFF"/>
    <!-- Borde mullido inclinado -->
    <g transform="rotate(22 44 60)">
      <rect x="8" y="49" width="72" height="20" rx="10" fill="url(#ill-headerSantaHat-fur)" stroke="#9FB4C9" stroke-width="2.4"/>
      <path d="M19 56C26 54 34 54 41 56" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M51 56C57 54 64 54 69 56" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <!-- Pequeño acebo decorativo -->
    <circle cx="29" cy="53" r="3.4" fill="#FF2E44" stroke="#7A0A17" stroke-width="1.3"/>
    <circle cx="34.5" cy="56" r="2.8" fill="#FF2E44" stroke="#7A0A17" stroke-width="1.3"/>
  </svg>`,

  /**
   * 18. Ramita de muérdago/acebo con hojas verdes y bayas rojas brillantes
   */
  mistletoe: `<svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-mistletoe-leaf1" x1="8" y1="8" x2="36" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#45D67C"/>
        <stop offset="100%" stop-color="#0E6934"/>
      </linearGradient>
      <linearGradient id="ill-mistletoe-leaf2" x1="36" y1="8" x2="64" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#35C46B"/>
        <stop offset="100%" stop-color="#0A5429"/>
      </linearGradient>
    </defs>
    <!-- Hoja izquierda -->
    <path d="M35 23C27 11 14 9 7 15C11 21 9 27 5 31C15 35 26 32 35 26Z" fill="url(#ill-mistletoe-leaf1)" stroke="#083B1D" stroke-width="2" stroke-linejoin="round"/>
    <path d="M13 21C20 22 27 23 33 24" stroke="#8EF0B2" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Hoja derecha -->
    <path d="M37 23C45 11 58 9 65 15C61 21 63 27 67 31C57 35 46 32 37 26Z" fill="url(#ill-mistletoe-leaf2)" stroke="#083B1D" stroke-width="2" stroke-linejoin="round"/>
    <path d="M59 21C52 22 45 23 39 24" stroke="#8EF0B2" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Hoja inferior pequeña -->
    <path d="M36 27C31 34 31 40 36 44C41 40 41 34 36 27Z" fill="url(#ill-mistletoe-leaf1)" stroke="#083B1D" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Bayas rojas brillantes -->
    <circle cx="36" cy="22" r="5.5" fill="#FF3046" stroke="#750A16" stroke-width="1.8"/>
    <circle cx="30" cy="27" r="4.6" fill="#E61E34" stroke="#750A16" stroke-width="1.7"/>
    <circle cx="42" cy="27" r="4.6" fill="#E61E34" stroke="#750A16" stroke-width="1.7"/>
    <circle cx="34.5" cy="20.4" r="1.6" fill="#FFD1D6"/>
    <circle cx="28.8" cy="25.8" r="1.3" fill="#FFD1D6"/>
    <circle cx="40.8" cy="25.8" r="1.3" fill="#FFD1D6"/>
  </svg>`,

  /**
   * 19. Muñeco de nieve simpático completo con sombrero de copa, bufanda roja, zanahoria y ramitas
   */
  snowman: `<svg viewBox="0 0 140 170" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-snowman-snow" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="68%" stop-color="#EAF4FC"/>
        <stop offset="100%" stop-color="#BDD4EB"/>
      </radialGradient>
      <linearGradient id="ill-snowman-scarf" x1="42" y1="74" x2="100" y2="112" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF4757"/>
        <stop offset="100%" stop-color="#A81122"/>
      </linearGradient>
      <linearGradient id="ill-snowman-hat" x1="46" y1="10" x2="94" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#3C4259"/>
        <stop offset="100%" stop-color="#171A26"/>
      </linearGradient>
    </defs>
    <!-- Sombra sobre la nieve -->
    <ellipse cx="70" cy="158" rx="44" ry="8" fill="#0E2240" opacity="0.28"/>
    <!-- Brazos de ramitas -->
    <path d="M36 96L11 76M20 83L16 69M24 86L10 87" stroke="#6E411E" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M104 96L129 76M120 83L124 69M116 86L130 87" stroke="#6E411E" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Cuerpo inferior -->
    <circle cx="70" cy="126" r="34" fill="url(#ill-snowman-snow)" stroke="#9BB6D1" stroke-width="2.4"/>
    <!-- Torso medio -->
    <circle cx="70" cy="92" r="26" fill="url(#ill-snowman-snow)" stroke="#9BB6D1" stroke-width="2.4"/>
    <!-- Botones de carbón -->
    <circle cx="70" cy="96" r="3.6" fill="#232838"/>
    <circle cx="70" cy="112" r="3.8" fill="#232838"/>
    <circle cx="70" cy="128" r="4" fill="#232838"/>
    <!-- Cabeza -->
    <circle cx="70" cy="56" r="21" fill="url(#ill-snowman-snow)" stroke="#9BB6D1" stroke-width="2.4"/>
    <!-- Ojos y mejillas -->
    <circle cx="62" cy="52" r="3" fill="#1D2230"/>
    <circle cx="78" cy="52" r="3" fill="#1D2230"/>
    <circle cx="61.1" cy="51.1" r="1" fill="#FFFFFF"/>
    <circle cx="77.1" cy="51.1" r="1" fill="#FFFFFF"/>
    <ellipse cx="56" cy="59" rx="3.8" ry="2.2" fill="#FF8FA0" opacity="0.6"/>
    <ellipse cx="84" cy="59" rx="3.8" ry="2.2" fill="#FF8FA0" opacity="0.6"/>
    <!-- Nariz de zanahoria -->
    <path d="M70 55L92 60L70 63Z" fill="#FF7A1A" stroke="#A64104" stroke-width="1.6" stroke-linejoin="round"/>
    <!-- Sonrisa de piedritas -->
    <circle cx="61" cy="64" r="1.6" fill="#232838"/>
    <circle cx="66" cy="66.5" r="1.6" fill="#232838"/>
    <circle cx="72" cy="66.5" r="1.6" fill="#232838"/>
    <circle cx="77" cy="64" r="1.6" fill="#232838"/>
    <!-- Bufanda roja -->
    <rect x="46" y="72" width="48" height="12" rx="6" fill="url(#ill-snowman-scarf)" stroke="#6E0B17" stroke-width="2"/>
    <path d="M79 81H91V107L85 103L79 107V81Z" fill="url(#ill-snowman-scarf)" stroke="#6E0B17" stroke-width="2" stroke-linejoin="round"/>
    <line x1="57" y1="73" x2="57" y2="83" stroke="#FFD95E" stroke-width="2.6"/>
    <line x1="70" y1="73" x2="70" y2="83" stroke="#FFD95E" stroke-width="2.6"/>
    <line x1="80" y1="96" x2="90" y2="96" stroke="#FFD95E" stroke-width="2.6"/>
    <!-- Sombrero de copa -->
    <g transform="rotate(-7 70 32)">
      <rect x="42" y="34" width="56" height="8" rx="4" fill="url(#ill-snowman-hat)" stroke="#0E101A" stroke-width="2"/>
      <rect x="51" y="10" width="38" height="26" rx="4" fill="url(#ill-snowman-hat)" stroke="#0E101A" stroke-width="2"/>
      <rect x="51" y="28" width="38" height="6" fill="#E62236"/>
      <circle cx="79" cy="31" r="2.6" fill="#FFD95E"/>
    </g>
  </svg>`,

  /**
   * 20. Árbol navideño iluminado completo con estrella dorada y luces cálidas multicolores
   */
  villageTree: `<svg viewBox="0 0 150 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="ill-villageTree-green1" x1="75" y1="30" x2="75" y2="174" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#35C46C"/>
        <stop offset="50%" stop-color="#178545"/>
        <stop offset="100%" stop-color="#0B4725"/>
      </linearGradient>
      <linearGradient id="ill-villageTree-green2" x1="45" y1="45" x2="105" y2="165" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#45DB7D"/>
        <stop offset="100%" stop-color="#0E5E31"/>
      </linearGradient>
      <linearGradient id="ill-villageTree-trunk" x1="62" y1="164" x2="88" y2="190" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#9A5B2C"/>
        <stop offset="100%" stop-color="#542A0F"/>
      </linearGradient>
      <radialGradient id="ill-villageTree-starGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5A8" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#FFD23F" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- Resplandor estrella -->
    <circle cx="75" cy="24" r="22" fill="url(#ill-villageTree-starGlow)"/>
    <!-- Montículo de nieve -->
    <ellipse cx="75" cy="188" rx="52" ry="9" fill="#E8F5FF" opacity="0.92"/>
    <!-- Tronco -->
    <rect x="63" y="164" width="24" height="24" rx="4" fill="url(#ill-villageTree-trunk)" stroke="#3D1D0A" stroke-width="2.4"/>
    <!-- 4 niveles frondosos -->
    <path d="M75 104L134 166C136 168.5 134.2 172 131 172H19C15.8 172 14 168.5 16 166L75 104Z" fill="url(#ill-villageTree-green1)" stroke="#08361C" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M75 78L124 136C125.8 138.2 124.2 141.5 121.4 141.5H28.6C25.8 141.5 24.2 138.2 26 136L75 78Z" fill="url(#ill-villageTree-green2)" stroke="#08361C" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M75 52L112 104C113.6 106.2 112 109.2 109.3 109.2H40.7C38 109.2 36.4 106.2 38 104L75 52Z" fill="url(#ill-villageTree-green1)" stroke="#08361C" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M75 31L100 72C101.4 74.2 99.8 77 97.2 77H52.8C50.2 77 48.6 74.2 50 72L75 31Z" fill="url(#ill-villageTree-green2)" stroke="#08361C" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Guirnaldas cálidas -->
    <path d="M54 68C68 74 84 72 95 65" stroke="#FFE26A" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M43 99C62 109 88 106 106 94" stroke="#FFE26A" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M32 131C56 143 94 140 118 126" stroke="#FFE26A" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M24 162C54 174 96 172 126 156" stroke="#FFE26A" stroke-width="4" stroke-linecap="round"/>
    <!-- Luces multicolores y bolas -->
    <circle cx="67" cy="58" r="4.5" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="84" cy="68" r="4.5" fill="#46D6FF" stroke="#0F5475" stroke-width="1.4"/>
    <circle cx="58" cy="92" r="5" fill="#FFD43B" stroke="#854B04" stroke-width="1.4"/>
    <circle cx="88" cy="96" r="5" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="72" cy="108" r="4.5" fill="#B678FF" stroke="#45148C" stroke-width="1.4"/>
    <circle cx="48" cy="126" r="5.5" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="76" cy="134" r="5.5" fill="#FFD43B" stroke="#854B04" stroke-width="1.4"/>
    <circle cx="102" cy="126" r="5.2" fill="#46D6FF" stroke="#0F5475" stroke-width="1.4"/>
    <circle cx="38" cy="158" r="5.5" fill="#FFD43B" stroke="#854B04" stroke-width="1.4"/>
    <circle cx="65" cy="162" r="5.5" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <circle cx="92" cy="158" r="5.5" fill="#B678FF" stroke="#45148C" stroke-width="1.4"/>
    <circle cx="115" cy="156" r="5" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.4"/>
    <!-- Puntos de luz cálida -->
    <circle cx="75" cy="48" r="2.6" fill="#FFF9C4"/>
    <circle cx="92" cy="84" r="2.6" fill="#FFF9C4"/>
    <circle cx="52" cy="112" r="2.6" fill="#FFF9C4"/>
    <circle cx="88" cy="122" r="2.6" fill="#FFF9C4"/>
    <circle cx="52" cy="148" r="2.8" fill="#FFF9C4"/>
    <circle cx="106" cy="144" r="2.8" fill="#FFF9C4"/>
    <!-- Estrella dorada superior -->
    <path d="M75 7L79.6 17.5L91 18.8L82.4 26.3L84.9 37.5L75 31.8L65.1 37.5L67.6 26.3L59 18.8L70.4 17.5L75 7Z" fill="#FFE055" stroke="#8C5105" stroke-width="2" stroke-linejoin="round"/>
  </svg>`,

  /**
   * 21. Caja de regalo sellada con cinta dorada y sello sorpresa "?" (casillas cerradas)
   */
  closedSurprise: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-closedSurprise-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFE680" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#FFE680" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ill-closedSurprise-box" x1="20" y1="36" x2="76" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#E63946"/>
        <stop offset="55%" stop-color="#C81928"/>
        <stop offset="100%" stop-color="#8A0E1B"/>
      </linearGradient>
      <linearGradient id="ill-closedSurprise-lid" x1="16" y1="28" x2="80" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF5C6C"/>
        <stop offset="60%" stop-color="#DC2638"/>
        <stop offset="100%" stop-color="#9E1221"/>
      </linearGradient>
      <linearGradient id="ill-closedSurprise-ribbon" x1="48" y1="14" x2="48" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF5B8"/>
        <stop offset="48%" stop-color="#FFD24C"/>
        <stop offset="100%" stop-color="#D9820B"/>
      </linearGradient>
      <radialGradient id="ill-closedSurprise-seal" cx="40%" cy="34%" r="64%">
        <stop offset="0%" stop-color="#FFF8C9"/>
        <stop offset="48%" stop-color="#FFD452"/>
        <stop offset="100%" stop-color="#C97306"/>
      </radialGradient>
    </defs>
    <!-- Halo festivo -->
    <circle cx="48" cy="54" r="38" fill="url(#ill-closedSurprise-halo)"/>
    <!-- Sombra base -->
    <ellipse cx="48" cy="85" rx="28" ry="5" fill="#060A1E" opacity="0.38"/>
    <!-- Lazo dorado superior -->
    <path d="M47 30C38 15 24 15 25 24C26 30 37 32 47 31Z" fill="url(#ill-closedSurprise-ribbon)" stroke="#7D4404" stroke-width="2" stroke-linejoin="round"/>
    <path d="M49 30C58 15 72 15 71 24C70 30 59 32 49 31Z" fill="url(#ill-closedSurprise-ribbon)" stroke="#7D4404" stroke-width="2" stroke-linejoin="round"/>
    <rect x="43" y="24" width="10" height="9" rx="4" fill="#FFE680" stroke="#7D4404" stroke-width="1.8"/>
    <!-- Cuerpo del regalo -->
    <rect x="21" y="42" width="54" height="40" rx="7" fill="url(#ill-closedSurprise-box)" stroke="#630812" stroke-width="2.2"/>
    <!-- Tapa del regalo -->
    <rect x="17" y="30" width="62" height="14" rx="5" fill="url(#ill-closedSurprise-lid)" stroke="#630812" stroke-width="2.2"/>
    <!-- Sombra bajo la tapa -->
    <rect x="22" y="44" width="52" height="4" fill="#540610" opacity="0.38"/>
    <!-- Cinta vertical y horizontal dorada -->
    <rect x="42" y="30" width="12" height="52" fill="url(#ill-closedSurprise-ribbon)" stroke="#7D4404" stroke-width="1.6"/>
    <rect x="21" y="57" width="54" height="10" fill="url(#ill-closedSurprise-ribbon)" stroke="#7D4404" stroke-width="1.6"/>
    <!-- Sello central con "?" -->
    <circle cx="48" cy="62" r="13.5" fill="url(#ill-closedSurprise-seal)" stroke="#7D4404" stroke-width="2.2"/>
    <circle cx="48" cy="62" r="10.2" fill="#2A1403" stroke="#FFE98A" stroke-width="1.4"/>
    <path d="M44.6 58.6C44.9 56.5 46.4 55.2 48.5 55.2C50.7 55.2 52.2 56.5 52.2 58.3C52.2 59.8 51.3 60.7 50 61.5C49 62.1 48.6 62.6 48.6 63.6V64.1" stroke="#FFF6C9" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="48.5" cy="67.5" r="1.55" fill="#FFF6C9"/>
    <!-- Destellos -->
    <path d="M15 20L16.8 24.2L21 26L16.8 27.8L15 32L13.2 27.8L9 26L13.2 24.2L15 20Z" fill="#FFF3B0"/>
    <path d="M82 18L83.4 21.6L87 23L83.4 24.4L82 28L80.6 24.4L77 23L80.6 21.6L82 18Z" fill="#FFE066"/>
    <circle cx="81" cy="72" r="2.2" fill="#FFF5C2" opacity="0.85"/>
  </svg>`,

  /**
   * 22. Gesto / Emote festivo de Fortnite (medallón de baile con foco, notas musicales y brillo)
   */
  emoteDance: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-emoteDance-aura" cx="50%" cy="46%" r="48%">
        <stop offset="0%" stop-color="#8AF0FF" stop-opacity="0.55"/>
        <stop offset="65%" stop-color="#3B82F6" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ill-emoteDance-stage" x1="18" y1="68" x2="78" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#7EE8FF"/>
        <stop offset="50%" stop-color="#25A4F5"/>
        <stop offset="100%" stop-color="#134B99"/>
      </linearGradient>
      <linearGradient id="ill-emoteDance-dancer" x1="34" y1="22" x2="64" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF7BA"/>
        <stop offset="48%" stop-color="#FFD43B"/>
        <stop offset="100%" stop-color="#E58E09"/>
      </linearGradient>
      <linearGradient id="ill-emoteDance-note" x1="16" y1="14" x2="80" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF6B81"/>
        <stop offset="55%" stop-color="#C06BFF"/>
        <stop offset="100%" stop-color="#772CE8"/>
      </linearGradient>
    </defs>
    <!-- Aura luminosa de pista de baile -->
    <circle cx="48" cy="48" r="40" fill="url(#ill-emoteDance-aura)"/>
    <!-- Haz de foco diagonal -->
    <path d="M24 14H72L62 74H34L24 14Z" fill="#B8F3FF" opacity="0.16"/>
    <!-- Base / plataforma de emote -->
    <ellipse cx="48" cy="77" rx="30" ry="8" fill="url(#ill-emoteDance-stage)" stroke="#0F346E" stroke-width="2.2"/>
    <ellipse cx="48" cy="75.5" rx="21" ry="4.5" fill="#C4F4FF" opacity="0.55"/>
    <!-- Silueta alegre haciendo gesto de baile -->
    <circle cx="48" cy="27" r="7.5" fill="url(#ill-emoteDance-dancer)" stroke="#7A4102" stroke-width="2"/>
    <path d="M48 36C44 36 41 39 40 44L31 35C29.4 33.4 26.8 33.6 25.5 35.4C24.2 37.2 24.6 39.6 26.4 41L38.5 51.5L34.5 67.5C33.8 70 35.4 72.5 37.9 73C40.4 73.5 42.6 71.8 43.2 69.3L47.8 55.5L54.2 68.5C55.4 70.8 58 71.6 60.2 70.4C62.3 69.2 63 66.5 61.8 64.3L55.5 50.5L68.5 39.5C70.3 38 70.5 35.3 69 33.6C67.5 31.9 64.9 31.8 63.1 33.2L55.5 40.5C54.3 37.6 51.4 36 48 36Z" fill="url(#ill-emoteDance-dancer)" stroke="#7A4102" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Notas musicales flotantes -->
    <path d="M22 25V14L32 11.5V22.5" stroke="url(#ill-emoteDance-note)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19.5" cy="25.5" r="3.4" fill="#FF5E78" stroke="#6B0A22" stroke-width="1.5"/>
    <circle cx="29.5" cy="23" r="3.4" fill="#B678FF" stroke="#3F107A" stroke-width="1.5"/>
    <path d="M74 28V16L82 14V20" stroke="#7EE8FF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="71.5" cy="28.5" r="3.4" fill="#7EE8FF" stroke="#114C99" stroke-width="1.5"/>
    <!-- Destellos rítmicos -->
    <path d="M16 52L18 56.5L22.5 58.5L18 60.5L16 65L14 60.5L9.5 58.5L14 56.5L16 52Z" fill="#FFF3A8"/>
    <path d="M80 48L81.8 52L86 53.8L81.8 55.6L80 59.6L78.2 55.6L74 53.8L78.2 52L80 48Z" fill="#FFE066"/>
    <circle cx="62" cy="16" r="2.4" fill="#FFF7C2"/>
  </svg>`,

  /**
   * 23. Mochila / Accesorio mochilero gamer navideño para Fortnite
   */
  fortniteBackpack: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <radialGradient id="ill-fortniteBackpack-glow" cx="50%" cy="50%" r="48%">
        <stop offset="0%" stop-color="#8AF0FF" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ill-fortniteBackpack-body" x1="22" y1="22" x2="74" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#48C6FF"/>
        <stop offset="52%" stop-color="#1D75DE"/>
        <stop offset="100%" stop-color="#113C87"/>
      </linearGradient>
      <linearGradient id="ill-fortniteBackpack-flap" x1="24" y1="22" x2="72" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF5263"/>
        <stop offset="58%" stop-color="#D61E31"/>
        <stop offset="100%" stop-color="#8C0D1B"/>
      </linearGradient>
      <linearGradient id="ill-fortniteBackpack-gold" x1="34" y1="36" x2="62" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFF7BA"/>
        <stop offset="50%" stop-color="#FFD43B"/>
        <stop offset="100%" stop-color="#D9820B"/>
      </linearGradient>
    </defs>
    <!-- Resplandor y sombra -->
    <circle cx="48" cy="52" r="39" fill="url(#ill-fortniteBackpack-glow)"/>
    <ellipse cx="48" cy="85" rx="28" ry="5" fill="#0B1936" opacity="0.32"/>
    <!-- Asa superior -->
    <path d="M38 25V19C38 14.6 41.6 11 46 11H50C54.4 11 58 14.6 58 19V25" stroke="#FFD43B" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M38 25V19C38 14.6 41.6 11 46 11H50C54.4 11 58 14.6 58 19V25" stroke="#7A4102" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Bolsillos laterales -->
    <rect x="15" y="48" width="11" height="24" rx="5.5" fill="#1759B5" stroke="#0C275C" stroke-width="2.2"/>
    <rect x="70" y="48" width="11" height="24" rx="5.5" fill="#1759B5" stroke="#0C275C" stroke-width="2.2"/>
    <!-- Cuerpo principal de la mochila -->
    <rect x="22" y="23" width="52" height="60" rx="16" fill="url(#ill-fortniteBackpack-body)" stroke="#0C275C" stroke-width="2.4"/>
    <!-- Solapa festiva superior roja -->
    <path d="M22 38C22 28.5 29.5 23 38 23H58C66.5 23 74 28.5 74 38V44C74 49 69.5 52 64.5 52H31.5C26.5 52 22 49 22 44V38Z" fill="url(#ill-fortniteBackpack-flap)" stroke="#690813" stroke-width="2.2"/>
    <!-- Ribete blanco invernal -->
    <path d="M26 49H70" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
    <!-- Bolsillo frontal inferior -->
    <rect x="30" y="57" width="36" height="20" rx="7" fill="#144D9E" stroke="#7EE8FF" stroke-width="1.8"/>
    <line x1="35" y1="62" x2="61" y2="62" stroke="#9BEBFF" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Correas y hebillas doradas -->
    <rect x="33" y="39" width="7" height="22" rx="3.5" fill="url(#ill-fortniteBackpack-gold)" stroke="#7A4102" stroke-width="1.7"/>
    <rect x="56" y="39" width="7" height="22" rx="3.5" fill="url(#ill-fortniteBackpack-gold)" stroke="#7A4102" stroke-width="1.7"/>
    <!-- Estrella / insignia central -->
    <path d="M48 31L50.4 36.2L56 36.9L51.8 40.7L52.9 46.2L48 43.4L43.1 46.2L44.2 40.7L40 36.9L45.6 36.2L48 31Z" fill="#FFF7BA" stroke="#7A4102" stroke-width="1.5" stroke-linejoin="round"/>
    <!-- Destellos -->
    <path d="M16 18L17.8 22.2L22 24L17.8 25.8L16 30L14.2 25.8L10 24L14.2 22.2L16 18Z" fill="#FFF3B0"/>
    <path d="M81 24L82.6 27.6L86 29L82.6 30.4L81 34L79.4 30.4L76 29L79.4 27.6L81 24Z" fill="#8AF0FF"/>
  </svg>`
};

export const UI_ICONS = {
  twitch: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4.3 2L2 5.9V19.6H6.9V22H9.6L12 19.6H15.8L21 14.4V2H4.3ZM19.1 13.5L16.1 16.5H11.3L8.8 19V16.5H5.2V3.9H19.1V13.5Z"/>
    <rect x="14.2" y="6.8" width="1.9" height="5.5" rx="0.6"/>
    <rect x="9.6" y="6.8" width="1.9" height="5.5" rx="0.6"/>
  </svg>`,

  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>`,

  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 6L9 17l-5-5"/>
  </svg>`,

  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>`,

  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="4" y1="21" x2="4" y2="14"/>
    <line x1="4" y1="10" x2="4" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12" y2="3"/>
    <line x1="20" y1="21" x2="20" y2="16"/>
    <line x1="20" y1="12" x2="20" y2="3"/>
    <line x1="1" y1="14" x2="7" y2="14"/>
    <line x1="9" y1="8" x2="15" y2="8"/>
    <line x1="17" y1="16" x2="23" y2="16"/>
  </svg>`,

  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>
    <path d="M19 3v4M17 5h4M5 17v3M3.5 18.5h3"/>
  </svg>`,

  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="4" width="18" height="17" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>`,

  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/>
    <path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3"/>
  </svg>`,

  ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/>
    <path d="M10 6v12"/>
  </svg>`,

  rotate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>`,

  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M15 18l-6-6 6-6"/>
  </svg>`,

  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M9 18l6-6-6-6"/>
  </svg>`,

  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>`,

  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>`,

  snow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="12" y1="2" x2="12" y2="22"/>
    <line x1="4.9" y1="6" x2="19.1" y2="18"/>
    <line x1="19.1" y1="6" x2="4.9" y2="18"/>
    <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>
  </svg>`,

  gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="8" width="18" height="4" rx="1"/>
    <path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>
    <path d="M12 8H8.5a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8zM12 8h3.5a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8z"/>
  </svg>`,

  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="9"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>`,

  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9.5 12l1.8 1.8L15 10"/>
  </svg>`,

  volumeOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
  </svg>`,

  volumeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>`
};

function injectClassName(svgString, className = '') {
  const cleanClass = String(className || '').trim();
  if (!cleanClass) return svgString;
  return svgString.replace('<svg ', `<svg class="${cleanClass}" `);
}

export function renderIllustration(name, className = '') {
  const svg = ILLUSTRATIONS[name] || ILLUSTRATIONS.redGoldGift;
  return injectClassName(svg, className);
}

export function renderUiIcon(name, className = '') {
  const svg = UI_ICONS[name] || UI_ICONS.sparkles;
  return injectClassName(svg, className);
}
