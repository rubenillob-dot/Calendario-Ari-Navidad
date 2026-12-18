/**
 * Escenas animadas de personajes navideños para la apertura de regalos.
 * Cada escena usa SVG vectoriales a todo color en el mismo estilo ilustrado
 * del calendario, con piezas articuladas para animar a 60fps por GPU.
 */

export const GIFT_REVEAL_SCENES = Object.freeze([
  {
    id: 'snowman-unbox',
    label: 'Muñeco de Nieve',
    caption: '¡El Muñeco de Nieve viene a abrir el regalo!',
    accent: '#bae6fd',
    glow: 'rgba(125, 211, 252, 0.65)'
  },
  {
    id: 'santa-sleigh',
    label: 'Trineo de Papá Noel',
    caption: '¡Papá Noel sobrevuela el regalo en su trineo!',
    accent: '#ffe680',
    glow: 'rgba(255, 214, 102, 0.72)'
  },
  {
    id: 'grinch-sneak',
    label: 'El Grinch Travieso',
    caption: '¡El Grinch se cuela para destapar el regalo!',
    accent: '#bef264',
    glow: 'rgba(134, 239, 86, 0.64)'
  },
  {
    id: 'elf-magic',
    label: 'Duende Mágico',
    caption: '¡Un duende navideño lanza su magia al regalo!',
    accent: '#86efac',
    glow: 'rgba(74, 222, 128, 0.64)'
  },
  {
    id: 'reindeer-dash',
    label: 'Rodolfo el Reno',
    caption: '¡Rodolfo viene corriendo a abrir tu sorpresa!',
    accent: '#fda4af',
    glow: 'rgba(251, 113, 133, 0.65)'
  },
  {
    id: 'shooting-star',
    label: 'Estrella de Navidad',
    caption: '¡La Estrella de Navidad ilumina el regalo!',
    accent: '#fff3b0',
    glow: 'rgba(255, 230, 128, 0.78)'
  },
  {
    id: 'gingerbread-jump',
    label: 'Galleta de Jengibre',
    caption: '¡La Galleta de Jengibre salta para abrir el regalo!',
    accent: '#fdba74',
    glow: 'rgba(251, 146, 60, 0.7)'
  },
  {
    id: 'penguin-slide',
    label: 'Pingüino Deslizándose',
    caption: '¡Un pingüino se desliza por la nieve para destaparlo!',
    accent: '#7dd3fc',
    glow: 'rgba(56, 189, 248, 0.7)'
  },
  {
    id: 'polar-bear-hug',
    label: 'Oso Polar Navideño',
    caption: '¡El Oso Polar sacude el regalo con un abrazo invernal!',
    accent: '#e0f2fe',
    glow: 'rgba(147, 197, 253, 0.72)'
  },
  {
    id: 'nutcracker-march',
    label: 'Cascanueces Real',
    caption: '¡El Cascanueces marcha para abrir el regalo con honores!',
    accent: '#fcd34d',
    glow: 'rgba(245, 158, 11, 0.72)'
  },
  {
    id: 'christmas-owl',
    label: 'Búho Nival Mensajero',
    caption: '¡El Búho Nival baja volando y se lleva la tapa del regalo!',
    accent: '#f5d0fe',
    glow: 'rgba(216, 180, 254, 0.72)'
  },
  {
    id: 'aurora-crystal',
    label: 'Cristal de Aurora Boreal',
    caption: '¡Un cristal de aurora boreal hace levitar el regalo!',
    accent: '#5eead4',
    glow: 'rgba(45, 212, 191, 0.74)'
  }
]);

/**
 * Regalo articulado con base, rayo de luz interior y tapa independiente con lazo
 * para que la tapa salga volando cuando el personaje lo abra.
 */
export function renderArticulatedGift() {
  return `
    <div class="gift-present" aria-hidden="true">
      <div class="gift-present-beam"></div>

      <div class="gift-present-lid">
        <svg viewBox="0 0 120 56" fill="none" xmlns="http://www.w3.org/2000/svg" class="gift-present-lid-svg">
          <defs>
            <linearGradient id="rev-lid-red" x1="12" y1="24" x2="108" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FF6372"/>
              <stop offset="55%" stop-color="#DC2638"/>
              <stop offset="100%" stop-color="#9A1120"/>
            </linearGradient>
            <linearGradient id="rev-lid-gold" x1="60" y1="4" x2="60" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFF7C2"/>
              <stop offset="50%" stop-color="#FFD449"/>
              <stop offset="100%" stop-color="#D47E08"/>
            </linearGradient>
          </defs>
          <!-- Lazo dorado -->
          <path d="M58 29C44 8 24 8 25 21C27 29 43 32 58 30Z" fill="url(#rev-lid-gold)" stroke="#7A4104" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M62 29C76 8 96 8 95 21C93 29 77 32 62 30Z" fill="url(#rev-lid-gold)" stroke="#7A4104" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M35 21C41 19 48 22 54 27" stroke="#FFF9D6" stroke-width="2" stroke-linecap="round"/>
          <path d="M85 21C79 19 72 22 66 27" stroke="#FFF9D6" stroke-width="2" stroke-linecap="round"/>
          <rect x="53" y="21" width="14" height="12" rx="5" fill="#FFE680" stroke="#7A4104" stroke-width="2.2"/>
          <!-- Tapa roja -->
          <rect x="10" y="29" width="100" height="22" rx="7" fill="url(#rev-lid-red)" stroke="#630812" stroke-width="2.6"/>
          <rect x="51" y="29" width="18" height="22" fill="url(#rev-lid-gold)" stroke="#7A4104" stroke-width="2"/>
          <line x1="18" y1="34" x2="45" y2="34" stroke="#FF99A3" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        </svg>
      </div>

      <div class="gift-present-base">
        <svg viewBox="0 0 120 82" fill="none" xmlns="http://www.w3.org/2000/svg" class="gift-present-base-svg">
          <defs>
            <linearGradient id="rev-box-red" x1="18" y1="4" x2="102" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#E63946"/>
              <stop offset="55%" stop-color="#C81928"/>
              <stop offset="100%" stop-color="#870D1A"/>
            </linearGradient>
            <linearGradient id="rev-box-gold" x1="60" y1="0" x2="60" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFF5B8"/>
              <stop offset="50%" stop-color="#FFD24C"/>
              <stop offset="100%" stop-color="#D9820B"/>
            </linearGradient>
            <radialGradient id="rev-seal-gold" cx="40%" cy="34%" r="64%">
              <stop offset="0%" stop-color="#FFF8C9"/>
              <stop offset="48%" stop-color="#FFD452"/>
              <stop offset="100%" stop-color="#C97306"/>
            </radialGradient>
          </defs>
          <!-- Sombra -->
          <ellipse cx="60" cy="76" rx="44" ry="6" fill="#060A1E" opacity="0.42"/>
          <!-- Cuerpo -->
          <rect x="17" y="4" width="86" height="68" rx="10" fill="url(#rev-box-red)" stroke="#630812" stroke-width="2.6"/>
          <!-- Sombra superior interior -->
          <rect x="19" y="5" width="82" height="8" rx="3" fill="#540610" opacity="0.4"/>
          <!-- Cintas doradas -->
          <rect x="51" y="4" width="18" height="68" fill="url(#rev-box-gold)" stroke="#7A4104" stroke-width="2"/>
          <rect x="17" y="31" width="86" height="15" fill="url(#rev-box-gold)" stroke="#7A4104" stroke-width="2"/>
          <!-- Medallón "?" -->
          <circle cx="60" cy="39" r="17" fill="url(#rev-seal-gold)" stroke="#7A4104" stroke-width="2.4"/>
          <circle cx="60" cy="39" r="12.8" fill="#2A1403" stroke="#FFE98A" stroke-width="1.6"/>
          <path d="M55.6 34.8C56 32.2 57.8 30.6 60.4 30.6C63.1 30.6 65 32.2 65 34.5C65 36.4 63.8 37.5 62.2 38.5C61 39.2 60.5 39.9 60.5 41.2V41.8" stroke="#FFF6C9" stroke-width="3" stroke-linecap="round"/>
          <circle cx="60.4" cy="46.2" r="2" fill="#FFF6C9"/>
        </svg>
      </div>
    </div>
  `;
}

