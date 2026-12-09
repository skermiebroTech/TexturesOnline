// Russian page titles, descriptions and short names (see MetaTranslation in src/app/seo/meta.ts).
// Wording follows what Russian players search for: «текстурпак» / «текстур пак», «ресурспак»,
// «скин», «шейдеры», with Minecraft written in Latin letters as in the game.

import type { MetaTranslation } from '../../app/seo/meta';
import { F, LATEST } from '../../app/content/facts';

export const META_RU: MetaTranslation = {
  pages: {
    '/': {
      title: 'Создать текстурпак для Minecraft онлайн — Java и Bedrock',
      description: `Сделай свой текстур пак для Майнкрафта: перерисуй блоки на 3D-моделях, примени эффекты в один клик и скачай .zip или .mcpack. Бесплатно, Java ${LATEST}.`,
      label: 'Главная',
    },
    '/textures': {
      title: 'Редактор текстурпаков Minecraft — создать ресурспак онлайн',
      // «редактор текстур майнкрафт» and «сделать ресурспак» are what people type into Yandex.
      description: 'Редактор текстур Майнкрафт онлайн: рисуй блоки, предметы и мобов на 3D-моделях, загружай PNG, меняй стиль в один клик и сделай ресурспак .zip или .mcpack.',
      label: 'Текстурпаки',
    },
    '/painting-maker': {
      title: 'Создание картин Minecraft — свои изображения как картины',
      description: 'Преврати любое изображение в картину Minecraft: выбери картину, загрузи изображение (подгоняется по размеру) или нарисуй и скачай .zip или .mcpack.',
      label: 'Редактор картин',
    },
    '/gui-maker': {
      title: 'Редактор интерфейса и HUD Minecraft — сердца, панель, меню',
      description: 'Сделай свой пак интерфейса Minecraft: перерисуй панель быстрого доступа, сердца, голод, прицел, инвентарь и кнопки с живым предпросмотром. Java и Bedrock.',
      label: 'Редактор интерфейса',
    },
    '/music-disc-maker': {
      title: 'Своя пластинка в Minecraft — запиши свою песню',
      description: 'Замени пластинку Minecraft своей песней: загрузи MP3, WAV или OGG или запиши, обрежь, перерисуй пластинку и скачай пак для Java или Bedrock.',
      label: 'Редактор пластинок',
    },
    '/enchantment-glint-maker': {
      title: 'Свой блеск зачарования — Minecraft Java и Bedrock',
      description: 'Измени цвет блеска зачарования в Minecraft: перекрась или перерисуй переливы на предметах и броне с движущимся предпросмотром и скачай пак.',
      label: 'Блеск зачарования',
    },
    '/texture-pack-converter': {
      title: 'Конвертер текстурпаков Minecraft: Java в Bedrock и обратно',
      description: 'Переведи текстурпак Minecraft из Java в Bedrock, из Bedrock в Java или на другую версию Java, либо собери .mcpack из PNG. Бесплатно, прямо в браузере.',
      label: 'Конвертер текстурпаков',
    },
    '/merge-texture-packs': {
      title: 'Объединить текстурпаки Minecraft онлайн — Java и Bedrock',
      description: 'Собери несколько текстурпаков Minecraft в один .zip или .mcpack. Расставь их по порядку: верхний пак побеждает, как в игре. Бесплатно, в браузере.',
      label: 'Объединение текстурпаков',
    },
    '/pack-doctor': {
      title: 'Починить сломанный текстурпак Minecraft — Доктор паков',
      description: 'Текстурпак не работает? Доктор паков проверит твой пак Java или Bedrock, объяснит каждую проблему и исправит её в один клик. Бесплатно.',
      label: 'Доктор паков',
    },
    '/totem-maker': {
      title: 'Свой тотем бессмертия в Minecraft — Java и Bedrock',
      description: 'Преврати любой скин Minecraft в тотем бессмертия: загрузи PNG или введи ник, выбери стиль и скачай ресурспак .zip для Java или .mcpack для Bedrock.',
      label: 'Свой тотем',
    },
    '/font-maker': {
      title: 'Свой шрифт для Minecraft — ресурспак со шрифтом бесплатно',
      description: 'Создай свой шрифт для Minecraft: нарисуй пиксельные буквы или преврати TTF/OTF, проверь в чате, на табличках и в книгах и скачай .zip или .mcpack.',
      label: 'Свой шрифт',
    },
    '/skins': {
      title: 'Редактор скинов Minecraft — нарисуй свой скин в 2D и 3D',
      description: 'Создай свой скин для Майнкрафта онлайн: рисуй на шаблоне 64×64 или HD в 2D или прямо на 3D-модели, с обычными или тонкими руками, и скачай PNG.',
      label: 'Скины',
    },
    '/skin-pack-maker': {
      title: 'Создать скинпак Minecraft — свой набор скинов .mcpack',
      description: 'Бесплатный конструктор скинпаков: нарисуй или загрузи сколько угодно скинов, смешай обычные и тонкие руки и скачай один .mcpack для Minecraft Bedrock.',
      label: 'Наборы скинов',
    },
    '/cape-maker': {
      title: 'Создать плащ Minecraft — редактор плащей и элитр',
      description: 'Нарисуй свой плащ и элитры Minecraft на шаблоне 64×32 с 3D-просмотром и скачай PNG или текстурпак с элитрами. Бесплатно и без регистрации.',
      label: 'Редактор плащей',
    },
    '/shaders': {
      title: 'Создать шейдеры для Minecraft: Iris, OptiFine и без модов',
      description: 'Собери шейдерпак для Iris или OptiFine, ванильные шейдеры без модов для Java или набор Vibrant Visuals для Bedrock: пресеты, ползунки и 3D-превью.',
      label: 'Шейдеры',
    },
    '/help': {
      title: 'Как установить текстурпак, скин и шейдеры в Minecraft',
      description: 'Пошагово для Java и Bedrock на Windows, Mac, Android, iPhone и консолях: где папка resourcepacks, как включить пак и как быстро исправить частые ошибки.',
      label: 'Помощь',
    },
    '/about': {
      title: 'О Texture Pack Maker: бесплатно и с открытым кодом',
      description: 'Кто делает Texture Pack Maker, чем он отличается (все версии Java с 1.6.1, Bedrock, конвертер, открытый код) и почему твои данные остаются у тебя.',
      label: 'О проекте',
    },
    '/privacy': {
      title: 'Конфиденциальность — Texture Pack Maker',
      description: 'В Texture Pack Maker нет аккаунтов, рекламы и слежки. Паки, скины и шейдеры остаются на твоём устройстве, ничего не загружается на сервер.',
      label: 'Конфиденциальность',
    },
    '/all': {
      title: 'Все инструменты для Minecraft: паки, скины и шейдеры',
      description: 'Все бесплатные инструменты, функции и гайды Texture Pack Maker на одной странице: текстурпаки, 3D-модели, звуки, скины, наборы скинов и шейдеры.',
      label: 'Всё на сайте',
    },
    '/guides': {
      title: 'Гайды по текстурпакам, скинам и шейдерам Minecraft',
      description: `Пошаговые гайды: как создать и установить текстурпак, скин и шейдеры для Minecraft, плюс форматы паков всех версий от 1.6.1 до ${LATEST}.`,
      label: 'Гайды',
    },
  },
  guides: {
    'make-a-texture-pack': {
      title: 'Как сделать текстурпак для Minecraft (Java и Bedrock)',
      h1: 'Как сделать свой текстурпак для Minecraft',
      description: 'Как бесплатно создать текстур пак для Майнкрафта: выбери версию, перерисуй текстуры и экспортируй .zip с pack.mcmeta (Java) или .mcpack (Bedrock).',
      label: 'Как сделать текстурпак',
      blurb: 'Выбери версию, перерисуй текстуры и экспортируй пак, который загрузит Minecraft.',
    },
    'install-resource-packs': {
      title: 'Как установить ресурспак в Minecraft (Java и Bedrock)',
      h1: 'Как установить текстурпаки, шейдеры и файлы .mcpack в Minecraft',
      description: 'Как установить ресурспак в Java, импортировать .mcpack в Bedrock на ПК и телефоне, подключить шейдеры через Iris или OptiFine и найти пропавший пак.',
      label: 'Установка паков и шейдеров',
      blurb: 'Ресурспаки Java, файлы .mcpack для Bedrock и шейдерпаки, плюс решения проблем.',
    },
    'texture-pack-not-working': {
      title: 'Не работает текстурпак в Minecraft: решение каждой ошибки',
      h1: 'Текстурпак Minecraft не работает? Как исправить каждую ошибку',
      // Quotes the game's most searched message and promises the meaning, the fix and Pack Doctor.
      description: 'Пишет «Предназначен для более старой версии Minecraft» или блоки фиолетово-чёрные? Что значит каждая ошибка, как исправить и инструмент для починки пака.',
      label: 'Пак не работает: решения',
      blurb: 'Пропавшие паки, предупреждения о версии, фиолетово-чёрные блоки и другие проблемы.',
    },
    'minecraft-pack-format-versions': {
      title: `Pack format Minecraft ${LATEST} и генератор pack.mcmeta`,
      h1: `Формат пака (pack format) для каждой версии Minecraft Java: в ${LATEST} — ${F(LATEST)}`,
      description: `Выбери версию или диапазон и скопируй pack.mcmeta без предупреждения «для более старой версии», от 1.6.1 до ${LATEST}, плюс форматы всех версий.`,
      label: 'Форматы паков всех версий',
      blurb: `Формат пака каждой версии Java до ${LATEST} и генератор pack.mcmeta.`,
    },
    'minecraft-26-4-texture-pack-changes': {
      title: 'Minecraft 26.4: что меняется для текстурпаков',
      h1: 'Что меняется для текстурпаков в Minecraft 26.4',
      description: 'Minecraft 26.4 использует формат пака 104 и добавляет 54 текстуры. Что нарисовать, какие спрайты и модели ломаются и как бесплатно обновить пак.',
      label: 'Текстурпаки в 26.4',
      blurb: 'Формат пака 104, новые текстуры и что ломается в паке для 26.3.',
    },
    'make-a-skin': {
      title: 'Как сделать свой скин для Minecraft (Java и Bedrock)',
      h1: 'Как сделать свой скин для Minecraft',
      description: 'Пошагово в бесплатном онлайн-редакторе: обычные или тонкие руки, шаблон 64×64 или HD в 3D, внешний слой и установка скина в Java или Bedrock.',
      label: 'Как сделать скин',
      blurb: 'Раскрась шаблон 64×64 или HD 128×128 для Java или набора скинов Bedrock.',
    },
    'make-shaders-without-mods': {
      title: 'Шейдеры Minecraft без модов и OptiFine — сделай свои',
      h1: 'Можно ли сделать шейдеры для Minecraft без модов?',
      description: 'Что умеют и чего не умеют шейдеры без модов в Java 1.17+ и Bedrock, на каких версиях они работают, и бесплатный конструктор с пресетами для своего пака.',
      label: 'Шейдеры без модов',
      blurb: 'Что умеют ванильные шейдерпаки для Java и Vibrant Visuals в Bedrock.',
    },
    'java-vs-bedrock-packs': {
      title: 'Текстурпак Java на Bedrock? Конвертируй бесплатно за минуту',
      h1: 'Текстурпаки Java и Bedrock: чем отличаются и как перенести',
      description: 'Не напрямую: пак Java — это .zip с pack.mcmeta, а Bedrock нужен .mcpack. Конвертируй свой бесплатно в браузере и посмотри, что меняется в каждом файле.',
      label: 'Паки Java и Bedrock',
      blurb: 'Файлы, папки, форматы, шейдеры и скины: сравнение бок о бок.',
    },
    'bedrock-vibrant-visuals-settings': {
      title: 'Как включить Vibrant Visuals (и что делать, если неактивно)',
      h1: 'Как включить Vibrant Visuals и изменить его настройки',
      description: 'Точный путь в меню, почему пункт неактивен или его нет и как это исправить, какие устройства поддерживают режим и как настроить солнце, туман и воду.',
      label: 'Настройки Vibrant Visuals',
      blurb: 'Солнце, небо, туман, вода и цвета, плюс поддерживаемые устройства.',
    },
    'convert-java-to-bedrock-texture-pack': {
      title: 'Как перевести текстурпак Java в Bedrock (и обратно)',
      h1: 'Как конвертировать текстурпак Java в Bedrock',
      description: 'Как бесплатно превратить текстурпак Java в .mcpack для Bedrock (или Bedrock в Java): что переносится, что нет и как установить готовый пак.',
      label: 'Из Java в Bedrock',
      blurb: 'Сделай из пака Java файл .mcpack для Bedrock в пару кликов — или наоборот.',
    },
    'merge-texture-packs': {
      title: 'Как объединить текстурпаки Minecraft: пошаговый гайд',
      h1: 'Как объединить текстурпаки Minecraft в один',
      description: 'Как собрать несколько текстурпаков в один для сервера, Realm или друзей: какой пак побеждает, что объединяется и как это сделать онлайн или вручную.',
      label: 'Объединение текстурпаков',
      blurb: 'Собери несколько паков в один, в нужном тебе порядке.',
    },
    'make-a-bedrock-skin-pack': {
      title: 'Как сделать набор скинов для Minecraft Bedrock (.mcpack)',
      h1: 'Как сделать свой набор скинов для Minecraft Bedrock',
      description: 'Свой набор скинов (скинпак) для Minecraft Bedrock: нарисуй или загрузи скины, экспортируй .mcpack, импортируй на ПК или телефоне, обнови или собери сам.',
      label: 'Набор скинов для Bedrock',
      blurb: 'Собери свои скины в один .mcpack и носи их в гардеробной.',
    },
    'make-3d-items-texture-pack': {
      title: '3D-предметы в текстурпаке Minecraft: как сделать (Java)',
      h1: 'Как сделать 3D-предметы и свои модели в текстурпаке Minecraft',
      description: 'Как превратить плоские предметы Minecraft в 3D-модели и поменять форму блоков в ресурспаке Java: JSON моделей, определения предметов с 1.21.4, решения.',
      label: 'Как сделать 3D-предметы',
      blurb: 'Преврати плоские предметы в 3D-модели и измени форму блоков, файл за файлом.',
    },
    'make-a-pvp-texture-pack': {
      title: 'Как сделать PvP-текстурпак для Minecraft (Java и Bedrock)',
      h1: 'Как сделать PvP-текстурпак для Minecraft',
      description: `Бесплатно сделай PvP-текстурпак Minecraft: низкий огонь, прозрачное стекло, маленькие мечи, свой прицел и FPS-текстуры 8×, для 1.8.9–${LATEST}.`,
      label: 'Как сделать PvP-пак',
      blurb: 'Низкий огонь, прозрачное стекло, маленькие мечи, прицел и FPS-текстуры.',
    },
    'make-a-pbr-texture-pack': {
      title: 'Как сделать PBR-текстурпак для Vibrant Visuals и шейдеров',
      h1: 'Как сделать PBR-текстурпак для Vibrant Visuals и шейдеров',
      description: 'Сделай PBR-текстурпак для Minecraft бесплатно: блеск, металл, свечение и рельеф как наборы текстур Vibrant Visuals и карты labPBR для Iris и OptiFine.',
      label: 'Сделать PBR-пак',
      blurb: 'Блеск, металл, свечение и рельеф для Vibrant Visuals и labPBR-шейдеров.',
    },
    'rename-items-texture-pack': {
      title: 'Как сменить текстуру предмета, переименовав его',
      h1: 'Переименуй предмет, чтобы сменить его текстуру',
      description: 'Бесплатно сделай пак Minecraft, где переименованные предметы выглядят иначе: определения предметов для Java 1.21.5+ и OptiFine CIT для старых версий.',
      label: 'Переименовать предметы',
      blurb: 'Своя текстура для переименованного предмета, например меча «Excalibur».',
    },
    'make-animated-textures': {
      title: 'Как сделать анимированные текстуры для Minecraft',
      h1: 'Как сделать анимированные текстуры',
      description: 'Анимируй бесплатно в браузере любой блок или предмет Minecraft: кадры, тайминг в тактах, импорт GIF, файлы .png.mcmeta для Java и flipbook для Bedrock.',
      label: 'Анимированные текстуры',
      blurb: 'Анимируй любой блок или предмет: кадры, такты, GIF, .mcmeta и flipbook.',
    },
    'make-a-custom-totem': {
      // People search for a totem with their own skin or face: the title says so.
      title: 'Тотем бессмертия со своим скином: как сделать в Minecraft',
      h1: 'Как сделать свой тотем бессмертия',
      description: 'Сделай тотем бессмертия с лицом любого скина или ника: ресурспак для Java и Bedrock за минуту, тотемы с разными именами, установка и решение проблем.',
      label: 'Свой тотем бессмертия',
      blurb: 'Преврати любой скин в тотем или дай каждому тотему с именем свой вид.',
    },
  },
};
