// Spanish guides (see GuideText in src/tools/guides/content.ts). Facts come from the app data
// (src/app/content/facts.ts), menu names from the Spanish (Spain) game files.

import { el, type Child, type ElNode } from '../../app/markup';
import { anchor, callout, code, ext, figure, folderTable, gameMessage, link, steps, strong, tabbed, toolCallout, uiPath } from '../../app/content/blocks';
import { BLOOM_SINCE, F, formatGroups, formatParts, IRIS_UP_TO, LATEST, maxFormat, mcmetaFor, mcmetaLegacy, mcmetaRange, mcmetaSpan, MIN_ENGINE, minFormat, MINOR_EXAMPLE } from '../../app/content/facts';
import type { GuideText, GuidesIndexText } from '../../tools/guides/content';
import { SHOTS } from './shots';
import { UI_ES } from './ui';
import { SKIN_PACK_LANG, SKIN_PACK_MANIFEST, SKIN_PACK_SKINS_JSON, SKIN_PACK_TREE } from '../../tools/guides/skin-pack-files';
import { MODEL_BLOCK_EXAMPLE, MODEL_FILES, MODEL_FLAT_DEFINITION, MODEL_SPRITE_CUBE, MODEL_STONE_BLOCKSTATE } from '../../tools/guides/model-files';
import { CUBE_TOP_FIX } from '../../tools/guides/release-files';
import { PVP_EXAMPLE_FILES, PVP_SWORD_189, PVP_SWORD_LATEST } from '../../tools/guides/pvp-files';
import { PBR_MANIFEST, PBR_TEXTURE_SET, PBR_UNIFORM_SET } from '../../tools/guides/pbr-files';
import { NAMES_CIT, NAMES_DEFINITION, NAMES_ITEM_MODEL, NAMES_ITEM_MODEL_GIVE, NAMES_MODEL } from '../../tools/guides/names-files';
import { ANIM_FLIPBOOK, ANIM_MCMETA, ANIM_MCMETA_WIDE } from '../../tools/guides/anim-files';
import { TOTEM_BEDROCK_TREE, TOTEM_JAVA_TREE, totemManifest } from '../../tools/guides/totem-files';

const p = (...c: Child[]): ElNode => el('p', null, ...c);
const ul = (items: Child[]): ElNode => el('ul', { class: 'guide-list' }, items.map((i) => el('li', null, i)));
const pre = (text: string): ElNode => el('pre', { class: 'guide-code' }, el('code', null, text));
const h3 = (text: string): ElNode => el('h3', { class: 'guide-sub' }, text);
const table = (head: string[], rows: Child[][], cls = 'guide-table'): ElNode =>
  el(
    'div',
    { class: 'table-scroll' },
    el(
      'table',
      { class: cls },
      el('thead', null, el('tr', null, head.map((h) => el('th', { scope: 'col' }, h)))),
      el('tbody', null, rows.map((r) => el('tr', null, r.map((c, i) => (i === 0 ? el('th', { scope: 'row' }, c) : el('td', null, c)))))),
    ),
  );
const FOLDER = UI_ES.folderTable;
const OPTIONS = 'Opciones...';
const PACKS = 'Paquetes de recursos...';
const OPEN_FOLDER = 'Abrir carpeta de paquetes';
const VIDEO = 'Gráficos...';

export const GUIDES_INDEX: GuidesIndexText = {
  title: 'Guías de texture packs, skins y shaders de Minecraft',
  lead: 'Respuestas claras y comprobadas para creadores de Minecraft: cómo crear e instalar texture packs, skins y shaders en Java y Bedrock, y qué pack format necesita cada versión de Java.',
  more: ['¿Buscas instrucciones de instalación paso a paso para cada plataforma? Consulta la ', link('/help', 'guía de instalación y preguntas frecuentes'), '.'],
};

// ---------------------------------------------------------------- shared steps

const UPDATE_264_STEPS: Child[] = [
  ['Abre ', link('/pack-doctor', 'Pack Doctor'), ' y elige el ', code('.zip'), ' de tu pack.'],
  ['Revísalo para ', strong('Java 26.4'), ' (elígela en la lista de versiones si hay otra seleccionada). Pack Doctor avisa del pack format antiguo, de los sprites de la interfaz que cambiaron de nombre y de cualquier modelo que apunte a un modelo que 26.4 no tiene.'],
  'Pulsa el botón que arregla todos los problemas. Sube el pack format y da a los sprites renombrados su nombre nuevo. Después descarga el pack arreglado.',
  ['A cada modelo cuyo padre era ', code('block/cube_top'), ', ponle como padre ', code('block/cube_bottom_top'), ' y añádele una textura ', code('bottom'), '.'],
  ['Para pintar las texturas nuevas, abre el pack en el ', link('/textures', 'Texture Pack Maker'), ' y cámbialo a la 26.4 en la pestaña ', strong('Pack'), '. Al exportar, te dice qué texturas editadas lee la 26.4 con otro nombre.'],
];

const MAKE_PACK_STEPS: Child[] = [
  ['Abre el ', link('/textures', 'Texture Pack Maker'), ', ponle nombre a tu pack y elige Java o Bedrock, la versión a la que juegas y una resolución, y haz clic en ', strong('Crear pack'), '.'],
  'Busca una textura con el buscador o las categorías y vuelve a pintarla en el editor de píxeles, o sube tu propio PNG.',
  'Opcional: cambia el estilo de todo el pack con efectos de un clic como Dark Mode, Pastel o Retro 8-bit.',
  ['Abre la pestaña ', strong('Pack'), ' para poner la descripción y el icono, y exporta un ', code('.zip'), ' (Java) o un ', code('.mcpack'), ' (Bedrock).'],
  ['Instala el pack en Minecraft y pruébalo. ', link('/guides/install-resource-packs', 'Cómo instalarlo'), '.'],
];

const INSTALL_JAVA_STEPS: Child[] = [
  ['Abre Minecraft Java Edition y entra en ', uiPath(OPTIONS, PACKS), '.'],
  ['Haz clic en ', uiPath(OPEN_FOLDER), '. Se abre la carpeta ', code('resourcepacks'), '.'],
  ['Suelta el ', code('.zip'), ' del pack en la carpeta (sin descomprimir). También puedes arrastrarlo a la pantalla de paquetes de recursos.'],
  ['Mueve el pack de ', strong('Disponibles'), ' a ', strong('Seleccionados'), ' con la flecha y ponlo arriba del todo si usas varios packs. Haz clic en ', strong('Hecho'), '.'],
];

const SKIN_STEPS: Child[] = [
  ['Abre el ', link('/skins', 'Skin Maker'), ' y elige el tipo de brazos, clásicos (4 píxeles de ancho) o delgados (3 píxeles), y el tamaño: 64×64, o HD de 128×128 para Bedrock.'],
  'Elige un punto de partida: una skin en blanco, la plantilla por colores, un personaje inicial, un PNG que ya tengas, la skin de un jugador de Java por su nombre o una de las skins por defecto.',
  'Pinta la capa base: cara, cuerpo, brazos y piernas. Activa Espejo para pintar los dos brazos o las dos piernas a la vez, y bloquea una parte del cuerpo para no salirte de ella.',
  'Cambia la vista a 3D (o pulsa D) para pintar directamente sobre el modelo, y oculta partes del cuerpo para llegar a los lados de debajo.',
  'Añade la capa exterior: pelo, un sombrero, una capucha, una chaqueta, mangas o botas que sobresalen del cuerpo.',
  ['Exporta: ', strong('Skin para Java (.png)'), ' para el Minecraft Launcher, ', strong('Skin para Bedrock (.png)'), ' para el Vestidor o ', strong('Pack de skins de Bedrock (.mcpack)'), ' para varias skins a la vez.'],
  'Póntela: sube el PNG en el Minecraft Launcher en Java o impórtalo en el Vestidor en Bedrock.',
];