const CHARACTER_SVGS = {
  /**
   * 1. Muñeco de nieve simpático con brazo derecho articulado que abre el regalo
   */
  'snowman-unbox': `
    <svg viewBox="0 0 150 175" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-snow-body" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="68%" stop-color="#EAF4FC"/>
          <stop offset="100%" stop-color="#B9D3EC"/>
        </radialGradient>
        <linearGradient id="rev-snow-scarf" x1="46" y1="76" x2="104" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF4757"/>
          <stop offset="100%" stop-color="#A81122"/>
        </linearGradient>
        <linearGradient id="rev-snow-hat" x1="48" y1="12" x2="96" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#3E455E"/>
          <stop offset="100%" stop-color="#171A26"/>
        </linearGradient>
      </defs>
      <ellipse cx="72" cy="164" rx="42" ry="7" fill="#0A1A36" opacity="0.34"/>
      <!-- Brazo izquierdo -->
      <path d="M40 99L14 82M24 88L20 74M27 91L13 92" stroke="#6E411E" stroke-width="4.4" stroke-linecap="round"/>
      <!-- Brazo derecho articulado (levanta la tapa) -->
      <g class="scene-snowman-arm">
        <path d="M98 98L136 74M120 84L126 68M124 82L141 85" stroke="#6E411E" stroke-width="4.6" stroke-linecap="round"/>
        <circle cx="137" cy="72" r="5" fill="#E8F6FF" opacity="0.9"/>
      </g>
      <!-- Cuerpo -->
      <circle cx="72" cy="128" r="34" fill="url(#rev-snow-body)" stroke="#95B3D1" stroke-width="2.6"/>
      <circle cx="72" cy="94" r="26" fill="url(#rev-snow-body)" stroke="#95B3D1" stroke-width="2.6"/>
      <circle cx="75" cy="98" r="3.6" fill="#232838"/>
      <circle cx="75" cy="114" r="3.8" fill="#232838"/>
      <circle cx="75" cy="130" r="4" fill="#232838"/>
      <!-- Cabeza -->
      <circle cx="72" cy="58" r="22" fill="url(#rev-snow-body)" stroke="#95B3D1" stroke-width="2.6"/>
      <circle cx="66" cy="53" r="3.2" fill="#1D2230"/>
      <circle cx="81" cy="53" r="3.2" fill="#1D2230"/>
      <circle cx="65" cy="52" r="1.1" fill="#FFFFFF"/>
      <circle cx="80" cy="52" r="1.1" fill="#FFFFFF"/>
      <ellipse cx="60" cy="60" rx="4" ry="2.4" fill="#FF8FA0" opacity="0.65"/>
      <ellipse cx="86" cy="60" rx="4" ry="2.4" fill="#FF8FA0" opacity="0.65"/>
      <!-- Zanahoria apuntando hacia el regalo -->
      <path d="M74 56L101 60L74 64Z" fill="#FF7A1A" stroke="#A64104" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Sonrisa alegre -->
      <path d="M64 66Q74 73 83 66" stroke="#232838" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <!-- Bufanda -->
      <rect x="48" y="74" width="48" height="12" rx="6" fill="url(#rev-snow-scarf)" stroke="#6E0B17" stroke-width="2.2"/>
      <path d="M52 83H64V110L58 105L52 110V83Z" fill="url(#rev-snow-scarf)" stroke="#6E0B17" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="60" y1="75" x2="60" y2="85" stroke="#FFD95E" stroke-width="2.6"/>
      <line x1="74" y1="75" x2="74" y2="85" stroke="#FFD95E" stroke-width="2.6"/>
      <line x1="86" y1="75" x2="86" y2="85" stroke="#FFD95E" stroke-width="2.6"/>
      <!-- Sombrero -->
      <g transform="rotate(-7 72 32)">
        <rect x="44" y="34" width="56" height="8.5" rx="4" fill="url(#rev-snow-hat)" stroke="#0E101A" stroke-width="2.2"/>
        <rect x="53" y="10" width="38" height="26" rx="4" fill="url(#rev-snow-hat)" stroke="#0E101A" stroke-width="2.2"/>
        <rect x="53" y="28" width="38" height="6" fill="#E62236"/>
        <circle cx="81" cy="31" r="2.8" fill="#FFD95E"/>
      </g>
    </svg>
  `,

  /**
   * 2. Papá Noel volando en su trineo navideño con Rodolfo y estela dorada
   */
  'santa-sleigh': `
    <svg viewBox="0 0 240 130" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <linearGradient id="rev-sleigh-red" x1="20" y1="50" x2="120" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF4757"/>
          <stop offset="100%" stop-color="#9E1120"/>
        </linearGradient>
        <linearGradient id="rev-sleigh-gold" x1="20" y1="60" x2="125" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFF5B8"/>
          <stop offset="50%" stop-color="#FFD24C"/>
          <stop offset="100%" stop-color="#C97506"/>
        </linearGradient>
      </defs>
      <!-- Estela mágica dorada -->
      <path d="M4 86Q32 78 58 84" stroke="#FFE680" stroke-width="3" stroke-linecap="round" opacity="0.7" stroke-dasharray="6 6"/>
      <path d="M12 72L14 76L18 78L14 80L12 84L10 80L6 78L10 76L12 72Z" fill="#FFF3B0"/>
      <path d="M30 50L31.5 53.5L35 55L31.5 56.5L30 60L28.5 56.5L25 55L28.5 53.5L30 50Z" fill="#FFE066"/>
      <!-- Saco de regalos atrás -->
      <ellipse cx="48" cy="64" rx="18" ry="20" fill="#B56E2C" stroke="#59310E" stroke-width="2.4"/>
      <rect x="44" y="42" width="10" height="8" rx="3" fill="#FFD24C" stroke="#7A4104" stroke-width="1.6"/>
      <!-- Papá Noel en el trineo -->
      <circle cx="80" cy="48" r="14" fill="#FFD2B8" stroke="#8C4E32" stroke-width="2"/>
      <path d="M67 52C68 64 92 64 93 52C88 55 72 55 67 52Z" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.8"/>
      <circle cx="76" cy="46" r="2.2" fill="#1D2230"/>
      <circle cx="86" cy="46" r="2.2" fill="#1D2230"/>
      <circle cx="82" cy="50" r="2.6" fill="#FF7C8A"/>
      <!-- Gorro de Papá Noel -->
      <path d="M65 42C68 24 85 18 96 26C90 32 88 38 89 42Z" fill="#E62236" stroke="#6E0B17" stroke-width="2"/>
      <rect x="64" y="38" width="28" height="7" rx="3.5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.6"/>
      <circle cx="97" cy="26" r="5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.6"/>
      <!-- Cuerpo del trineo -->
      <path d="M26 62C36 62 42 74 56 74H96C106 74 114 66 118 56C124 66 118 94 100 96H44C30 96 22 80 26 62Z" fill="url(#rev-sleigh-red)" stroke="#630812" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M30 72C42 82 94 84 114 70" stroke="url(#rev-sleigh-gold)" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Patines dorados -->
      <path d="M22 108H110C122 108 130 100 130 92" stroke="url(#rev-sleigh-gold)" stroke-width="5" stroke-linecap="round"/>
      <line x1="48" y1="95" x2="48" y2="108" stroke="#D47E08" stroke-width="4"/>
      <line x1="92" y1="95" x2="92" y2="108" stroke="#D47E08" stroke-width="4"/>
      <!-- Riendas doradas -->
      <path d="M98 62Q132 72 166 64" stroke="#FFD95E" stroke-width="2.2" fill="none"/>
      <!-- Rodolfo tirando del trineo -->
      <g transform="translate(150, 34)">
        <!-- Cuerpo reno -->
        <ellipse cx="32" cy="48" rx="22" ry="13" fill="#A66232" stroke="#542C10" stroke-width="2.4"/>
        <!-- Patas volando -->
        <path d="M18 58L8 74M26 59L20 76M42 58L54 72M48 56L62 66" stroke="#6E3B18" stroke-width="4" stroke-linecap="round"/>
        <!-- Collar con cascabeles -->
        <path d="M44 38L52 52" stroke="#DC2638" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="51" cy="48" r="3.4" fill="#FFD449" stroke="#7A4104" stroke-width="1.4"/>
        <!-- Cabeza -->
        <ellipse cx="56" cy="30" rx="14" ry="11" fill="#B56E3B" stroke="#542C10" stroke-width="2.4"/>
        <!-- Astas -->
        <path d="M50 20L44 4M46 12L38 10M56 20L60 4M58 12L66 10" stroke="#6E3B18" stroke-width="3" stroke-linecap="round"/>
        <!-- Ojo y nariz roja brillante -->
        <circle cx="58" cy="27" r="2.5" fill="#1A1E2B"/>
        <circle cx="57.2" cy="26.2" r="0.9" fill="#FFFFFF"/>
        <circle cx="71" cy="32" r="8" fill="#FF3B4E" opacity="0.35"/>
        <circle cx="71" cy="32" r="4.6" fill="#FF2B3E" stroke="#7A0B18" stroke-width="1.6"/>
        <circle cx="69.6" cy="30.8" r="1.4" fill="#FFD1D6"/>
      </g>
    </svg>
  `,

  /**
   * 3. El Grinch travieso con gorro navideño y mano traviesa tirando del regalo
   */
  'grinch-sneak': `
    <svg viewBox="0 0 150 175" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-grinch-fur" cx="44%" cy="34%" r="66%">
          <stop offset="0%" stop-color="#A8F056"/>
          <stop offset="60%" stop-color="#65C92A"/>
          <stop offset="100%" stop-color="#2D7814"/>
        </radialGradient>
        <linearGradient id="rev-grinch-coat" x1="50" y1="88" x2="115" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF4757"/>
          <stop offset="100%" stop-color="#9E1120"/>
        </linearGradient>
      </defs>
      <ellipse cx="82" cy="164" rx="40" ry="7" fill="#0A1A36" opacity="0.36"/>
      <!-- Piernas sigilosas -->
      <path d="M70 142L56 160M94 142L108 160" stroke="#3A8E1B" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="52" cy="161" rx="11" ry="5.5" fill="#2D7814"/>
      <ellipse cx="111" cy="161" rx="11" ry="5.5" fill="#2D7814"/>
      <!-- Brazo izquierdo estirado para abrir el regalo -->
      <g class="scene-grinch-arm">
        <path d="M56 106L16 86" stroke="#53B822" stroke-width="11" stroke-linecap="round"/>
        <circle cx="14" cy="84" r="8" fill="#7DE03A" stroke="#1E540D" stroke-width="2.2"/>
        <path d="M8 80L3 74M11 77L8 70M16 76L15 69" stroke="#1E540D" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <!-- Traje navideño -->
      <path d="M52 94C52 84 112 84 112 94L118 144H46L52 94Z" fill="url(#rev-grinch-coat)" stroke="#630812" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="44" y="136" width="76" height="11" rx="5.5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.8"/>
      <rect x="50" y="114" width="64" height="8" fill="#1F2433"/>
      <rect x="74" y="112" width="16" height="12" rx="2.5" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <!-- Cabeza peluda del Grinch -->
      <path d="M54 58C52 38 66 28 82 28C98 28 112 40 110 58C115 68 112 84 98 90C88 94 74 94 64 90C50 84 48 68 54 58Z" fill="url(#rev-grinch-fur)" stroke="#1E540D" stroke-width="2.6"/>
      <!-- Cejas pícaras -->
      <path d="M60 52L76 58" stroke="#18470A" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M100 52L84 58" stroke="#18470A" stroke-width="4.2" stroke-linecap="round"/>
      <!-- Ojos amarillos traviesos -->
      <ellipse cx="69" cy="61" rx="6.5" ry="5" fill="#FFE652" stroke="#18470A" stroke-width="1.8"/>
      <ellipse cx="91" cy="61" rx="6.5" ry="5" fill="#FFE652" stroke="#18470A" stroke-width="1.8"/>
      <circle cx="67" cy="61" r="2.6" fill="#C81928"/>
      <circle cx="89" cy="61" r="2.6" fill="#C81928"/>
      <!-- Sonrisa gigantesca traviesa -->
      <path d="M60 74C72 86 92 86 102 72" stroke="#18470A" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M57 73L62 76M100 70L104 74" stroke="#18470A" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Gorro de Papá Noel -->
      <path d="M56 36C64 12 96 10 118 28C106 34 102 38 104 42Z" fill="#E62236" stroke="#630812" stroke-width="2.4"/>
      <rect x="52" y="33" width="56" height="10" rx="5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="2"/>
      <circle cx="120" cy="28" r="6.5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="2"/>
    </svg>
  `,

  /**
   * 4. Duende mágico navideño con varita de bastón de caramelo brillante
   */
  'elf-magic': `
    <svg viewBox="0 0 160 175" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <linearGradient id="rev-elf-green" x1="56" y1="20" x2="114" y2="144" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#3FE07E"/>
          <stop offset="100%" stop-color="#0E7339"/>
        </linearGradient>
      </defs>
      <ellipse cx="86" cy="164" rx="38" ry="7" fill="#0A1A36" opacity="0.34"/>
      <!-- Botitas puntiagudas -->
      <path d="M68 144V158C68 162 54 162 52 157C56 154 60 152 62 144Z" fill="#DC2638" stroke="#630812" stroke-width="2.2"/>
      <path d="M100 144V158C100 162 114 162 116 157C112 154 108 152 106 144Z" fill="#DC2638" stroke="#630812" stroke-width="2.2"/>
      <!-- Traje verde de duende -->
      <path d="M62 96H110L116 144H56L62 96Z" fill="url(#rev-elf-green)" stroke="#084220" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Cuello rojo en picos -->
      <path d="M58 94L70 108L86 98L102 108L114 94Z" fill="#E62236" stroke="#630812" stroke-width="2" stroke-linejoin="round"/>
      <rect x="60" y="122" width="52" height="8" fill="#1F2433"/>
      <rect x="79" y="120" width="14" height="12" rx="2.5" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <!-- Brazo izquierdo agitando varita mágica -->
      <g class="scene-elf-wand">
        <path d="M64 106L34 94" stroke="#1BA654" stroke-width="9" stroke-linecap="round"/>
        <circle cx="32" cy="93" r="6" fill="#FFD2B8" stroke="#8C4E32" stroke-width="2"/>
        <!-- Bastón de caramelo mágico -->
        <path d="M32 95L16 58C12 48 22 40 30 47" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M32 95L16 58C12 48 22 40 30 47" stroke="#E62236" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="6 7"/>
        <!-- Estrella mágica en la punta -->
        <circle cx="20" cy="44" r="14" fill="#FFE680" opacity="0.38"/>
        <path d="M20 30L23.2 40.5L34 44L23.2 47.5L20 58L16.8 47.5L6 44L16.8 40.5L20 30Z" fill="#FFF4B0" stroke="#C97506" stroke-width="1.6"/>
      </g>
      <!-- Orejas puntiagudas -->
      <path d="M64 66L48 60L62 76Z" fill="#FFD2B8" stroke="#8C4E32" stroke-width="2" stroke-linejoin="round"/>
      <path d="M108 66L124 60L110 76Z" fill="#FFD2B8" stroke="#8C4E32" stroke-width="2" stroke-linejoin="round"/>
      <!-- Cara -->
      <circle cx="86" cy="70" r="23" fill="#FFD2B8" stroke="#8C4E32" stroke-width="2.4"/>
      <circle cx="77" cy="68" r="3.2" fill="#1D2230"/>
      <circle cx="95" cy="68" r="3.2" fill="#1D2230"/>
      <circle cx="76" cy="67" r="1.1" fill="#FFFFFF"/>
      <circle cx="94" cy="67" r="1.1" fill="#FFFFFF"/>
      <ellipse cx="71" cy="74" rx="4" ry="2.4" fill="#FF8FA0" opacity="0.7"/>
      <ellipse cx="101" cy="74" rx="4" ry="2.4" fill="#FF8FA0" opacity="0.7"/>
      <path d="M78 78Q86 85 94 78" stroke="#7A361C" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Gorro de duende con cascabel -->
      <path d="M60 54C66 24 94 12 126 24C112 34 108 44 112 54Z" fill="url(#rev-elf-green)" stroke="#084220" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="58" y="48" width="56" height="10" rx="5" fill="#E62236" stroke="#630812" stroke-width="2.2"/>
      <circle cx="128" cy="25" r="6.5" fill="#FFD449" stroke="#7A4104" stroke-width="2"/>
    </svg>
  `,

  /**
   * 5. Rodolfo el Reno corriendo con bufanda roja y nariz luminosa
   */
  'reindeer-dash': `
    <svg viewBox="0 0 175 165" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-deer-fur" cx="42%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#D48A50"/>
          <stop offset="65%" stop-color="#A65E2B"/>
          <stop offset="100%" stop-color="#6B3714"/>
        </radialGradient>
      </defs>
      <ellipse cx="82" cy="154" rx="48" ry="7" fill="#0A1A36" opacity="0.34"/>
      <!-- Colita -->
      <ellipse cx="26" cy="96" rx="10" ry="7" fill="#FFE8D1" stroke="#6B3714" stroke-width="2"/>
      <!-- Patas galopando -->
      <path d="M46 118L30 148M64 120L56 150M94 118L112 146M108 112L130 132" stroke="#6B3714" stroke-width="9" stroke-linecap="round"/>
      <circle cx="30" cy="149" r="5" fill="#2A1B12"/>
      <circle cx="56" cy="150" r="5" fill="#2A1B12"/>
      <circle cx="113" cy="147" r="5" fill="#2A1B12"/>
      <circle cx="131" cy="133" r="5" fill="#2A1B12"/>
      <!-- Cuerpo -->
      <ellipse cx="76" cy="106" rx="44" ry="26" fill="url(#rev-deer-fur)" stroke="#542A0E" stroke-width="2.6"/>
      <ellipse cx="80" cy="114" rx="28" ry="13" fill="#F2C89E" opacity="0.68"/>
      <!-- Cuello + bufanda navideña -->
      <path d="M98 92L114 62L130 74L116 106Z" fill="url(#rev-deer-fur)" stroke="#542A0E" stroke-width="2.4"/>
      <rect x="96" y="78" width="34" height="12" rx="6" fill="#E62236" stroke="#630812" stroke-width="2.2"/>
      <path d="M96 86L76 98L82 108L104 94Z" fill="#E62236" stroke="#630812" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="118" cy="90" r="5.2" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <!-- Astas grandes -->
      <path d="M110 42L98 10M104 26L90 22M106 20L116 14" stroke="#633312" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M126 42L138 10M132 26L146 22M130 20L120 14" stroke="#633312" stroke-width="5.2" stroke-linecap="round"/>
      <!-- Orejas -->
      <ellipse cx="102" cy="50" rx="10" ry="6" transform="rotate(-24 102 50)" fill="#B56E3B" stroke="#542A0E" stroke-width="2.2"/>
      <!-- Cabeza -->
      <ellipse cx="128" cy="58" rx="24" ry="19" fill="url(#rev-deer-fur)" stroke="#542A0E" stroke-width="2.6"/>
      <ellipse cx="138" cy="64" rx="14" ry="10" fill="#F2C89E"/>
      <!-- Ojo feliz -->
      <circle cx="128" cy="53" r="3.6" fill="#1A1E2B"/>
      <circle cx="126.8" cy="51.8" r="1.3" fill="#FFFFFF"/>
      <path d="M132 69Q140 73 146 68" stroke="#542A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Nariz roja mágica brillante -->
      <circle cx="154" cy="60" r="16" fill="#FF3B4E" opacity="0.34"/>
      <circle cx="154" cy="60" r="8.5" fill="#FF2B3E" stroke="#7A0B18" stroke-width="2.2"/>
      <circle cx="151.5" cy="57.5" r="2.6" fill="#FFD1D6"/>
    </svg>
  `,

  /**
   * 6. Estrella Fugaz de Navidad con cola de cometa luminosa
   */
  'shooting-star': `
    <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <linearGradient id="rev-star-tail" x1="12" y1="22" x2="112" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFE680" stop-opacity="0"/>
          <stop offset="55%" stop-color="#FFD449" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#FFFBE0" stop-opacity="0.98"/>
        </linearGradient>
        <radialGradient id="rev-star-core" cx="44%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="#FFF099"/>
          <stop offset="100%" stop-color="#F5A623"/>
        </radialGradient>
      </defs>
      <!-- Cola de cometa -->
      <path d="M12 18C48 28 84 48 118 76C86 70 46 60 16 48C46 46 64 46 80 50C54 38 30 28 12 18Z" fill="url(#rev-star-tail)"/>
      <!-- Estrellitas de estela -->
      <circle cx="44" cy="34" r="3.4" fill="#FFF6C9"/>
      <circle cx="68" cy="58" r="2.6" fill="#FFE066"/>
      <circle cx="34" cy="56" r="2.2" fill="#8AF0FF"/>
      <!-- Aura de la estrella -->
      <circle cx="124" cy="84" r="44" fill="#FFE680" opacity="0.32"/>
      <!-- Estrella dorada principal -->
      <path d="M124 34L137 64L170 68L145 90L152 122L124 105L96 122L103 90L78 68L111 64L124 34Z" fill="url(#rev-star-core)" stroke="#9C5604" stroke-width="3" stroke-linejoin="round"/>
      <!-- Carita simpática -->
      <circle cx="115" cy="81" r="3" fill="#4A2502"/>
      <circle cx="133" cy="81" r="3" fill="#4A2502"/>
      <circle cx="114" cy="80" r="1.1" fill="#FFFFFF"/>
      <circle cx="132" cy="80" r="1.1" fill="#FFFFFF"/>
      <path d="M117 90Q124 96 131 90" stroke="#4A2502" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <ellipse cx="109" cy="87" rx="3.4" ry="2" fill="#FF8C9E" opacity="0.7"/>
      <ellipse cx="139" cy="87" rx="3.4" ry="2" fill="#FF8C9E" opacity="0.7"/>
    </svg>
  `,

  /**
   * 7. Galleta de Jengibre acrobática con glaseado blanco y pajarita festiva
   */
  'gingerbread-jump': `
    <svg viewBox="0 0 150 170" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-ginger-dough" cx="42%" cy="34%" r="68%">
          <stop offset="0%" stop-color="#E89D58"/>
          <stop offset="62%" stop-color="#C26A27"/>
          <stop offset="100%" stop-color="#873F0E"/>
        </radialGradient>
      </defs>
      <ellipse cx="75" cy="158" rx="36" ry="6.5" fill="#0A1A36" opacity="0.34"/>
      <!-- Brazos abiertos en salto alegre -->
      <path d="M52 94L20 74" stroke="url(#rev-ginger-dough)" stroke-width="22" stroke-linecap="round"/>
      <path d="M98 94L130 74" stroke="url(#rev-ginger-dough)" stroke-width="22" stroke-linecap="round"/>
      <path d="M52 94L20 74" stroke="#6B2F08" stroke-width="24" stroke-linecap="round" opacity="0.22"/>
      <!-- Piernas -->
      <path d="M62 126L46 150" stroke="url(#rev-ginger-dough)" stroke-width="22" stroke-linecap="round"/>
      <path d="M88 126L104 150" stroke="url(#rev-ginger-dough)" stroke-width="22" stroke-linecap="round"/>
      <!-- Torso -->
      <rect x="49" y="82" width="52" height="54" rx="22" fill="url(#rev-ginger-dough)" stroke="#6B2F08" stroke-width="2.6"/>
      <!-- Glaseado ondulado en muñecas y tobillos -->
      <path d="M26 70Q30 78 24 84" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M124 70Q120 78 126 84" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M40 142Q48 140 54 146" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M96 146Q102 140 110 142" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
      <!-- Pajarita roja y botones de caramelo -->
      <path d="M75 88L61 81V95L75 88ZM75 88L89 81V95L75 88Z" fill="#E62236" stroke="#6E0B17" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="75" cy="88" r="3.6" fill="#FFD449" stroke="#7A4104" stroke-width="1.4"/>
      <circle cx="75" cy="105" r="5.5" fill="#22C55E" stroke="#0F5C2C" stroke-width="1.8"/>
      <circle cx="73.5" cy="103.5" r="1.5" fill="#BBF7D0"/>
      <circle cx="75" cy="121" r="5.5" fill="#FF3B4E" stroke="#7A0B18" stroke-width="1.8"/>
      <circle cx="73.5" cy="119.5" r="1.5" fill="#FFD1D6"/>
      <!-- Cabeza de galleta -->
      <circle cx="75" cy="56" r="27" fill="url(#rev-ginger-dough)" stroke="#6B2F08" stroke-width="2.6"/>
      <!-- Glaseado en la frente -->
      <path d="M55 41Q65 48 75 41Q85 48 95 41" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      <!-- Ojos y sonrisa dulce -->
      <circle cx="65" cy="55" r="4" fill="#1D2230"/>
      <circle cx="85" cy="55" r="4" fill="#1D2230"/>
      <circle cx="63.6" cy="53.6" r="1.4" fill="#FFFFFF"/>
      <circle cx="83.6" cy="53.6" r="1.4" fill="#FFFFFF"/>
      <ellipse cx="57" cy="62" rx="4.2" ry="2.6" fill="#FF8FA0" opacity="0.72"/>
      <ellipse cx="93" cy="62" rx="4.2" ry="2.6" fill="#FF8FA0" opacity="0.72"/>
      <path d="M64 66Q75 76 86 66" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <!-- Gorrito navideño mini -->
      <path d="M58 34C64 14 86 10 100 22C90 26 88 30 89 34Z" fill="#E62236" stroke="#6E0B17" stroke-width="2"/>
      <rect x="55" y="30" width="38" height="7" rx="3.5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.6"/>
      <circle cx="101" cy="22" r="5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.6"/>
    </svg>
  `,

  /**
   * 8. Pingüino con gorro navideño deslizándose sobre la panza por la nieve
   */
  'penguin-slide': `
    <svg viewBox="0 0 185 130" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <linearGradient id="rev-penguin-back" x1="36" y1="30" x2="152" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#334166"/>
          <stop offset="65%" stop-color="#1A2442"/>
          <stop offset="100%" stop-color="#0E152B"/>
        </linearGradient>
        <linearGradient id="rev-penguin-belly" x1="60" y1="68" x2="146" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#D4E8FA"/>
        </linearGradient>
      </defs>
      <!-- Estela de nieve al deslizarse -->
      <ellipse cx="104" cy="112" rx="58" ry="8" fill="#0A1A36" opacity="0.34"/>
      <path d="M8 94Q26 88 42 96" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round" opacity="0.82"/>
      <path d="M16 106Q32 100 50 106" stroke="#BAE6FD" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
      <circle cx="24" cy="84" r="4.5" fill="#FFFFFF" opacity="0.86"/>
      <circle cx="38" cy="78" r="3.2" fill="#E0F2FE" opacity="0.8"/>
      <!-- Patitas naranjas atrás -->
      <path d="M46 88L24 94L32 102L50 96Z" fill="#FF8C24" stroke="#994300" stroke-width="2" stroke-linejoin="round"/>
      <path d="M54 96L34 106L44 112L60 102Z" fill="#FF8C24" stroke="#994300" stroke-width="2" stroke-linejoin="round"/>
      <!-- Bufanda roja ondeando hacia atrás -->
      <path d="M116 74C92 66 64 56 38 64C54 74 82 82 112 84Z" fill="#E62236" stroke="#6E0B17" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="60" y1="64" x2="54" y2="73" stroke="#FFD95E" stroke-width="3"/>
      <line x1="78" y1="68" x2="72" y2="77" stroke="#FFD95E" stroke-width="3"/>
      <!-- Cuerpo horizontal deslizándose -->
      <ellipse cx="96" cy="80" rx="52" ry="28" transform="rotate(-6 96 80)" fill="url(#rev-penguin-back)" stroke="#0A1024" stroke-width="2.6"/>
      <!-- Panza blanca -->
      <path d="M54 88C72 106 124 108 144 86C132 76 80 74 54 88Z" fill="url(#rev-penguin-belly)"/>
      <!-- Aleta delantera extendida -->
      <path d="M88 78C104 70 124 72 132 82C118 90 100 92 88 86Z" fill="#233054" stroke="#0A1024" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Cabeza erguida -->
      <circle cx="140" cy="60" r="24" fill="url(#rev-penguin-back)" stroke="#0A1024" stroke-width="2.6"/>
      <path d="M138 45C154 45 162 56 160 72C150 78 134 76 128 66C126 54 130 45 138 45Z" fill="#FFFFFF"/>
      <!-- Ojo brillante y mejilla -->
      <circle cx="148" cy="57" r="4" fill="#141928"/>
      <circle cx="149.2" cy="55.6" r="1.4" fill="#FFFFFF"/>
      <ellipse cx="141" cy="64" rx="4.2" ry="2.5" fill="#FF8FA0" opacity="0.78"/>
      <!-- Pico naranja alegre -->
      <path d="M161 58L178 63L160 69Z" fill="#FFA426" stroke="#994300" stroke-width="2" stroke-linejoin="round"/>
      <!-- Gorro de invierno con pompón -->
      <path d="M118 46C122 24 148 20 158 38Z" fill="#DC2638" stroke="#6E0B17" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="116" y="38" width="44" height="9" rx="4.5" transform="rotate(-10 116 38)" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.8"/>
      <circle cx="122" cy="24" r="6" fill="#FFE680" stroke="#9A5804" stroke-width="1.8"/>
    </svg>
  `,

  /**
   * 9. Oso Polar Navideño con bufanda festiva y patita articulada que sacude el regalo
   */
  'polar-bear-hug': `
    <svg viewBox="0 0 165 175" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-bear-fur" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="68%" stop-color="#EAF4FC"/>
          <stop offset="100%" stop-color="#B9D4EC"/>
        </radialGradient>
        <linearGradient id="rev-bear-scarf" x1="56" y1="78" x2="120" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF4757"/>
          <stop offset="100%" stop-color="#9E1120"/>
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="162" rx="46" ry="7.5" fill="#0A1A36" opacity="0.34"/>
      <!-- Patita izquierda articulada (alcanza y sacude el regalo) -->
      <g class="scene-bear-paw">
        <path d="M62 104L22 92" stroke="url(#rev-bear-fur)" stroke-width="22" stroke-linecap="round"/>
        <circle cx="20" cy="91" r="12" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.4"/>
        <circle cx="18" cy="92" r="4.5" fill="#FFD1DC" opacity="0.85"/>
        <circle cx="14" cy="85" r="2.2" fill="#FFD1DC"/>
        <circle cx="20" cy="83" r="2.2" fill="#FFD1DC"/>
        <circle cx="25" cy="86" r="2.2" fill="#FFD1DC"/>
      </g>
      <!-- Patitas traseras -->
      <ellipse cx="70" cy="154" rx="16" ry="10" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.4"/>
      <ellipse cx="112" cy="154" rx="16" ry="10" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.4"/>
      <!-- Cuerpo mullido -->
      <ellipse cx="92" cy="122" rx="39" ry="38" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.6"/>
      <ellipse cx="90" cy="126" rx="22" ry="23" fill="#FFFFFF" opacity="0.72"/>
      <!-- Patita derecha abrazando -->
      <path d="M122 106C136 112 138 126 126 130" stroke="#92B2D1" stroke-width="2.4" fill="url(#rev-bear-fur)" stroke-linecap="round"/>
      <!-- Orejas redondas -->
      <circle cx="64" cy="40" r="10.5" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.4"/>
      <circle cx="64" cy="40" r="5" fill="#FFB3C1" opacity="0.75"/>
      <circle cx="114" cy="40" r="10.5" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.4"/>
      <circle cx="114" cy="40" r="5" fill="#FFB3C1" opacity="0.75"/>
      <!-- Cabeza tierna -->
      <circle cx="89" cy="60" r="28" fill="url(#rev-bear-fur)" stroke="#92B2D1" stroke-width="2.6"/>
      <!-- Hocico -->
      <ellipse cx="83" cy="68" rx="13" ry="10" fill="#FFFFFF" stroke="#C5DCF0" stroke-width="1.6"/>
      <ellipse cx="82" cy="64" rx="6" ry="4.2" fill="#1D2230"/>
      <ellipse cx="80.5" cy="62.8" rx="1.8" ry="1" fill="#FFFFFF" opacity="0.7"/>
      <path d="M77 72Q83 76 89 72" stroke="#2D3748" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Ojos y mejillas -->
      <circle cx="74" cy="56" r="3.4" fill="#1D2230"/>
      <circle cx="96" cy="56" r="3.4" fill="#1D2230"/>
      <circle cx="73" cy="54.8" r="1.2" fill="#FFFFFF"/>
      <circle cx="95" cy="54.8" r="1.2" fill="#FFFFFF"/>
      <ellipse cx="67" cy="64" rx="4.2" ry="2.5" fill="#FF8FA0" opacity="0.65"/>
      <ellipse cx="103" cy="64" rx="4.2" ry="2.5" fill="#FF8FA0" opacity="0.65"/>
      <!-- Bufanda navideña -->
      <rect x="60" y="80" width="58" height="13" rx="6.5" fill="url(#rev-bear-scarf)" stroke="#6E0B17" stroke-width="2.2"/>
      <path d="M100 90H114V116L107 110L100 116V90Z" fill="url(#rev-bear-scarf)" stroke="#6E0B17" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="74" y1="81" x2="74" y2="92" stroke="#FFD95E" stroke-width="3"/>
      <line x1="90" y1="81" x2="90" y2="92" stroke="#FFD95E" stroke-width="3"/>
      <!-- Gorro festivo -->
      <path d="M68 38C78 16 106 14 122 30C110 34 106 38 106 42Z" fill="#0EA5E9" stroke="#075985" stroke-width="2.2"/>
      <rect x="64" y="34" width="46" height="8.5" rx="4.2" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.8"/>
      <circle cx="124" cy="30" r="6" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.8"/>
    </svg>
  `,

  /**
   * 10. Cascanueces Real con brazo y cetro dorado articulado
   */
  'nutcracker-march': `
    <svg viewBox="0 0 155 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <linearGradient id="rev-nut-coat" x1="56" y1="86" x2="114" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF4757"/>
          <stop offset="100%" stop-color="#9E1120"/>
        </linearGradient>
        <linearGradient id="rev-nut-hat" x1="58" y1="12" x2="110" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38405C"/>
          <stop offset="100%" stop-color="#121624"/>
        </linearGradient>
      </defs>
      <ellipse cx="86" cy="170" rx="38" ry="6.5" fill="#0A1A36" opacity="0.35"/>
      <!-- Botas negras y pantalones azules -->
      <rect x="68" y="138" width="14" height="18" fill="#2563EB" stroke="#1E3A8A" stroke-width="2"/>
      <rect x="90" y="138" width="14" height="18" fill="#2563EB" stroke="#1E3A8A" stroke-width="2"/>
      <path d="M64 154H83V166H60C60 160 62 154 64 154Z" fill="#181C2A" stroke="#0A0D14" stroke-width="2"/>
      <path d="M89 154H108C110 154 112 160 112 166H89V154Z" fill="#181C2A" stroke="#0A0D14" stroke-width="2"/>
      <!-- Brazo izquierdo articulado con cetro/sable dorado -->
      <g class="scene-nutcracker-arm">
        <path d="M62 102L32 96" stroke="#DC2638" stroke-width="11" stroke-linecap="round"/>
        <circle cx="30" cy="95" r="6" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.8"/>
        <!-- Sable dorado ceremonial -->
        <path d="M30 95L14 48" stroke="#FFE680" stroke-width="5" stroke-linecap="round"/>
        <path d="M30 95L14 48" stroke="#FFF9D6" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M22 86L36 82" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
        <circle cx="13" cy="44" r="5" fill="#FFF3B0" stroke="#B45309" stroke-width="1.6"/>
      </g>
      <!-- Casaca roja real -->
      <rect x="60" y="88" width="52" height="52" rx="8" fill="url(#rev-nut-coat)" stroke="#630812" stroke-width="2.4"/>
      <!-- Hombreras doradas -->
      <ellipse cx="60" cy="92" rx="9" ry="5.5" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <ellipse cx="112" cy="92" rx="9" ry="5.5" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <!-- Galones dorados y cinturón -->
      <line x1="70" y1="98" x2="102" y2="98" stroke="#FFE680" stroke-width="3" stroke-linecap="round"/>
      <line x1="70" y1="108" x2="102" y2="108" stroke="#FFE680" stroke-width="3" stroke-linecap="round"/>
      <rect x="60" y="120" width="52" height="8" fill="#1A1F30"/>
      <rect x="79" y="118" width="14" height="12" rx="2" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <!-- Cabeza del Cascanueces -->
      <rect x="64" y="48" width="44" height="40" rx="14" fill="#FFD4BA" stroke="#8C4E32" stroke-width="2.4"/>
      <!-- Ojos decididos y mejillas -->
      <circle cx="77" cy="62" r="3.2" fill="#1A1E2B"/>
      <circle cx="95" cy="62" r="3.2" fill="#1A1E2B"/>
      <circle cx="76" cy="61" r="1.1" fill="#FFFFFF"/>
      <circle cx="94" cy="61" r="1.1" fill="#FFFFFF"/>
      <ellipse cx="70" cy="68" rx="4" ry="2.4" fill="#FF7C8A" opacity="0.72"/>
      <ellipse cx="102" cy="68" rx="4" ry="2.4" fill="#FF7C8A" opacity="0.72"/>
      <!-- Bigote rizado y barbita blanca -->
      <path d="M86 71C79 67 70 69 66 75C72 76 80 75 86 73C92 75 100 76 106 75C102 69 93 67 86 71Z" fill="#FFFFFF" stroke="#9EB4CC" stroke-width="1.6"/>
      <path d="M78 82L86 96L94 82Z" fill="#FFFFFF" stroke="#9EB4CC" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Sombrero real alto (Shako) -->
      <path d="M62 46L66 14H106L110 46Z" fill="url(#rev-nut-hat)" stroke="#0A0D18" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="58" y="42" width="56" height="8" rx="3" fill="#FFD449" stroke="#7A4104" stroke-width="1.8"/>
      <path d="M86 20L89 27L96 28L91 33L92 40L86 36L80 40L81 33L76 28L83 27L86 20Z" fill="#FFE680" stroke="#9A5804" stroke-width="1.4"/>
      <circle cx="86" cy="11" r="6" fill="#E62236" stroke="#6E0B17" stroke-width="1.8"/>
    </svg>
  `,

  /**
   * 11. Búho Nival Mensajero con alas articuladas y gorrito de Navidad
   */
  'christmas-owl': `
    <svg viewBox="0 0 190 155" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-owl-body" cx="46%" cy="34%" r="66%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="68%" stop-color="#EDF4FC"/>
          <stop offset="100%" stop-color="#BDD3EB"/>
        </radialGradient>
      </defs>
      <!-- Ala izquierda articulada -->
      <g class="scene-owl-wing-l">
        <path d="M74 78C46 58 20 58 10 76C22 92 46 102 74 96Z" fill="url(#rev-owl-body)" stroke="#8FAAC7" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M26 76C38 78 52 82 64 86" stroke="#B6CBE0" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M36 86C48 88 58 90 68 92" stroke="#B6CBE0" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <!-- Ala derecha articulada -->
      <g class="scene-owl-wing-r">
        <path d="M116 78C144 58 170 58 180 76C168 92 144 102 116 96Z" fill="url(#rev-owl-body)" stroke="#8FAAC7" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M164 76C152 78 138 82 126 86" stroke="#B6CBE0" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M154 86C142 88 132 90 122 92" stroke="#B6CBE0" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <!-- Garras listas para sujetar el lazo -->
      <path d="M84 126L80 138M88 126L88 140M102 126L102 140M106 126L110 138" stroke="#E89A2C" stroke-width="4" stroke-linecap="round"/>
      <!-- Cuerpo del búho -->
      <ellipse cx="95" cy="94" rx="28" ry="34" fill="url(#rev-owl-body)" stroke="#8FAAC7" stroke-width="2.6"/>
      <!-- Plumitas suaves en el pecho -->
      <path d="M82 96Q86 101 90 96M98 96Q102 101 106 96M88 108Q95 113 102 108" stroke="#A6BDD6" stroke-width="2" stroke-linecap="round" fill="none"/>
      <!-- Lazito rojo con cascabel -->
      <path d="M74 78Q95 88 116 78" stroke="#E62236" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <circle cx="95" cy="85" r="5" fill="#FFD449" stroke="#7A4104" stroke-width="1.6"/>
      <!-- Cabeza del búho -->
      <circle cx="95" cy="56" r="26" fill="url(#rev-owl-body)" stroke="#8FAAC7" stroke-width="2.6"/>
      <!-- Ojos dorados expresivos -->
      <circle cx="84" cy="56" r="9.5" fill="#FFF8DC" stroke="#A8C0D8" stroke-width="1.8"/>
      <circle cx="106" cy="56" r="9.5" fill="#FFF8DC" stroke="#A8C0D8" stroke-width="1.8"/>
      <circle cx="85" cy="56" r="5.6" fill="#F59E0B"/>
      <circle cx="105" cy="56" r="5.6" fill="#F59E0B"/>
      <circle cx="85" cy="56" r="3.2" fill="#141826"/>
      <circle cx="105" cy="56" r="3.2" fill="#141826"/>
      <circle cx="83.6" cy="54.5" r="1.4" fill="#FFFFFF"/>
      <circle cx="103.6" cy="54.5" r="1.4" fill="#FFFFFF"/>
      <!-- Pico pequeño -->
      <path d="M91 62L95 70L99 62Z" fill="#FFA426" stroke="#994300" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Gorrito navideño -->
      <path d="M78 36C86 16 110 14 124 28C114 32 110 36 110 40Z" fill="#E62236" stroke="#6E0B17" stroke-width="2.2"/>
      <rect x="75" y="32" width="38" height="8" rx="4" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.6"/>
      <circle cx="126" cy="28" r="5.5" fill="#FFFFFF" stroke="#B8CBE0" stroke-width="1.6"/>
    </svg>
  `,

  /**
   * 12. Cristal de Aurora Boreal (copo mágico luminoso que levita el regalo)
   */
  'aurora-crystal': `
    <svg viewBox="0 0 170 170" fill="none" xmlns="http://www.w3.org/2000/svg" class="scene-actor-svg">
      <defs>
        <radialGradient id="rev-crystal-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#A78BFA" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="rev-crystal-grad" x1="25" y1="20" x2="145" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="#5EEAD4"/>
          <stop offset="100%" stop-color="#818CF8"/>
        </linearGradient>
      </defs>
      <!-- Halo de aurora -->
      <circle cx="85" cy="85" r="74" fill="url(#rev-crystal-aura)"/>
      <!-- Estrellitas orbitales -->
      <circle cx="30" cy="48" r="3.6" fill="#CCFBF1"/>
      <circle cx="144" cy="54" r="3" fill="#E9D5FF"/>
      <circle cx="136" cy="128" r="3.5" fill="#BAE6FD"/>
      <circle cx="34" cy="124" r="2.8" fill="#99F6E4"/>
      <!-- Copo de nieve cristalino de 6 puntas -->
      <g stroke="url(#rev-crystal-grad)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="85" y1="18" x2="85" y2="152"/>
        <line x1="27" y1="51.5" x2="143" y2="118.5"/>
        <line x1="143" y1="51.5" x2="27" y2="118.5"/>
        <!-- Ramas superiores/inferiores -->
        <path d="M72 34L85 46L98 34" fill="none"/>
        <path d="M72 136L85 124L98 136" fill="none"/>
        <!-- Ramas diagonales -->
        <path d="M34 71L49 64L45 48" fill="none"/>
        <path d="M136 99L121 106L125 122" fill="none"/>
        <path d="M125 48L121 64L136 71" fill="none"/>
        <path d="M45 122L49 106L34 99" fill="none"/>
      </g>
      <!-- Núcleo hexagonal brillante -->
      <polygon points="85,61 106,73 106,97 85,109 64,97 64,73" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="85,69 99,77 99,93 85,101 71,93 71,77" fill="url(#rev-crystal-grad)"/>
      <circle cx="85" cy="85" r="7" fill="#FFFFFF"/>
    </svg>
  `
};

/**
 * Devuelve el SVG del personaje correspondiente a la escena.
 * @param {string} sceneId
 * @returns {string}
 */
export function renderRevealActor(sceneId) {
  return CHARACTER_SVGS[sceneId] || CHARACTER_SVGS['snowman-unbox'];
}
