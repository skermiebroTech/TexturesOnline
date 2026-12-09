// Spanish page titles, descriptions and short names (see MetaTranslation in src/app/seo/meta.ts).

import type { MetaTranslation } from '../../app/seo/meta';
import { F, LATEST } from '../../app/content/facts';

export const META_ES: MetaTranslation = {
  pages: {
    '/': {
      title: 'Crear texture pack de Minecraft gratis – Java y Bedrock',
      description: `Crea tu propio texture pack de Minecraft en minutos: pinta bloques en modelos 3D, aplica estilos con un clic y exporta .zip o .mcpack. Gratis, Java ${LATEST}.`,
      label: 'Inicio',
    },
    '/textures': {
      title: 'Editor de texture packs y creador de paquetes de recursos',
      description: 'Edita cualquier textura de Minecraft: pinta bloques, ítems y criaturas en 3D, sube PNG o cambia el estilo del juego con un clic. Exporta .zip o .mcpack.',
      label: 'Texture packs',
    },
    '/painting-maker': {
      title: 'Creador de cuadros de Minecraft: tus imágenes como cuadros',
      description: 'Convierte cualquier imagen en un cuadro de Minecraft: elige un cuadro, sube tu imagen (ajustada a su tamaño) o píntala y descarga un .zip o un .mcpack.',
      label: 'Creador de cuadros',
    },
    '/gui-maker': {
      title: 'Creador de GUI y HUD de Minecraft: barra rápida y corazones',
      description: 'Crea un pack de GUI para Minecraft: repinta la barra rápida, los corazones, el hambre, el punto de mira, el inventario y los botones con vista previa.',
      label: 'Creador de GUI',
    },
    '/music-disc-maker': {
      title: 'Creador de discos de música: tu propia canción en Minecraft',
      description: 'Cambia un disco de música de Minecraft por tu canción: sube un MP3, WAV u OGG o grábala, recórtala, repinta el disco y descarga el pack de Java o Bedrock.',
      label: 'Creador de discos de música',
    },
    '/enchantment-glint-maker': {
      title: 'Creador de brillo de encantamiento: Minecraft Java y Bedrock',
      description: 'Cambia el color del brillo de encantamiento de Minecraft: repinta el brillo de ítems y armaduras con vista previa en movimiento y descarga el pack.',
      label: 'Brillo de encantamiento',
    },
    '/texture-pack-converter': {
      title: 'Convertidor de texture packs de Minecraft: Java a Bedrock',
      description: 'Convierte un texture pack de Minecraft de Java a Bedrock, de Bedrock a Java o entre versiones de Java, o pasa PNG a .mcpack. Gratis, en el navegador.',
      label: 'Convertidor de texture packs',
    },
    '/merge-texture-packs': {
      title: 'Combinar texture packs de Minecraft online – Java y Bedrock',
      description: 'Combina varios texture packs de Minecraft en un solo .zip o .mcpack. Ordénalos y el pack de arriba gana, igual que en el juego. Gratis, en tu navegador.',
      label: 'Combinar texture packs',
    },
    '/pack-doctor': {
      title: 'Arreglar un texture pack de Minecraft roto – Pack Doctor',
      description: '¿Tu texture pack no funciona? Pack Doctor revisa tu pack de Java o Bedrock, explica cada problema y lo arregla con un clic. Gratis.',
      label: 'Pack Doctor',
    },
    '/totem-maker': {
      title: 'Crea un tótem de la inmortalidad personalizado – Minecraft',
      description: 'Convierte cualquier skin de Minecraft en un tótem de la inmortalidad: sube un PNG o escribe un nombre, elige estilo y descarga un .zip de Java o .mcpack.',
      label: 'Creador de tótems',
    },
    '/font-maker': {
      title: 'Creador de fuentes de Minecraft – Paquete de fuente gratis',
      description: 'Crea una fuente propia para Minecraft: dibuja letras en píxeles o convierte una TTF/OTF, pruébala en el chat, carteles y libros, y descarga .zip o .mcpack.',
      label: 'Creador de fuentes',
    },
    '/skins': {
      title: 'Editor de skins de Minecraft: crea tu skin en 2D y 3D',
      description: 'Crea tu propia skin de Minecraft online: pinta la plantilla de 64×64 o HD en 2D o sobre el modelo 3D, con brazos clásicos o delgados, y descarga el PNG.',
      label: 'Skins',
    },
    '/skin-pack-maker': {
      title: 'Creador de packs de skins de Minecraft gratis (.mcpack)',
      description: 'Crea tu pack de skins personalizado gratis: pinta o sube todas las skins que quieras, mezcla brazos clásicos y delgados y descarga un .mcpack de Bedrock.',
      label: 'Creador de packs de skins',
    },
    '/cape-maker': {
      title: 'Creador de capas de Minecraft – diseña capa y élitros',
      description: 'Diseña una capa de Minecraft y sus élitros en la plantilla de 64×32 con vista previa 3D. Descarga el PNG o un texture pack de élitros. Gratis.',
      label: 'Creador de capas',
    },
    '/shaders': {
      title: 'Crear shaders de Minecraft: Iris, OptiFine y sin mods',
      description: 'Crea shader packs para Iris u OptiFine, shaders vanilla sin mods para Java o packs de Visuales vibrantes para Bedrock, con presets y vista previa 3D.',
      label: 'Shaders',
    },
    '/help': {
      // «poner texturas» is how Spanish speakers search; the install guide keeps «instalar».
      title: 'Cómo poner texturas, skins y shaders en Minecraft',
      description: 'Dónde está la carpeta resourcepacks en Windows, Mac, Android, iPhone y consolas, cómo activar un pack, cambiar tu skin, poner shaders y qué hacer si falla.',
      label: 'Ayuda',
    },
    '/about': {
      title: 'Acerca de Texture Pack Maker: herramientas gratis y libres',
      description: 'Quién hace Texture Pack Maker, qué lo hace distinto (cada versión de Java desde 1.6.1, Bedrock, un convertidor, código abierto) y cómo protege tu trabajo.',
      label: 'Acerca de',
    },
    '/privacy': {
      title: 'Política de privacidad – Texture Pack Maker',
      description: 'Texture Pack Maker no tiene cuentas, anuncios ni rastreo. Tus packs, skins y shaders se quedan en tu dispositivo y nada de lo que creas se sube.',
      label: 'Privacidad',
    },
    '/all': {
      title: 'Todas las herramientas de Minecraft: packs, skins y shaders',
      description: 'Todas las herramientas, funciones y guías gratis de Texture Pack Maker en un solo lugar: texture packs, modelos 3D, sonidos, skins y shaders.',
      label: 'Todo el sitio',
    },
    '/guides': {
      title: 'Guías de Minecraft: texture packs, skins y shaders',
      description: `Guías paso a paso para crear e instalar texture packs, skins y shaders de Minecraft, y el formato de pack de cada versión de Java de 1.6.1 a ${LATEST}.`,
      label: 'Guías',
    },
  },
  guides: {
    'make-a-texture-pack': {
      title: 'Cómo crear un texture pack de Minecraft (Java y Bedrock)',
      h1: 'Cómo crear un texture pack de Minecraft',
      description: 'Crea tu texture pack de Minecraft gratis: elige una versión, pinta texturas, exporta un .zip con pack.mcmeta (Java) o un .mcpack (Bedrock) e instálalo.',
      label: 'Crear un texture pack',
      blurb: 'Elige una versión, pinta texturas y exporta un pack que Minecraft carga.',
    },
    'install-resource-packs': {
      // Not the same promise as the help page: the devices in the title, the exact steps in the description.
      title: 'Cómo instalar texture packs en Minecraft: PC, móvil, consola',
      h1: 'Cómo instalar texture packs, shaders y archivos .mcpack en Minecraft',
      description: 'Dónde va el .zip en Java, cómo importar un .mcpack en PC, Android e iPhone, cómo poner shaders con Iris u OptiFine y qué hacer si el pack no aparece.',
      label: 'Instalar packs y shaders',
      blurb: 'Paquetes de recursos de Java, archivos .mcpack de Bedrock y shader packs, con soluciones.',
    },
    'texture-pack-not-working': {
      title: 'Texture pack no funciona en Minecraft: solución a cada error',
      h1: '¿Tu texture pack de Minecraft no funciona? Cómo arreglar cada error',
      // Searchers paste Bedrock's messages word for word: the description quotes the most searched one
      // and promises the fix (and Pack Doctor, which repairs the pack).
      description: '¿Ves «No se puede encontrar manifiesto en el pack» o bloques morados? Qué significa cada error, cómo arreglarlo en minutos y una herramienta que lo repara.',
      label: '¿No funciona el pack? Soluciones',
      blurb: 'Packs que no aparecen, avisos de versión, bloques morados y negros y más.',
    },
    'minecraft-pack-format-versions': {
      title: `Pack format de Minecraft ${LATEST} y generador de pack.mcmeta`,
      h1: `Pack format de Minecraft para cada versión de Java (${LATEST} usa ${F(LATEST)})`,
      description: `Elige una versión o un rango y copia un pack.mcmeta que carga sin el aviso de «versión antigua», de 1.6.1 a ${LATEST}, más el pack format de cada versión.`,
      label: 'Formatos de pack por versión',
      blurb: `El pack format de cada versión de Java hasta ${LATEST}, con generador de pack.mcmeta.`,
    },
    'minecraft-26-4-texture-pack-changes': {
      title: 'Minecraft 26.4: qué cambia para los texture packs',
      h1: 'Qué cambia para los texture packs en Minecraft 26.4',
      description: 'Minecraft 26.4 usa el pack format 104 y trae 54 texturas. Qué pintar, qué sprites y modelos se rompen y cómo actualizar tu pack gratis.',
      label: 'Texture packs en la 26.4',
      blurb: 'Pack format 104, las texturas nuevas y lo que se rompe en un pack para la 26.3.',
    },
    'make-a-skin': {
      title: 'Cómo hacer una skin de Minecraft (Java y Bedrock)',
      h1: 'Cómo hacer tu propia skin de Minecraft',
      description: 'Paso a paso con un editor de skins online gratis: brazos clásicos o delgados, plantilla de 64×64 o HD pintada en 3D, capa exterior y uso en Java o Bedrock.',
      label: 'Hacer una skin',
      blurb: 'Pinta la plantilla de 64×64 o HD de 128×128 para Java o un pack de skins de Bedrock.',
    },
    'make-shaders-without-mods': {
      title: 'Shaders de Minecraft sin mods ni OptiFine: crea los tuyos',
      h1: '¿Se pueden tener shaders en Minecraft sin mods?',
      description: 'Qué pueden hacer (y qué no) los shaders sin mods en Java 1.17+ y Bedrock, en qué versiones funcionan y un creador gratis con ajustes listos para el tuyo.',
      label: 'Shaders sin mods',
      blurb: 'Lo que pueden hacer los shaders vanilla de Java y Visuales vibrantes en Bedrock.',
    },
    'java-vs-bedrock-packs': {
      title: '¿Texture packs de Java en Bedrock? Conviértelos gratis',
      h1: 'Texture packs de Java vs Bedrock: diferencias y cómo convertirlos',
      description: 'No directamente: un pack de Java es un .zip con pack.mcmeta y Bedrock necesita un .mcpack. Conviértelo gratis en el navegador, archivo por archivo.',
      label: 'Packs de Java vs Bedrock',
      blurb: 'Archivos, carpetas, formatos, shaders y skins, comparados lado a lado.',
    },
    'bedrock-vibrant-visuals-settings': {
      title: 'Cómo activar los Visuales vibrantes y qué hacer si sale gris',
      h1: 'Cómo activar los Visuales vibrantes y cambiar sus ajustes',
      description: 'El menú exacto para activarlos, por qué la opción sale en gris o no aparece y cómo arreglarlo, qué dispositivos sirven y cómo ajustar sol, niebla y agua.',
      label: 'Ajustes de Visuales vibrantes',
      blurb: 'Sol, cielo, niebla, agua y color, y los dispositivos compatibles.',
    },
    'convert-java-to-bedrock-texture-pack': {
      title: 'Convertir un texture pack de Java a Bedrock (y al revés)',
      h1: 'Cómo convertir un texture pack de Java a Bedrock',
      description: 'Convierte gratis un texture pack de Minecraft Java en un .mcpack de Bedrock (o de Bedrock a Java): qué se convierte, qué no y cómo instalar el resultado.',
      label: 'Convertir de Java a Bedrock',
      blurb: 'Pasa un pack de Java a un .mcpack de Bedrock, o al revés, en pocos clics.',
    },
    'merge-texture-packs': {
      title: 'Cómo combinar texture packs de Minecraft (Java y Bedrock)',
      h1: 'Cómo combinar texture packs de Minecraft',
      description: 'Junta varios texture packs de Minecraft en uno para un servidor, un Realm o para compartir: qué pack gana, qué se combina y cómo hacerlo online o a mano.',
      label: 'Combinar texture packs',
      blurb: 'Junta varios packs en uno, en el orden que elijas.',
    },
    'make-a-bedrock-skin-pack': {
      title: 'Cómo hacer un pack de skins de Minecraft Bedrock (gratis)',
      h1: 'Cómo hacer un pack de skins de Minecraft Bedrock',
      description: 'Crea un pack de skins para Minecraft Bedrock: pinta o sube skins, exporta un .mcpack, impórtalo en PC o móvil, actualízalo o crea los archivos a mano.',
      label: 'Pack de skins de Bedrock',
      blurb: 'Junta tus skins en un .mcpack y póntelas desde el Vestidor.',
    },
    'make-3d-items-texture-pack': {
      title: 'Cómo hacer ítems 3D en un texture pack de Minecraft',
      h1: 'Cómo hacer ítems 3D y modelos propios en un texture pack de Minecraft',
      description: 'Convierte ítems planos de Minecraft en 3D y cambia la forma de bloques en un pack de Java: JSON de modelos, definiciones de ítem 1.21.4+ y soluciones.',
      label: 'Hacer ítems 3D',
      blurb: 'Convierte ítems planos en modelos 3D y cambia la forma de bloques, archivo a archivo.',
    },
    'make-a-pvp-texture-pack': {
      title: 'Cómo hacer un texture pack PvP (Java y Bedrock)',
      h1: 'Cómo hacer un texture pack PvP para Minecraft',
      description: `Haz gratis un texture pack PvP de Minecraft: fuego bajo, cristal transparente, espadas más pequeñas, mira propia y texturas 8× para FPS, de 1.8.9 a ${LATEST}.`,
      label: 'Hacer un pack PvP',
      blurb: 'Fuego bajo, cristal transparente, espadas pequeñas, mira y texturas para FPS.',
    },
    'make-a-pbr-texture-pack': {
      title: 'Texture pack PBR para Visuales vibrantes y shaders',
      h1: 'Cómo hacer un texture pack PBR para Visuales vibrantes y shaders',
      description: 'Crea gratis un texture pack PBR: brillo, metal, luz propia y relieve como conjuntos de texturas de Visuales vibrantes y mapas labPBR para Iris y OptiFine.',
      label: 'Hacer un pack PBR',
      blurb: 'Brillo, metal, luz propia y relieve para Visuales vibrantes y shaders labPBR.',
    },
    'rename-items-texture-pack': {
      title: 'Cambiar la textura de un objeto al renombrarlo en Minecraft',
      h1: 'Renombra objetos para cambiar su textura',
      description: 'Crea gratis un paquete de Minecraft donde los objetos renombrados cambian: definiciones de objeto para Java 1.21.5+ y CIT de OptiFine para las antiguas.',
      label: 'Renombrar objetos',
      blurb: 'Dale a un objeto renombrado su propia textura, como una espada llamada «Excalibur».',
    },
    'make-animated-textures': {
      title: 'Cómo hacer texturas animadas en Minecraft (Java y Bedrock)',
      h1: 'Hacer texturas animadas',
      description: 'Anima gratis en tu navegador cualquier bloque u objeto de Minecraft: fotogramas, tiempos en ticks, GIF, .png.mcmeta de Java y flipbooks de Bedrock.',
      label: 'Texturas animadas',
      blurb: 'Anima cualquier bloque u objeto: fotogramas, ticks, GIF, .mcmeta y flipbooks.',
    },
    'make-a-custom-totem': {
      title: 'Cómo hacer un tótem personalizado en Minecraft',
      h1: 'Cómo hacer un tótem de la inmortalidad personalizado',
      description: 'Convierte cualquier skin en un tótem personalizado para Java o Bedrock: qué archivo cambia, tótems con su propio nombre, cómo instalarlo y soluciones.',
      label: 'Hacer un tótem personalizado',
      blurb: 'Convierte cualquier skin en un tótem, o dale a cada tótem con nombre su propio aspecto.',
    },
  },
};