const VANILLA_SHADER_STEPS: Child[] = [
  ['Abre el ', link('/shaders', 'Shader Maker'), ' y elige ', strong('Java vanilla'), '.'],
  `Elige la versión exacta de Minecraft a la que juegas (Java 1.17 o posterior; ${LATEST} es la predeterminada).`,
  'Empieza con un preset y ajusta brillo, contraste, color, viñeta y niebla mientras se actualiza la vista previa.',
  ['Exporta el ', code('.zip'), ' e instálalo como cualquier paquete de recursos: ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), '.'],
];

// ---------------------------------------------------------------- guides

const makeATexturePack: GuideText = {
  image: SHOTS.editor,
  intro: [
    p(
      'Un texture pack de Minecraft cambia las imágenes del juego (bloques, ítems, criaturas, el cielo y los menús) por las tuyas. Java Edition llama a los texture packs ',
      el('em', null, 'paquetes de recursos'),
      ': un ',
      code('.zip'),
      ' con un archivo ',
      code('pack.mcmeta'),
      ' e imágenes PNG en las mismas rutas que las originales. Bedrock usa archivos ',
      code('.mcpack'),
      ' con un ',
      code('manifest.json'),
      '. Puedes crear cualquiera de los dos en tu navegador en unos minutos.',
    ),
  ],
  quick: {
    title: 'Resumen rápido',
    items: ['Elige Java o Bedrock y la versión a la que juegas.', 'Pinta texturas, sube tus propias imágenes o aplica un efecto de un clic.', 'Exporta el pack y mételo en Minecraft.'],
  },
  howto: { name: 'Cómo crear un texture pack de Minecraft con Texture Pack Maker', steps: MAKE_PACK_STEPS },
  sections: [
    {
      id: 'step-1',
      title: 'Paso 1: crea el pack y elige tu versión',
      body: [
        p(MAKE_PACK_STEPS[0]),
        ul([
          [strong('Edición: '), 'Java Edition (PC, Mac y Linux desde el Minecraft Launcher) o Bedrock Edition (Windows, móviles, tablets y consolas). Las dos necesitan archivos distintos, así que haz un proyecto por edición. ', link('/guides/java-vs-bedrock-packs', '¿Cuál tengo?')],
          [strong('Versión: '), `Java ${LATEST} viene seleccionada por defecto; funcionan todas las versiones hasta la 1.6.1, así que puedes hacer un pack para 1.21.11, 26.2 o 1.8.9 igual de fácil. El pack recibe el `, code('pack.mcmeta'), ' correcto para esa versión.'],
          [strong('Resolución: '), '16× es el aspecto vanilla (16×16 píxeles por cara de bloque). 32× y 64× dejan sitio para más detalle; 128× o más son para packs realistas.'],
        ]),
        p('Después tu navegador descarga las texturas originales de esa versión directamente de Mojang y las guarda en tu dispositivo, así el siguiente pack empieza al instante.'),
        figure(SHOTS.newPack),
      ],
    },
    {
      id: 'step-2',
      title: 'Paso 2: busca y vuelve a pintar texturas',
      body: [
        p(MAKE_PACK_STEPS[1]),
        p(
          'Cada textura se muestra sobre su modelo 3D del juego: un horno enseña su frente, sus lados y su parte de arriba, las escaleras y las losas su forma, y las criaturas sus partes del cuerpo. Pinta con el lápiz, el relleno, la línea, las formas, el ruido y el selector de color, pinta en espejo y deshaz lo que quieras. La vista en mosaico muestra cómo se repite un bloque en el suelo, para que no se noten las juntas.',
        ),
        p(
          '¿Prefieres ver el bloque mientras pintas? Cambia el editor a ',
          strong('3D'),
          ' (o pulsa D) y pinta directamente sobre el modelo: cada cara pinta la textura que muestra. Arrastra el fondo o usa dos dedos para girar el bloque. Las texturas de criaturas funcionan igual: elige Mobs en la lista de texturas y oculta partes del cuerpo para llegar a los lados de debajo.',
        ),
        p(
          'En Java también puedes cambiar formas: pulsa ',
          strong('Editar forma'),
          ' en la pestaña Preview para convertir un ítem plano en uno 3D o dar otra forma a un bloque. ',
          link('/guides/make-3d-items-texture-pack', 'Cómo hacer ítems 3D'),
          '.',
        ),
        p('¿Un pack para PvP o para más FPS? Elige ', strong('Pack PvP / FPS'), ' al crearlo y el editor activa por ti el fuego bajo, el cristal transparente, una mira más limpia y espadas más pequeñas. ', link('/guides/make-a-pvp-texture-pack', 'Cómo hacer un texture pack PvP'), '.'),
        ul([
          'Empieza por los bloques que ves todo el rato: hierba, tierra, piedra, troncos y tablones.',
          'La hierba, las hojas, las enredaderas y el agua se guardan en gris y el juego los colorea según el bioma. Mantenlos en gris claro.',
          'Las texturas animadas, como el agua, la lava y las linternas marinas, se pueden editar fotograma a fotograma.',
        ]),
        figure(SHOTS.editor),
      ],
    },
    {
      id: 'step-3',
      title: 'Paso 3: cambia el estilo de todo el pack con un clic (opcional)',
      body: [
        p(MAKE_PACK_STEPS[2]),
        p('Los efectos se apilan entre sí y sobre tu propia pintura sin cambiarla, y se aplican a todas las texturas al exportar. Combina Autumn con Smooth HD, o Dark Mode con Neon Outline, y sigue pintando a mano.'),
        figure(SHOTS.effects),
      ],
    },
    {
      id: 'step-4',
      title: 'Paso 4: añade un icono y una descripción, y exporta',
      body: [
        p(MAKE_PACK_STEPS[3]),
        p(
          'En Java también puedes elegir un rango de compatibilidad, para que un pack cargue en varias versiones sin el aviso de «diseñado para una versión anterior». La exportación escribe todos los archivos que necesita el juego: ',
          code('pack.mcmeta'),
          ' y ',
          code('pack.png'),
          ' en Java, o ',
          code('manifest.json'),
          ' con ID únicos nuevos y ',
          code('pack_icon.png'),
          ' en Bedrock.',
        ),
        figure(SHOTS.packSettings),
        figure(SHOTS.export),
      ],
    },
    {
      id: 'step-5',
      title: 'Paso 5: instálalo y pruébalo',
      body: [
        p(MAKE_PACK_STEPS[4]),
        ul([
          ['Java: abre ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', suelta el ', code('.zip'), ' dentro (sin descomprimir) y mueve el pack a ', strong('Seleccionados'), '. Pulsa F3 + T en el juego para recargar después de hacer cambios.'],
          ['Bedrock: abre el ', code('.mcpack'), ' y actívalo en ', uiPath('Ajustes', 'Recursos globales'), '.'],
        ]),
        p('¿Algo se ve mal? ', link('/guides/texture-pack-not-working', 'Texture pack que no funciona: soluciones'), '.'),
      ],
    },
    {
      id: 'inside',
      title: '¿Qué hay dentro de un texture pack?',
      body: [
        h3('Java Edition (.zip)'),
        ul([
          [code('pack.mcmeta'), ' en la raíz del zip (obligatorio): la descripción del pack y las versiones del juego para las que está hecho.'],
          [code('pack.png'), ' (opcional): el icono en la lista de packs. El de Minecraft mide 128×128 y se muestra a 32×32.'],
          [code('assets/minecraft/textures/…'), ': tus imágenes, con las mismas carpetas y nombres de archivo que las originales, por ejemplo ', code('assets/minecraft/textures/block/stone.png'), '. Las versiones anteriores a la 1.13 usan las carpetas ', code('blocks'), ' e ', code('items'), ' en vez de ', code('block'), ' e ', code('item'), '.'],
          ['Las texturas animadas tienen un archivo ', code('.png.mcmeta'), ' a juego junto a la imagen.'],
        ]),
        h3('Bedrock Edition (.mcpack)'),
        ul([
          [code('manifest.json'), ' en la raíz (obligatorio): el nombre, dos ID únicos, un número de versión que sube con cada actualización y la versión más antigua del juego compatible (aquí, por defecto, ', code(`"min_engine_version": ${MIN_ENGINE}`), ').'],
          [code('pack_icon.png'), ' (opcional): el icono del pack.'],
          ['Texturas en ', code('textures/'), ', por ejemplo ', code('textures/blocks/stone.png'), '. Algunas texturas vanilla son archivos ', code('.tga'), '; conserva el mismo nombre y la misma extensión que el original.'],
        ]),
        callout('tip', 'Los nombres de archivo importan', 'Minecraft solo reemplaza una textura cuando tu archivo tiene exactamente la misma ruta que el original. En Java, las rutas deben ir en minúsculas (a-z, 0-9, _ - . y /). Texture Pack Maker se encarga de esto por ti.'),
        h3('Estructura de carpetas comparada'),
        pre(
          [
            'Java: MyPack.zip',
            '├── pack.mcmeta',
            '├── pack.png',
            '└── assets/minecraft/textures/',
            '    ├── block/stone.png',
            '    └── item/diamond_sword.png',
            '',
            'Bedrock: MyPack.mcpack',
            '├── manifest.json',
            '├── pack_icon.png',
            '└── textures/',
            '    ├── blocks/stone.png',
            '    └── items/diamond_sword.png',
          ].join('\n'),
        ),
        table(
          ['', 'pack.mcmeta de Java', 'manifest.json de Bedrock'],
          [
            ['Obligatorio', 'Sí, en la raíz del zip', 'Sí, en la raíz del .mcpack'],
            ['Identifica el pack por', 'Su nombre de archivo o carpeta', 'Dos ID únicos (UUID)'],
            ['Versión del juego', `Números de pack format (${LATEST} usa ${F(LATEST)})`, [code('min_engine_version'), ', la versión más antigua compatible']],
            ['Actualizaciones', 'Reemplazar el archivo', 'Subir el número de versión y mantener los ID'],
          ],
        ),
      ],
    },
    {
      id: 'mcmeta',
      title: 'El archivo pack.mcmeta (Java)',
      body: [
        p('Este archivo le dice a Minecraft para qué versiones es el pack. El número de formato cambia en casi cada actualización: Java ', LATEST, ' usa el formato de paquete de recursos ', strong(F(LATEST)), '. Un pack hecho solo para ', LATEST, ' tiene este aspecto:'),
        pre(mcmetaFor(LATEST, `Mi pack para Minecraft ${LATEST}`)),
        p(
          'Desde la 1.21.9 los packs indican un rango con ',
          code('min_format'),
          ' y ',
          code('max_format'),
          '. Un pack que también tenga que cargar en versiones anteriores necesita además ',
          code('pack_format'),
          ' y ',
          code('supported_formats'),
          '. Texture Pack Maker escribe la combinación correcta para la versión y el rango que elijas. Mira ',
          link('/guides/minecraft-pack-format-versions', 'el pack format de cada versión'),
          '.',
        ),
        callout('warn', '¿Falta la descripción?', `En Java ${LATEST}, un pack cuyo pack.mcmeta no tiene descripción, o no es JSON válido, ni siquiera aparece en la lista. Deja pack.mcmeta en la raíz del zip, no dentro de una carpeta.`),
      ],
    },
    {
      id: 'by-hand',
      title: 'Crear un texture pack a mano',
      body: [
        p('También puedes montar un pack tú mismo con cualquier editor de imágenes. Lleva más tiempo, pero enseña cómo funciona un pack:'),
        h3('Java Edition'),
        steps([
          ['Busca las texturas originales: copia ', code('versions/<version>/<version>.jar'), ' de tu carpeta ', code('.minecraft'), ', cambia la extensión de la copia a ', code('.zip'), ' y ábrela. Las imágenes están en ', code('assets/minecraft/textures'), '.'],
          ['Crea una carpeta nueva para tu pack con un ', code('pack.mcmeta'), ' (ver abajo) y las mismas carpetas ', code('assets/minecraft/textures/…'), ' que las originales.'],
          'Copia solo los PNG que quieras cambiar y edítalos, manteniendo sus nombres y tamaños proporcionales (16×16, 32×32, etc.).',
          ['Comprime el ', strong('contenido'), ' de la carpeta, no la carpeta en sí, para que ', code('pack.mcmeta'), ' quede en la raíz del zip. Suelta el zip en ', code('resourcepacks'), '.'],
        ]),
        h3('Bedrock Edition'),
        steps([
          ['Consigue las texturas originales del repositorio ', ext('https://github.com/Mojang/bedrock-samples', 'bedrock-samples'), ' de Mojang (', code('resource_pack/textures'), ').'],
          ['Crea una carpeta con un ', code('manifest.json'), ' que tenga dos ID únicos nuevos (UUID) y tus imágenes editadas en ', code('textures/'), '.'],
          ['Comprime el contenido de la carpeta, cambia la extensión de ', code('.zip'), ' a ', code('.mcpack'), ' y ábrelo para importarlo.'],
        ]),
        callout('tip', 'Ahórrate el trabajo pesado', 'Texture Pack Maker se encarga de copiar, de los nombres de carpeta, del pack.mcmeta, de los UUID y de comprimir, y te muestra cada textura sobre su modelo 3D mientras pintas.'),
      ],
    },
    {
      id: 'tips',
      title: 'Consejos para un buen pack',
      body: [
        ul([
          'Empieza poco a poco: vuelve a pintar unos cuantos bloques que ves todo el rato (hierba, tierra, piedra, madera) y pruébalos en el juego antes de hacerlo todo.',
          'Mantén la misma resolución en todo el pack. Mezclar texturas de 16× y 64× queda desigual.',
          'Usa la vista previa 3D del bloque para ver cómo encajan sus lados.',
          'Usa la vista en mosaico en los bloques que se repiten, para que no se noten las juntas.',
          'Pon tu pack arriba del todo en la lista de seleccionados. Los packs de más arriba ganan.',
        ]),
      ],
    },
  ],
  faq: [
    {
      id: 'both',
      q: '¿Un mismo texture pack funciona en Java y en Bedrock?',
      a: [p('No. Las dos ediciones usan archivos y carpetas distintos. Haz el pack para una edición y luego pásalo a la otra con el ', link('/texture-pack-converter', 'convertidor de texture packs'), '. ', link('/guides/java-vs-bedrock-packs', 'Packs de Java vs Bedrock'), '.')],
    },
    {
      id: 'free',
      q: '¿Tengo que instalar algún programa?',
      a: [p('No. Texture Pack Maker funciona en el navegador de tu ordenador, móvil o tablet, y no se sube nada.')],
    },
    {
      id: 'edit',
      q: '¿Puedo cambiar un texture pack que ya existe?',
      a: [p('Sí. En Texture Pack Maker elige ', strong('Abrir un pack'), ' y selecciona un ', code('.zip'), ' o un ', code('.mcpack'), '. Puedes seguir editándolo y exportarlo de nuevo.'), figure(SHOTS.openPack)],
    },
    {
      id: 'code',
      q: '¿Necesito saber programar para crear un texture pack?',
      a: [p('No. Un texture pack son imágenes y un pequeño archivo de descripción, y Texture Pack Maker escribe ese archivo por ti. Solo tienes que pintar.')],
    },
    {
      id: 'older',
      q: '¿Cómo creo un texture pack para una versión antigua, como la 1.21.11 o la 1.8.9?',
      a: [p('Elige esa versión al crear el pack. La herramienta carga las texturas y los nombres de carpeta de esa versión y escribe su pack format. ', link('/guides/minecraft-pack-format-versions', 'Pack format de cada versión'), '.')],
    },
    {
      id: 'originals',
      q: '¿Dónde encuentro las texturas originales de Minecraft?',
      a: [p('Dentro del archivo ', code('.jar'), ' del juego en Java (', code('assets/minecraft/textures'), ') y en el repositorio bedrock-samples de Mojang en Bedrock. Texture Pack Maker las descarga de Mojang por ti cuando eliges una versión.')],
    },
    {
      id: 'mobile',
      q: '¿Puedo crear un texture pack en el móvil?',
      a: [p('Sí. Texture Pack Maker funciona en el navegador en Android, iPhone y iPad, igual que en ordenadores y Chromebooks. En Bedrock, abre el ', code('.mcpack'), ' exportado y Minecraft lo importa.')],
    },
    {
      id: 'time',
      q: '¿Cuánto se tarda en crear un texture pack?',
      a: [p('Unos minutos para un pack pequeño que cambia unos pocos bloques, o para un efecto para todo el pack como Dark Mode. Un pack completo pintado a mano con cientos de texturas puede llevar semanas; puedes exportarlo y probarlo en cualquier momento.')],
    },
    {
      id: 'hd',
      q: '¿Qué resolución debería tener mi texture pack?',
      a: [p('16× es como el juego vanilla y lo más rápido de pintar. 32× y 64× dejan sitio para más detalle; 128× o más son para packs realistas y necesitan un ordenador más potente. Usa una sola resolución en todo el pack.')],
    },
  ],
  ctaLabel: 'Abrir Texture Pack Maker',
};

const notWorking: GuideText = {
  image: SHOTS.packSettings,
  intro: [
    p(
      'La mayoría de los problemas con texture packs vienen de tres cosas: falta el archivo de descripción del pack (',
      code('pack.mcmeta'),
      ' en Java, ',
      code('manifest.json'),
      ' en Bedrock) o está en otro sitio, el pack se hizo para otra versión del juego, o una textura no está exactamente en la ruta que busca Minecraft. Busca abajo lo que ves y aplica la solución, o consulta el ',
      anchor('error-messages', 'mensaje de error exacto'),
      '.',
    ),
    toolCallout('Deja que Pack Doctor encuentre el problema', ['Suelta el pack en ', link('/pack-doctor', 'Pack Doctor'), ': revisa cada archivo con las reglas de la versión en la que juegas, explica cada problema que encuentra, arregla los seguros con un clic y te da el pack arreglado.'], { to: '/pack-doctor', label: 'Revisar mi pack', icon: 'potion' }),
  ],
  quick: {
    title: 'Revisa esto primero',
    items: [
      ['Java: al abrir el zip se ven directamente ', code('pack.mcmeta'), ' y ', code('assets'), ', no una carpeta.'],
      'El pack se hizo para la versión a la que juegas (o su rango de compatibilidad la incluye).',
      'El pack está en la lista de seleccionados (Java) o de activos (Bedrock), por encima de packs que cambian las mismas texturas.',
      'Los nombres de archivo y las carpetas coinciden exactamente con los originales, en minúsculas en Java.',
    ],
  },
  sections: [
    {
      id: 'not-listed',
      title: 'El pack no sale en la lista',
      body: [
        p('Java solo muestra un pack cuando encuentra un ', code('pack.mcmeta'), ' válido en la raíz del zip o de la carpeta.'),
        ul([
          [strong('Carpeta dentro de otra: '), 'si comprimes la propia carpeta del pack, todo queda un nivel más abajo (', code('MyPack.zip/MyPack/pack.mcmeta'), '). Comprime el contenido de la carpeta.'],
          [strong('pack.mcmeta roto: '), `una coma o unas comillas que faltan lo convierten en JSON no válido. En Java ${LATEST}, un pack sin descripción tampoco aparece.`],
          [strong('Carpeta equivocada: '), 'el zip tiene que estar en ', code('resourcepacks'), ', no en ', code('shaderpacks'), ' ni en ', code('mods'), '. Usa ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ' para abrir la correcta.'],
          [strong('Descarga a medias o bloqueada: '), 'a veces los navegadores guardan un archivo descargado a medias como ', code('.crdownload'), ' o ', code('.part'), '. Descarga el pack otra vez.'],
        ]),
      ],
    },
    {
      id: 'version',
      title: '«Diseñado para una versión de Minecraft anterior / posterior»',
      body: [
        p(
          'Java compara el pack format de ',
          code('pack.mcmeta'),
          ' con el suyo (',
          LATEST,
          ' usa ',
          strong(F(LATEST)),
          '). Un pack que solo cambia texturas suele funcionar igual si pulsas ',
          strong('Sí'),
          ', pero las texturas que faltan o cambiaron de nombre pueden verse mal. La solución limpia es exportar el pack de nuevo para tu versión, o darle un rango de compatibilidad que la incluya. Para un pack antiguo que no hiciste tú, el ',
          link('/texture-pack-converter', 'convertidor de texture packs'),
          ' renombra sus texturas para tu versión y escribe un pack.mcmeta nuevo.',
        ),
        p(
          'Desde la 1.21.9, un pack que solo tiene un número ',
          code('pack_format'),
          ', o campos que rompen las reglas nuevas, puede aparecer como ',
          el('em', null, 'roto o incompatible'),
          '. Los packs nuevos usan ',
          code('min_format'),
          ' y ',
          code('max_format'),
          '. ',
          link('/guides/minecraft-pack-format-versions', 'El pack format de cada versión'),
          '.',
        ),
        figure(SHOTS.packSettings),
      ],
    },
    {
      id: 'purple',
      title: 'Bloques morados y negros',
      body: [
        p(
          'El tablero morado y negro es la «textura que falta». Un modelo pide una imagen que no existe en esa ruta: el archivo se renombró, está en otra carpeta o el pack usa nombres de carpeta de otra versión. Por ejemplo, las versiones anteriores a la 1.13 usan ',
          code('textures/blocks'),
          ' y ',
          code('textures/items'),
          ', mientras que la 1.13 y posteriores usan ',
          code('textures/block'),
          ' y ',
          code('textures/item'),
          '.',
        ),
        p('Si añadiste modelos propios, revisa cada ruta de textura dentro de ellos. Los packs hechos con Texture Pack Maker usan las rutas exactas de la versión que elegiste.'),
      ],
    },
    {
      id: 'some-textures',
      title: 'Solo cambiaron algunas texturas',
      body: [
        ul([
          [strong('El nombre o la ruta difieren en una letra: '), 'el archivo debe tener exactamente el mismo nombre y la misma carpeta que el original. Java ignora las rutas con mayúsculas o espacios.'],
          [strong('Gana otro pack: '), 'los packs de más arriba en la lista reemplazan las mismas texturas. Mueve el tuyo arriba del todo, o junta los packs en uno con ', link('/merge-texture-packs', 'Combinar texture packs'), ', en el orden que quieras.'],
          [strong('Archivo equivocado para ese bloque: '), 'algunos bloques usan varias imágenes (el frente, el lado y la parte de arriba del horno; la parte de arriba, el lado y la capa lateral del bloque de hierba). Edítalas todas, o usa la vista previa 3D para ver qué imagen va en cada sitio.'],
          [strong('Tipo de imagen equivocado en Bedrock: '), 'algunas texturas vanilla de Bedrock son archivos ', code('.tga'), '. Conserva el mismo nombre y tipo de archivo que el original para que el tuyo lo reemplace.'],
        ]),
      ],
    },
    {
      id: 'grey',
      title: 'La hierba y las hojas se ven grises',
      body: [
        p(
          'En el archivo de imagen es normal. La hierba, las hojas, las enredaderas, el agua y algunas texturas más se guardan en gris y el juego las colorea según el bioma, así que píntalas en grises claros y revísalas en el juego. Si las pintas de verde, se verán mucho más oscuras o con colores raros cuando el juego las tiña.',
        ),
      ],
    },
    {
      id: 'animation',
      title: 'Una textura animada se ve como una tira larga',
      body: [
        p(
          'Las texturas animadas son una imagen alta con los fotogramas apilados uno sobre otro, más un archivo ',
          code('.png.mcmeta'),
          ' con el mismo nombre (por ejemplo ',
          code('sea_lantern.png.mcmeta'),
          '). Sin ese archivo, Java aplasta toda la tira en un bloque. Bedrock enumera las texturas animadas en ',
          code('textures/flipbook_textures.json'),
          '. Texture Pack Maker escribe estos archivos cuando editas fotogramas de animación.',
        ),
      ],
    },
    {
      id: 'all-off',
      title: 'Se desactivaron todos mis paquetes de recursos (Java)',
      body: [
        p(
          'Cuando un paquete de recursos contiene un shader que no compila, Java desactiva todos los packs y vuelve a los valores por defecto. Pasa con shader packs vanilla hechos para otra versión, porque Mojang cambia a menudo esos archivos de shaders. Quita el pack o expórtalo de nuevo para tu versión exacta; cada shader que escribe el ',
          link('/shaders', 'Shader Maker'),
          ' se comprueba antes al compilar.',
        ),
      ],
    },
    {
      id: 'bedrock-import',
      title: 'Bedrock: la importación falló',
      body: [
        ul([
          [strong('Error al importar: '), 'falta ', code('manifest.json'), ', no es válido o no está en la raíz del archivo. Exporta el pack de nuevo y abre el archivo nuevo.'],
          [strong('Pack duplicado: '), 'ya hay instalado un pack con los mismos ID y el mismo número de versión. Sube la versión (Texture Pack Maker lo hace en cada exportación) o borra la copia antigua en ', uiPath('Ajustes', 'Almacenamiento'), '.'],
          [strong('Tipo de archivo equivocado: '), 'un ', code('.zip'), ' de Java renombrado a ', code('.mcpack'), ' no funciona; Bedrock necesita sus propios archivos y carpetas. Conviértelo con el ', link('/texture-pack-converter', 'convertidor de texture packs'), '.'],
          [strong('Consola: '), 'Xbox, PlayStation y Switch no pueden importar archivos. Entra en un mundo, Realm o servidor que lleve el pack.'],
        ]),
      ],
    },
    {
      id: 'bedrock-nothing',
      title: 'Bedrock: importado, pero no cambia nada',
      body: [
        ul([
          ['Actívalo: ', uiPath('Ajustes', 'Recursos globales', 'Mis packs'), ', selecciona el pack y pulsa ', strong('Activar'), '. Para un solo mundo, usa ', uiPath('Editar mundo', 'Paquetes de recursos'), '.'],
          'Ponlo por encima de otros packs activos que cambien las mismas texturas.',
          ['Si el pack necesita un juego más nuevo que el tuyo, su ', code('min_engine_version'), ' es demasiado alta: actualiza Minecraft o exporta con un mínimo más bajo.'],
          'Los packs hechos para los gráficos clásicos pueden verse distintos, o desactivarse, con Visuales vibrantes. Prueba a cambiar el modo de gráficos.',
        ]),
      ],
    },
    {
      id: 'shaders',
      title: 'Un shader pack no aparece',
      body: [
        ul([
          ['Los shader packs de Iris y OptiFine van en la carpeta ', code('shaderpacks'), ', que se abre desde ', uiPath(OPTIONS, VIDEO, 'Shader Packs...'), ', no en ', code('resourcepacks'), '.'],
          ['Iris necesita OpenGL. En Java 26.2 y posteriores, pon ', strong('API de gráficos'), ' en ', strong('Por defecto'), ' u ', strong('OpenGL'), ' si Iris dice que no puede funcionar con Vulkan.'],
          ['Los shader packs vanilla (sin mods) son paquetes de recursos y solo funcionan en la versión para la que se hicieron. ', link('/guides/make-shaders-without-mods', 'Shaders sin mods'), '.'],
        ]),
      ],
    },
    {
      id: 'error-messages',
      title: 'Mensajes de error, palabra por palabra',
      body: [
        p(
          'Estos son los mensajes que muestra Minecraft cuando un paquete de recursos tiene un problema, copiados de los archivos de idioma del propio juego en español de España (Java 26.3, Bedrock 1.26.50). Donde el juego pone un nombre o un número, aquí ves «…». Busca en la página (Ctrl + F) unas palabras de lo que dice tu juego.',
        ),
        h3('Java Edition'),
        gameMessage(
          ['Incompatible', '(Diseñado para una versión de Minecraft anterior)'],
          'Sale en rojo al pasar el ratón por el pack en la lista de paquetes de recursos: su pack format es más antiguo que el de tu juego (en inglés, ',
          el('span', { lang: 'en' }, '“Made for an older version of Minecraft”'),
          '). Un pack de una versión posterior dice «(Diseñado para una versión de Minecraft posterior)» («(Diseñado para una versión de Minecraft más reciente)» en español de México), y desde la 1.21.9 un pack cuyas versiones el juego no sabe leer dice «(Roto o incompatible)». ',
          strong('Solución: '),
          'exporta el pack de nuevo para tu versión o actualiza un pack antiguo con el ',
          link('/texture-pack-converter', 'convertidor de texture packs'),
          '. Más en ',
          anchor('version', '«Diseñado para una versión de Minecraft anterior / posterior»'),
          '.',
        ),
        gameMessage(
          ['¿Seguro que quieres cargar este paquete?', 'Este paquete está diseñado para una versión de Minecraft más antigua y puede que ya no funcione correctamente.'],
          'Aparece al mover un pack así a ',
          strong('Seleccionados'),
          '. En español de México dice «¿Quieres cargar este paquete?» y «Este paquete está diseñado para una versión de Minecraft anterior y puede que no funcione correctamente.». Para un pack más nuevo, la segunda línea es «Este paquete está diseñado para una versión de Minecraft más reciente y puede que ya no funcione correctamente.»; para uno roto, «Este paquete está roto o diseñado para una versión desconocida de Minecraft y puede que no funcione correctamente.». ',
          strong('Sí'),
          ' lo carga igualmente; un pack que solo cambia texturas suele funcionar. ',
          strong('Solución: '),
          link('/pack-doctor', 'Pack Doctor'),
          ' reescribe el ',
          code('pack.mcmeta'),
          ' para tu versión (',
          link('/guides/minecraft-pack-format-versions', 'el pack format de cada versión'),
          ').',
        ),
        gameMessage(
          ['Entradas que no son paquete', 'Las siguientes entradas no eran paquetes válidos y no se han copiado:', '…'],
          'Después de arrastrar archivos a la pantalla de paquetes de recursos (1.20.2 y posteriores): Minecraft no encontró ',
          code('pack.mcmeta'),
          ' en la raíz de esos zips o carpetas. También pasa con los shader packs y con los archivos ',
          code('.mcpack'),
          ' de Bedrock. ',
          strong('Solución: '),
          'mira ',
          anchor('not-listed', 'El pack no sale en la lista'),
          '; el ',
          link('/texture-pack-converter', 'convertidor de texture packs'),
          ' convierte un pack de Bedrock en uno de Java.',
        ),
        gameMessage(
          ['Error al recargar recursos', 'Se ha detectado un error en el paquete de recursos'],
          'Un aviso en la esquina («Error al recargar el recurso» en español de México): un pack falló al cargar o, con la segunda línea (1.21.2 y posteriores), mientras jugabas, a menudo por un shader de un shader pack vanilla. Minecraft desactivó todos los paquetes de recursos y volvió al aspecto por defecto. ',
          strong('Solución: '),
          'mira ',
          anchor('all-off', 'Se desactivaron todos mis paquetes de recursos'),
          '. ',
          code('logs/latest.log'),
          ' dice qué archivo falló, y ',
          link('/pack-doctor', 'Pack Doctor'),
          ' encuentra JSON e imágenes rotos.',
        ),
        gameMessage(
          ['No se han podido descargar … de … paquetes'],
          'Al entrar en un servidor que envía un paquete de recursos (1.20.3 y posteriores; en español de México, «Error al descargar … de … paquete(s)»): la descarga no funcionó. ',
          strong('Solución: '),
          'vuelve a entrar. Si el servidor es tuyo, el enlace de ',
          code('server.properties'),
          ' tiene que descargar el zip directamente (no una página web), el zip debe pesar menos de 250 MB y ',
          code('resource-pack-sha1'),
          ' tiene que coincidir con el archivo o quedarse vacío.',
        ),
        h3('Bedrock Edition: errores de importación y del manifiesto del pack'),
        p(
          'Los problemas de importación salen arriba en la pantalla. Los mensajes sobre ',
          code('manifest.json'),
          ' se escriben en el registro de contenido: abre ',
          uiPath('Ajustes', 'Creador'),
          ' y elige ',
          strong('Historial de registro de contenido'),
          '.',
        ),
        gameMessage(
          ["Error al importar '…'", 'Pack duplicado detectado'],
          'Ya hay instalado un pack con el mismo UUID y la misma versión, normalmente una copia antigua del mismo pack. ',
          strong('Solución: '),
          'sube la versión en ',
          code('manifest.json'),
          ' (Texture Pack Maker lo hace en cada exportación) o borra la copia antigua en ',
          uiPath('Ajustes', 'Almacenamiento'),
          ' y vuelve a importarlo.',
        ),
        gameMessage(
          ["Error al importar '…'", 'Ver el registro de salida para obtener más detalles'],
          'Bedrock no pudo leer el archivo como un pack. La segunda línea también puede ser «No es un archivo ZIP válido.»: el archivo no es un zip o la descarga se cortó. ',
          strong('Solución: '),
          'mira ',
          anchor('bedrock-import', 'Bedrock: la importación falló'),
          ' y revisa el archivo con ',
          link('/pack-doctor', 'Pack Doctor'),
          '.',
        ),
        gameMessage(
          ['No se puede encontrar manifiesto en el pack.'],
          'No hay ',
          code('manifest.json'),
          ' en la raíz del pack: está una carpeta más abajo, o es un pack de Java (esos llevan ',
          code('pack.mcmeta'),
          '). ',
          strong('Solución: '),
          'comprime el contenido de la carpeta del pack, no la carpeta. Convierte un pack de Java en uno de Bedrock con el ',
          link('/texture-pack-converter', 'convertidor de texture packs'),
          '.',
        ),
        gameMessage(
          ["El elemento 'pack.name' tiene un valor no válido en el manifiesto del pack. Cambiando de manera predeterminada al pack de recursos."],
          'El juego rellena la parte entre comillas; muchos jugadores ven ',
          code('pack.name'),
          ' (en inglés, ',
          el('span', { lang: 'en' }, "“Provided 'pack.name' element has an invalid value in pack manifest; Defaulting to resource pack.”"),
          '). Bedrock no reconoció el tipo de pack en ',
          code('manifest.json'),
          ' (el ',
          code('"type"'),
          ' dentro de ',
          code('"modules"'),
          '), así que lo carga como paquete de recursos. ',
          strong('Solución: '),
          'el tipo del módulo de un paquete de recursos tiene que ser exactamente ',
          code('"resources"'),
          ' (el de un pack de comportamiento, ',
          code('"data"'),
          '; el de un paquete de skins, ',
          code('"skin_pack"'),
          '). ',
          link('/pack-doctor', 'Pack Doctor'),
          ' lo revisa.',
        ),
        gameMessage(
          ['No se puede analizar el manifiesto del pack con pila: …'],
          code('manifest.json'),
          ' no es JSON válido: falta una coma o unas comillas, sobra una coma después del último elemento o hay un corchete de más. ',
          strong('Solución: '),
          link('/pack-doctor', 'Pack Doctor'),
          ' muestra la línea del error y puede escribir un manifiesto que funcione.',
        ),
        gameMessage(
          ["El elemento '…' de UUID proporcionado ya existe en el manifiesto del pack."],
          'En español de México: «El elemento con UUID “…” proporcionado ya existe en el manifiesto del pack.». Dos UUID chocan: la cabecera y un módulo comparten uno, u otro pack instalado ya lo usa. Cada pack necesita UUID propios. ',
          strong('Solución: '),
          link('/pack-doctor', 'Pack Doctor'),
          ' le da UUID nuevos; borra las copias antiguas en ',
          uiPath('Ajustes', 'Almacenamiento'),
          '.',
        ),
        gameMessage(
          ['Faltan requerimientos', 'A este pack le faltan uno o más packs necesarios de los que depende. ¿Quieres aplicarlo de todos modos?'],
          '(«Faltan requisitos» en español de México.) Sale al activar un pack cuyo ',
          code('manifest.json'),
          ' pide en ',
          code('"dependencies"'),
          " otros packs que no están instalados, normalmente la otra mitad de un complemento. El registro de contenido los nombra: «Falta elemento necesario con ID '…' y versión '…'.» ",
          strong('Solución: '),
          'importa también el pack de comportamiento o de recursos que lo acompaña. Un texture pack solo no necesita dependencias.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'why-red',
      q: '¿Por qué mi texture pack sale en rojo en la lista de paquetes de recursos?',
      a: [p('El rojo significa que el formato del pack no coincide con tu versión del juego. Puede funcionar igual; expórtalo de nuevo para tu versión para ir sobre seguro.')],
    },
    {
      id: 'reload',
      q: '¿Tengo que reiniciar Minecraft después de cambiar un pack?',
      a: [p('No. En Java pulsa F3 + T para recargar los paquetes de recursos, o desactiva y vuelve a activar el pack. En Bedrock, sal del mundo y vuelve a entrar.')],
    },
    {
      id: 'server',
      q: '¿Por qué un servidor cambia mis texturas?',
      a: [p('Los servidores pueden enviar su propio paquete de recursos, que queda por encima del tuyo. Puedes rechazarlo en los ajustes del servidor en la pantalla de multijugador, aunque algunos servidores lo exigen.')],
    },
    {
      id: 'pack-name-error',
      q: "¿Qué significa «El elemento 'pack.name' tiene un valor no válido en el manifiesto del pack»?",
      a: [
        p(
          'Bedrock no reconoció el tipo de pack en ',
          code('manifest.json'),
          ' y lo carga como paquete de recursos («Cambiando de manera predeterminada al pack de recursos»). En un texture pack, pon el ',
          code('"type"'),
          ' del módulo en ',
          code('"resources"'),
          '; ',
          link('/pack-doctor', 'Pack Doctor'),
          ' revisa el manifiesto.',
        ),
      ],
    },
  ],
  ctaLabel: 'Arreglar mi pack con Pack Doctor',
};

const install: GuideText = {
  intro: [
    p(
      'En ',
      strong('Java'),
      ', pon el ',
      code('.zip'),
      ' del pack en la carpeta ',
      code('resourcepacks'),
      ' y actívalo en Opciones › Paquetes de recursos. En ',
      strong('Bedrock'),
      ', abre el archivo ',
      code('.mcpack'),
      ' y Minecraft lo importa; luego actívalo en Ajustes › Recursos globales. Los shader packs para Java necesitan Iris u OptiFine.',
    ),
  ],
  quick: {
    title: 'Respuesta rápida',
    items: [
      ['Java: ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', suelta el ', code('.zip'), ' dentro, mueve el pack a Seleccionados y haz clic en Hecho.'],
      ['Bedrock: abre el archivo ', code('.mcpack'), ' y actívalo en ', uiPath('Ajustes', 'Recursos globales'), '.'],
      ['Shaders (Java): instala Iris u OptiFine y pon el zip del shader en la carpeta ', code('shaderpacks'), '.'],
    ],
  },
  howto: { name: 'Cómo instalar un paquete de recursos en Minecraft Java Edition', steps: INSTALL_JAVA_STEPS },
  sections: [
    {
      id: 'java',
      title: 'Instalar un paquete de recursos en Java',
      body: [steps(INSTALL_JAVA_STEPS), h3('¿Dónde está la carpeta resourcepacks?'), folderTable('resourcepacks', FOLDER)],
    },
    {
      id: 'order',
      title: 'Usar más de un pack',
      body: [
        p(
          'Puedes activar todos los packs que quieras. Cuando dos packs cambian la misma textura, gana el que está más arriba en la lista de ',
          strong('Seleccionados'),
          ' (Java) o de activos (Bedrock), y todo lo que no cambia pasa a los packs de debajo. Una configuración típica es un pack pequeño con tus propios retoques arriba y un pack completo debajo.',
        ),
        p('Para convertir esa pila en un solo pack, para compartirlo o para un servidor que envía un único paquete de recursos, usa ', link('/merge-texture-packs', 'Combinar texture packs'), ': sigue la misma regla, así que gana el pack de arriba de su lista.'),
        p('Los launchers de terceros como Lunar Client y Badlion Client usan por defecto la misma carpeta ', code('resourcepacks'), ' dentro de ', code('.minecraft'), ' y tienen su propio menú de paquetes de recursos para activarlos.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Instalar un .mcpack en Bedrock',
      body: [
        tabbed(
          'install-bedrock',
          [
            {
              value: 'windows',
              label: 'Windows',
              icon: 'monitor',
              content: [
                steps([
                  ['Haz doble clic en el ', code('.mcpack'), '. Minecraft se abre y muestra ', el('em', null, 'Importación iniciada...'), ' y después que se importó con éxito.'],
                  ['Ve a ', uiPath('Ajustes', 'Recursos globales', 'Mis packs'), ', selecciona el pack y pulsa ', strong('Activar'), '.'],
                ]),
              ],
            },
            {
              value: 'mobile',
              label: 'Android e iOS',
              icon: 'smartphone',
              content: [
                steps([
                  ['Descarga el ', code('.mcpack'), ' en el móvil o la tablet.'],
                  [strong('Android: '), 'ábrelo desde Descargas o la app de archivos y elige Minecraft. ', strong('iPhone / iPad: '), 'tócalo en la app Archivos y luego ', uiPath('Compartir', 'Minecraft'), '.'],
                  ['Actívalo en ', uiPath('Ajustes', 'Recursos globales'), '.'],
                ]),
              ],
            },
            {
              value: 'console',
              label: 'Consolas',
              icon: 'gamepad',
              content: [p('Xbox, PlayStation y Switch no pueden importar archivos. Añade el pack a un mundo en un PC o un móvil y entra en ese mundo, o juega en un Realm o servidor que lo incluya.')],
            },
          ],
          UI_ES.platform,
        ),
        callout('tip', '¿Solo un mundo?', 'Abre ', uiPath('Editar mundo', 'Paquetes de recursos'), ' y activa el pack ahí en vez de en Recursos globales.'),
      ],
    },
    {
      id: 'shaders',
      title: 'Instalar un shader pack',
      body: [
        ul([
          [strong('Iris (Java):'), ' instala Iris con el instalador de ', ext('https://www.irisshaders.dev/', 'irisshaders.dev'), ', juega una vez con el perfil de Iris y luego abre ', uiPath(OPTIONS, VIDEO, 'Shader Packs...'), ', haz clic en ', strong('Abrir carpeta de Shader Packs...'), ' y suelta el zip dentro.'],
          [strong('OptiFine (Java):'), ' ', uiPath(OPTIONS, VIDEO, 'Shaders...'), ' y luego ', strong('Carpeta de shaders'), '.'],
          [strong('Shaders vanilla (Java, sin mods):'), ' son paquetes de recursos. Instálalos en la carpeta ', code('resourcepacks'), ' como cualquier otro pack.'],
          [strong('Visuales vibrantes (Bedrock):'), ' abre el ', code('.mcpack'), ', actívalo y luego pon ', uiPath('Ajustes', 'Vídeo', 'Modo de gráficos'), ' en Visuales vibrantes.'],
        ]),
        folderTable('shaderpacks', FOLDER),
      ],
    },
    {
      id: 'skins',
      title: 'Instalar una skin',
      body: [
        ul([
          [strong('Java:'), ' Minecraft Launcher › Aspectos › Nuevo aspecto, elige Clásico o Delgado, busca el PNG y haz clic en Guardar y usar. O súbela en tu perfil de minecraft.net.'],
          [strong('Bedrock:'), ' abre un pack de skins ', code('.mcpack'), ' y elige la skin en Vestidor › Aspectos clásicos, o importa ahí un solo PNG.'],
        ]),
        p('Más detalles en ', link('/guides/make-a-skin', 'Cómo hacer tu propia skin de Minecraft'), '.'),
      ],
    },
    {
      id: 'troubleshooting',
      title: '¿No funciona el pack?',
      body: [
        p('Abajo están los problemas más comunes. ', link('/guides/texture-pack-not-working', 'Todas las soluciones, con explicaciones'), '.'),
        table(
          ['Lo que ves', 'Por qué', 'Solución'],
          [
            ['«Diseñado para una versión de Minecraft anterior / posterior»', 'El pack format de pack.mcmeta no es el de tu juego.', 'Exporta de nuevo para tu versión o amplía el rango de compatibilidad. Los packs que solo cambian texturas suelen funcionar si pulsas Sí.'],
            ['«Roto o incompatible» (Java 1.21.9+)', 'pack.mcmeta solo tiene pack_format, o sus campos rompen las reglas.', 'Vuelve a exportar desde Texture Pack Maker, que escribe min_format y max_format.'],
            ['El pack no aparece en la lista', 'Falta pack.mcmeta, no está en la raíz del zip, no es JSON válido o no tiene descripción.', 'Asegúrate de que al abrir el zip se ven directamente pack.mcmeta y assets, no una carpeta.'],
            ['Bedrock dice que la importación falló', 'Falta manifest.json, no está en la raíz del archivo o no es válido.', 'Exporta de nuevo como .mcpack y abre el archivo nuevo.'],
            ['El pack de Bedrock no cambia nada', 'Otro pack por encima reemplaza las mismas texturas.', 'Mueve tu pack arriba del todo en la lista de activos.'],
          ],
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'unzip',
      q: '¿Tengo que descomprimir un paquete de recursos?',
      a: [p('No. Java carga los packs comprimidos directamente. Una carpeta descomprimida también funciona si pack.mcmeta está justo dentro, pero dejar el zip es más sencillo.')],
    },
    {
      id: 'order',
      q: '¿Qué pack gana cuando dos cambian la misma textura?',
      a: [p('El que está más arriba en la lista de seleccionados (Java) o de activos (Bedrock). ', link('/merge-texture-packs', 'Combinar texture packs'), ' usa el mismo orden para juntar varios packs en uno.')],
    },
    {
      id: 'realms',
      q: '¿Los jugadores de consola pueden usar packs personalizados?',
      a: [p('No importando archivos. Pueden entrar en un mundo, Realm o servidor que lleve el pack.')],
    },
  ],
  ctaLabel: 'Guía de instalación completa para cada plataforma',
};

const packFormats: GuideText = {
  maker: {
    title: 'Generador de pack.mcmeta',
    lead: 'Elige las versiones de Java para las que es tu pack y copia el archivo. Sigue las mismas reglas que la exportación del Texture Pack Maker.',
    worksOn: 'Funciona en',
    one: 'Una versión',
    range: 'Un rango de versiones',
    version: 'Versión de Minecraft',
    from: 'Versión más antigua',
    to: 'Versión más nueva',
    description: 'Descripción del pack',
    defaultDescription: 'Mi paquete de recursos',
    copy: 'Copiar',
    copied: 'Copiado',
    copyFailed: 'Pulsa Ctrl+C (o ⌘C) para copiar el texto seleccionado',
    download: 'Descargar',
    format: (f) => `Formato del pack: ${f}`,
    formats: (r) => `Formatos del pack: ${r}`,
    notes: {
      new: 'Desde la 1.21.9, Minecraft lee `min_format` y `max_format`. Un número solo en `max_format` cubre todas sus versiones menores.',
      all: 'El rango cruza la 1.21.9, así que el archivo lleva todos los campos: `min_format` y `max_format` para la 1.21.9 y posteriores, `supported_formats` para 1.20.2 – 1.21.8 y `pack_format` para las versiones anteriores.',
      supported: '`pack_format` es el número que comparan las versiones antiguas, y `supported_formats` le dice a 1.20.2 – 1.21.8 todos los formatos con los que funciona el pack.',
      single: 'Minecraft compara `pack_format` con su propio número. Otras versiones muestran un aviso de versión, pero puedes activar el pack igualmente.',
      older: 'Las versiones anteriores a la 1.20.2 solo leen `pack_format`, así que algunas versiones de este rango muestran un aviso de versión. Un pack que solo cambia texturas funciona igual si lo activas.',
    },
  },
  intro: [
    p(
      'Cada paquete de recursos de Java Edition indica un ',
      strong('pack format'),
      ' en su archivo ',
      code('pack.mcmeta'),
      ', y Minecraft lo compara con el suyo para decidir si el pack encaja. ',
      strong(`Minecraft Java ${LATEST} usa el formato de paquete de recursos ${F(LATEST)}.`),
      ' Los paquetes de recursos llegaron en la 1.6.1; las versiones anteriores usaban texture packs, que funcionan de otra manera.',
    ),
  ],
  quick: {
    title: `Respuesta rápida: Minecraft ${LATEST}`,
    items: [
      ['Formato de paquete de recursos: ', strong(F(LATEST)), '.'],
      ['En ', code('pack.mcmeta'), ' escribe ', code(`"min_format": ${minFormat(LATEST)}`), ' y ', code(`"max_format": ${maxFormat(LATEST)}`), ' (desde la 1.21.9 el formato se divide en un número principal y uno secundario).'],
      ['Un pack que también sea para versiones anteriores necesita además ', code('pack_format'), ' y ', code('supported_formats'), '. La tabla de abajo enumera todas las versiones.'],
    ],
  },
  sections: [
    {
      id: 'table',
      title: 'Formato de paquete de recursos de cada versión de Java',
      body: [
        p('Todas las versiones completas de 1.6.1 a ', LATEST, '. Las snapshots, pre-releases y release candidates tienen sus propios números.'),
        table(
          ['Pack format', 'Versiones de Minecraft Java'],
          formatGroups()
            .reverse()
            .map((g) => [g.format, g.versions.join(', ')]),
          'guide-table formats-table',
        ),
        p(
          'Desde el ciclo de la 1.21.9, un formato también puede tener un número secundario: ',
          F(MINOR_EXAMPLE),
          ` (${MINOR_EXAMPLE}) significa principal ${formatParts(MINOR_EXAMPLE).major}, secundario ${formatParts(MINOR_EXAMPLE).minor}. Mojang sube el número secundario con añadidos que no rompen los packs anteriores. Si el número secundario es 0, no se escribe, como en el ${F(LATEST)} de la ${LATEST}.`,
        ),
      ],
    },
    {
      id: 'eras',
      title: 'Cómo ha cambiado pack.mcmeta',
      body: [
        table(
          ['Versiones del juego', 'Campos que lee el juego'],
          [
            ['1.6.1 – 1.8.7', [code('pack_format'), ' y ', code('description'), '. No hay ninguna comprobación de versión, así que carga cualquier número.']],
            ['1.8.8 – 1.20.1', ['Solo ', code('pack_format'), '. El pack se considera compatible si coincide con el número del juego; si no, Minecraft avisa pero deja usarlo.']],
            ['1.20.2 – 1.21.8', [code('pack_format'), ' (obligatorio) más un rango opcional ', code('supported_formats'), ' como ', code('[15, 64]'), '.']],
            [`1.21.9 – ${LATEST}`, [code('min_format'), ' y ', code('max_format'), ' (obligatorios juntos). Un pack cuyo rango llega hasta el formato 64 o menos también tiene que llevar ', code('pack_format'), ' y ', code('supported_formats'), '; un pack solo para 1.21.9+ no debe usar ', code('supported_formats'), '.']],
          ],
        ),
      ],
    },
    {
      id: 'examples',
      title: 'Ejemplos',
      body: [
        h3(`Solo Java ${LATEST}`),
        pre(mcmetaFor(LATEST, `Mi pack para Minecraft ${LATEST}`)),
        p('Un número solo en ', code('max_format'), ` significa «cualquier versión secundaria», así que ${maxFormat(LATEST)} cubre también cualquier ${maxFormat(LATEST)}.x. En un formato con número secundario esto importa: ${maxFormat(MINOR_EXAMPLE)} cubre el ${F(MINOR_EXAMPLE)} de la ${MINOR_EXAMPLE}, pero escribir `, code(`[${maxFormat(MINOR_EXAMPLE)}, 0]`), ` ahí haría que el pack fuera demasiado antiguo para la ${MINOR_EXAMPLE}.`),
        h3(`De 1.20.1 a ${LATEST}`),
        pre(mcmetaRange('1.20.1', LATEST, `Mi pack para Minecraft 1.20.1 - ${LATEST}`)),
        p('La 1.20.1 lee ', code('pack_format'), ', de la 1.20.2 a la 1.21.8 leen ', code('supported_formats'), ' y la 1.21.9 y posteriores leen ', code('min_format'), ' y ', code('max_format'), '.'),
        h3('Solo 1.20.1 (y 1.20)'),
        pre(mcmetaLegacy('1.20.1', 'Mi pack para Minecraft 1.20.1')),
        callout('tip', 'Deja que lo haga la herramienta', 'En Texture Pack Maker, elige tu versión y, si quieres, un rango de compatibilidad en la pestaña Pack. La exportación lleva exactamente los campos que necesita cada versión.'),
      ],
    },
    {
      id: 'bedrock',
      title: '¿Y Bedrock?',
      body: [
        p(
          'Los packs de Bedrock no tienen número de pack format. Su ',
          code('manifest.json'),
          ' usa ',
          code('"format_version": 2'),
          ' y una ',
          code('min_engine_version'),
          ' como ',
          code(MIN_ENGINE),
          '. Los números de versión de Bedrock ahora siguen el año (la 26.0 salió en febrero de 2026), pero los manifiestos mantienen el estilo antiguo, así que la 26.50 se escribe ',
          code('[1, 26, 50]'),
          '.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'latest',
      q: `¿Cuál es el formato de paquete de recursos de Minecraft ${LATEST}?`,
      a: [p(`${F(LATEST)}. Escribe "min_format": ${minFormat(LATEST)} y "max_format": ${maxFormat(LATEST)} en pack.mcmeta para un pack solo de ${LATEST}.`)],
    },
    {
      id: '1211',
      q: '¿Qué pack format usan la 1.21.1 y la 1.20.1?',
      a: [p(`La 1.21 y la 1.21.1 usan ${F('1.21.1')}; la 1.20 y la 1.20.1 usan ${F('1.20.1')}. La 1.8.9 y las versiones 1.x anteriores desde la 1.6.1 usan ${F('1.8.9')}.`)],
    },
    {
      id: 'broken',
      q: '¿Por qué mi pack dice «Roto o incompatible»?',
      a: [p('En la 1.21.9 y posteriores, un pack con solo un pack_format alto (más de 64) y sin min_format / max_format no pasa la comprobación. Se puede activar igual, pero es mejor añadir los dos campos.')],
    },
  ],
  ctaLabel: 'Crear un pack con el formato correcto',
};

const makeASkin: GuideText = {
  image: SHOTS.skin2d,
  intro: [
    p(
      'Una skin de Minecraft es una imagen PNG de 64×64 píxeles que envuelve el modelo del jugador; Bedrock también acepta skins HD de 128×128 píxeles. Puedes hacer una gratis en el navegador: elige brazos clásicos o delgados, pinta sobre la plantilla plana o directamente sobre el modelo 3D, añade una segunda capa para el pelo y la ropa y póntela en Java o Bedrock. Esta guía recorre cada paso con el ',
      link('/skins', 'Skin Maker'),
      ', explica cómo funcionan la plantilla y sus dos capas y muestra cómo instalar la skin en cada edición.',
    ),
  ],
  quick: {
    title: 'Resumen rápido',
    items: [
      ['Abre el ', link('/skins', 'Skin Maker'), ' y elige brazos clásicos o delgados y una skin de partida.'],
      'Pinta la capa base y añade pelo, un sombrero o una chaqueta en la capa exterior, mirando la vista previa 3D.',
      ['Exporta un ', code('.png'), ': Java lo usa en el Minecraft Launcher y Bedrock en el Vestidor.'],
      ['¿Varias skins para Bedrock? Júntalas con el ', link('/skin-pack-maker', 'creador de packs de skins'), '.'],
    ],
  },
  howto: { name: 'Cómo hacer una skin de Minecraft online', steps: SKIN_STEPS },
  sections: [
    { id: 'steps', title: 'Paso a paso', body: [steps(SKIN_STEPS), figure(SHOTS.skin2d)] },
    {
      id: 'classic-slim',
      title: '¿Brazos clásicos o delgados?',
      body: [
        p('Los dos modelos de jugador solo se diferencian en los brazos. Los ', strong('clásicos'), ' (Steve) miden 4 píxeles de ancho y los ', strong('delgados'), ' (Alex), 3 píxeles; la cabeza, el cuerpo y las piernas son iguales.'),
        ul([
          'Elige el modelo antes de pintar los brazos: las mangas, los puños y las manos se dibujan para un ancho concreto.',
          ['¿Cambiaste de idea? Cambia ', strong('Brazos'), ' en el editor. Convierte los píxeles de los brazos, quitando o repitiendo la columna junto al cuerpo, para que mangas y manos sigan encajando.'],
          'Elige el mismo modelo al subir la skin, o los brazos se verán estirados o cortados en el juego.',
        ]),
      ],
    },
    {
      id: 'template',
      title: 'Cómo funciona la plantilla de skin',
      body: [
        ul([
          ['La imagen mide ', strong('64×64'), ' píxeles. Java 1.7.10 y anteriores usan el formato antiguo de ', strong('64×32'), ', sin brazo ni pierna izquierdos propios; Bedrock también acepta skins HD de ', strong('128×128'), '.'],
          ['Hay dos capas. La ', strong('capa base'), ' es el cuerpo; la ', strong('capa exterior'), ' (gorro, chaqueta, mangas y perneras) flota justo encima y puede ser transparente.'],
          ['Los brazos ', strong('clásicos'), ' (Steve) miden 4 píxeles de ancho y los ', strong('delgados'), ' (Alex) 3 píxeles. Sube la skin con el mismo modelo con el que la pintaste.'],
          'Las zonas que no se usan de la plantilla deben quedar totalmente transparentes.',
        ]),
        p(
          'Cada parte del cuerpo es una caja desplegada: la plantilla muestra arriba sus caras superior e inferior, y debajo las caras derecha, frontal, izquierda y trasera. La cabeza mide 8×8×8 píxeles, el cuerpo 8×12×4, cada pierna 4×12×4 y cada brazo 4×12×4 (3×12×4 si es delgado). Pasa el cursor por la plantilla en el Skin Maker para ver a qué parte y cara pertenece un píxel, o empieza con la skin ',
          strong('Plantilla'),
          ', con cada parte de un color y cada cara rotulada.',
        ),
      ],
    },
    {
      id: 'paint-3d',
      title: 'Pinta sobre el modelo 3D',
      body: [
        p('La plantilla plana es precisa, pero cuesta ver dónde se juntan sus bordes. En 3D pintas donde miras:'),
        ul([
          ['Cambia la vista principal a ', strong('Modelo 3D'), ' (o pulsa ', el('kbd', null, 'D'), ') y pinta directamente sobre el modelo. Cada píxel cae en su sitio de la plantilla.'],
          ['Oculta una parte con el ojo de la lista ', strong('Partes del cuerpo'), ', o haz clic en ella en la figura pequeña, para llegar a lo que tapa, como la cara interior de los brazos. Con doble clic ves solo esa parte.'],
          ['Bloquea una parte para pintar solo dentro de ella, y activa ', strong('Espejo'), ' para pintar a la vez el brazo o la pierna izquierdos y derechos.'],
          ['Sombrea sobre la marcha: ', strong('Aclarar'), ' y ', strong('Oscurecer'), ' hacen los píxeles más claros u oscuros al pintar encima, y ', strong('Ruido'), ' da textura a la ropa, el pelo y la armadura.'],
          'Pon la vista previa en Andar o Correr para ver cómo queda la skin en movimiento.',
        ]),
        figure(SHOTS.skin3d),
      ],
    },
    {
      id: 'layers',
      title: 'La capa base y la capa exterior',
      body: [
        p('Cada skin tiene dos capas en la misma imagen. La ', strong('capa base'), ' es el propio cuerpo. La ', strong('capa exterior'), ' (sombrero, chaqueta, mangas y perneras) va un poco por encima, así que puede sobresalir: pelo, capuchas, cascos, cuellos, puños y botas.'),
        ul([
          'Pinta todas las caras de la capa base. Solo la capa exterior puede ser transparente; los píxeles vacíos de la base se ven en el juego como agujeros o manchas negras.',
          'Deja transparente la capa exterior allí donde quieras que se vea la base.',
          ['Elige ', strong('Base'), ', ', strong('Exterior'), ' o ', strong('Ambas'), ' encima del lienzo (teclas 1, 2 y 3) para pintar una capa cada vez.'],
          ['Activa ', strong('Capa exterior transparente'), ' para ver la base bajo sombreros y chaquetas en 3D, y usa ', strong('Mostrar'), ' para ocultar una capa en la vista previa.'],
          'En Java, los jugadores pueden desactivar partes de la capa exterior en sus ajustes de skin, así que comprueba que la skin quede bien solo con la base.',
        ]),
      ],
    },
    {
      id: 'hd-skins',
      title: 'Skins HD de 128×128',
      body: [
        p(
          'Una skin HD es la misma plantilla con el doble de resolución: 128×128 píxeles en lugar de 64×64, así que cada cara, manga y zapato tiene cuatro veces más píxeles para sombras, ojos y estampados finos. Dónde funciona:',
        ),
        ul([
          [strong('Bedrock Edition'), ' (Windows, Android, iPhone y iPad): importa el PNG en el Vestidor o mételo en un pack de skins. Un pack puede mezclar skins de 64×64 y HD.'],
          [strong('Java Edition'), ': el Minecraft Launcher y minecraft.net solo aceptan skins de 64×64. Una skin HD necesita un mod que cargue skins HD, como CustomSkinLoader.'],
        ]),
        h3('Cómo hacer una en el Skin Maker'),
        steps([
          ['En la pantalla de inicio, pon ', strong('Tamaño'), ' en ', strong('HD 128×128'), ' y elige un punto de partida. Las plantillas y skins de inicio se duplican a 128×128, y un PNG de 128×128 que subas sigue siendo HD.'],
          ['¿Ya estás pintando una skin de 64×64? Cambia ', strong('Tamaño'), ' a ', strong('HD 128'), ' en el editor y confirma con ', strong('Convertir en HD'), '. Cada píxel se convierte en un bloque de 2×2, así que la skin se ve igual hasta que pintes más detalle. ', strong('Tamaño'), ' › ', strong('64×64'), ' y ', strong('Reducir a 64×64'), ' la devuelven al tamaño normal.'],
          ['Exporta ', strong('Skin para Bedrock (.png)'), ' para importarla en el Vestidor, o un ', strong('Pack de skins de Bedrock (.mcpack)'), '. Los dos conservan los 128×128.'],
          ['Para Java, ', strong('Java skin (.png)'), ' descarga una copia de 64×64 en la que cada bloque de 2×2 pasa a ser un píxel; tu skin HD se queda como está. ¿Usas un mod de skins HD? Elige ', strong('128×128 para mods'), '.'],
        ]),
        callout(
          'warn',
          'Límites',
          'Las consolas no pueden importar archivos de skin de ningún tamaño. Las skins de más de 128×128 no son compatibles. Los jugadores que activan «Permitir únicamente aspectos de confianza» ven cualquier skin personalizada, HD o no, como una skin por defecto.',
        ),
      ],
    },
    {
      id: 'java',
      title: 'Usarla en Java',
      body: [
        steps([
          ['Abre el Minecraft Launcher y ve a ', uiPath('Minecraft: Java Edition', 'Aspectos'), '.'],
          ['Haz clic en ', strong('Nuevo aspecto'), ', ponle nombre y elige ', strong('Clásico'), ' o ', strong('Delgado'), '.'],
          ['Haz clic en ', strong('Examinar'), ', elige tu PNG y luego ', strong('Guardar y usar'), '.'],
        ]),
        p('También puedes subirla en tu perfil de ', ext('https://www.minecraft.net/', 'minecraft.net'), '.'),
        p('¿Juegas a Java 1.7.10 o anteriores, o en un servidor de esas versiones? Exporta también ', strong('Skin antigua de Java (64×32)'), ': ese formato no tiene brazo ni pierna izquierdos propios, y de la capa exterior solo conserva el sombrero.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Usarla en Bedrock',
      body: [
        p('En Windows, Android, iPhone y iPad puedes ponerte una skin propia de dos formas.'),
        h3('Una skin: importa el PNG'),
        steps([
          ['Exporta ', strong('Skin para Bedrock (.png)'), ' desde el Skin Maker.'],
          ['En Minecraft abre ', uiPath('Vestidor', 'Aspectos clásicos'), '.'],
          ['En ', strong('De tu propiedad'), ', elige la casilla vacía ', strong('Importar'), ' y luego ', strong('Elegir nuevo aspecto'), '.'],
          'Elige tu PNG y el modelo de brazos clásico (Steve) o delgado (Alex).',
        ]),
        h3('Varias skins: un pack de skins'),
        p(
          'Un pack de skins es un ',
          code('.mcpack'),
          ' con varias skins, cada una con su nombre y sus brazos, que aparece en Aspectos clásicos como un pack propio. Créalo con el ',
          link('/skin-pack-maker', 'creador de packs de skins'),
          ': pinta cada skin, elige ',
          strong('Exportar'),
          ' › ',
          strong('Pack de skins de Bedrock (.mcpack)'),
          ', marca las demás skins y abre el archivo. ',
          link('/guides/make-a-bedrock-skin-pack', 'Cómo hacer un pack de skins de Bedrock'),
          ' explica cómo instalarlo, actualizarlo y qué archivos lleva.',
        ),
        figure(SHOTS.skinPack),
        callout('warn', 'Ten en cuenta', 'Las consolas no pueden importar archivos ni packs de skins. Los jugadores que activan «Permitir únicamente aspectos de confianza» ven las skins personalizadas como skins por defecto.'),
      ],
    },
    {
      id: 'tips',
      title: 'Consejos para una skin mejor',
      body: [
        ul([
          'Decide de dónde viene la luz, normalmente de arriba, y mantenlo: la parte de arriba de la cabeza y los hombros más clara, y más oscuras las partes de abajo y el interior de brazos y piernas.',
          'Usa de tres a cinco tonos de cada color en lugar de un color plano. Aclarar y Oscurecer los crean por ti.',
          'Evita el contorno negro alrededor de cada parte: en el juego queda plano. Usa mejor un tono más oscuro del color de al lado.',
          'Deja espacio a la cara. Los ojos suelen medir uno o dos píxeles de alto, justo debajo de la mitad de la cara de 8×8.',
          'Revisa la espalda, la parte de arriba de la cabeza y las suelas: en la plantilla plana es fácil olvidarlas.',
          'Mira de vez en cuando la vista previa 3D desde lejos. Así te verán los demás jugadores.',
        ]),
      ],
    },
  ],
  faq: [
    { id: 'size', q: '¿Qué tamaño debe tener una skin de Minecraft?', a: [p('64×64 píxeles, guardada como PNG. Usa 64×32 solo para Java 1.7.10 y anteriores. Bedrock también acepta skins HD de 128×128 píxeles.')] },
    {
      id: 'hd',
      q: '¿Puedo hacer una skin de Minecraft de 128×128?',
      a: [
        p(
          'Sí, para Bedrock Edition. En el Skin Maker, pon ',
          strong('Tamaño'),
          ' en ',
          strong('HD 128×128'),
          ' antes de empezar, o cambia una skin existente a ',
          strong('HD 128'),
          ', y exporta un PNG o un pack de skins de Bedrock. Java Edition solo muestra skins de 64×64 sin mods, así que la exportación para Java crea una copia de 64×64; los mods de skins HD como CustomSkinLoader pueden usar el archivo de 128×128.',
        ),
      ],
    },
    {
      id: 'outer-layer',
      q: '¿Qué es la segunda capa de una skin de Minecraft?',
      a: [p('La capa exterior: una copia un poco más grande de cada parte del cuerpo para sombreros, pelo, chaquetas, mangas y perneras. Puede ser transparente, y se ve encima de la capa base.')],
    },
    {
      id: 'black',
      q: '¿Por qué partes de mi skin salen negras o transparentes en el juego?',
      a: [p('Casi siempre la capa base tiene píxeles vacíos (transparentes). Solo la capa exterior puede ser transparente, así que pinta todas las caras de la cabeza, el cuerpo, los brazos y las piernas en la capa base. Una skin subida con el modelo de brazos equivocado también puede mostrar una franja vacía en los brazos.')],
    },
    {
      id: 'java-bedrock',
      q: '¿La misma skin sirve en Java y en Bedrock?',
      a: [p('Sí. Un PNG de 64×64 funciona en las dos: súbelo en el Minecraft Launcher para Java e impórtalo en el Vestidor para Bedrock, con el mismo modelo de brazos. Las skins HD de 128×128 solo funcionan en Bedrock.')],
    },
    {
      id: 'not-showing',
      q: '¿Por qué no se ve mi nueva skin?',
      a: [p('En Java, sal del mundo o del servidor y vuelve a entrar después de cambiarla, y comprueba que cambiaste la skin de la cuenta con la que juegas. En Bedrock, asegúrate de que la skin esté equipada en el Vestidor. Los amigos que activan «Permitir únicamente aspectos de confianza» ven una skin por defecto.')],
    },
    {
      id: 'consoles',
      q: '¿Puedo usar una skin propia en Xbox, PlayStation o Switch?',
      a: [p('No. Las consolas no pueden importar archivos ni packs de skins. Windows, Android, iPhone y iPad sí.')],
    },
    { id: 'username', q: '¿Puedo empezar con la skin de otra persona?', a: [p('Sí. El Skin Maker puede cargar la skin actual de cualquier jugador de Java por su nombre de usuario, para que la remezcles. Respeta el trabajo de los demás.')] },
    { id: 'phone', q: '¿Puedo hacer una skin en el móvil?', a: [p('Sí. El editor funciona con pantalla táctil, incluido el zoom con dos dedos.')] },
    {
      id: 'skin-pack',
      q: '¿Cómo pongo varias skins en un pack?',
      a: [p('Con el ', link('/skin-pack-maker', 'creador de packs de skins'), ': pinta cada skin, exporta un pack de skins de Bedrock y marca las demás. Las skins clásicas y delgadas pueden compartir pack, y al exportar otra vez se actualiza el pack instalado.')],
    },
  ],
  ctaLabel: 'Abrir el Skin Maker',
};

const shadersWithoutMods: GuideText = {
  image: SHOTS.shaderVanilla,
  intro: [
    p(
      strong('Sí, con límites.'),
      ` No necesitas OptiFine, Iris ni ningún otro mod para efectos de shader básicos. En Java 1.17 y posteriores, un paquete de recursos normal puede reemplazar algunos de los archivos de shaders del propio Minecraft, así que consigues gradación de color, viñeta, cambios en la niebla y, desde la ${BLOOM_SINCE}, bloom sin instalar nada. En Bedrock no se permite código de shaders propio, pero un pack de Visuales vibrantes ajusta la iluminación, el cielo, la niebla y el agua integrados. Las sombras del sol y los reflejos en Java siguen necesitando Iris u OptiFine.`,
    ),
  ],
  howto: { name: 'Cómo crear un shader pack de Minecraft Java sin mods', steps: VANILLA_SHADER_STEPS },
  sections: [
    {
      id: 'java',
      title: 'Java: shaders en un paquete de recursos',
      body: [
        p('Desde la 1.17, Minecraft dibuja el mundo con archivos de shaders que un paquete de recursos puede reemplazar. Lo que puede hacer un shader pack vanilla depende de la versión:'),
        table(
          ['Efecto', 'Funciona en'],
          [
            ['Gradación de color (brillo, contraste, saturación, calidez, blanco y negro, sepia)', 'Java 1.17 y posteriores'],
            ['Viñeta', 'Java 1.17 y posteriores'],
            ['Distancia y color de la niebla', 'Java 1.17 y posteriores'],
            ['Bloom (brillo a pantalla completa)', `Java ${BLOOM_SINCE} y posteriores`],
            ['Plantas que se mueven', 'Solo 1.17 – 1.21.4 y 1.21.6 – 1.21.10'],
            ['Sombras del sol, reflejos, rayos de luz', 'No es posible sin Iris u OptiFine'],
          ],
        ),
        p(`Java ${BLOOM_SINCE} añadió un efecto a pantalla completa siempre activo, por eso ahí funcionan el bloom y una gradación de color más limpia. Las versiones 1.16.5 y anteriores no tienen shaders del mundo reemplazables.`),
        callout('warn', 'Una versión exacta', 'Mojang cambia a menudo estos archivos de shaders, así que un shader pack vanilla solo funciona en la versión para la que se hizo. Un shader roto puede hacer que Minecraft desactive todos tus paquetes de recursos; por eso cada shader que escribe el Shader Maker se comprueba antes al compilar.'),
        h3('Crea uno'),
        steps(VANILLA_SHADER_STEPS),
        figure(SHOTS.shaderVanilla),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock: Visuales vibrantes en lugar de shaders',
      body: [
        p('Bedrock dejó de cargar código de shaders propio cuando pasó al motor RenderDragon (1.16.200 en Windows y consolas, 1.18.30 en otros dispositivos). Las herramientas que cambian los archivos de shaders compilados del juego necesitan instalaciones modificadas y se rompen con las actualizaciones.'),
        p(
          'La vía oficial es ',
          strong('Visuales vibrantes'),
          ' (Vibrant Visuals): el renderizador moderno de Bedrock, en el juego estable desde la 1.21.90 (junio de 2025). Un paquete de recursos puede cambiar sus ajustes: la luz del sol y de la luna, los colores del cielo, la niebla, el agua, las sombras y la gradación de color, según la hora del día y el bioma. ',
          link('/guides/bedrock-vibrant-visuals-settings', 'Ajustes de Visuales vibrantes explicados'),
          '.',
        ),
      ],
    },
    {
      id: 'mods',
      title: 'Shaders sin OptiFine: usa Iris',
      body: [
        p(
          `Si «sin mods» quiere decir «sin OptiFine», la respuesta es Iris. Carga los mismos shader packs (sombras del sol, hojas que se mueven, agua con reflejos, rayos de luz), funciona junto al mod de rendimiento Sodium y está disponible para Java 1.16.5 a ${IRIS_UP_TO}. Al escribir esto, OptiFine llega hasta la 26.2.`,
        ),
        steps([
          ['Descarga el instalador de Iris de ', ext('https://www.irisshaders.dev/', 'irisshaders.dev'), ' y ejecútalo. Instala Iris y Sodium para la versión que elijas.'],
          'Inicia el juego una vez con el nuevo perfil de Iris en el Minecraft Launcher.',
          ['Abre ', uiPath(OPTIONS, VIDEO, 'Shader Packs...'), ', haz clic en ', strong('Abrir carpeta de Shader Packs...'), ' y suelta dentro el zip de un shader pack.'],
          'Elige el pack en la lista y haz clic en Aplicar. Los packs más ligeros van bien en portátiles; los más pesados necesitan una buena tarjeta gráfica.',
        ]),
        figure(SHOTS.shaderIris),
        p('En Forge o NeoForge, busca una adaptación de Iris para ese loader. También puedes crear tu propio shader pack de Iris / OptiFine, con presets y vista previa en vivo, en el ', link('/shaders', 'Shader Maker'), '.'),
      ],
    },
  ],
  faq: [
    { id: 'optifine', q: '¿Hace falta OptiFine para los shaders vanilla?', a: [p('No. Los shader packs vanilla son paquetes de recursos normales. Funcionan sin ningún mod en la versión para la que se hicieron.')] },
    { id: 'servers', q: '¿Los shader packs vanilla funcionan en servidores?', a: [p('Sí. Los paquetes de recursos los aplica tu propio juego, así que también funcionan cuando juegas en un servidor.')] },
    { id: 'bedrock', q: '¿Puedo usar shaders de Java en Bedrock?', a: [p('No. Bedrock no puede cargar código de shaders desde packs. Usa un pack de Visuales vibrantes.')] },
  ],
  ctaLabel: 'Abrir el Shader Maker',
};

const javaVsBedrock: GuideText = {
  intro: [
    p(
      'Java y Bedrock tienen paquetes de recursos, pero los archivos no son intercambiables. Un pack de ',
      strong('Java'),
      ' es un ',
      code('.zip'),
      ' con ',
      code('pack.mcmeta'),
      ' y texturas PNG en ',
      code('assets/minecraft/textures/'),
      '. Un pack de ',
      strong('Bedrock'),
      ' es un ',
      code('.mcpack'),
      ' con ',
      code('manifest.json'),
      ' y texturas en ',
      code('textures/'),
      '. Para tener los dos, haces el pack dos veces.',
    ),
  ],
  quick: {
    title: 'Respuesta rápida: ¿los texture packs de Java funcionan en Bedrock?',
    items: [
      'No. Bedrock no puede cargar un .zip de Java, y cambiarle la extensión a .mcpack no ayuda.',
      'Las dos ediciones usan carpetas, nombres de archivo y archivos de descripción distintos.',
      'Puedes convertir un pack moviendo y renombrando sus imágenes y añadiendo un manifest.json, o rehacerlo en un proyecto de Bedrock.',
    ],
  },
  sections: [
    {
      id: 'compare',
      title: 'Lado a lado',
      body: [
        table(
          ['', 'Java Edition', 'Bedrock Edition'],
          [
            ['Archivo', [code('.zip'), ' (o una carpeta)'], [code('.mcpack'), ' (un zip renombrado)']],
            ['Archivo de descripción', [code('pack.mcmeta')], [code('manifest.json'), ' con dos UUID y un número de versión']],
            ['Versión de destino', ['Un número de pack format, p. ej. ', F(LATEST), ' para ', LATEST], ['Una versión mínima del motor, p. ej. ', code(MIN_ENGINE)]],
            ['Ejemplo de ruta de textura', [code('assets/minecraft/textures/block/stone.png')], [code('textures/blocks/stone.png')]],
            ['Formatos de imagen', 'PNG', 'PNG o TGA (conserva la extensión del archivo vanilla)'],
            ['Icono', [code('pack.png')], [code('pack_icon.png')]],
            ['Instalación', ['Soltarlo en la carpeta ', code('resourcepacks')], 'Abrir el archivo; Minecraft lo importa'],
            ['Shaders', 'Shader packs de Iris / OptiFine, o paquetes de recursos de shaders vanilla (1.17+)', 'Sin código de shaders propio; packs de ajustes de Visuales vibrantes'],
            ['Skins', 'Un PNG subido en el launcher o en minecraft.net', 'Un pack de skins (.mcpack) o un PNG importado en el Vestidor'],
            ['Consolas', 'No aplica', 'No pueden importar archivos; usa un mundo, Realm o servidor que tenga el pack'],
          ],
        ),
      ],
    },
    {
      id: 'textures',
      title: 'Diferencias de texturas a tener en cuenta',
      body: [
        ul([
          'Los nombres de archivo cambian entre ediciones, por ejemplo block/grass_block_top.png en Java y blocks/grass_top.png en Bedrock.',
          'Muchas texturas de Bedrock usan sus píxeles transparentes para guardar máscaras de tinte o de color, así que un editor nunca debe descartar el color de los píxeles invisibles. Texture Pack Maker conserva los píxeles exactos.',
          'Java puede mezclar versiones en un pack con un rango de compatibilidad; los packs de Bedrock declaran una sola versión mínima.',
        ]),
      ],
    },
    {
      id: 'convert',
      title: '¿Se puede convertir un texture pack de Java a Bedrock?',
      body: [
        p('Sí, pero no cambiando el nombre del archivo. Convertir significa rehacer el pack con la estructura de Bedrock:'),
        steps([
          ['Copia las imágenes de ', code('assets/minecraft/textures/'), ' a las carpetas ', code('textures/'), ' de Bedrock (', code('block'), ' → ', code('blocks'), ', ', code('item'), ' → ', code('items'), ').'],
          ['Renombra los archivos cuyo nombre cambia, por ejemplo ', code('grass_block_top.png'), ' → ', code('grass_top.png'), '. Las texturas sin equivalente en Bedrock se omiten.'],
          ['Escribe un ', code('manifest.json'), ' con dos UUID nuevos, una versión y una ', code('min_engine_version'), ', y renombra ', code('pack.png'), ' a ', code('pack_icon.png'), '.'],
          ['Revisa los casos especiales: las animaciones de Bedrock se enumeran en ', code('textures/flipbook_textures.json'), ' en vez de en archivos ', code('.png.mcmeta'), ', y algunas texturas son archivos ', code('.tga'), ' que guardan máscaras de tinte en sus píxeles transparentes.'],
          ['Comprime el contenido y cambia la extensión del zip a ', code('.mcpack'), '.'],
        ]),
        p(
          'La referencia de Mojang es ',
          ext('https://learn.microsoft.com/es-es/minecraft/creator/documents/convertingtexturepacks', 'Converting Texture Packs from Java Edition to Bedrock Edition'),
          '. El camino rápido es el ',
          link('/texture-pack-converter', 'convertidor de texture packs'),
          ': mueve y renombra cada textura, convierte las animaciones en entradas de flipbook, escribe el manifiesto y enumera lo que no pudo convertir.',
        ),
      ],
    },
    {
      id: 'mcpack',
      title: '¿Un .mcpack es solo un archivo zip?',
      body: [
        p(
          'Sí. Un ',
          code('.mcpack'),
          ' es un zip normal con otra extensión, para que Bedrock sepa que tiene que importarlo. Cámbiale la extensión a ',
          code('.zip'),
          ' para ver lo que hay dentro. Lo que lo convierte en un pack de Bedrock es su contenido: ',
          code('manifest.json'),
          ' en la raíz y la estructura de carpetas de Bedrock. Los archivos ',
          code('.mcaddon'),
          ' agrupan varios packs, y los ',
          code('.mcworld'),
          ' contienen un mundo entero.',
        ),
      ],
    },
    {
      id: 'both',
      title: 'Crear un pack para las dos ediciones',
      body: [
        steps([
          ['Crea un proyecto de Java en el ', link('/textures', 'Texture Pack Maker'), ' y pinta tus texturas.'],
          'Crea un proyecto de Bedrock y vuelve a pintar (o sube) las mismas texturas ahí; la lista de archivos es la de Bedrock.',
          'Exporta cada uno y comparte los dos archivos.',
        ]),
      ],
    },
  ],
  faq: [
    { id: 'convert', q: '¿Puedo convertir un pack de Java a Bedrock?', a: [p('No cambiando el nombre del archivo. Las carpetas, los nombres y el archivo de descripción son distintos, así que hay que mover y renombrar las imágenes y darles un manifest.json. El ', link('/texture-pack-converter', 'convertidor de texture packs'), ' lo hace por ti.')] },
    { id: 'back', q: '¿Puedo convertir un pack de Bedrock a Java?', a: [p('Igual pero al revés: mueve las imágenes a ', code('assets/minecraft/textures/'), ', renómbralas con los nombres de Java, convierte los .tga a PNG y añade un ', code('pack.mcmeta'), '.')] },
    { id: 'missing', q: '¿Por qué faltan algunas texturas después de convertir?', a: [p('Cada edición tiene texturas que la otra no tiene, y algunas se dividen o se combinan de otra forma (por ejemplo los cofres, los cuadros y la interfaz). Esas hay que volver a pintarlas para la otra edición.')] },
    { id: 'which', q: '¿A qué edición juego?', a: [p('Si juegas en consola, móvil o tablet, o compraste Minecraft en Microsoft Store como «Minecraft para Windows», es Bedrock. Java funciona en Windows, macOS y Linux desde el Minecraft Launcher.')] },
  ],
  ctaLabel: 'Abrir Texture Pack Maker',
};

// ---------------------------------------------------------------- vibrant visuals

const VV_STEPS: Child[] = [
  ['Crea un pack con el ', link('/shaders', 'Shader Maker'), ' (elige ', strong('Bedrock Vibrant Visuals'), ') y exporta el ', code('.mcpack'), '.'],
  'Abre el archivo. Minecraft lo importa automáticamente.',
  ['Ve a ', uiPath('Ajustes', 'Recursos globales', 'Mis packs'), ' y activa el pack. Desactiva los texture packs clásicos que no admitan Visuales vibrantes.'],
  ['Abre ', uiPath('Ajustes', 'Vídeo'), ' y pon el ', strong('Modo de gráficos'), ' en ', strong('Visuales vibrantes'), '.'],
];

const vibrantVisuals: GuideText = {
  image: SHOTS.vibrantVisuals,
  intro: [
    p(
      strong('Visuales vibrantes'),
      ' (Vibrant Visuals) es el modo gráfico moderno de Minecraft Bedrock, con luz solar direccional, sombras suaves, niebla volumétrica, agua con reflejos y materiales con renderizado físico (PBR). Salió de los experimentos en la 1.21.90 (junio de 2025) y es el modo gráfico por defecto en los dispositivos compatibles. Un paquete de recursos puede ajustar sus valores, pero no puede añadir código de shaders nuevo.',
    ),
  ],
  quick: {
    title: 'Respuesta rápida: cómo activar Visuales vibrantes',
    items: [
      ['Abre ', uiPath('Ajustes', 'Vídeo'), ' y pon el ', strong('Modo de gráficos'), ' en ', strong('Visuales vibrantes'), '.'],
      ['¿Aparece en gris? Todos los packs de recursos activos deben admitirlo: desactiva los texture packs clásicos en ', uiPath('Ajustes', 'Recursos globales'), '.'],
      '¿No aparece la opción? Necesitas un dispositivo compatible: un PC con DirectX 12, Xbox Series, PS5, un iPhone o iPad con chip A12 o posterior, o un Android reciente.',
    ],
  },
  howto: { name: 'Cómo usar un pack de Visuales vibrantes en Minecraft Bedrock', steps: VV_STEPS },
  sections: [
    {
      id: 'settings',
      title: 'Qué puede cambiar un pack de Visuales vibrantes',
      body: [
        table(
          ['Carpeta del pack', 'Qué controla'],
          [
            [code('lighting/'), 'El brillo, el color y la inclinación de la trayectoria del sol y la luna, la luz ambiental (en cuevas), la luz del cielo y lo coloridos que son los bloques que brillan.'],
            [code('atmospherics/'), 'Los colores del cielo en lo alto y en el horizonte, y cómo se dispersa la luz en el aire (densidad del cielo, brillo del atardecer).'],
            [code('color_grading/'), 'El operador de mapeo de tonos, el contraste, la saturación, la ganancia, la gamma y la temperatura de color: el aspecto de película.'],
            [code('water/'), 'El color del agua, las olas y las cáusticas (los dibujos de luz bajo el agua).'],
            [code('shadows/'), 'Sombras pixeladas o suaves.'],
            [code('fogs/'), 'La densidad y el color de la niebla volumétrica, y la niebla de distancia clásica.'],
            [code('local_lighting/'), 'El color de la luz de bloques como antorchas y faroles.'],
          ],
        ),
        p('Los ajustes pueden cambiar con la hora del día, y los valores del propio Minecraft varían según el bioma, así que un buen pack ajusta cada bioma en vez de reemplazar un único archivo global.'),
        p(strong('No se puede ajustar con packs: '), 'el bloom, la exposición, los reflejos en espacio de pantalla, la iluminación de las nubes, la propia curva de mapeo de tonos, la distancia de renderizado y el suavizado. Todo eso está en el motor gráfico del juego, no en los paquetes de recursos.'),
      ],
    },
    {
      id: 'devices',
      title: 'Qué dispositivos lo admiten',
      body: [
        ul(['PC con Windows y DirectX 12.', 'Xbox Series y PlayStation 5; en Xbox One y PS4 viene desactivado por defecto.', 'iPhone y iPad con chip A12 o posterior.', 'Muchos dispositivos Android recientes.']),
        p('No está disponible en la Nintendo Switch original, en Chromebooks ni en tablets Fire. Los servidores pueden desactivarlo, y la pantalla dividida usa en su lugar los gráficos clásicos.'),
      ],
    },
    {
      id: 'enable',
      title: 'Actívalo con un pack',
      body: [
        steps(VV_STEPS),
        callout(
          'warn',
          '¿Visuales vibrantes sale en gris?',
          'Minecraft solo lo permite cuando todos los paquetes de recursos activos lo admiten. Los texture packs clásicos lo desactivan, así que desactívalos (o usa un pack hecho para Visuales vibrantes). Además, la opción necesita un dispositivo compatible.',
        ),
        figure(SHOTS.vibrantVisuals),
      ],
    },
  ],
  faq: [
    { id: 'what', q: '¿Qué es Visuales vibrantes en Minecraft?', a: [p('El modo gráfico moderno integrado en Bedrock, que llegó en la 1.21.90. Añade iluminación direccional, sombras, niebla volumétrica, reflejos en el agua y materiales PBR sin complementos.')] },
    { id: 'textures', q: '¿Visuales vibrantes necesita un texture pack especial?', a: [p('No, funciona con las texturas por defecto. Pero un texture pack clásico que no declara compatibilidad con Visuales vibrantes desactiva el modo mientras está activo.')] },
    { id: 'classic-fog', q: '¿Los cambios de niebla funcionan sin Visuales vibrantes?', a: [p('La niebla de distancia clásica se puede cambiar en cualquier modo gráfico. La niebla volumétrica y los ajustes de iluminación solo se aplican con Visuales vibrantes.')] },
  ],
  ctaLabel: 'Crear un pack de Visuales vibrantes',
};

// ---------------------------------------------------------------- convert java to bedrock

const CONVERT_STEPS: Child[] = [
  ['Abre el ', link('/texture-pack-converter', 'convertidor de texture packs'), ' y elige tu pack: un ', code('.zip'), ' de Java, un ', code('.mcpack'), ' de Bedrock o texturas PNG.'],
  ['Elige a qué convertirlo: ', strong('Bedrock Edition'), ', o ', strong('Java Edition'), ' y una versión.'],
  ['Haz clic en ', strong('Convert'), '. Tu navegador carga la lista de texturas de la edición de destino y convierte todas las que puede.'],
  'Lee el informe: cuántas texturas se convirtieron, cuáles se saltaron y por qué.',
  'Descarga el pack convertido, o ábrelo en el editor para volver a pintar antes las texturas que se saltaron.',
];

const convertJavaToBedrock: GuideText = {
  image: SHOTS.convertResult,
  intro: [
    p(
      'Un texture pack de Java no funciona en Bedrock, y cambiar el ',
      code('.zip'),
      ' a ',
      code('.mcpack'),
      ' no sirve: las dos ediciones usan carpetas, nombres de archivo y archivos de descripción distintos. Para convertir un pack hay que mover cada textura a la carpeta de Bedrock, ponerle el nombre de archivo de Bedrock y añadir un ',
      code('manifest.json'),
      '. El ',
      link('/texture-pack-converter', 'convertidor de texture packs'),
      ' gratuito lo hace en tu navegador en unos segundos, y también funciona al revés.',
    ),
  ],
  quick: {
    title: 'Resumen rápido',
    items: [
      ['Abre el ', link('/texture-pack-converter', 'convertidor de texture packs'), ' y elige tu ', code('.zip'), ' de Java.'],
      ['Elige ', strong('Bedrock Edition'), ' y haz clic en ', strong('Convert to Bedrock'), '.'],
      ['Descarga el ', code('.mcpack'), ' y ábrelo: Minecraft lo importa.'],
    ],
  },
  howto: { name: 'Cómo convertir un texture pack de Java a Bedrock', steps: CONVERT_STEPS },
  sections: [
    { id: 'steps', title: 'Paso a paso', body: [steps(CONVERT_STEPS), figure(SHOTS.convertPack), figure(SHOTS.convertResult)] },
    {
      id: 'what',
      title: 'Qué se convierte y qué no',
      body: [
        p('El convertidor sabe qué textura de Java cumple la misma función que cada textura de Bedrock, algo calculado a partir de los archivos del juego de las dos ediciones. La mayoría de las texturas tienen la misma imagen en ambas, así que se pueden copiar tal cual.'),
        table(
          ['Se convierte', 'No se convierte'],
          [
            ['La mayoría de las texturas de bloques e ítems (unas cuatro de cada cinco)', 'Texturas que solo existen en una edición'],
            ['Muchas texturas de criaturas y del entorno (sol, luna, nubes)', 'Texturas con otra distribución: cofres, muchas skins de criaturas, estandartes, los menús y las partículas'],
            ['Texturas animadas: el .png.mcmeta pasa a ser una entrada de flipbook', 'Modelos, sonidos, fuentes, textos de bienvenida y shaders'],
            ['El icono, el nombre y la descripción del pack', 'Extras de OptiFine como texturas conectadas y texturas de ítems personalizadas'],
          ],
        ),
        p('Todo lo que se salta aparece en el informe con el motivo, así sabes exactamente qué volver a pintar. Abre el pack convertido en el ', link('/textures', 'Texture Pack Maker'), ' para arreglar esas texturas sobre sus modelos 3D antes de descargarlo.'),
        callout('tip', 'El mismo pack en dos ediciones', 'Guarda tu pack de Java como original y vuelve a convertirlo después de cada cambio. Antes de importar la versión nueva en Bedrock, borra la antigua en Ajustes › Almacenamiento para no acabar con dos copias.'),
      ],
    },
    {
      id: 'bedrock-to-java',
      title: 'Convertir un pack de Bedrock a Java',
      body: [
        p(
          'Elige un ',
          code('.mcpack'),
          ' (o ',
          code('.mcaddon'),
          ') de Bedrock y selecciona ',
          strong('Java Edition'),
          ' y la versión a la que juegas. Las texturas pasan a las carpetas y nombres de Java, las imágenes ',
          code('.tga'),
          ' se convierten en PNG, las animaciones de flipbook pasan a archivos ',
          code('.png.mcmeta'),
          ' y el pack recibe el ',
          code('pack.mcmeta'),
          ' correcto para esa versión.',
        ),
      ],
    },
    {
      id: 'old-java',
      title: 'Actualizar un pack antiguo de Java a una versión nueva',
      body: [
        p(
          'El mismo convertidor actualiza packs de Java entre versiones. Muchas texturas cambiaron de nombre con los años, sobre todo en la 1.13, cuando ',
          code('textures/blocks'),
          ' pasó a ser ',
          code('textures/block'),
          ' y cientos de archivos recibieron nombres nuevos. Elige el pack antiguo, selecciona ',
          strong('Java'),
          ' y tu versión, y cada textura renombrada pasa a su nombre nuevo. También se actualizan los nombres de textura dentro de los modelos del propio pack.',
        ),
        p(`También funciona hacia atrás, por ejemplo para convertir un pack de la ${LATEST} en uno para la 1.8.9.`),
      ],
    },
    {
      id: 'install',
      title: 'Instalar el pack convertido',
      body: [
        ul([
          ['Bedrock: abre el ', code('.mcpack'), ' (doble clic en Windows, «Abrir con Minecraft» en el móvil) y actívalo en ', uiPath('Ajustes', 'Recursos globales'), '.'],
          ['Java: pon el ', code('.zip'), ' en la carpeta ', code('resourcepacks'), ' y pásalo a Seleccionados.'],
        ]),
        p('Más detalles en ', link('/guides/install-resource-packs', 'Cómo instalar texture packs'), '. Si algo se ve mal, consulta ', link('/guides/texture-pack-not-working', 'El texture pack no funciona'), '.'),
      ],
    },
  ],
  faq: [
    { id: 'free', q: '¿El convertidor es gratis?', a: [p('Sí, sin cuenta y sin límites. El pack se convierte en tu navegador y nunca se sube.')] },
    { id: 'look', q: '¿El pack se verá igual en Bedrock?', a: [p('Las texturas convertidas se ven igual. Las que se saltan usan las de Bedrock, y la iluminación de Bedrock y Visuales vibrantes pueden hacer que los colores se vean un poco distintos.')] },
    { id: 'shaders', q: '¿Puedo convertir un shader pack de Java a Bedrock?', a: [p('No. Bedrock no carga código de shaders propio. Usa en su lugar un pack de ', link('/guides/bedrock-vibrant-visuals-settings', 'Visuales vibrantes'), ', que puedes crear con el ', link('/shaders', 'Shader Maker'), '.')] },
    { id: 'png', q: '¿Puedo convertir archivos PNG en un .mcpack?', a: [p('Sí. Elige un PNG, o un zip de PNG, con los nombres de las texturas del juego (por ejemplo ', code('stone.png'), ') y conviértelo a Bedrock.')] },
    { id: 'console', q: '¿Puedo usar el pack convertido en una consola?', a: [p('Las consolas no pueden importar archivos. Añade el pack a un mundo en un PC o un móvil y entra en ese mundo, o usa un Realm o un servidor que lo tenga.')] },
  ],
  ctaLabel: 'Abrir el convertidor de texture packs',
};

// ---------------------------------------------------------------- merge packs

const MERGE_STEPS: Child[] = [
  ['Abre ', link('/merge-texture-packs', 'Combinar texture packs'), ' y añade de dos a ocho packs: archivos ', code('.zip'), ' de Java o ', code('.mcpack'), ' de Bedrock.'],
  'Ordénalos arrastrándolos o con los botones de flecha. El pack de arriba gana donde dos packs cambian el mismo archivo.',
  'Ponle nombre al pack combinado y elige su icono. Para Java, elige también la versión a la que juegas.',
  ['Haz clic en ', strong('Merge'), ' y revisa la lista de conflictos.'],
  'Descarga el pack combinado, o ábrelo en el editor para seguir trabajando en él.',
];

const mergePacks: GuideText = {
  image: SHOTS.mergeResult,
  intro: [
    p(
      'Minecraft ya puede apilar texture packs: activa varios y el que está más arriba en la lista gana donde dos cambian la misma textura. Combinar crea un solo pack a partir de varios, con ese mismo orden ya integrado. Viene bien para un servidor o un Realm que solo admite un pack, para compartir tu combinación favorita o para tener una lista de packs corta. La herramienta gratuita ',
      link('/merge-texture-packs', 'Combinar texture packs'),
      ' lo hace en tu navegador.',
    ),
  ],
  quick: {
    title: 'Resumen rápido',
    items: [
      ['Abre ', link('/merge-texture-packs', 'Combinar texture packs'), ' y añade de dos a ocho packs de la misma edición.'],
      'Arrástralos para ordenarlos: el pack de arriba gana todos los conflictos.',
      'Haz clic en Merge, revisa la lista de conflictos y descarga el pack.',
    ],
  },
  howto: { name: 'Cómo combinar texture packs de Minecraft', steps: MERGE_STEPS },
  sections: [
    { id: 'steps', title: 'Paso a paso', body: [steps(MERGE_STEPS), figure(SHOTS.mergeSettings), figure(SHOTS.mergeResult)] },
    {
      id: 'wins',
      title: '¿Qué pack gana?',
      body: [
        p('La misma regla que usa Minecraft: en cada archivo gana el pack que está más arriba en la lista. Una textura y su archivo de animación siempre van juntos, así que la animación de un pack de abajo nunca acaba pegada a la imagen de un pack de arriba.'),
        p('Algunos archivos se combinan en lugar de reemplazarse, para no perder nada útil:'),
        ul([
          [strong('Java: '), 'archivos de idioma (clave a clave), ', code('sounds.json'), ' (sonido a sonido), atlas de texturas y fuentes.'],
          [strong('Bedrock: '), code('terrain_texture.json'), ', ', code('item_texture.json'), ', ', code('flipbook_textures.json'), ', ', code('blocks.json'), ', definiciones de sonido y archivos de idioma.'],
        ]),
        p('El resultado enumera cada conflicto, como «block/stone.png del pack A, por encima del pack B», y cuántos archivos aportó cada pack.'),
      ],
    },
    {
      id: 'versions',
      title: 'Packs para distintas versiones',
      body: [
        p(
          'Se pueden combinar packs de Java hechos para versiones distintas: elige la versión a la que juegas y los packs más antiguos reciben antes sus nombres de textura (los mismos cambios de nombre que usa el ',
          link('/texture-pack-converter', 'convertidor'),
          `), así que un pack de la 1.12 y uno de la ${LATEST} encajan. Los packs de Java y de Bedrock no se pueden combinar directamente: convierte uno de ellos primero.`,
        ),
      ],
    },
    {
      id: 'by-hand',
      title: 'Combinar packs a mano',
      body: [
        steps([
          'Descomprime cada pack en su propia carpeta.',
          'Crea una carpeta nueva y copia primero el pack de menor prioridad, luego cada pack superior encima, reemplazando archivos cuando te lo pregunte.',
          ['Combina a mano los archivos que deben juntarse (', code('sounds.json'), ', archivos de idioma, atlas), o ganará la última copia.'],
          ['Deja un solo ', code('pack.mcmeta'), ' (Java) o escribe un ', code('manifest.json'), ' nuevo con ID nuevos (Bedrock) y comprime el contenido en un zip.'],
        ]),
        p('La herramienta hace todo esto, incluidos los archivos combinados y el formato de pack correcto, así que hacerlo a mano solo merece la pena con packs poco habituales.'),
      ],
    },
  ],
  faq: [
    { id: 'how-many', q: '¿Cuántos packs puedo combinar?', a: [p('De dos a ocho a la vez. Para combinar más, vuelve a combinar el resultado con los siguientes packs.')] },
    { id: 'shaders', q: '¿Puedo combinar shader packs?', a: [p('No. Los shader packs de Iris y OptiFine solo funcionan de uno en uno. Los paquetes de recursos de shaders vanilla se pueden combinar como cualquier paquete de recursos, pero dos packs que cambian el mismo archivo de shader no suman sus efectos.')] },
    { id: 'server', q: '¿Puedo usar un pack combinado como paquete de recursos del servidor?', a: [p('Sí. Sube el ', code('.zip'), ' combinado donde alojes los packs del servidor y configúralo en ', code('server.properties'), ' como cualquier otro pack.')] },
    { id: 'upload', q: '¿Se suben mis packs?', a: [p('No. Los packs se combinan en tu navegador y se quedan en tu dispositivo.')] },
  ],
  ctaLabel: 'Abrir Combinar texture packs',
};

// ---------------------------------------------------------------- bedrock skin pack

const SKIN_PACK_STEPS: Child[] = [
  ['Abre el ', link('/skin-pack-maker', 'creador de packs de skins'), ' y empieza una skin: una plantilla en blanco o por colores, un PNG que ya tengas, la skin de un jugador de Java por su nombre de usuario o una de las skins por defecto. Elige brazos clásicos (4 píxeles) o delgados (3 píxeles).'],
  'Píntala sobre la plantilla de 64×64 o directamente sobre el modelo 3D. Cada skin se guarda en tu dispositivo como un proyecto propio, y su nombre es el que verán los jugadores en el juego.',
  'Haz igual el resto de skins del pack.',
  ['Abre una de ellas, elige ', strong('Exportar'), ' › ', strong('Pack de skins de Bedrock (.mcpack)'), ', ponle nombre al pack, marca las otras skins que quieras incluir y pulsa ', strong('Descargar el pack'), '.'],
  ['Abre el ', code('.mcpack'), ' en Windows, Android, iPhone o iPad. Minecraft lo importa.'],
  ['En Minecraft ve a ', uiPath('Vestidor', 'Aspectos clásicos'), ', busca tu pack, elige una skin y pulsa ', strong('Equipar'), '.'],
];

const bedrockSkinPack: GuideText = {
  image: SHOTS.skinPack,
  intro: [
    p(
      strong('Sí, puedes hacer tu propio pack de skins para Minecraft Bedrock, y gratis.'),
      ' Un pack de skins (skin pack) es un archivo ',
      code('.mcpack'),
      ' con una o varias skins y dos pequeños archivos de descripción, ',
      code('manifest.json'),
      ' y ',
      code('skins.json'),
      '. Pinta o sube tus skins en el ',
      link('/skin-pack-maker', 'creador de packs de skins'),
      ', descarga el pack, ábrelo en Windows, Android, iPhone o iPad y ponte tus skins desde el Vestidor. Vender un pack en el Marketplace de Minecraft es otra cosa: allí solo publican los socios del Marketplace aprobados por Mojang.',
    ),
  ],
  quick: {
    title: 'Resumen rápido',
    items: [
      ['Pinta o sube cada skin en el ', link('/skin-pack-maker', 'creador de packs de skins'), ', con brazos clásicos o delgados.'],
      ['Elige ', strong('Exportar'), ' › ', strong('Pack de skins de Bedrock (.mcpack)'), ', ponle nombre al pack y marca las otras skins.'],
      ['Abre el ', code('.mcpack'), ' y equípate una skin en ', uiPath('Vestidor', 'Aspectos clásicos'), '.'],
    ],
  },
  howto: { name: 'Cómo hacer un pack de skins de Minecraft Bedrock', steps: SKIN_PACK_STEPS },
  sections: [
    {
      id: 'what',
      title: '¿Qué hay dentro de un pack de skins?',
      body: [
        p('Un pack de skins es un archivo zip con la extensión cambiada a ', code('.mcpack'), '. En su raíz están estos archivos:'),
        table(
          ['Archivo', 'Para qué sirve'],
          [
            [code('manifest.json'), ['El nombre del pack, dos ID únicos (UUID) y un número de versión. Su tipo de módulo ', code('skin_pack'), ' le dice a Minecraft que es un pack de skins y no un texture pack.']],
            [code('skins.json'), ['La lista de skins: de cada una, su clave de nombre, su PNG, el modelo (', code('geometry.humanoid.custom'), ' para brazos clásicos, ', code('geometry.humanoid.customSlim'), ' para delgados) y ', code('"type": "free"'), '.']],
            ['Imágenes de las skins', ['Un PNG de 64×64 por skin, junto al ', code('manifest.json'), '.']],
            [code('texts/en_US.lang'), ['Los nombres que se ven en el Vestidor, del pack y de cada skin. ', code('texts/languages.json'), ' enumera los archivos de idioma.']],
          ],
        ),
        p(code('"type": "free"'), ' significa que cualquiera que tenga el pack puede ponerse la skin. Los packs del Marketplace marcan la mayoría de sus skins como ', code('"paid"'), ', que solo se desbloquean al comprar el pack, así que un pack hecho por ti siempre usa «free».'),
      ],
    },
    {
      id: 'steps',
      title: 'Hazlo con el creador de packs de skins',
      body: [
        steps(SKIN_PACK_STEPS),
        figure(SHOTS.skinPack),
        p(
          'El creador escribe por ti ',
          code('manifest.json'),
          ', ',
          code('skins.json'),
          ' y el archivo de idioma, con ID nuevos para cada pack. Las skins clásicas y delgadas pueden compartir pack, cada skin conserva su nombre, y el nombre de pack que escribas es el título que los jugadores ven encima de las skins.',
        ),
        figure(SHOTS.skin3d),
      ],
    },
    {
      id: 'install',
      title: 'Instálalo en Windows, Android e iOS',
      body: [
        tabbed(
          'install-skin-pack',
          [
            {
              value: 'windows',
              label: 'Windows',
              icon: 'monitor',
              content: [
                steps([
                  ['Haz doble clic en el ', code('.mcpack'), '. Minecraft se abre y muestra ', el('em', null, 'Importación iniciada...'), ' y después que se importó con éxito.'],
                  ['Abre ', uiPath('Vestidor', 'Aspectos clásicos'), ', elige una skin de tu pack y pulsa ', strong('Equipar'), '.'],
                ]),
              ],
            },
            {
              value: 'mobile',
              label: 'Android e iOS',
              icon: 'smartphone',
              content: [
                steps([
                  ['Descarga el ', code('.mcpack'), ' en el móvil o la tablet.'],
                  [strong('Android: '), 'ábrelo desde Descargas o la app de archivos y elige Minecraft. ', strong('iPhone / iPad: '), 'tócalo en la app Archivos y luego ', uiPath('Compartir', 'Minecraft'), '.'],
                  ['Abre ', uiPath('Vestidor', 'Aspectos clásicos'), ' y equípate una skin de tu pack.'],
                ]),
              ],
            },
            {
              value: 'console',
              label: 'Consolas',
              icon: 'gamepad',
              content: [p('Xbox, PlayStation y Switch no pueden importar packs de skins ni archivos de skins. En consola, los aspectos personalizados vienen del Creador de personajes o de packs de skins del Marketplace.')],
            },
          ],
          UI_ES.platform,
        ),
        callout(
          'tip',
          '¿Solo una skin?',
          'Para una sola skin no hace falta un pack: en Aspectos clásicos abre tus aspectos, elige Importar y selecciona un PNG de 64×64. Un pack es más cómodo para varias skins, conserva sus nombres y se instala igual en cualquier dispositivo.',
        ),
      ],
    },
    {
      id: 'update',
      title: 'Actualizar o borrar un pack de skins',
      body: [
        p('Para cambiar un pack que ya importaste, edita las skins, exporta otra vez el pack desde el mismo proyecto y abre el archivo nuevo. El creador mantiene los dos ID del pack y sube su versión (1.0.0, luego 1.0.1, etc.), así Minecraft reemplaza el pack instalado en vez de mostrarlo dos veces.'),
        p('¿Hiciste el pack a mano? Mantén los dos UUID y sube la versión en el ', code('manifest.json'), ', tanto en el encabezado como en el módulo. Con UUID nuevos tendrás un segundo pack, y la misma versión no se vuelve a importar porque ese pack ya está instalado.'),
        p('Para borrar un pack, ve a ', uiPath('Ajustes', 'Almacenamiento'), ', selecciónalo y bórralo.'),
      ],
    },
    {
      id: 'arms',
      title: 'Brazos clásicos o delgados',
      body: [
        p(
          'Cada skin de un pack tiene su propio modelo, así que un pack puede mezclar los dos. Los brazos ',
          strong('clásicos'),
          ' (Steve) miden 4 píxeles de ancho y usan ',
          code('geometry.humanoid.custom'),
          '; los ',
          strong('delgados'),
          ' (Alex) miden 3 píxeles y usan ',
          code('geometry.humanoid.customSlim'),
          '. El modelo tiene que coincidir con cómo se pintó la skin; si no, los brazos se ven cortados o con una franja transparente.',
        ),
        p('Los packs importados solo pueden usar estos dos modelos. No se permiten formas propias, como una cabeza enorme, en un pack de skins que importas tú.'),
      ],
    },
    {
      id: 'by-hand',
      title: 'Hacer un pack de skins a mano',
      body: [
        p('También puedes escribir los archivos tú mismo con cualquier editor de texto. Un pack con dos skins tiene esta pinta:'),
        pre(SKIN_PACK_TREE),
        p(code('manifest.json'), ' necesita dos UUID distintos. Genera los tuyos con cualquier generador de UUID en lugar de copiar los de abajo, y guárdalos para futuras actualizaciones:'),
        pre(SKIN_PACK_MANIFEST.trimEnd()),
        p(code('skins.json'), ' enumera las skins. ', code('serialize_name'), ' y ', code('localization_name'), ' son el ID del pack: una sola palabra sin espacios que no use ningún otro pack. El creador de packs de skins añade el principio del UUID del pack para asegurarse.'),
        pre(SKIN_PACK_SKINS_JSON.trimEnd()),
        p(code('texts/en_US.lang'), ' guarda los nombres que se ven en el juego, y ', code('texts/languages.json'), ' contiene ', code('["en_US"]'), ':'),
        pre(SKIN_PACK_LANG.trimEnd()),
        steps([
          ['Pon los archivos en una carpeta como se muestra, con los PNG junto al ', code('manifest.json'), '.'],
          'Selecciona los archivos de dentro de la carpeta, no la carpeta en sí, y comprímelos en un zip.',
          ['Cambia la extensión del zip de ', code('.zip'), ' a ', code('.mcpack'), ' y ábrelo.'],
        ]),
        p('Si la importación falla, lo normal es que haya una carpeta envolviendo los archivos dentro del zip, una errata en el JSON o dos UUID iguales. El ', link('/skin-pack-maker', 'creador de packs de skins'), ' escribe exactamente estos archivos, así que también puedes exportar un pack, cambiarle la extensión a ', code('.zip'), ' y mirar dentro.'),
      ],
    },
    {
      id: 'marketplace',
      title: 'Packs del Marketplace y packs personales',
      body: [
        p('¿Quieres hacer un pack de skins para el Marketplace de Minecraft? Allí solo publican los socios del Marketplace: estudios y creadores que Mojang ha aceptado en su programa de socios y que envían cada pack a revisión. No hay forma de subir un pack al Marketplace desde el juego ni desde una web.'),
        ul([
          [strong('Pack de skins personal: '), 'gratis, lo puede hacer cualquiera y se importa desde un ', code('.mcpack'), ' en Windows, Android, iPhone y iPad. Puedes compartir el archivo con tus amigos.'],
          [strong('Pack de skins del Marketplace: '), 'hecho por un socio aprobado, se compra con Minecoins o es gratis, y está disponible en todos los dispositivos, consolas incluidas.'],
        ]),
        p('Mete en un pack solo skins que hayas hecho tú o que tengas permiso para compartir.'),
      ],
    },
    {
      id: 'trusted',
      title: 'Por qué tus amigos pueden ver una skin por defecto',
      body: [
        p('Bedrock tiene un ajuste llamado ', strong('Permitir únicamente aspectos de confianza'), '. Los jugadores que lo activan ven todas las skins personalizadas, también las de packs importados, como una skin por defecto, por ejemplo Steve o Alex. Es un ajuste de su lado, así que no puedes cambiarlo por ellos. Los demás ven tu skin tal como la hiciste.'),
      ],
    },
  ],
  faq: [
    { id: 'free', q: '¿Se pueden hacer packs de skins para Minecraft Bedrock gratis?', a: [p('Sí. Los packs de skins personales son gratis de hacer y de usar en Windows, Android, iPhone y iPad. El creador de packs de skins no necesita cuenta y tus skins se quedan en tu dispositivo.')] },
    { id: 'java', q: '¿Los packs de skins funcionan en Java Edition?', a: [p('No. Los packs de skins son de Bedrock. En Java llevas una skin cada vez, subida como PNG en el Minecraft Launcher. ', link('/guides/make-a-skin', 'Cómo hacer una skin'), '.')] },
    { id: 'console', q: '¿Puedo usar un pack de skins propio en Xbox, PlayStation o Switch?', a: [p('No. Las consolas no pueden importar packs de skins ni archivos de skins. Windows, Android, iPhone y iPad sí.')] },
    { id: 'marketplace', q: '¿Puedo vender mi pack de skins en el Marketplace?', a: [p('Solo como socio aprobado del Marketplace de Minecraft. Un pack personal se puede compartir como archivo .mcpack, pero no venderse en el juego.')] },
    { id: 'failed', q: '¿Por qué falla la importación?', a: [p('Normalmente el zip tiene una carpeta envolviendo los archivos, el JSON tiene una errata, los dos UUID son iguales o ya hay instalado un pack con los mismos ID y la misma versión. Los packs exportados con el creador de packs de skins evitan los cuatro problemas.')] },
  ],
  ctaLabel: 'Abrir el creador de packs de skins',
};

// ---------------------------------------------------------------- 3D items

const MODEL_STEPS: Child[] = [
  ['Abre el ', link('/textures', 'Texture Pack Maker'), ' y crea un pack de ', strong('Java'), ' para la versión a la que juegas: 1.8 o posterior, o 1.21.4 o posterior si quieres que el ítem siga plano en el inventario.'],
  ['Cambia la lista a ', strong('Items'), ' y abre el ítem, por ejemplo la espada de diamante. En la pestaña ', strong('Preview'), ', pulsa ', strong('Editar forma'), '.'],
  ['Elige ', strong('Ítem 3D desde el sprite'), '. Cada píxel de la imagen plana pasa a formar parte de un cubo de 1 píxel de grosor.'],
  ['Cambia la forma: haz clic en un cubo en la vista 3D o en la lista y muévelo, cambia su tamaño, cópialo o añade otros nuevos. En ', strong('Caras'), ', da a una cara otra textura u otra parte de una.'],
  ['Abre ', strong('Vista'), ' y revisa el modelo en el inventario, en primera y tercera persona, en el suelo, en un marco y en la cabeza. Cambia el giro, la posición o el tamaño donde no se vea bien.'],
  ['Opcional, desde la 1.21.4: en la pestaña ', strong('Modelo'), ', activa ', strong('Plano en el inventario'), ' para mantener ahí el icono plano y mostrar el modelo 3D en la mano.'],
  ['Pulsa ', strong('Listo'), ', exporta el pack como ', code('.zip'), ', ponlo en tu carpeta ', code('resourcepacks'), ' y pruébalo en el juego.'],
];

const make3dItems: GuideText = {
  image: SHOTS.model3dSword,
  intro: [
    p(
      'La forma de un bloque o un ítem en Minecraft Java Edition sale de su ',
      strong('modelo'),
      ': un pequeño archivo JSON hecho de cubos dentro del paquete de recursos. Pon un modelo nuevo en tu texture pack y la forma cambia, sin mods y sin OptiFine: una espada plana se vuelve 3D, un bloque se vuelve una losa o un escalón. El ',
      link('/textures', 'Texture Pack Maker'),
      ' tiene un editor de modelos que lo hace en tu navegador. Convierte el sprite plano de un ítem en cubos 3D con un clic, te deja cambiar cada cubo y escribe los archivos que necesita tu versión del juego. Bedrock funciona de otra manera, como verás más abajo.',
    ),
  ],
  quick: {
    title: 'En resumen',
    items: [
      ['En el Texture Pack Maker, muestra el ítem en la pestaña ', strong('Preview'), ' y pulsa ', strong('Editar forma'), '.'],
      ['Elige ', strong('Ítem 3D desde el sprite'), ' y luego ajusta los cubos y cómo se sostiene el ítem.'],
      ['Exporta el pack. Lleva el modelo en ', code('models/item/'), ' y, desde la 1.21.4, una definición de ítem en ', code('items/'), ' cuando hace falta.'],
    ],
  },
  howto: { name: 'Cómo hacer un ítem 3D en un texture pack de Minecraft', steps: MODEL_STEPS },
  sections: [
    {
      id: 'what',
      title: 'Qué es un modelo de Minecraft',
      body: [
        p('Java Edition 1.8 y posteriores dibujan la mayoría de bloques e ítems a partir de archivos de modelo del paquete de recursos:'),
        ul([
          [code('assets/minecraft/models/block/'), ' guarda los modelos de bloque, como ', code('oak_slab.json'), '. Un archivo de ', strong('estado de bloque'), ' en ', code('blockstates/'), ' indica qué modelo usa un bloque en cada estado: una losa abajo o arriba, un tronco tumbado.'],
          [code('assets/minecraft/models/item/'), ' guarda los modelos de ítem. La mayoría de ítems usan un modelo plano (', code('item/generated'), '): el juego convierte por sí solo el sprite de 16×16 en una forma fina. Desde la 1.21.4, una ', strong('definición de ítem'), ' en ', code('assets/minecraft/items/'), ' indica qué modelo muestra un ítem.'],
        ]),
        p('Un archivo de modelo tiene cuatro partes principales:'),
        ul([
          [code('textures'), ': nombres para las texturas que usa el modelo, como ', code('"oak_planks": "minecraft:block/oak_planks"'), '. ', code('particle'), ' es la textura de las partículas al romperlo.'],
          [code('elements'), ': los cubos. Cada uno va de una esquina (', code('from'), ') a la opuesta (', code('to'), '), medido en píxeles de un bloque de 16 × 16 × 16, y puede llegar de -16 a 32 en cada eje. Con ', code('rotation'), ' se gira un cubo.'],
          [code('faces'), ': para cada lado de un cubo (', code('down'), ', ', code('up'), ', ', code('north'), ', ', code('south'), ', ', code('west'), ', ', code('east'), '), la textura que muestra, la parte de la textura (', code('uv'), ') y ', code('cullface'), ', que omite la cara cuando un bloque completo tapa ese lado.'],
          [code('display'), ': cómo se gira, se mueve y se escala el modelo en el inventario (', code('gui'), '), en las manos, en el suelo, en un marco (', code('fixed'), ') y en la cabeza.'],
        ]),
        p('Este es un modelo de un solo cubo con forma de losa, ordenado como lo escribe el editor de modelos. Un archivo hecho en el editor incluye la vista de todos los lugares, no solo la del inventario:'),
        pre(MODEL_BLOCK_EXAMPLE.trimEnd()),
        p(
          'Los modelos hechos a mano suelen usar ',
          code('"parent"'),
          ' para tomar las texturas, los cubos o la vista de otro modelo. El editor de modelos escribe archivos completos: todo lo que leyó de los modelos padre va copiado dentro, así que tu archivo no depende de ningún otro.',
        ),
        callout('tip', 'Las coordenadas son píxeles', 'Un bloque mide 16 unidades en cada eje, así que 8 es medio bloque. El editor de modelos se ajusta a esta cuadrícula, o a ½ o ¼ de píxel, y muestra los tamaños como «16 = one block».'),
      ],
    },
    {
      id: 'steps',
      title: 'Hacer un ítem 3D paso a paso',
      body: [steps(MODEL_STEPS), figure(SHOTS.modelEditShape), figure(SHOTS.modelSpriteStart), figure(SHOTS.model3dSword)],
    },
    {
      id: 'sprite',
      title: 'Cómo funciona «3D item from sprite»',
      body: [
        p(
          'Un ítem plano es una sola imagen, su sprite, normalmente de 16×16 píxeles. Este punto de partida toma cada píxel que no es transparente y construye con ellos cubos de 1 píxel de grosor, centrados como los ítems planos del juego (de 7,5 a 8,5 en el eje Z). Los píxeles seguidos de una fila se unen en un cubo largo, y las filas iguales una debajo de otra en un rectángulo, así que la espada de diamante queda en 19 cubos en lugar de un cubo por píxel. Las caras que un píxel vecino tapa por completo se omiten.',
        ),
        p('Cada cara muestra los píxeles correspondientes del sprite. Tres píxeles seguidos, en las columnas 5 a 7 de la fila 3, dan este cubo:'),
        pre(MODEL_SPRITE_CUBE.trimEnd()),
        p(
          'La cara de delante (',
          code('south'),
          ') muestra los píxeles tal cual y la de atrás (',
          code('north'),
          ') reflejados, como se ve un dibujo por detrás. Los cubos siguen usando la textura del propio ítem (',
          code('#layer0'),
          '), así que si repintas el sprite, el ítem 3D cambia de color. Los píxeles que añades o borras solo cambian la forma cuando vuelves a elegir ',
          strong('Ítem 3D desde el sprite'),
          '. Los ítems de varias capas, como las pociones o la armadura de cuero, reciben cubos para cada capa, y el juego los sigue tiñendo.',
        ),
        p('Después, hazlo tuyo:'),
        ul([
          'Haz la hoja más gruesa: selecciona sus cubos y cambia su posición y tamaño en Z, por ejemplo de 7,5 y 1 a 7 y 2.',
          ['Añade un cubo para la guarda o una gema con el botón ', strong('+'), ' (o N) y da a sus caras otra textura en ', uiPath('Faces', 'Change'), '.'],
          ['Gira un cubo en ', strong('Rotation'), '. Antes de Minecraft 1.21.6 un cubo solo gira sobre un eje, -45°, -22,5°, 0°, 22,5° o 45°; el editor ofrece lo que acepta tu versión.'],
          'Deshaz cualquier cambio con Ctrl+Z.',
        ]),
      ],
    },
    {
      id: 'display',
      title: 'Cómo se sostiene: Display',
      body: [
        p('La pestaña ', strong('Vista'), ' muestra el modelo en seis lugares. Cada uno tiene un giro en grados, una posición en píxeles (hasta ±80) y un tamaño (1 es normal, 4 como máximo).'),
        table(
          ['En el editor', 'Dónde se ve', 'Nombre en el archivo'],
          [
            ['Inventory', 'Inventario y barra rápida', code('gui')],
            ['First person', 'En tu propia mano', [code('firstperson_righthand'), ' (la mano izquierda es su reflejo)']],
            ['Third person', 'En la mano de un jugador al que miras, o con la vista F5', code('thirdperson_righthand')],
            ['Ground', 'Tirado en el suelo', code('ground')],
            ['Item frame', 'En un marco', code('fixed')],
            ['Head', 'Puesto en la cabeza', code('head')],
          ],
        ),
        p(
          strong('Ítem 3D desde el sprite'),
          ' conserva la vista del propio ítem, así que una espada 3D se sostiene como la plana. ',
          strong('Game’s default'),
          ' devuelve un lugar a los valores del juego, y ',
          strong('No change'),
          ' quita el ajuste. Java 1.21.9 añadió el lugar ',
          code('on_shelf'),
          ' para las estanterías; el editor conserva el valor del modelo del juego.',
        ),
        figure(SHOTS.modelDisplay),
      ],
    },
    {
      id: 'flat',
      title: 'Mantener el icono plano en el inventario (1.21.4+)',
      body: [
        p(
          'Muchos packs 3D mantienen el icono plano de siempre en el inventario y muestran el modelo 3D solo en la mano. Desde Java 1.21.4, una definición de ítem puede elegir el modelo según dónde se muestra el ítem. Activa ',
          strong('Plano en el inventario'),
          ' en la pestaña ',
          strong('Modelo'),
          ' y el editor:',
        ),
        ul([
          ['guarda tu forma como un segundo modelo, ', code('models/item/diamond_sword_3d.json'), ', y deja el ', code('diamond_sword.json'), ' plano como está;'],
          ['escribe ', code('items/diamond_sword.json'), ', que muestra el modelo plano en el inventario (', code('gui'), '), en el suelo y en los marcos (', code('fixed'), '), y el 3D en todo lo demás:'],
        ]),
        pre(MODEL_FLAT_DEFINITION.trimEnd()),
        p('Las versiones anteriores a la 1.21.4 no tienen definiciones de ítem, así que un ítem muestra el mismo modelo en todas partes y la opción no aparece.'),
        figure(SHOTS.modelFlatInventory),
      ],
    },
    {
      id: 'blocks',
      title: 'Cambiar la forma de un bloque',
      body: [
        p(
          'Con los bloques es igual. Muestra un bloque en la pestaña Preview y pulsa ',
          strong('Editar forma'),
          '. El editor abre el modelo que usa el bloque en el estado que estás viendo, y el menú de arriba lista sus otros modelos, como la losa de arriba y la doble. Quédate con el modelo del juego o empieza desde ',
          strong('Full cube'),
          ', ',
          strong('Slab'),
          ', ',
          strong('Cross (plant)'),
          ' o ',
          strong('Empty'),
          ', y después añade, mueve y cambia el tamaño de los cubos. Para convertir la piedra en un escalón basta el punto de partida Slab y un cubo más:',
        ),
        figure(SHOTS.modelBlock),
        ul([
          [strong('Modelos compartidos: '), 'algunos bloques usan el mismo archivo de modelo. Si otro bloque usa el modelo que editas, el editor te dice cuál; también cambia.'],
          [strong('Los ítems van aparte: '), 'un ítem que muestra un modelo de bloque, como una losa en la mano, recibe su propio modelo de ítem cuando editas el ítem, así que el bloque conserva su forma.'],
          [strong('Solo cambia el aspecto: '), 'la caja de colisión, el choque y la luz salen del código del juego. Un bloque de piedra con forma de escalón te sigue frenando como un bloque completo, y los bloques de al lado siguen ocultando las caras que lo tocan, lo que puede dejar huecos por los que se ve a través.'],
          [strong('Bloques que dibuja el código: '), 'los cofres, camas, carteles, estandartes y otros bloques que dibuja el propio juego no tienen modelo de bloque, así que no ofrecen Edit shape. Los ítems que dibuja el código, como el escudo, sí pueden recibir un modelo, que sustituye ese aspecto.'],
        ]),
        p(
          'La piedra y algunos otros bloques eligen al azar entre dos modelos: la piedra y una copia reflejada, cada una también girada. ',
          strong('Use for every random variant'),
          ' en la pestaña Model pone tu forma en todos ellos escribiendo el archivo de estado del bloque. La entrada ',
          code('"y": 180'),
          ' mantiene el giro al azar, y ',
          code('weight'),
          ' indica con qué frecuencia se elige cada entrada:',
        ),
        pre(MODEL_STONE_BLOCKSTATE.trimEnd()),
      ],
    },
    {
      id: 'files',
      title: 'Qué archivos van en el pack',
      body: [
        table(
          ['Qué cambias', 'Archivos en el pack'],
          [
            ['Un ítem 3D', code(MODEL_FILES.sword.latest[0])],
            ['Un ítem 3D, plano en el inventario (1.21.4+)', [code(MODEL_FILES.swordFlat.latest[0]), ' y ', code(MODEL_FILES.swordFlat.latest[1])]],
            ['La forma de un bloque', code(MODEL_FILES.slab.latest[0])],
            ['La forma de un bloque en cada variante al azar', [code(MODEL_FILES.stoneEvery.latest[0]), ' y ', code(MODEL_FILES.stoneEvery.latest[1])]],
          ],
        ),
        p(
          'Todas las rutas están dentro de ',
          code('assets/minecraft/'),
          '. Todas las versiones de Java desde la 1.8 reciben los mismos archivos; solo lo de plano en el inventario necesita la 1.21.4 o posterior. El editor solo añade una definición de ítem o un estado de bloque cuando el juego lo necesita, y los archivos de modelo que ya hay en un pack que abres se conservan y se pueden editar. Al exportar, cada modelo se revisa para tu versión del juego y recibes un aviso de todo lo que no cargaría.',
        ),
        h3('Qué cambió entre versiones'),
        table(
          ['Versión', 'Qué cambió en los modelos'],
          [
            ['1.8', 'Los modelos de bloques e ítems pasaron a ser archivos JSON que los paquetes de recursos pueden sustituir. Los cubos giran sobre un eje, -45°, -22,5°, 0°, 22,5° o 45°.'],
            ['1.13', ['Las carpetas de texturas pasaron de ', code('blocks'), ' e ', code('items'), ' a ', code('block'), ' e ', code('item'), ', así que los nombres de textura de los modelos también cambiaron.']],
            ['1.15.2', [code('gui_light'), ' indica si el icono del inventario se ilumina de lado (bloques) o de frente (ítems).']],
            ['1.19.3', ['Las texturas de los modelos deben estar en una carpeta que lean los atlas de texturas del juego, como ', code('textures/block/'), ' o ', code('textures/item/'), '.']],
            ['1.21.4', ['Las definiciones de ítem en ', code('items/'), ' eligen el modelo de un ítem, también según dónde se muestra.']],
            ['1.21.6', 'Los cubos pueden girar cualquier ángulo de -45° a 45°.'],
            ['1.21.9', ['Nuevo lugar de vista ', code('on_shelf'), '.']],
            ['1.21.11', 'Los cubos pueden girar sobre varios ejes a la vez y cualquier ángulo.'],
          ],
        ),
        p('El editor de modelos sigue estas reglas para la versión para la que está hecho tu pack.'),
      ],
    },
    {
      id: 'install',
      title: 'Instalarlo y probarlo',
      body: [
        steps([
          ['Pulsa ', strong('Listo'), ' para salir del editor de modelos y luego exporta el pack con ', strong('Exportar'), ' como ', code('.zip'), '.'],
          ['En Minecraft abre ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', suelta ahí el zip (sin descomprimir) y mueve el pack a ', strong('Seleccionados'), ', por encima de otros packs.'],
          'Sostén el ítem, pulsa F5 para la tercera persona, tíralo al suelo y ponlo en un marco para revisar cada vista.',
          'Después de cambiar el modelo, exporta de nuevo, sustituye el zip y pulsa F3 + T en el juego para recargar los packs.',
        ]),
        p('Más ayuda: ', link('/guides/install-resource-packs', 'Cómo instalar paquetes de recursos'), ' y ', link('/guides/texture-pack-not-working', 'El texture pack no funciona'), '.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition',
      body: [
        p('Los packs de Bedrock funcionan de otra manera, y el editor de modelos solo hace modelos de Java:'),
        ul([
          [strong('Bloques: '), 'un paquete de recursos de Bedrock no puede cambiar la forma de los bloques del juego. Un bloque con forma propia es un bloque nuevo, añadido por un complemento con un paquete de comportamiento y un archivo de geometría.'],
          [strong('Ítems en la mano: '), 'Bedrock da a los ítems un modelo 3D en la mano con attachables, archivos de un paquete de recursos que usan geometría y animaciones de Bedrock. El Texture Pack Maker no los crea; ', ext('https://www.blockbench.net/', 'Blockbench'), ' sí.'],
          [strong('Un punto de partida: '), 'en el menú del editor de modelos, ', strong('Descargar como geometría de Bedrock'), ' guarda tu modelo como un archivo ', code('.geo.json'), ' (formato 1.12.0, un hueso, todos los cubos) para importarlo en Blockbench o en un complemento. La geometría de Bedrock usa una sola textura, así que cada cara conserva su sitio en su propia textura.'],
        ]),
        p('En un pack de Bedrock, ', strong('Editar forma'), ' explica esto en lugar de abrir el editor. Pintar texturas funciona como siempre.'),
      ],
    },
    {
      id: 'problems',
      title: 'Problemas frecuentes',
      body: [
        ul([
          [strong('Caras moradas y negras: '), 'una cara usa una textura que el juego no encuentra: un nombre (', code('#…'), ') que no está en ', code('textures'), ', un archivo que no está ni en el juego ni en el pack, o, desde la 1.19.3, una textura fuera de las carpetas del atlas. La pestaña Model lista estos problemas con el cubo en el que están.'],
          [strong('Un cubo morado y negro en lugar del modelo: '), 'el archivo no se cargó. Las causas habituales son un JSON roto, un cubo fuera de -16 a 32 o un giro que la versión no permite. El registro del juego nombra el archivo.'],
          [strong('El modelo no aparece: '), 'comprueba que el pack está seleccionado y por encima de otros packs, que el archivo tiene exactamente el nombre y la carpeta del modelo que sustituye y, desde la 1.21.4, que un modelo nuevo (como una copia ', code('_3d'), ') tiene una definición de ítem que lo usa.'],
          [strong('Bien en la mano, raro en el inventario: '), ['ajusta la vista Inventory, prueba la otra luz del inventario (de lado o de frente) o activa ', strong('Plano en el inventario'), '.']],
          [strong('Demasiados cubos: '), 'cada cubo añade caras que dibujar. Para un ítem en la mano apenas importa, pero un bloque colocado miles de veces debe ser sencillo. Quédate con los cubos unidos que crea 3D item from sprite en lugar de dividirlos.'],
          [strong('Un ángulo no está permitido: '), 'antes de la 1.21.6 un cubo gira en pasos de 22,5° hasta 45°, sobre un eje. Para un cuarto de vuelta, intercambia el tamaño del cubo en dos ejes; otras formas, constrúyelas con más cubos.'],
        ]),
        p('Más soluciones para packs en general: ', link('/guides/texture-pack-not-working', '¿El texture pack no funciona? Soluciones'), '.'),
      ],
    },
  ],
  faq: [
    {
      id: 'mods',
      q: '¿Necesito OptiFine o un mod para los ítems 3D?',
      a: [p('No. Los paquetes de recursos de Java pueden sustituir modelos de bloques e ítems desde la 1.8, así que un pack con archivos de modelo funciona en el juego normal. Cambia todos los ítems de ese tipo.')],
    },
    {
      id: 'renamed',
      q: '¿Puede ser 3D solo un ítem renombrado?',
      a: [
        p(
          'Sí. Un simple cambio de modelo afecta a todos los ítems de un tipo, pero una textura por nombre puede tener su propia forma 3D: en Java 1.21.5 y posteriores la definición de ítem elige ese modelo por el nombre del ítem, y las versiones anteriores reciben archivos CIT de OptiFine. Desde la 1.21.4, las definiciones de ítem también pueden elegir un modelo según ',
          code('custom_model_data'),
          ' o el componente ',
          code('item_model'),
          ', que los servidores y los creadores de mapas ponen con comandos. ',
          link('/guides/rename-items-texture-pack', 'Cómo funciona renombrar objetos'),
          '.',
        ),
      ],
    },
    {
      id: 'bedrock',
      q: '¿Puedo hacer ítems 3D en Bedrock?',
      a: [p('Sí, con attachables en un paquete de recursos de Bedrock, hechos con una herramienta como Blockbench. Este editor de modelos hace modelos de Java, pero puede descargar un modelo como geometría de Bedrock para empezar. Los paquetes de recursos de Bedrock no pueden cambiar la forma de los bloques del juego.')],
    },
    {
      id: 'blockbench',
      q: '¿Puedo usar modelos hechos en Blockbench?',
      a: [p('Sí. Los modelos de bloque e ítem de Java exportados desde Blockbench son archivos de modelo normales. Ponlos en tu pack con el nombre del modelo que sustituyen y abre el pack con ', strong('Abrir un pack'), ': los archivos se conservan, y el editor de modelos puede abrirlos y cambiarlos.')],
    },
    {
      id: 'undo',
      q: '¿Cómo vuelvo a la forma original?',
      a: [p('En el menú del editor de modelos, elige ', strong('Put back the original model'), '. Tus archivos de ese modelo se quitan del pack y el juego vuelve a usar su modelo.')],
    },
    {
      id: 'phone',
      q: '¿Puedo hacer ítems 3D en el móvil?',
      a: [p('Sí. En el móvil la vista 3D queda encima de los paneles y trabajas con el dedo. El pack sigue siendo de Java, así que juegas con él en un ordenador.')],
    },
  ],
  ctaLabel: 'Abrir Texture Pack Maker',
};

// ---------------------------------------------------------------- PvP pack

const PVP_STEPS: Child[] = [
  ['Abre el ', link('/textures', 'Texture Pack Maker'), ', ponle nombre a tu pack y elige ', strong('Pack PvP / FPS'), '. Activa ', strong('También un pack de FPS'), ' si quieres texturas 8× y sin animaciones.'],
  ['Elige Java o Bedrock y la versión a la que juegas, por ejemplo Java 1.8.9 para servidores PvP de 1.8, y pulsa ', strong('Crear pack PvP'), '.'],
  ['El editor carga las texturas de esa versión y activa el preset PvP: fuego bajo, cristal transparente, sin borde de calabaza, una mira más limpia, espadas más pequeñas y un escudo más bajo, si la versión los tiene.'],
  ['En la pestaña ', strong('PvP'), ', cambia lo que quieras: la altura del fuego, el diseño de la mira, el tamaño de la espada, la altura del escudo. Cada cambio se puede deshacer desde su mensaje.'],
  'Opcional: pinta cualquier otra cosa, como colores de lana más claros o una espada más corta.',
  ['Pulsa ', strong('Exportar'), ', pon el pack en Minecraft y selecciónalo por encima de tus otros packs.'],
];

const pvpLabel = (l: string) => l;

const pvpPack: GuideText = {
  image: SHOTS.pvpTweaks,
  intro: [
    p(
      'Un texture pack PvP cambia lo que te estorba en una pelea: el fuego que tapa media pantalla cuando ardes, el cristal a través del que no ves, la vista oscura de la calabaza, una mira grande y una espada que tapa al jugador al que golpeas. Los packs de FPS van más allá y hacen las texturas más pequeñas y quietas para que los ordenadores menos potentes aguanten. Todo son archivos normales de un paquete de recursos, sin mods. El ',
      link('/textures', 'Texture Pack Maker'),
      ' los crea en tu navegador con un interruptor para cada cosa, para Java 1.8.9 (la versión en la que se basan muchos servidores PvP) hasta ',
      LATEST,
      ', y en parte para Bedrock.',
    ),
  ],
  quick: {
    title: 'En resumen',
    items: [
      ['En el Texture Pack Maker, elige ', strong('Pack PvP / FPS'), ' y la versión de Minecraft a la que juegas, y luego ', strong('Crear pack PvP'), '.'],
      ['En la pestaña ', strong('PvP'), ', elige la altura del fuego, la mira, el tamaño de la espada y las opciones de FPS que quieras.'],
      ['Exporta el pack y selecciónalo en Minecraft por encima de tus otros packs.'],
    ],
  },
  howto: { name: 'Cómo hacer un texture pack PvP con Texture Pack Maker', steps: PVP_STEPS },
  sections: [
    {
      id: 'what',
      title: 'Qué cambia un pack PvP',
      body: [
        p('La mayoría de los packs PvP y de FPS, de los packs de Bedwars a los de “FPS boost”, mezclan los mismos pocos cambios. Cada uno es un interruptor en la pestaña PvP del editor:'),
        table(
          ['Cambio', 'Qué hace', 'Java', 'Bedrock'],
          [
            ['Fuego bajo', 'Las llamas de tu pantalla quedan más abajo cuando ardes.', 'Todas las versiones', 'No'],
            ['Cristal transparente', 'El cristal, el cristal tintado y los paneles se ven a través por dentro y mantienen el borde.', 'Todas las versiones', 'Sí'],
            ['Sin borde de calabaza', 'Llevar una calabaza tallada ya no oscurece la pantalla.', 'Todas las versiones', 'Sí'],
            ['Mira personalizada', 'Una mira más pequeña: un punto, una cruz pequeña, una cruz con hueco, un círculo o un aspa, o una dibujada por ti.', 'Todas las versiones', 'Sí'],
            ['Espadas más pequeñas', 'Las espadas, o todas las armas, se ven más pequeñas y bajas en primera persona.', '1.8 o posterior', 'No'],
            ['Escudo más bajo', 'El escudo queda más abajo en primera persona, también al bloquear.', '1.9 o posterior', 'No'],
            ['Texturas 8×', 'Bloques (y objetos) a 8 × 8 píxeles.', 'Todas las versiones', 'Sí'],
            ['Sin animaciones', 'El agua, la lava, el fuego y los portales se quedan quietos.', 'Todas las versiones', 'No'],
          ],
        ),
        p('Cada interruptor escribe archivos normales del pack, así que puedes seguir pintando encima. Al desactivar uno vuelven los archivos que cambió, salvo los que hayas pintado o editado después. La tabla del final da los archivos exactos de cada versión.'),
      ],
    },
    {
      id: 'steps',
      title: 'Un pack PvP paso a paso',
      body: [steps(PVP_STEPS), figure(SHOTS.pvpStart), figure(SHOTS.pvpTweaks)],
    },
    {
      id: 'fire',
      title: 'Fuego bajo',
      body: [
        p(
          'Java dibuja el fuego de la pantalla con una sola textura: ',
          code('textures/block/fire_1.png'),
          ' (',
          code('textures/blocks/fire_layer_1.png'),
          ' antes de 1.13). Es una tira animada de 32 fotogramas, y el fuego bajo mueve las llamas de cada fotograma 5, 8 u 11 píxeles de 16 hacia abajo (',
          strong('Bajo'),
          ', ',
          strong('Más bajo'),
          ', ',
          strong('Mínimo'),
          '), para que la parte de arriba de la pantalla quede libre. La animación sigue.',
        ),
        p(
          'Los bloques de fuego usan la misma textura, así que un pack de fuego bajo sencillo también deja cortado el fuego del mundo. Con ',
          strong('Dejar los bloques de fuego como están'),
          ' (Java 1.8 o posterior), el pack recibe una copia de la textura original, ',
          code('fire_1_world.png'),
          ', y los modelos de los bloques de fuego pasan a usarla. Los jugadores y mobs que arden siguen mostrando las llamas bajas.',
        ),
      ],
    },
    {
      id: 'glass',
      title: 'Cristal transparente y sin borde de calabaza',
      body: [
        p(
          'El cristal transparente mantiene el anillo exterior de píxeles, uno a 16× y dos a 32×, y deja transparente todo lo de dentro. Eso afecta a ',
          code('glass.png'),
          ' y a las 16 texturas de cristal tintado (',
          code('red_stained_glass.png'),
          ', etc.; antes de 1.13 ',
          code('glass_red.png'),
          ', con ',
          code('glass_silver.png'),
          ' para el gris claro). Los paneles de cristal usan las mismas texturas, así que también quedan transparentes. Elige ',
          strong('Tinte suave'),
          ' para que el cristal tintado conserve un color tenue y los equipos se sigan distinguiendo.',
        ),
        p('Sin borde de calabaza cambia ', code('textures/misc/pumpkinblur.png'), ', la imagen que el juego pone sobre tu vista mientras llevas una calabaza tallada, por una totalmente transparente del mismo tamaño. En Bedrock el archivo es también ', code('textures/misc/pumpkinblur.png'), '.'),
      ],
    },
    {
      id: 'crosshair',
      title: 'Mira personalizada',
      body: [
        p('Dónde está la mira depende de la versión:'),
        ul([
          [strong('Java 1.20.1 y anteriores, y Bedrock: '), 'el cuadrado de 16 × 16 de arriba a la izquierda de ', code('textures/gui/icons.png'), ', una hoja que también tiene los corazones, el hambre y la armadura. Solo cambia ese cuadrado.'],
          [strong('Java 1.20.2 y posteriores: '), 'su propio archivo de 15 × 15, ', code('textures/gui/sprites/hud/crosshair.png'), '.'],
        ]),
        p(
          'Elige uno de los cinco diseños, dibujados para el editor, o pulsa ',
          strong('Dibujar la tuya'),
          ': el editor abre la textura de la mira y, si es una hoja, te selecciona el cuadrado de la mira. Java dibuja la mira invertida sobre lo que hay detrás, así que píntala en blanco o gris; los demás colores salen cambiados. El juego centra el píxel del medio, (7, 7).',
        ),
        figure(SHOTS.pvpCrosshair),
      ],
    },
    {
      id: 'swords',
      title: 'Espadas más pequeñas y un escudo más bajo',
      body: [
        p(
          'Cómo se ve un objeto en tu mano lo decide la parte ',
          code('display'),
          ' de su archivo de modelo: una rotación, una posición y un tamaño para cada lugar donde se muestra. Las espadas más pequeñas solo cambian la primera persona, al 80, 65 o 50 % del tamaño y un poco más abajo, para que la empuñadura siga cerca de la mano. Los demás jugadores, la tercera persona y el inventario siguen mostrando la espada normal. ',
          strong('Todas las armas'),
          ' hace lo mismo con las hachas, la maza y las lanzas, si tu versión las tiene.',
        ),
        p('Java 1.8 tiene una sola entrada, ', code('firstperson'), ', en el archivo de cada espada. Así queda la espada de diamante con ', strong('Más pequeño'), ':'),
        pre(PVP_SWORD_189.trimEnd()),
        p(
          'Desde 1.9 hay dos entradas, ',
          code('firstperson_righthand'),
          ' y ',
          code('firstperson_lefthand'),
          ', y las espadas las toman de ',
          code('item/handheld'),
          '. El archivo mantiene su modelo padre, así que la espada sigue siendo un objeto plano, y recibe las dos entradas:',
        ),
        pre(PVP_SWORD_LATEST.trimEnd()),
        p(
          'El escudo más bajo baja el escudo 3 o 6 píxeles en ',
          code('models/item/shield.json'),
          ' y ',
          code('shield_blocking.json'),
          ' (Java 1.9 o posterior; desde 1.21.4 el juego sigue leyendo de estos archivos cómo se sostiene el escudo). Si hiciste tu propio modelo de espada o escudo en el ',
          link('/guides/make-3d-items-texture-pack', 'editor de modelos'),
          ', solo cambian sus entradas de primera persona y tu forma se mantiene.',
        ),
      ],
    },
    {
      id: 'fps',
      title: 'Más FPS: texturas 8× y sin animaciones',
      body: [
        p(
          strong('Texturas 8×'),
          ' reduce las texturas de bloques, y si quieres las de objetos, a 8 × 8 píxeles al exportar. Las hojas, el cristal y las plantas mantienen los bordes nítidos. ',
          strong('Sin animaciones'),
          ' deja solo el primer fotograma de las texturas animadas y quita la animación del archivo ',
          code('.mcmeta'),
          ', así el juego deja de actualizarlas en cada tick (Java; las brújulas y los relojes siguen funcionando). Las dos son capas de efectos, que también aparecen en la pestaña Efectos, así que tus propias texturas no cambian.',
        ),
        callout(
          'info',
          '¿Cuánto más rápido?',
          'Las texturas más pequeñas y quietas usan menos memoria de vídeo y menos trabajo por fotograma, lo que ayuda sobre todo en ordenadores antiguos y gráficos integrados. Las mayores mejoras de FPS vienen de la distancia de renderizado, las partículas y mods como Sodium u OptiFine, que un texture pack no puede cambiar.',
        ),
      ],
    },
    {
      id: 'files',
      title: 'Qué archivos van en el pack',
      body: [
        table(
          ['', ...PVP_EXAMPLE_FILES.map((e) => pvpLabel(e.label))],
          [
            ['Fuego bajo', ...PVP_EXAMPLE_FILES.map((e) => (e.files.lowFire ? code(e.files.lowFire) : '—'))],
            ['Cristal transparente', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.glass))],
            ['Sin borde de calabaza', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.pumpkin))],
            ['Mira', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.crosshair))],
            ['Espadas más pequeñas', ...PVP_EXAMPLE_FILES.map((e) => (e.files.sword ? code(e.files.sword) : '—'))],
            ['Escudo más bajo', ...PVP_EXAMPLE_FILES.map((e) => (e.files.shield ? code(e.files.shield) : '—'))],
          ],
        ),
        p('El cristal representa a todas las texturas de cristal que hay a su lado, y la espada a todas las espadas. El editor calcula las rutas para la versión de tu pack, así que no tienes que hacerlo tú.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition',
      body: [
        p('El cristal transparente, sin borde de calabaza, la mira y las texturas 8× funcionan en un pack de Bedrock. Los demás aparecen desactivados allí, con el motivo:'),
        ul([
          [strong('Fuego bajo: '), 'Bedrock dibuja el fuego de tu pantalla a su manera, y un texture pack no puede bajarlo de forma fiable.'],
          [strong('Espadas y escudo: '), 'Bedrock coloca los objetos en la mano con archivos attachable, como los add-ons, y el editor no los crea.'],
          [strong('Sin animaciones: '), 'Bedrock anima las texturas con una lista de fotogramas en ', code('flipbook_textures.json'), ' que un pack no puede quitar.'],
        ]),
        figure(SHOTS.pvpBedrock),
      ],
    },
    {
      id: 'install',
      title: 'Instalar y probar',
      body: [
        steps([
          ['Pulsa ', strong('Exportar'), ' y descarga el ', code('.zip'), ' (Java) o el ', code('.mcpack'), ' (Bedrock).'],
          ['Java: abre ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', suelta el zip dentro y mueve el pack arriba del todo en ', strong('Seleccionados'), '. Bedrock: abre el .mcpack y activa el pack en ', uiPath('Ajustes', 'Recursos globales'), '.'],
          'Préndete fuego, mira a través del cristal, ponte una calabaza y sujeta una espada y un escudo para comprobar cada cambio.',
        ]),
        p(
          '¿No sale lo que esperabas? Puede que otro pack por encima del tuyo cambie los mismos archivos. Más ayuda: ',
          link('/guides/install-resource-packs', 'Cómo instalar paquetes de recursos'),
          ' y ',
          link('/guides/texture-pack-not-working', 'El texture pack no funciona'),
          '.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'allowed',
      q: '¿Se permiten los texture packs PvP en los servidores?',
      a: [p('Un texture pack solo cambia cómo se ve el juego, y estos cambios (fuego más bajo, cristal transparente, una espada más pequeña) son de los que permiten la mayoría de los servidores. Los packs que muestran lo que no podrías ver, como menas a través de la piedra, suelen estar prohibidos. Cada servidor tiene sus reglas, así que revísalas.')],
    },
    {
      id: 'fps',
      q: '¿Un pack de FPS da de verdad más FPS?',
      a: [p('Algo, sobre todo en ordenadores menos potentes: las texturas 8× usan menos memoria de vídeo y las texturas quietas ahorran trabajo en cada tick. En un PC rápido la diferencia es pequeña. La distancia de renderizado, las partículas y mods como Sodium u OptiFine importan mucho más.')],
    },
    {
      id: 'version',
      q: '¿Para qué versión hago mi pack PvP?',
      a: [p('Para la versión a la que juegas. Muchos servidores PvP usan la 1.8.9, y un pack de 1.8.9 tiene otros nombres de archivo que uno moderno. Para usar un pack en varias versiones, elige un rango en la pestaña ', strong('Pack'), ': el juego lo muestra como compatible, pero los archivos solo funcionan donde coinciden los nombres.')],
    },
    {
      id: 'short',
      q: '¿Puedo hacer una espada corta en vez de pequeña?',
      a: [p('Sí: pinta una hoja más corta en la textura de la espada, como hacen muchos packs de 1.8.9. Eso cambia la espada en todas partes, también en el inventario y en las manos de otros jugadores. Espadas más pequeñas solo cambia lo grande que se ve en tu propia mano. Puedes hacer las dos cosas.')],
    },
    {
      id: 'crosshair',
      q: '¿Por qué mi mira de color sale de otro color?',
      a: [p('Java dibuja la mira invertida sobre lo que hay detrás: una mira blanca se ve oscura sobre un cielo claro y clara sobre suelo oscuro. Los colores se mezclan con el fondo de la misma forma. Usa blanco o gris.')],
    },
    {
      id: 'mods',
      q: '¿Puede un texture pack añadir zoom, un contador de FPS o quitar la niebla?',
      a: [p('No. El zoom, los contadores de FPS y de teclas, correr siempre, quitar la niebla y el desenfoque de movimiento necesitan un mod (OptiFine, Sodium y otros), un cliente PvP o los ajustes del propio juego. Un pack solo cambia texturas, modelos, sonidos y archivos parecidos.')],
    },
  ],
  ctaLabel: 'Hacer un pack PvP',
};

const PBR_STEPS: Child[] = [
  ['Abre ', link('/textures', 'Texture Pack Maker'), ' y crea un pack para Java o Bedrock, o abre uno que ya tengas.'],
  'Elige una textura de bloque o de objeto, por ejemplo la mena de diamante, y abre la pestaña Material, junto a Vista previa.',
  ['Escoge un material rápido como ', strong('Metal'), ', ', strong('Cristal'), ' o ', strong('Puntos luminosos'), '. El bloque 3D iluminado lo muestra bajo un sol que se mueve.'],
  ['Ajusta ', strong('Brillo'), ', ', strong('Metal'), ', ', strong('Luz propia'), ' y ', strong('Luz a través'), ' para toda la textura, o añade una parte (píxeles de colores vivos, claros u oscuros, ciertos colores o una zona que selecciones) con valores propios.'],
  ['Activa ', strong('Relieve a partir de los colores'), ' y elige la intensidad; luego usa ', strong('Usar en texturas parecidas'), ' para dar el mismo material a todas las menas, tablones o troncos.'],
  ['Pulsa ', strong('Exportar'), '. Java recibe ', code('_n.png'), ' y ', code('_s.png'), ' junto a cada textura; Bedrock, conjuntos de texturas y la capacidad ', code('pbr'), '.'],
];

const pbrPack: GuideText = {
  intro: [
    p(
      'Un texture pack PBR da a los bloques algo más que colores: cuánto brillan, qué partes son de metal, cuáles emiten luz y cuánto relieve tienen bajo la luz. Los Visuales vibrantes de Minecraft Bedrock leen estos mapas de conjuntos de texturas, y en Java los shaders PBR para Iris y OptiFine los leen en el formato labPBR. ',
      link('/textures', 'Texture Pack Maker'),
      ' crea ambos en tu navegador a partir de tus texturas, con materiales rápidos como metal, cristal y puntos luminosos de mena.',
    ),
  ],
  quick: {
    title: 'En resumen',
    items: [
      ['Abre una textura y la pestaña ', strong('Material'), '.'],
      ['Elige un material rápido y ajusta el brillo, el metal, la luz propia y el relieve en el bloque 3D iluminado.'],
      ['Exporta: el editor escribe los archivos correctos para tu edición junto a las texturas.'],
    ],
  },
  howto: { name: 'Cómo hacer un texture pack PBR con Texture Pack Maker', steps: PBR_STEPS },
  sections: [
    {
      id: 'maps',
      title: 'Qué hacen los mapas',
      body: [
        p('Cada píxel de una textura recibe unos números más. La pestaña Material los llama por lo que ves; la tabla muestra dónde va cada uno en los archivos:'),
        table(
          ['En el editor', 'Qué hace', 'Java (labPBR)', 'Bedrock (conjunto de texturas)'],
          [
            ['Brillo', 'Las superficies lisas muestran reflejos nítidos; las ásperas se ven mates.', [code('_s'), ' rojo: lisura'], ['MER azul: rugosidad']],
            ['Metal', 'El metal refleja el cielo con su propio color, como el hierro o el oro.', [code('_s'), ' verde: 230–255'], ['MER rojo: metalicidad']],
            ['Luz propia', 'Emite luz, también de noche, como la piedra luminosa o las gemas de las menas.', [code('_s'), ' alfa: 0–254'], ['MER verde: emisión']],
            ['Luz a través', 'La luz pasa por las partes finas, como en las hojas.', [code('_s'), ' azul: 65–255'], ['MERS alfa (solo Visuales vibrantes)']],
            ['Relieve', 'La luz y la sombra muestran bultos y hendiduras en una cara plana.', [code('_n'), ' rojo y verde, altura en alfa'], ['Un mapa de normales']],
          ],
        ),
        p('Sin material, una textura se ve como siempre. En Java la textura de color se queda donde está y los mapas van a su lado.'),
      ],
    },
    {
      id: 'steps',
      title: 'Paso a paso',
      body: [steps(PBR_STEPS)],
    },
    {
      id: 'parts',
      title: 'Puntos luminosos de mena y otras partes',
      body: [
        p(
          'Una parte da valores propios a algunos píxeles. ',
          strong('Píxeles de colores vivos'),
          ' encuentra las gemas de una mena entre la piedra gris, ',
          strong('Píxeles claros'),
          ' la luz de una lámpara, ',
          strong('Píxeles de ciertos colores'),
          ' justo los colores en los que haces clic, y ',
          strong('Una zona que selecciones'),
          ' un rectángulo trazado con la herramienta de selección. Una imagen pequeña muestra qué píxeles cubre cada parte.',
        ),
        p(
          strong('Usar en texturas parecidas'),
          ' copia el material a los otros lados del mismo bloque y a cada textura cuyo nombre acaba o empieza por la misma palabra: todas las texturas ',
          code('*_ore'),
          ', todas las ',
          code('oak_*'),
          ', etc. Cada una conserva sus propios colores, así que las partes y el relieve siguen sus píxeles.',
        ),
      ],
    },
    {
      id: 'java',
      title: 'Java: mapas labPBR para shaders',
      body: [
        p(
          'Java no tiene PBR propio: lo dibuja un shader pack en Iris u OptiFine. El editor escribe los dos mapas labPBR junto a cada textura, por ejemplo ',
          code('assets/minecraft/textures/block/stone_n.png'),
          ' y ',
          code('stone_s.png'),
          ' (',
          code('textures/blocks/'),
          ' antes de 1.13), al tamaño con el que se exporta la textura. La lisura es perceptual (1 menos la rugosidad), los materiales que no son metal reciben un F0 de alrededor del 4 % y un píxel sin luz propia tiene alfa 255, para que las imágenes sin alfa nunca brillen.',
        ),
        p(
          'Activa un shader que lea mapas labPBR; en sus ajustes suele llamarse labPBR o compatibilidad con paquetes de recursos, y el shader decide la fuerza de los reflejos y de la luz. Los shaders del ',
          link('/shaders', 'creador de shaders'),
          ' de esta web todavía no usan estos mapas.',
        ),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock: conjuntos de texturas para los Visuales vibrantes',
      body: [
        p('Bedrock lee un conjunto de texturas junto a la textura de color. Los puntos luminosos y el relieve son imágenes:'),
        pre(PBR_TEXTURE_SET.trimEnd()),
        p('Un solo valor para toda la textura no necesita imagen:'),
        pre(PBR_UNIFORM_SET.trimEnd()),
        p(
          'La luz a través es el cuarto canal de ',
          code('metalness_emissive_roughness_subsurface'),
          ' (formato 1.21.30, solo Visuales vibrantes) y se guarda como TGA para que su alfa quede tal cual. Un conjunto de texturas solo puede nombrar imágenes del mismo pack, así que el editor añade también la textura de color, aunque no la hayas pintado. El pack declara la capacidad ',
          code('pbr'),
          ', sin la cual los Visuales vibrantes se quedan apagados:',
        ),
        pre(PBR_MANIFEST.trimEnd()),
        p(
          'El juego tiene conjuntos de texturas propios para la mayoría de los bloques. Con los Visuales vibrantes, uno del juego mostraría su textura de color en lugar de la tuya, así que cada textura que cambies sin material recibe una copia del conjunto del juego en tu pack. ',
          link('/guides/bedrock-vibrant-visuals-settings', 'Los ajustes de Visuales vibrantes, explicados'),
          '.',
        ),
      ],
    },
    {
      id: 'open',
      title: 'Abrir un pack con mapas PBR',
      body: [p('Abre un pack de Java con mapas labPBR o uno de Bedrock con conjuntos de texturas, y sus mapas aparecen en la pestaña Material de sus texturas. Se exportan exactamente como estaban hasta que cambies ese material.')],
    },
  ],
  faq: [
    {
      id: 'rtx',
      q: '¿Necesito una tarjeta gráfica RTX?',
      a: [p('No. Los Visuales vibrantes funcionan en muchos PC, consolas y móviles recientes, y los shaders labPBR funcionan en la mayoría de las tarjetas gráficas que pueden usar shaders. El modo de trazado de rayos, más antiguo, de Bedrock lee los mismos conjuntos de texturas, salvo los materiales que dejan pasar la luz: esos usan una capa que solo leen los Visuales vibrantes.')],
    },
    {
      id: 'same',
      q: '¿Por qué mi pack se ve igual en el juego?',
      a: [p('Bedrock: pon el modo de gráficos en Visuales vibrantes y coloca el pack arriba del todo en los recursos globales. Java: activa un shader compatible con labPBR y revisa su ajuste de materiales o de paquetes de recursos. Sin uno de los dos, Minecraft solo muestra los colores.')],
    },
    {
      id: 'items',
      q: '¿Los materiales funcionan en objetos y criaturas?',
      a: [p('Sí, con los Visuales vibrantes y en la mayoría de los shaders labPBR. El editor siempre escribe mapas de normales, nunca mapas de altura, porque los Visuales vibrantes no pueden usar mapas de altura en los objetos.')],
    },
    {
      id: 'metal',
      q: '¿Por qué el metal debería ser 0 o 100?',
      a: [p('Un material es de metal o no lo es, y tanto labPBR como los Visuales vibrantes tratan cada píxel como una cosa o la otra. Los valores intermedios se ven grises y apagados. Para una piedra brillante, sube el Brillo y deja el Metal en 0.')],
    },
  ],
  ctaLabel: 'Abrir Texture Pack Maker',
};

const NAMES_STEPS: Child[] = [
  ['Abre el ', link('/textures', 'Texture Pack Maker'), ' y crea un paquete de Java, o abre uno que ya tengas.'],
  ['Abre la textura de un objeto, por ejemplo la espada de diamante, y elige ', strong('Texturas por nombre'), ' en su menú (⋮), o ', strong('Nombres'), ' debajo de la vista previa 3D.'],
  ['Escribe el nombre, por ejemplo ', strong('Excalibur'), '. Añade más nombres si deben compartir la textura.'],
  ['Pulsa ', strong('Crear y pintar'), '. La nueva textura empieza como una copia de la del objeto, así que pinta encima. ', strong('Forma 3D'), ' le da también un modelo propio.'],
  ['Pulsa ', strong('Exportar'), ', instala el paquete, renombra el objeto en un yunque exactamente con ese nombre y tenlo en la mano.'],
];

const renameItems: GuideText = {
  intro: [
    p(
      'En Minecraft puedes renombrar cualquier objeto en un yunque. Un paquete de recursos puede darle a un objeto renombrado su propia textura: una espada de diamante llamada «Excalibur» puede brillar dorada mientras las demás espadas de diamante siguen igual. Java 1.21.5 y posteriores lo hacen sin mods; las versiones anteriores necesitan OptiFine o el mod CIT Resewn. El ',
      link('/textures', 'Texture Pack Maker'),
      ' escribe los archivos correctos para tu versión.',
    ),
  ],
  quick: {
    title: 'La versión corta',
    items: [
      ['Abre la textura de un objeto y elige ', strong('Texturas por nombre'), '.'],
      ['Escribe el nombre y pinta la nueva textura.'],
      ['Exporta y renombra el objeto en un yunque exactamente con ese nombre.'],
    ],
  },
  howto: { name: 'Cómo darle a un objeto renombrado su propia textura con Texture Pack Maker', steps: NAMES_STEPS },
  sections: [
    {
      id: 'steps',
      title: 'Paso a paso',
      body: [steps(NAMES_STEPS)],
    },
    {
      id: 'names',
      title: 'Cuándo coincide un nombre',
      body: [
        ul([
          ['El nombre debe ser exactamente igual, mayúsculas incluidas: ', strong('Excalibur'), ' y ', strong('excalibur'), ' son nombres distintos. Añade los dos si quieres que funcionen ambos.'],
          'Varios nombres pueden compartir una textura, y un objeto puede tener muchas texturas por nombre.',
          'El yunque acepta nombres de hasta 50 caracteres, sin códigos de color. Un nombre coloreado o en negrita con comandos no coincide con un nombre normal.',
          'Cambia el objeto en la mano, en el inventario, en el suelo y en los marcos. Un bloque colocado desde un objeto renombrado se ve como siempre.',
        ]),
      ],
    },
    {
      id: 'compare',
      title: 'Vanilla u OptiFine CIT: cuál funciona',
      body: [
        p('Los dos dan a un objeto renombrado su propia textura. Cuál funciona depende de la versión del juego y de los mods que tengan tus jugadores:'),
        table(
          ['', 'Definición de objeto vanilla', 'CIT de OptiFine'],
          [
            ['Versiones de Java', `1.21.5 y posteriores, incluida la ${LATEST}`, 'Cualquier versión en la que funcione OptiFine o CIT Resewn'],
            ['Qué necesitan los jugadores', 'Solo el paquete', 'El paquete y OptiFine o CIT Resewn'],
            ['Archivo en el paquete', code('items/<item>.json'), code('optifine/cit/…/<name>.properties')],
            ['Cómo coinciden los nombres', 'Exactamente, mayúsculas incluidas', 'Exactamente, o con un patrón o una regex'],
            ['Bedrock', 'No', 'No'],
          ],
        ),
        p('Para un paquete que funcione en todas partes, dale un rango de versiones desde antes de la 1.21.5 hasta la más nueva: el editor escribe los dos tipos de archivos y cada juego lee el que entiende.'),
      ],
    },
    {
      id: 'vanilla',
      title: 'Java 1.21.5 y posteriores: sin mods',
      body: [
        p(
          'Desde la 1.21.5, una definición de objeto (',
          code('assets/minecraft/items/<objeto>.json'),
          ') puede elegir un modelo según el nombre del objeto con un ',
          code('minecraft:select'),
          ' sobre la propiedad ',
          code('minecraft:component'),
          ' y el componente ',
          code('minecraft:custom_name'),
          '. Cualquier otro nombre muestra el modelo normal del objeto:',
        ),
        pre(NAMES_DEFINITION.trimEnd()),
        p('El modelo del nombre es el propio modelo del objeto con la nueva imagen, así que la espada se sigue sujetando como una espada:'),
        pre(NAMES_MODEL.trimEnd()),
        p(
          'Si el paquete ya cambia esa definición de objeto, por ejemplo con un modelo 3D hecho en el editor de modelos, los nombres van delante. Java 1.21.4 también tiene definiciones de objeto, pero todavía no puede leer el nombre de un objeto, así que recibe los archivos de OptiFine de abajo. ',
          link('/guides/make-3d-items-texture-pack', 'Cómo funcionan las definiciones de objeto y los objetos 3D'),
          '.',
        ),
      ],
    },
    {
      id: 'commands',
      title: 'Objetos de comandos y servidores: item_model y custom_model_data',
      body: [
        p(
          'Un yunque solo cambia el nombre de un objeto. Los servidores, los mapas y los paquetes de datos pueden darle un aspecto propio con un componente, y el paquete de recursos pone el modelo. Desde Java 1.21.4, el componente ',
          code('minecraft:item_model'),
          ' indica qué definición de objeto usar, en cualquier espacio de nombres:',
        ),
        pre(NAMES_ITEM_MODEL_GIVE),
        p(
          'Esa espada lee ',
          code('assets/mypack/items/excalibur.json'),
          ' en lugar de la definición de la espada de diamante, se llame como se llame, y las demás espadas de diamante siguen igual. Su modelo va en ',
          code('assets/mypack/models/item/excalibur.json'),
          ' y su imagen en ',
          code('assets/mypack/textures/item/excalibur.png'),
          ':',
        ),
        pre(NAMES_ITEM_MODEL.trimEnd()),
        p(
          'El otro componente es ',
          code('minecraft:custom_model_data'),
          '. Desde la 1.21.4 guarda listas de números, flags, textos y colores, y una definición de objeto elige un modelo con un ',
          code('minecraft:select'),
          ' (textos), un ',
          code('minecraft:condition'),
          ' (flags) o un ',
          code('minecraft:range_dispatch'),
          ' (números). Antes de la 1.21.4 era un solo número, que leían los ',
          code('overrides'),
          ' del archivo de modelo del objeto.',
        ),
        p(
          'Para cambiar todos los objetos renombrados, se llamen como se llamen, usa un ',
          code('minecraft:condition'),
          ' sobre ',
          code('minecraft:has_component'),
          ' con ',
          code('minecraft:custom_name'),
          ' (1.21.4 y posteriores). El yunque guarda el nombre en ',
          code('custom_name'),
          '. Un objeto al que un comando dio nombre con ',
          code('minecraft:item_name'),
          ' no tiene nombre personalizado, así que elige por ese componente. El editor solo escribe nombres de yunque; estos archivos son para paquetes hechos para un servidor o un mapa.',
        ),
      ],
    },
    {
      id: 'optifine',
      title: 'Antes de la 1.21.5: OptiFine o CIT Resewn',
      body: [
        p(
          'Las versiones anteriores no pueden elegir una textura por nombre por sí solas. Las Custom Item Textures (CIT) de OptiFine sí pueden, y también el mod CIT Resewn para Fabric. El editor escribe un archivo ',
          code('.properties'),
          ' por cada textura por nombre en ',
          code('assets/minecraft/optifine/cit/'),
          ':',
        ),
        pre(NAMES_CIT.trimEnd()),
        p(
          'Un solo nombre se escribe tal cual; varios se convierten en una regla ',
          code('regex:'),
          '. Desde la 1.20.5 el editor escribe ',
          code('components.custom_name'),
          ' en lugar de ',
          code('nbt.display.Name'),
          '; los dos mods leen ambos. Una textura con forma 3D usa ',
          code('model='),
          ' en lugar de ',
          code('texture='),
          '. Un paquete cuyo rango de versiones va de antes de la 1.21.5 a después recibe los dos tipos de archivos.',
        ),
        callout('warn', 'Los jugadores necesitan el mod', 'Sin OptiFine o CIT Resewn, Minecraft anterior a 1.21.5 muestra la textura normal, se llame como se llame el objeto.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition',
      body: [
        p('Los paquetes de recursos de Bedrock no pueden cambiar el aspecto de un objeto según su nombre. Los nombres de objeto en Molang (como ', code('query.is_item_name_any'), ') son identificadores como ', code('minecraft:diamond_sword'), ', no los nombres que los jugadores ponen en un yunque, así que el editor no ofrece texturas por nombre para paquetes de Bedrock.'),
      ],
    },
    {
      id: 'open',
      title: 'Abrir un paquete que las tenga',
      body: [
        p(
          'Abre un paquete de Java y sus texturas por nombre aparecen debajo de la textura del objeto y en la ventana: reglas CIT de OptiFine para un objeto con un nombre y una textura o un modelo, y definiciones de objeto de la 1.21.5+ que eligen un modelo por nombre. Las reglas que comprueban más que el nombre (daño, encantamientos, varios objetos) se quedan en el paquete tal cual. Una regla con un patrón de OptiFine como ',
          code('ipattern:*sword*'),
          ' lo conserva y sigue funcionando solo con OptiFine y CIT Resewn.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'not-working',
      q: 'Mi objeto renombrado se sigue viendo normal. ¿Por qué?',
      a: [p('Comprueba que el nombre sea exactamente igual, mayúsculas y espacios incluidos, que el paquete esté activado y por encima de otros paquetes, y que juegues a la 1.21.5 o posterior, o que tengas OptiFine o CIT Resewn en una versión anterior. Un objeto renombrado antes de añadir el paquete también funciona: el nombre se comprueba cada vez que se dibuja el objeto.')],
    },
    {
      id: 'case',
      q: '¿Un nombre puede ignorar las mayúsculas?',
      a: [p('En Minecraft sin mods no: el nombre debe coincidir exactamente. Añade cada forma de escribirlo que quieras como un nombre más. Los paquetes de OptiFine pueden usar patrones que ignoran las mayúsculas; los paquetes abiertos conservan los suyos.')],
    },
    {
      id: 'shape',
      q: '¿Un objeto renombrado puede ser 3D?',
      a: [p('Sí. Pulsa Forma 3D en una textura por nombre para abrirla en el editor de modelos y empieza con un objeto 3D hecho a partir de tu nueva imagen.')],
    },
    {
      id: 'servers',
      q: '¿Lo ven otros jugadores?',
      a: [p('Lo ven quienes usan tu paquete, también en servidores. El nombre forma parte del objeto, así que todos lo ven; solo la textura necesita el paquete.')],
    },
    {
      id: 'command',
      q: '¿Puede un objeto tener su propia textura sin renombrarlo?',
      a: [p('Sí, en Java 1.21.4 y posteriores, cuando un comando, un paquete de datos o un servidor le da el componente item_model o custom_model_data y tu paquete tiene la definición de objeto a la que apunta. Los jugadores no pueden ponerlos en un yunque, así que en un mundo de supervivencia normal hay que renombrar.')],
    },
  ],
  ctaLabel: 'Abrir el Texture Pack Maker',
};

const ANIM_STEPS: Child[] = [
  ['Abre el ', link('/textures', 'Texture Pack Maker'), ' y crea un paquete, o abre uno que ya tengas.'],
  ['Abre la textura de un bloque u objeto y elige ', strong('Animar'), ' en su menú (⋮). Recibe dos fotogramas, y debajo del lienzo aparece una tira de fotogramas.'],
  ['Pinta cada fotograma. ', strong('+'), ' añade una copia del fotograma elegido; el menú ⋯ duplica, copia, pega, mueve y borra fotogramas. Activa el papel cebolla para ver tenue el fotograma anterior mientras pintas.'],
  ['El reloj abre los ', strong('Tiempos'), ': cuántos ticks se ve cada fotograma (20 ticks son 1 segundo), tiempos para fotogramas sueltos y ', strong('Fundir fotogramas'), '. Pulsa reproducir para verla a la velocidad del juego.'],
  ['Pulsa ', strong('Exportar'), '. Los paquetes de Java reciben la tira con su ', code('.png.mcmeta'), ' y los de Bedrock una entrada en ', code('flipbook_textures.json'), '.'],
];

const animatedTextures: GuideText = {
  intro: [
    p(
      'Una textura animada es una imagen alta con fotogramas uno debajo de otro, que el juego muestra uno tras otro. El agua, la lava, el fuego y los portales funcionan así, y un paquete puede animar también otros bloques y objetos. El ',
      link('/textures', 'Texture Pack Maker'),
      ' convierte cualquier bloque u objeto en una animación, la reproduce a la velocidad del juego mientras pintas, importa GIF y escribe los archivos que necesita cada edición: un archivo ',
      code('.png.mcmeta'),
      ' para Java y una entrada de flipbook para Bedrock.',
    ),
  ],
  quick: {
    title: 'La versión corta',
    items: [
      ['Abre una textura y elige ', strong('Animar'), ' en su menú.'],
      ['Pinta los fotogramas, añade más con ', strong('+'), ' y ajusta la velocidad en ticks.'],
      ['Exporta: el editor escribe los archivos de la animación para tu edición.'],
    ],
  },
  howto: { name: 'Cómo hacer una textura animada con Texture Pack Maker', steps: ANIM_STEPS },
  sections: [
    {
      id: 'steps',
      title: 'Paso a paso',
      body: [steps(ANIM_STEPS)],
    },
    {
      id: 'frames',
      title: 'Fotogramas, papel cebolla y la tira',
      body: [
        ul([
          ['Arrastra un fotograma a otro sitio con el ratón. En el móvil o la tableta usa ', strong('Mover antes'), ' y ', strong('Mover después'), ' en el menú ⋯.'],
          ['Después de hacer clic en un fotograma: Alt + flechas lo mueven, Supr lo borra, y Ctrl+C y Ctrl+V lo copian y lo pegan como un fotograma nuevo, en cualquier animación del paquete. Las teclas coma y punto pasan de un fotograma a otro mientras pintas.'],
          'El papel cebolla muestra tenue el fotograma anterior sobre el que pintas, para que el movimiento encaje. El menú ⋯ muestra también el siguiente.',
          ['Si borras fotogramas hasta dejar uno, o eliges ', strong('Dejar de animar'), ', la textura vuelve a estar quieta. Las dos cosas se pueden deshacer.'],
        ]),
      ],
    },
    {
      id: 'ticks',
      title: 'Los tiempos en ticks',
      body: [
        p('Minecraft cuenta el tiempo en ticks: 20 ticks son 1 segundo, así que un tick es 0,05 segundos. Cada fotograma se ve durante un número entero de ticks:'),
        table(
          ['Ticks por fotograma', 'Segundos', 'Fotogramas por segundo'],
          [
            ['1', '0,05 s', '20'],
            ['2', '0,1 s', '10'],
            ['4', '0,2 s', '5'],
            ['10', '0,5 s', '2'],
            ['20', '1 s', '1'],
          ],
        ),
        ul([
          [strong('Cada fotograma se ve durante'), ' ajusta la velocidad de todos los fotogramas. Una animación nueva empieza con 4 ticks.'],
          [strong('Tiempo de cada fotograma'), ' da a fotogramas sueltos un tiempo propio, para una pausa o un destello rápido.'],
          [strong('Fundir fotogramas'), ' funde cada fotograma con el siguiente, tick a tick, como el agua que fluye. Queda mejor con fotogramas lentos.'],
          [strong('Orden de reproducción'), ' reproduce los fotogramas en cualquier orden y tantas veces como quieras: ', code('1, 2, 3, 2'), ' vuelve atrás, ', code('1-8'), ' reproduce un tramo y ', code('3:40'), ' deja el fotograma 3 durante 40 ticks.'],
        ]),
      ],
    },
    {
      id: 'java',
      title: 'Java Edition: el archivo .png.mcmeta',
      body: [
        p(
          'Java lee una animación de un archivo que se llama como la textura más ',
          code('.mcmeta'),
          ', junto a ella: ',
          code('stone.png'),
          ' lleva ',
          code('stone.png.mcmeta'),
          '. Los fotogramas van de arriba abajo, ',
          code('frametime'),
          ' es la velocidad en ticks (1 si falta) y ',
          code('frames'),
          ' es el orden de reproducción, con un ',
          code('time'),
          ' para los fotogramas que se ven más tiempo:',
        ),
        pre(ANIM_MCMETA.trimEnd()),
        p('Los fotogramas que no son cuadrados necesitan su tamaño, desde la 1.13. El juego los lee entonces en filas, de izquierda a derecha:'),
        pre(ANIM_MCMETA_WIDE.trimEnd()),
        table(
          ['Versión', 'Qué puede hacer la animación'],
          [
            ['1.6.1 – 1.7.10', ['Velocidad (', code('frametime'), ') y orden con tiempos (', code('frames'), '). Los fotogramas son cuadrados del ancho de la imagen.']],
            ['1.8 – 1.12.2', ['También fundido (', code('interpolate'), ').']],
            ['1.13 y posteriores', ['Fotogramas de cualquier tamaño (', code('width'), ', ', code('height'), ').']],
            ['1.21.2 y posteriores', 'El fundido también funde los píxeles transparentes. Antes solo se funden los colores y cada fotograma conserva su propia transparencia.'],
          ],
        ),
        p(
          'El editor escribe lo que lee la versión más antigua de tu paquete y te avisa al exportar si una versión de su rango no puede reproducir una parte. Java anima las texturas que reúne en un atlas de texturas: bloques y objetos en todas las versiones, partículas, cuadros e iconos de efectos desde la 1.14, cofres, camas, carteles, estandartes, escudos y cajas de shulker desde la 1.15, y los sprites de la interfaz desde la 1.20.2. Las skins de criaturas, las armaduras, las fuentes, los mapas de color y el icono del paquete se dibujan aparte y se quedan quietos, así que el editor lo dice en vez de animarlos.',
        ),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition: texturas flipbook',
      body: [
        p(
          'Bedrock lista sus animaciones en ',
          code('textures/flipbook_textures.json'),
          '. Cada entrada nombra la textura y la casilla de bloque de ',
          code('terrain_texture.json'),
          ' que la muestra:',
        ),
        pre(ANIM_FLIPBOOK.trimEnd()),
        table(
          ['Campo', 'Qué hace'],
          [
            [code('flipbook_texture'), 'La ruta de la textura, sin la extensión.'],
            [code('atlas_tile'), ['La casilla de bloque de ', code('terrain_texture.json'), ' que se anima.']],
            [[code('atlas_index'), ', ', code('atlas_tile_variant')], 'Qué textura de una casilla que tiene varias (desde 0).'],
            [code('ticks_per_frame'), 'Ticks que se ve cada fotograma (20 ticks = 1 segundo). Una sola velocidad para todos.'],
            [code('frames'), 'El orden de reproducción. Un fotograma que se ve más tiempo aparece varias veces.'],
            [code('blend_frames'), ['Funde los fotogramas; activado si falta. El editor escribe ', code('false'), ' salvo que actives Fundir fotogramas.']],
            [code('replicate'), 'Lo usa el juego para el agua y la lava que fluyen; se conserva tal cual.'],
          ],
        ),
        p('Los fotogramas son cuadrados del ancho de la imagen, de arriba abajo. El editor escribe las entradas del juego junto con las tuyas, para que el agua, la lava, el fuego y los demás bloques animados sigan moviéndose.'),
        callout(
          'info',
          'Bedrock solo anima bloques',
          'Los paquetes de recursos de Bedrock no tienen animaciones para objetos: ',
          code('item_texture.json'),
          ' no tiene nada parecido a un flipbook. El editor te lo dice si intentas animar un objeto en un paquete de Bedrock. Los paquetes de Java sí pueden animar objetos.',
        ),
      ],
    },
    {
      id: 'gif',
      title: 'Importar un GIF, guardar como GIF',
      body: [
        ul([
          [strong('Importar GIF o fotogramas…'), ' en el menú de la textura o en el menú ⋯ acepta un GIF animado, una hoja de sprites (fotogramas del tamaño de la textura uno al lado de otro, o una tira de cuadrados) o varias imágenes, en el orden de sus nombres. También puedes soltar un GIF sobre el lienzo.'],
          'Cada fotograma se redimensiona al tamaño de la textura sin suavizar, así que el pixel art sigue nítido.',
          'Los tiempos de un GIF van en centésimas de segundo: 5 centésimas son un tick, así que los tiempos del GIF se convierten en ticks, redondeados. También puedes quedarte con la velocidad actual.',
          [strong('Guardar como GIF…'), ' guarda la animación para compartirla, hasta 16 veces más grande. Los fotogramas fundidos se guardan tick a tick, como los muestra el juego. Los GIF no tienen píxeles semitransparentes: se vuelven opacos o transparentes.'],
        ]),
      ],
    },
    {
      id: 'open',
      title: 'Abrir un paquete con animaciones',
      body: [
        p(
          'Abre un ',
          code('.zip'),
          ' de Java o un ',
          code('.mcpack'),
          ' de Bedrock y sus animaciones se reproducen en el editor, listas para cambiarlas: los fotogramas, la velocidad, los tiempos de cada fotograma y el fundido salen de sus archivos ',
          code('.png.mcmeta'),
          ' o de su lista de flipbooks. Las animaciones se guardan con el proyecto, así que los archivos de proyecto y las copias de seguridad también las conservan.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'not-moving',
      q: 'Mi animación no se mueve en el juego. ¿Por qué?',
      a: [
        p(
          'En Java, el ',
          code('.png.mcmeta'),
          ' tiene que estar junto a la imagen, con exactamente su nombre más ',
          code('.mcmeta'),
          ', y la textura tiene que ser una que el juego anime (bloques, objetos y otras texturas de atlas). En Bedrock solo se mueven las texturas de bloques con una entrada de flipbook. Comprueba que el paquete está activado y por encima de otros paquetes que cambien la misma textura.',
        ),
      ],
    },
    {
      id: 'bedrock-items',
      q: '¿Puedo animar objetos en Bedrock?',
      a: [p('No. Los paquetes de recursos de Bedrock solo pueden animar texturas de bloques, mediante flipbook_textures.json. Los paquetes de Java sí pueden animar objetos.')],
    },
    {
      id: 'speed',
      q: '¿Qué tan rápida puede ser una animación?',
      a: [p('Lo más rápido es un fotograma por tick: 20 fotogramas por segundo. El editor admite hasta 12 000 ticks (10 minutos) para un fotograma.')],
    },
    {
      id: 'sizes',
      q: '¿Todos los fotogramas tienen que ser del mismo tamaño?',
      a: [p('Sí. Los fotogramas se recortan de una sola imagen, así que comparten su ancho y la misma altura. Las imágenes que importas se redimensionan al tamaño del fotograma.')],
    },
  ],
  ctaLabel: 'Abrir el Texture Pack Maker',
};

// ---------------------------------------------------------------- custom totem

const TOTEM_STEPS: Child[] = [
  ['Abre el ', link('/totem-maker', 'Creador de tótems'), ' y elige una skin: escribe tu nombre de usuario de Java, sube un PNG de 64×64 o del antiguo formato de 64×32, o elige una de tus skins guardadas o un personaje por defecto como Steve o Alex.'],
  ['Elige un estilo: ', strong('Classic'), ', ', strong('Big head'), ' o ', strong('Full body'), '. Activa o desactiva la ', strong('Capa exterior'), ', el ', strong('Borde dorado'), ' y las ', strong('Alas doradas'), '.'],
  ['Revisa las vistas previas: la textura de 16×16, la animación de cuando el tótem te salva y tu barra rápida. Pulsa ', strong('Editar píxeles'), ' para cambiar píxeles sueltos.'],
  ['Elige ', strong('Java Edition'), ' y la versión a la que juegas, o ', strong('Bedrock Edition'), ', y pulsa ', strong('Descargar .zip'), ' o ', strong('Descargar .mcpack'), '.'],
  ['Instala el pack y súbelo a lo más alto de tu lista de packs. ', link('/guides/install-resource-packs', 'Cómo instalarlo'), '.'],
];

const customTotem: GuideText = {
  image: SHOTS.totemMaker,
  intro: [
    p(
      'El tótem de la inmortalidad te salva de morir mientras lo tienes en la mano, y cuando lo hace su figura dorada aparece en la pantalla. Un paquete de recursos puede cambiar esa imagen de 16×16 por la tuya, y lo que más se hace es un tótem personalizado que se parezca a ti o a un amigo. El ',
      link('/totem-maker', 'Creador de tótems'),
      ' gratuito convierte cualquier skin de Minecraft en un tótem y lo empaqueta para Java (1.11 y posteriores) o Bedrock, en tu navegador.',
    ),
  ],
  quick: {
    title: 'La versión corta',
    items: [
      ['Abre el ', link('/totem-maker', 'Creador de tótems'), ' y elige una skin.'],
      'Elige un estilo, revisa las vistas previas y descarga un .zip (Java) o un .mcpack (Bedrock).',
      'Instala el pack y súbelo a lo más alto de tu lista de packs.',
    ],
  },
  howto: { name: 'Cómo hacer un tótem de la inmortalidad personalizado con el Creador de tótems', steps: TOTEM_STEPS },
  sections: [
    {
      id: 'steps',
      title: 'Paso a paso',
      body: [steps(TOTEM_STEPS), figure(SHOTS.totemMaker)],
    },
    {
      id: 'styles',
      title: 'Estilos, capa exterior y dorado',
      body: [
        ul([
          [strong('Classic'), ' pone la cara entera arriba y abre los brazos como las alas del tótem, con el cuerpo y las piernas debajo. ', strong('Big head'), ' dibuja una cabeza enorme sobre un cuerpo pequeño. ', strong('Full body'), ' muestra al jugador entero de pie con los brazos bajados, para que se vea la ropa.'],
          [strong('Capa exterior'), ' dibuja el sombrero, la chaqueta, las mangas y los pantalones encima de la skin. Desactívala si un sombrero grande tapa la cara.'],
          [strong('Borde dorado'), ' conserva el borde del tótem vanilla y recorta la figura a su forma. ', strong('Alas doradas'), ' deja ver el tótem vanilla donde la figura deja un hueco, como en las puntas de las alas. Los dos salen del tótem vanilla de la versión que eliges para la descarga.'],
          [strong('Editar píxeles'), ' abre un lápiz, una goma, un bote de pintura, un cuentagotas y el pintado en espejo. Si cambias el estilo después, tus retoques se sustituyen, así que elige antes el estilo.'],
        ]),
        p('El nombre de usuario de Java de un amigo funciona igual que el tuyo: se carga su skin actual. Los gamertags de Bedrock no se pueden buscar, así que sube la skin de tu amigo de Bedrock como PNG. Las skins HD de 128×128 se leen a 64×64, porque el tótem solo mide 16×16.'),
      ],
    },
    {
      id: 'files',
      title: 'Qué archivo cambia el pack',
      body: [
        p('Un pack de tótem reemplaza una sola textura. Su ruta depende de la edición y, en Java, de la versión, porque la 1.13 renombró las texturas de los objetos:'),
        table(
          ['Edición y versión', 'Textura del tótem'],
          [
            ['Java 1.11 – 1.12.2', code('assets/minecraft/textures/items/totem.png')],
            ['Java 1.13 y posteriores', code('assets/minecraft/textures/item/totem_of_undying.png')],
            ['Bedrock', code('textures/items/totem.png')],
          ],
        ),
        p('La animación de cuando un tótem te salva muestra la misma textura, así que también cambia. El Creador de tótems escribe la ruta correcta para la versión que elijas. Como solo cambia el tótem, el pack funciona junto a cualquier otro: ponlo por encima de los demás.'),
      ],
    },
    {
      id: 'names',
      title: 'Varios tótems con nombres distintos',
      body: [
        p(
          'En Java 1.21.5 y posteriores, un pack puede darle a un tótem su propia textura cuando lo renombras en un yunque, sin mods: un tótem llamado «Steve» y otro llamado «Alex», cada uno con su cara. Las versiones anteriores de Java necesitan OptiFine o el mod CIT Resewn para esto. Los packs de Bedrock no pueden elegir una textura por nombre, así que allí todos los tótems se ven igual.',
        ),
        steps([
          ['En el Creador de tótems, elige Java y tu versión, y pulsa ', strong('Abrir en Texture Pack Maker'), '.'],
          ['Abre la textura del tótem y elige ', strong('Texturas por nombre'), ' en su menú (⋮). Escribe el nombre y pulsa ', strong('Crear y pintar'), '.'],
          ['Pinta la nueva textura, o haz un segundo tótem en el Creador de tótems, pulsa ', strong('Descargar PNG'), ' y ponlo con ', strong('Subir'), '.'],
          'Exporta el pack, renombra un tótem en un yunque exactamente con ese nombre y tenlo en la mano.',
        ]),
        p('El nombre debe coincidir exactamente, mayúsculas incluidas. ', link('/guides/rename-items-texture-pack', 'Cómo cambiar la textura de un objeto al renombrarlo'), '.'),
      ],
    },
    {
      id: 'by-hand',
      title: 'Hacer el pack a mano',
      body: [
        p('También puedes crear un pack de tótem con cualquier editor de imágenes. Dibuja un PNG de 16×16 con el fondo transparente y luego:'),
        h3('Java Edition'),
        steps([
          ['Crea una carpeta con el PNG en ', code('assets/minecraft/textures/item/totem_of_undying.png'), ' y un ', code('pack.mcmeta'), ' junto a ', code('assets'), '. Un icono ', code('pack.png'), ' es opcional.'],
          ['Comprime en un zip el ', strong('contenido'), ' de la carpeta, no la carpeta, para que ', code('pack.mcmeta'), ' quede en lo más alto del zip.'],
        ]),
        pre(TOTEM_JAVA_TREE),
        p(`Un pack para Java ${LATEST} (formato de paquete de recursos ${F(LATEST)}) lleva este pack.mcmeta:`),
        pre(mcmetaFor(LATEST, 'Un tótem de la inmortalidad personalizado')),
        p(
          'Para Java 1.11 a 1.12.2 la textura va en ',
          code('assets/minecraft/textures/items/totem.png'),
          ' y pack.mcmeta lleva un solo ',
          code('pack_format'),
          '. ',
          link('/guides/minecraft-pack-format-versions', 'El pack format de cada versión'),
          '.',
        ),
        pre(mcmetaLegacy('1.12.2', 'Un tótem de la inmortalidad personalizado')),
        h3('Bedrock Edition'),
        steps([
          ['Pon el PNG en ', code('textures/items/totem.png'), ' y escribe un ', code('manifest.json'), ' con dos UUID nuevos propios (cualquier generador de UUID los crea). Un ', code('pack_icon.png'), ' es opcional.'],
          ['Comprime el contenido de la carpeta en un zip y cambia la extensión del archivo de ', code('.zip'), ' a ', code('.mcpack'), '.'],
        ]),
        pre(TOTEM_BEDROCK_TREE),
        pre(totemManifest('Un tótem de la inmortalidad personalizado')),
        callout('tip', 'Pack nuevo, UUID nuevos', 'Bedrock distingue los packs por sus UUID. Si reutilizas los ID de otro pack, los dos se mezclan: uno reemplaza al otro o el nuevo no se importa.'),
      ],
    },
    {
      id: 'install',
      title: 'Instalarlo y solucionar problemas',
      body: [
        ul([
          ['Java: abre ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', suelta el ', code('.zip'), ' dentro sin descomprimirlo, mueve el pack a ', strong('Seleccionados'), ' y a lo más alto de la lista, y haz clic en ', strong('Hecho'), '.'],
          ['Bedrock: abre el ', code('.mcpack'), '. Minecraft lo importa; luego actívalo en ', uiPath('Ajustes', 'Recursos globales', 'Mis packs'), ' y súbelo arriba del todo. Si lo vuelves a descargar del Creador de tótems con la página abierta, se actualiza el mismo pack en lugar de añadirse otro.'],
        ]),
        p('¿Sigue saliendo el tótem normal?'),
        ul([
          'Otro pack por encima del tuyo también cambia el tótem: sube el tuyo arriba del todo.',
          'El pack se hizo para otra versión de Java: antes de la 1.13 el archivo tiene otro nombre. Vuelve a hacerlo para la versión a la que juegas.',
          ['El zip contiene una carpeta en vez de los archivos: ', code('pack.mcmeta'), ' o ', code('manifest.json'), ' tienen que estar en lo más alto del zip.'],
        ]),
        p(link('/guides/install-resource-packs', 'Cómo instalar paquetes de recursos'), ', ', link('/guides/texture-pack-not-working', 'El texture pack no funciona: soluciones')),
      ],
    },
  ],
  faq: [
    {
      id: 'others',
      q: '¿Los demás jugadores verán mi tótem personalizado?',
      a: [p('No. Los paquetes de recursos solo cambian lo que ves tú, así que los demás ven el tótem normal salvo que usen el mismo pack. Un servidor puede enviar el pack a todos como paquete de recursos del servidor (Java) o pack obligatorio (Bedrock); entonces lo ven todos.')],
    },
    {
      id: 'bedrock',
      q: '¿Funciona en Bedrock y en consolas?',
      a: [p('En Bedrock sí: Windows, Android, iPhone y iPad importan el .mcpack al abrirlo. Xbox, PlayStation y Switch no pueden importar archivos de packs, pero allí se ve el pack al entrar en un mundo, Realm o servidor que lo lleve.')],
    },
    {
      id: 'versions',
      q: '¿Qué versiones pueden tener un tótem personalizado?',
      a: [p('Java 1.11 y posteriores, donde se añadió el tótem de la inmortalidad, y todas las versiones actuales de Bedrock. Elige tu versión de Java en el Creador de tótems y el pack recibe el nombre de archivo y el pack.mcmeta correctos.')],
    },
    {
      id: 'normal',
      q: '¿Por qué mi tótem se sigue viendo normal?',
      a: [
        p(
          'Normalmente otro pack por encima del tuyo también cambia el tótem, o el pack es para otra versión de Java (el archivo se renombró en la 1.13). Un tótem con nombre solo cambia con el nombre exacto, en Java 1.21.5 y posteriores, o con OptiFine o CIT Resewn en versiones anteriores. ',
          link('/guides/texture-pack-not-working', 'Más soluciones'),
          '.',
        ),
      ],
    },
    {
      id: 'animated',
      q: '¿Se puede animar un tótem?',
      a: [
        p(
          'En Java, sí: las texturas de objetos se pueden animar con un archivo .png.mcmeta. Abre tu tótem en el Texture Pack Maker y elige Animar en el menú de la textura. Los paquetes de recursos de Bedrock no pueden animar texturas de objetos, solo bloques. ',
          link('/guides/make-animated-textures', 'Cómo hacer texturas animadas'),
          '.',
        ),
      ],
    },
  ],
  ctaLabel: 'Abrir el Creador de tótems',
};

const changes264: GuideText = {
  intro: [
    p(
      'Minecraft Java Edition 26.4 salió el 8 de diciembre de 2026. Para los texture packs trae el formato de paquete de recursos ',
      strong(F('26.4')),
      ', bloques nuevos de hielo y de calcita, un mob nuevo llamado escarchado y algunos archivos renombrados o eliminados que pueden romper un pack hecho para la 26.3. Esta página repasa cada cambio en la carpeta ',
      code('assets'),
      ' del juego entre la 26.3 y la 26.4, explica qué hacer con cada uno y muestra qué herramientas gratuitas hacen el trabajo por ti.',
    ),
  ],
  quick: {
    title: 'Qué cambiar para la 26.4',
    items: [
      ['Sube el pack format: escribe ', code(`"max_format": ${maxFormat('26.4')}`), ' en ', code('pack.mcmeta'), ' (la 26.3 usaba ', F('26.3'), ').'],
      ['Mueve los cuatro sprites de la interfaz renombrados, por ejemplo ', code('friends/button.png'), ', que ahora es ', code('friends/tab.png'), '.'],
      ['Cambia el padre de cualquier modelo basado en ', code('block/cube_top'), ', porque la 26.4 eliminó ese modelo.'],
      'Pinta las texturas nuevas si quieres que los bloques e ítems nuevos y el escarchado combinen con el resto de tu pack.',
    ],
  },
  howto: { name: 'Cómo actualizar un texture pack a Minecraft 26.4', steps: UPDATE_264_STEPS },
  sections: [
    {
      id: 'pack-format',
      title: 'Pack format 104',
      body: [
        p(
          'Minecraft 26.4 usa el formato de paquete de recursos ',
          strong(F('26.4')),
          '; la 26.3 usaba ',
          F('26.3'),
          '. Un pack cuyo ',
          code('max_format'),
          ` es ${maxFormat('26.3')} aparece en la 26.4 como «Diseñado para una versión de Minecraft anterior». Puedes activarlo igualmente, pero el juego te avisa, así que sube el número. Todo lo demás de `,
          code('pack.mcmeta'),
          ' funciona como en la 26.3: los mismos campos, comprobados de la misma manera.',
        ),
        h3('Un pack solo para la 26.4'),
        pre(mcmetaFor('26.4', 'Mi pack para Minecraft 26.4')),
        h3('Un pack para la 26.3 y la 26.4'),
        pre(mcmetaSpan('26.3', '26.4', 'Mi pack para Minecraft 26.3 - 26.4')),
        p('Si el pack también debe servir para versiones anteriores, elige la más antigua en el ', link('/guides/minecraft-pack-format-versions', 'generador de pack.mcmeta'), '. Añade los campos que leen esas versiones.'),
      ],
    },
    {
      id: 'new-textures',
      title: 'Bloques, ítems y texturas nuevos',
      body: [
        p('La 26.4 añade 25 bloques y 28 ítems (los bloques, más la bola de hielo, el huevo para generar escarchado y el disco de música «Flurry»), con 54 texturas PNG nuevas y 76 modelos nuevos. Son archivos nuevos, así que un pack anterior sigue funcionando. Lo nuevo se ve como en el juego original hasta que lo pintas.'),
        table(
          ['Qué', 'Texturas nuevas (en textures/)'],
          [
            ['Carámbano', [code('block/icicle_base'), ', ', code('icicle_frustum'), ', ', code('icicle_middle'), ', ', code('icicle_side'), ', ', code('icicle_tip'), ', ', code('icicle_tip_merge'), ', ', code('icicle_top')]],
            ['Cristal de hielo', [code('block/ice_crystal')]],
            ['Hielo quebradizo', [code('block/brittle_ice_0'), ' a ', code('brittle_ice_3'), ', una por cada fase']],
            ['Ladrillos de hielo y de nieve', [code('block/chiseled_packed_ice'), ', ', code('packed_ice_bricks'), ', ', code('snow_bricks')]],
            ['Calcita', [code('block/calcite_pillar_side'), ', ', code('calcite_pillar_top'), ', ', code('polished_calcite'), ', ', code('polished_calcite_bricks'), ', ', code('polished_calcite_slab_side')]],
            ['Roca de almas cincelada', [code('block/chiseled_soulshale')]],
            ['Tocadiscos', [code('block/jukebox_bottom')]],
            ['Ítems', [code('item/ice_ball'), ', ', code('icicle'), ', ', code('ice_crystal'), ', ', code('frostbite_spawn_egg'), ', ', code('music_disc_flurry')]],
            ['Escarchado', [code('entity/zombie/frostbite'), ', ', code('frostbite_baby'), ', ', code('frostbite_outer_layer'), ', cada una de 64×64 como la del zombi']],
            ['Efecto de congelación', [code('mob_effect/freezing'), ' (18×18) y las partículas ', code('particle/freezing_0'), ' a ', code('freezing_5'), ' (8×8)']],
            ['Sprites de la interfaz', ['12 para la pantalla «Amigos» en ', code('gui/sprites/friends/'), ', además de ', code('pause_menu/feedback'), ', ', code('pause_menu/other_players'), ', ', code('widget/loading'), ', ', code('recipe_book/slot_highlight_back'), ' y ', code('slot_highlight_front')]],
          ],
        ),
        p('Algunos de los bloques nuevos eligen su modelo según sus estados de bloque:'),
        ul([
          ['Carámbano: ', code('thickness'), ' (base, frustum, middle, tip, tip_merge), ', code('vertical_direction'), ' (up o down) y ', code('attached'), ' (true o false). Sus diez modelos, ', code('icicle_*'), ' e ', code('icicle_base_*'), ', se basan en dos plantillas nuevas: ', code('template_icicle'), ' y ', code('template_icicle_base'), '.'],
          ['Hielo quebradizo: ', code('age'), ' de 0 a 3, con un modelo y una textura por cada fase.'],
          ['Cristal de hielo: ', code('facing'), ', una de seis direcciones. Pilar de calcita: ', code('axis'), ', como un tronco.'],
          'La calcita, la calcita pulida, los ladrillos de calcita pulida, los ladrillos de hielo compacto y los ladrillos de nieve tienen losas, escaleras y muros con los modelos de siempre para ellos.',
        ]),
        callout('tip', 'Míralos en 3D', ['Elige Java 26.4 en el ', link('/textures', 'Texture Pack Maker'), ' y las texturas nuevas aparecen en la lista, en sus categorías. La vista previa muestra cada bloque nuevo sobre su modelo 3D mientras pintas.']),
      ],
    },
    {
      id: 'breaks',
      title: 'Qué se rompe en un pack para la 26.3',
      body: [
        h3('Sprites de la interfaz renombrados'),
        p('Estos sprites de ', code('textures/gui/sprites/'), ' tienen nombres nuevos. El juego ignora un archivo con el nombre antiguo, así que se ve el sprite original.'),
        table(
          ['Nombre en la 26.3', 'Nombre en la 26.4'],
          [
            [code('friends/button.png'), code('friends/tab.png')],
            [code('friends/button_highlighted.png'), code('friends/tab_highlighted.png')],
            [code('friends/loading.png'), code('widget/loading.png')],
            [code('pause_menu/social_interactions.png'), code('pause_menu/feedback.png')],
          ],
        ),
        p('Estos cuatro se eliminaron y el juego ya no los lee: ', code('friends/button_disabled'), ', ', code('friends/remove'), ', ', code('pause_menu/player_reporting'), ' y ', code('toast/social_interactions'), '.'),
        h3('El modelo block/cube_top ya no existe'),
        p(
          'La 26.4 eliminó ',
          code('models/block/cube_top.json'),
          '. En la 26.3 solo lo usaba el tocadiscos. Un modelo de tu pack cuyo ',
          code('parent'),
          ' sea ',
          code('block/cube_top'),
          ' apunta ahora a un modelo que no existe, y el bloque se convierte en un cubo morado y negro. Cambia el padre a ',
          code('block/cube_bottom_top'),
          ' y añade una textura ',
          code('bottom'),
          '. Para que se vea como antes, usa la textura del lateral también para la parte de abajo, como en este modelo del tocadiscos:',
        ),
        pre(CUBE_TOP_FIX),
        h3('El tocadiscos'),
        p(
          'El tocadiscos tiene ahora su propia textura para la parte de abajo, ',
          code('block/jukebox_bottom'),
          ', y su modelo usa ',
          code('block/cube_bottom_top'),
          '. ',
          code('jukebox_side'),
          ' y ',
          code('jukebox_top'),
          ' se volvieron a dibujar. Si tu pack cambia el tocadiscos, añade también un ',
          code('jukebox_bottom.png'),
          ', o la parte de abajo mostrará la textura original nueva.',
        ),
        h3('Otros archivos cambiados'),
        p(
          'Estas texturas conservan su nombre, pero en la 26.4 tienen dibujos nuevos. Tus versiones se siguen cargando, aunque quizá quieras compararlas con las nuevas: ',
          code('item/desert_pyramid_map'),
          ', ',
          code('gui/realms/minigames'),
          ' y los sprites de la interfaz ',
          code('friends/friends'),
          ', ',
          code('friends/background'),
          ', ',
          code('spectator/close'),
          ', ',
          code('spectator/teleport_to_player'),
          ' y ',
          code('spectator/teleport_to_team'),
          '. El modelo de una capa de nieve de dos píxeles, ',
          code('block/snow_height2'),
          ', perdió su segundo elemento, la cara extra de la parte de abajo.',
        ),
      ],
    },
    {
      id: 'sounds',
      title: 'Sonidos',
      body: [
        p(code('sounds.json'), ' tiene 58 eventos de sonido nuevos y el juego trae 270 archivos de sonido nuevos, para el escarchado, la bola de hielo, el carámbano, el cristal de hielo, el hielo quebradizo, la roca de almas cincelada, el efecto de congelación y el disco de música «Flurry».'),
        p(
          'El hielo, el hielo compacto, el hielo azul y el hielo escarchado tienen ahora sonidos propios: ',
          code('block.ice.*'),
          ', ',
          code('block.packed_ice.*'),
          ', ',
          code('block.blue_ice.*'),
          ' y ',
          code('block.frosted_ice.*'),
          '. Hasta la 26.3 sonaban como el cristal, así que un pack que cambiaba los sonidos del cristal también cambiaba el hielo. En la 26.4 ya no es así, y tienes que reemplazar también los eventos nuevos.',
        ),
        p('«Flurry» dura 2:34. Para poner tu propia canción en él, usa el ', link('/music-disc-maker', 'creador de discos de música'), '.'),
      ],
    },
    {
      id: 'shaders',
      title: 'Shaders del núcleo y efectos de posprocesado',
      body: [
        p('Esta parte solo afecta a los packs que cambian los archivos de shaders del propio Minecraft en ', code('shaders/'), ' o ', code('post_effect/'), '.'),
        ul([
          ['Eliminados: ', code('core/screenquad.vsh'), ' y ', code('core/blit_depth.fsh'), '.'],
          ['Nuevos: ', code('core/screentriangle.vsh'), ', ', code('include/fullscreen_triangle.glsl'), ', ', code('core/blit_clouds.fsh'), ', ', code('core/blit_depth_bounds.fsh'), ' y ', code('core/sky_occluder.vsh'), ' con ', code('core/sky_occluder.fsh'), '.'],
          'Cambiados: 21 shaders del núcleo y 7 archivos de inclusión, entre ellos los del terreno, las entidades, los ítems, las partículas, la interfaz, el texto y las nubes.',
        ]),
        p(
          'Los efectos de posprocesado del juego dibujan ahora con ',
          code('minecraft:core/screentriangle'),
          '. Un efecto de tu pack que todavía nombre ',
          code('minecraft:core/screenquad'),
          ' apunta a un shader que ya no existe, así que no se carga en la 26.4. Pasa tus cambios a los archivos de la 26.4 en lugar de conservar los de la 26.3.',
        ),
        p('El ', link('/shaders', 'Shader Maker'), ' escribe sus shaders vanilla con el vertex shader correcto para la versión que elijas, también para la 26.4.'),
      ],
    },
    {
      id: 'update',
      title: 'Actualiza tu pack a la 26.4',
      body: [
        steps(UPDATE_264_STEPS),
        p(
          'El ',
          link('/texture-pack-converter', 'convertidor de texture packs'),
          ' y ',
          link('/merge-texture-packs', 'Combinar texture packs'),
          ' también renombran los sprites movidos cuando eliges la 26.4 como versión. Si algo sigue viéndose mal en el juego, consulta ',
          link('/guides/texture-pack-not-working', 'El texture pack no funciona'),
          '.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'works',
      q: '¿Funciona en la 26.4 un texture pack para la 26.3?',
      a: [p(`Casi todo, sí. Minecraft dice que el pack se diseñó para una versión anterior, porque su pack format es menor que ${F('26.4')}, pero puedes activarlo igualmente. Solo dejan de funcionar los sprites de la interfaz renombrados, los modelos basados en block/cube_top y los efectos de posprocesado que usan core/screenquad.`)],
    },
    {
      id: 'format',
      q: '¿Qué pack format tiene Minecraft 26.4?',
      a: [p(`${F('26.4')}. Para un pack solo para la 26.4, escribe "min_format": ${minFormat('26.4')} y "max_format": ${maxFormat('26.4')} en pack.mcmeta. La 26.3 usaba ${F('26.3')}.`)],
    },
    {
      id: 'new',
      q: '¿Qué texturas son nuevas en la 26.4?',
      a: [p('Texturas para el carámbano, el cristal de hielo, el hielo quebradizo, el hielo compacto cincelado, los ladrillos de hielo compacto, los ladrillos de nieve, el pilar de calcita, la calcita pulida y sus ladrillos, la roca de almas cincelada y la parte de abajo del tocadiscos. También hay nuevas para la bola de hielo, el escarchado, el efecto de congelación y sus partículas y el disco de música «Flurry», además de sprites de la interfaz para la pantalla «Amigos».')],
    },
    {
      id: 'ice-sounds',
      q: '¿Por qué mi pack de sonidos ya no cambia el hielo?',
      a: [p('Hasta la 26.3, el hielo sonaba como el cristal. En la 26.4, el hielo, el hielo compacto, el hielo azul y el hielo escarchado tienen sus propios eventos de sonido, como block.ice.break, así que un pack que solo reemplaza los sonidos del cristal ya no llega a ellos.')],
    },
  ],
  ctaLabel: 'Revisar mi pack para la 26.4',
};

export const GUIDES: Record<string, GuideText> = {
  'make-a-texture-pack': makeATexturePack,
  'texture-pack-not-working': notWorking,
  'install-resource-packs': install,
  'minecraft-pack-format-versions': packFormats,
  'minecraft-26-4-texture-pack-changes': changes264,
  'make-a-skin': makeASkin,
  'make-shaders-without-mods': shadersWithoutMods,
  'java-vs-bedrock-packs': javaVsBedrock,
  'bedrock-vibrant-visuals-settings': vibrantVisuals,
  'convert-java-to-bedrock-texture-pack': convertJavaToBedrock,
  'merge-texture-packs': mergePacks,
  'make-a-bedrock-skin-pack': bedrockSkinPack,
  'make-3d-items-texture-pack': make3dItems,
  'make-a-pvp-texture-pack': pvpPack,
  'make-a-pbr-texture-pack': pbrPack,
  'rename-items-texture-pack': renameItems,
  'make-animated-textures': animatedTextures,
  'make-a-custom-totem': customTotem,
};
