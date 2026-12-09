// German page titles, descriptions and short names (see MetaTranslation in src/app/seo/meta.ts).

import type { MetaTranslation } from '../../app/seo/meta';
import { F, LATEST } from '../../app/content/facts';

export const META_DE: MetaTranslation = {
  pages: {
    '/': {
      title: 'Minecraft Texture Pack erstellen – kostenlos, Java & Bedrock',
      description: `Erstelle dein eigenes Minecraft Texture Pack: Blöcke auf ihren 3D-Modellen bemalen, Effekte per Klick, Export als .zip oder .mcpack. Gratis, Java ${LATEST}.`,
      label: 'Start',
    },
    '/textures': {
      title: 'Minecraft Texturenpaket erstellen – Texture Pack Editor',
      description: 'Minecraft-Ressourcenpaket gratis erstellen: Blöcke, Items und Mobs auf 3D-Modellen bemalen, PNGs hochladen oder alles per Klick umstylen. Java und Bedrock.',
      label: 'Texture Packs',
    },
    '/painting-maker': {
      title: 'Minecraft Gemälde erstellen – eigene Bilder als Gemälde',
      description: 'Mach jedes Bild zum Minecraft-Gemälde: Gemälde wählen, Bild hochladen (passend skaliert) oder malen und als Java-.zip oder Bedrock-.mcpack laden.',
      label: 'Gemälde-Ersteller',
    },
    '/gui-maker': {
      title: 'Minecraft-GUI erstellen – Schnellzugriffsleiste & Herzen',
      description: 'Eigenes Minecraft-GUI-Pack: Schnellzugriffsleiste, Herzen, Hunger, Fadenkreuz, Inventar und Knöpfe bemalen, mit Live-Vorschau wie im Spiel. Java & Bedrock.',
      label: 'GUI-Ersteller',
    },
    '/music-disc-maker': {
      title: 'Eigene Minecraft-Schallplatte erstellen – dein eigenes Lied',
      description: 'Ersetze eine Minecraft-Schallplatte durch dein eigenes Lied: MP3, WAV oder OGG hochladen oder aufnehmen, zuschneiden, Platte bemalen, Pack laden.',
      label: 'Schallplatten-Ersteller',
    },
    '/enchantment-glint-maker': {
      title: 'Eigenen Verzauberungsglanz erstellen – Java & Bedrock',
      description: 'Ändere die Farbe des Verzauberungsglanzes in Minecraft: Schimmer auf Items und Rüstungen umfärben oder bemalen, mit bewegter Vorschau, dann Pack laden.',
      label: 'Verzauberungsglanz',
    },
    '/texture-pack-converter': {
      title: 'Minecraft Texture Pack Konverter – Java zu Bedrock & zurück',
      description: 'Minecraft Texture Packs von Java zu Bedrock, von Bedrock zu Java oder zwischen Java-Versionen umwandeln oder PNGs zum .mcpack machen. Gratis im Browser.',
      label: 'Texture-Pack-Konverter',
    },
    '/merge-texture-packs': {
      title: 'Minecraft Texture Packs zusammenführen – Java & Bedrock',
      description: 'Mehrere Minecraft Texture Packs zu einer .zip oder einem .mcpack kombinieren. Reihenfolge festlegen, das oberste Pack gewinnt – wie im Spiel. Kostenlos.',
      label: 'Texture Packs zusammenführen',
    },
    '/pack-doctor': {
      title: 'Kaputtes Minecraft Texture Pack reparieren – Pack Doctor',
      description: 'Texture Pack funktioniert nicht? Pack Doctor prüft dein Java- oder Bedrock-Pack, erklärt jedes Problem und repariert es per Klick. Kostenlos.',
      label: 'Pack Doctor',
    },
    '/totem-maker': {
      title: 'Eigenes Minecraft Totem erstellen – Java & Bedrock',
      description: 'Mach aus jedem Minecraft-Skin ein Totem der Unsterblichkeit: PNG hochladen oder Namen eingeben, Stil wählen, als Java-.zip oder Bedrock-.mcpack laden.',
      label: 'Totem-Ersteller',
    },
    '/font-maker': {
      title: 'Minecraft Schriftart erstellen – eigene Schrift als Pack',
      description: 'Eigene Minecraft-Schrift: Pixelbuchstaben zeichnen oder TTF/OTF umwandeln, im Chat, auf Schildern und in Büchern testen, als .zip oder .mcpack laden.',
      label: 'Schriftart-Ersteller',
    },
    '/skins': {
      title: 'Minecraft Skin erstellen – Skin Editor in 2D & 3D, gratis',
      description: 'Eigenen Minecraft-Skin online erstellen: 64×64- oder HD-Vorlage in 2D oder auf dem 3D-Modell bemalen, breite oder schmale Arme, PNG für Java oder Bedrock.',
      label: 'Skins',
    },
    '/skin-pack-maker': {
      title: 'Minecraft Skinpaket erstellen – Skin Pack Maker für Bedrock',
      description: 'Kostenloser Skin Pack Maker: so viele Skins malen oder hochladen, wie du willst, breite und schmale Arme mischen und ein Bedrock-.mcpack herunterladen.',
      label: 'Skinpaket-Ersteller',
    },
    '/cape-maker': {
      title: 'Minecraft Umhang erstellen – Cape Maker mit Elytren',
      description: 'Gestalte deinen eigenen Minecraft-Umhang und die Elytren auf der 64×32-Vorlage mit 3D-Vorschau. Download als PNG oder Elytren-Texture-Pack. Kostenlos.',
      label: 'Umhang-Ersteller',
    },
    '/shaders': {
      title: 'Minecraft Shader erstellen – Iris, OptiFine & ohne Mods',
      description: 'Shaderpakete für Iris oder OptiFine, Vanilla-Shader ohne Mods für Java oder Vibrant-Visuals-Pakete für Bedrock bauen, mit Presets, Reglern und 3D-Vorschau.',
      label: 'Shader',
    },
    '/help': {
      title: 'Texture Packs, Skins & Shader in Minecraft installieren',
      description: 'Schritt für Schritt für Java und Bedrock auf Windows, Mac, Android, iPhone und Konsole: resourcepacks-Ordner finden, Pack aktivieren, Fehler beheben.',
      label: 'Hilfe',
    },
    '/about': {
      title: 'Über Texture Pack Maker – kostenlose Open-Source-Tools',
      description: 'Wer hinter Texture Pack Maker steckt, was die Seite ausmacht (jede Java-Version ab 1.6.1, Bedrock, Konverter, Open Source) und wie Daten privat bleiben.',
      label: 'Über uns',
    },
    '/privacy': {
      title: 'Datenschutz – Texture Pack Maker',
      description: 'Texture Pack Maker hat keine Konten, keine Werbung und kein Tracking. Packs, Skins und Shader bleiben auf deinem Gerät, nichts wird hochgeladen.',
      label: 'Datenschutz',
    },
    '/all': {
      title: 'Alle Minecraft-Tools für Packs, Skins und Shader',
      description: 'Alle kostenlosen Tools, Funktionen und Anleitungen von Texture Pack Maker an einem Ort: Texture Packs, 3D-Modelle, Sounds, Skins, Skinpakete und Shader.',
      label: 'Alles auf einen Blick',
    },
    '/guides': {
      title: 'Anleitungen zu Minecraft Texture Packs, Skins & Shadern',
      description: `Schritt-für-Schritt-Anleitungen zum Erstellen und Installieren von Minecraft Texture Packs, Skins und Shadern, plus jedes Pack-Format von 1.6.1 bis ${LATEST}.`,
      label: 'Anleitungen',
    },
  },
  guides: {
    'make-a-texture-pack': {
      title: 'Minecraft Texture Pack erstellen: Anleitung (Java & Bedrock)',
      h1: 'Minecraft Texture Pack erstellen – so geht’s',
      description: 'Eigenes Minecraft Texture Pack kostenlos erstellen: Version wählen, Texturen bemalen, als .zip mit pack.mcmeta (Java) oder .mcpack (Bedrock) exportieren.',
      label: 'Texture Pack erstellen',
      blurb: 'Version wählen, Texturen bemalen und ein Pack exportieren, das Minecraft lädt.',
    },
    'install-resource-packs': {
      title: 'Minecraft Texture Pack installieren (Java & Bedrock)',
      h1: 'Minecraft Texture Packs, Shader und .mcpack-Dateien installieren',
      description: 'Ressourcenpaket in Java installieren, Bedrock-.mcpack auf PC oder Handy importieren, Shader mit Iris oder OptiFine nutzen und fehlende Packs reparieren.',
      label: 'Packs & Shader installieren',
      blurb: 'Java-Ressourcenpakete, Bedrock-.mcpack-Dateien und Shaderpakete, plus Lösungen.',
    },
    'texture-pack-not-working': {
      title: 'Texture Pack funktioniert nicht? Lösung für jeden Fehler',
      h1: 'Minecraft Texture Pack funktioniert nicht? So behebst du jeden Fehler',
      // Quotes the game's most searched message and promises the meaning, the fix and Pack Doctor.
      description: '„Für eine ältere Version von Minecraft erstellt“ oder lila-schwarze Blöcke? Was jeder Fehler bedeutet, die schnelle Lösung und ein Reparatur-Tool.',
      label: 'Pack geht nicht? Lösungen',
      blurb: 'Fehlende Packs, Versionswarnungen, lila-schwarze Blöcke und weitere Lösungen.',
    },
    'minecraft-pack-format-versions': {
      title: `Minecraft ${LATEST} Pack Format & pack.mcmeta-Generator`,
      h1: `Minecraft Pack Format für jede Java-Version (${LATEST} nutzt ${F(LATEST)})`,
      description: `Version oder Bereich wählen und eine pack.mcmeta kopieren, die ohne „für eine ältere Version erstellt“ lädt, 1.6.1 bis ${LATEST}, plus jedes Pack-Format.`,
      label: 'Pack-Formate aller Versionen',
      blurb: `Das Pack-Format jeder Java-Version bis ${LATEST}, plus pack.mcmeta-Generator.`,
    },
    'minecraft-26-4-texture-pack-changes': {
      title: 'Minecraft 26.4: Was sich für Texture Packs ändert',
      h1: 'Was sich in Minecraft 26.4 für Texture Packs ändert',
      description: 'Minecraft 26.4 nutzt Pack-Format 104 und bringt 54 Texturen. Was du malen kannst, welche GUI-Sprites und Modelle kaputtgehen und wie du dein Pack updatest.',
      label: 'Texture Packs in 26.4',
      blurb: 'Pack-Format 104, die neuen Texturen und was in einem Pack für 26.3 kaputtgeht.',
    },
    'make-a-skin': {
      title: 'Eigenen Minecraft Skin erstellen (Java & Bedrock)',
      h1: 'Eigenen Minecraft Skin erstellen',
      description: 'Schritt für Schritt im Online-Skin-Editor: breite oder schmale Arme, Vorlage (64×64 oder HD) in 3D bemalen, Außenebene, dann in Java oder Bedrock tragen.',
      label: 'Skin erstellen',
      blurb: 'Die Vorlage mit 64×64 oder HD 128×128 bemalen, für Java oder ein Bedrock-Skinpaket.',
    },
    'make-shaders-without-mods': {
      title: 'Minecraft Shader ohne Mods oder OptiFine – selbst erstellen',
      h1: 'Gibt es Minecraft Shader ohne Mods?',
      description: 'Was Shader ohne Mods in Java ab 1.17 und in Bedrock können und was nicht, für welche Versionen sie gehen, und ein kostenloser Ersteller mit Vorlagen.',
      label: 'Shader ohne Mods',
      blurb: 'Was Vanilla-Shaderpakete für Java und Vibrant Visuals in Bedrock können.',
    },
    'java-vs-bedrock-packs': {
      title: 'Java Texture Packs auf Bedrock? In einer Minute umwandeln',
      h1: 'Java- vs. Bedrock-Texture-Packs: Unterschiede und Umwandlung',
      description: 'Nicht direkt: Java-Packs sind eine .zip mit pack.mcmeta, Bedrock braucht ein .mcpack. Wandle deins kostenlos im Browser um, Datei für Datei erklärt.',
      label: 'Java- vs. Bedrock-Packs',
      blurb: 'Dateien, Ordner, Formate, Shader und Skins im direkten Vergleich.',
    },
    'bedrock-vibrant-visuals-settings': {
      title: 'Vibrant Visuals aktivieren: Lösung, wenn es ausgegraut ist',
      h1: 'Vibrant Visuals aktivieren und die Einstellungen ändern',
      description: 'Wo du es einschaltest, warum die Option ausgegraut ist oder fehlt und was dann hilft, welche Geräte es können und wie du Sonne, Nebel und Wasser anpasst.',
      label: 'Vibrant-Visuals-Einstellungen',
      blurb: 'Sonne, Himmel, Nebel, Wasser und Farben, plus unterstützte Geräte.',
    },
    'convert-java-to-bedrock-texture-pack': {
      title: 'Java Texture Pack in Bedrock umwandeln (und zurück)',
      h1: 'Java Texture Pack in Bedrock umwandeln – so geht’s',
      description: 'Java-Texture-Pack kostenlos in ein Bedrock-.mcpack umwandeln (oder Bedrock zu Java): was sich umwandeln lässt, was nicht und wie du es installierst.',
      label: 'Java zu Bedrock umwandeln',
      blurb: 'Ein Java-Pack mit wenigen Klicks zum Bedrock-.mcpack machen, oder zurück.',
    },
    'merge-texture-packs': {
      title: 'Minecraft Texture Packs zusammenführen: Anleitung',
      h1: 'So führst du Minecraft Texture Packs zusammen',
      description: 'Mehrere Texture Packs zu einem kombinieren, für Server, Realm oder zum Teilen: welches Pack gewinnt, was zusammengeführt wird, online oder von Hand.',
      label: 'Texture Packs zusammenführen',
      blurb: 'Mehrere Packs zu einem kombinieren, in der Reihenfolge, die du wählst.',
    },
    'make-a-bedrock-skin-pack': {
      title: 'Minecraft Bedrock Skinpaket erstellen (gratis, .mcpack)',
      h1: 'Minecraft-Bedrock-Skinpaket erstellen – so geht’s',
      description: 'Eigenes Skinpaket für Minecraft Bedrock: Skins malen oder hochladen, als .mcpack exportieren, am PC oder Handy importieren, updaten oder selbst bauen.',
      label: 'Bedrock-Skinpaket erstellen',
      blurb: 'Deine Skins in einem .mcpack bündeln und in der Umkleidekabine tragen.',
    },
    'make-3d-items-texture-pack': {
      title: '3D-Items im Minecraft Texture Pack erstellen (Java)',
      h1: '3D-Items und eigene Modelle im Minecraft Texture Pack erstellen',
      description: 'Flache Minecraft-Items zu 3D-Modellen machen und Blockformen im Java-Ressourcenpaket ändern: Modell-JSON, Item-Definitionen ab 1.21.4, Haltung, Lösungen.',
      label: '3D-Items erstellen',
      blurb: 'Flache Items zu 3D-Modellen machen und Blockformen ändern, Datei für Datei.',
    },
    'make-a-pvp-texture-pack': {
      title: 'PvP-Texture-Pack für Minecraft erstellen (Java & Bedrock)',
      h1: 'PvP-Texture-Pack für Minecraft erstellen',
      description: `Minecraft-PvP-Texture-Pack gratis erstellen: niedriges Feuer, klares Glas, kleinere Schwerter, eigenes Fadenkreuz und 8×-FPS-Texturen, für 1.8.9 bis ${LATEST}.`,
      label: 'PvP-Pack erstellen',
      blurb: 'Niedriges Feuer, klares Glas, kleinere Schwerter, Fadenkreuz und FPS-Texturen.',
    },
    'make-a-pbr-texture-pack': {
      title: 'PBR-Texture-Pack für Vibrant Visuals und Shader erstellen',
      h1: 'PBR-Texture-Pack für Vibrant Visuals und Shader erstellen',
      description: 'Minecraft-PBR-Texture-Pack gratis erstellen: Glanz, Metall, Leuchten und Relief als Texture-Sets für Vibrant Visuals und labPBR-Maps für Iris und OptiFine.',
      label: 'PBR-Pack erstellen',
      blurb: 'Glanz, Metall, Leuchten und Relief für Vibrant Visuals und labPBR-Shader.',
    },
    'rename-items-texture-pack': {
      title: 'Item-Textur durch Umbenennen ändern (Minecraft)',
      h1: 'Items umbenennen und ihre Textur ändern',
      description: 'Erstelle gratis ein Minecraft-Pack, in dem umbenannte Items anders aussehen: Item-Definitionen für Java 1.21.5+, OptiFine-CIT für ältere Versionen.',
      label: 'Items umbenennen',
      blurb: 'Gib einem umbenannten Item eine eigene Textur, etwa einem Schwert namens „Excalibur“.',
    },
    'make-animated-textures': {
      title: 'Animierte Texturen für Minecraft erstellen (Java & Bedrock)',
      h1: 'Animierte Texturen erstellen',
      description: 'Animiere gratis im Browser jeden Minecraft-Block und jedes Item: Bilder, Zeiten in Ticks, GIF-Import, .png.mcmeta für Java und Flipbooks für Bedrock.',
      label: 'Animierte Texturen',
      blurb: 'Jeden Block und jedes Item animieren: Bilder, Ticks, GIFs, .mcmeta und Flipbooks.',
    },
    'make-a-custom-totem': {
      title: 'Eigenes Totem der Unsterblichkeit in Minecraft erstellen',
      h1: 'So erstellst du ein eigenes Totem der Unsterblichkeit',
      description: 'Mach aus jedem Minecraft-Skin ein eigenes Totem für Java oder Bedrock: welche Datei es ersetzt, Totems mit eigenem Namen, Installation und Lösungen.',
      label: 'Eigenes Totem erstellen',
      blurb: 'Mach aus jedem Skin ein Totem, oder gib jedem Totem mit Namen sein eigenes Aussehen.',
    },
  },
};
