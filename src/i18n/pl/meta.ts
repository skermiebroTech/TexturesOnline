// Polish page titles, descriptions and short names (see MetaTranslation in src/app/seo/meta.ts).

import type { MetaTranslation } from '../../app/seo/meta';
import { F, LATEST } from '../../app/content/facts';

export const META_PL: MetaTranslation = {
  pages: {
    '/': {
      title: 'Zrób paczkę tekstur do Minecrafta – za darmo, Java i Bedrock',
      description: `Stwórz własny texture pack do Minecrafta: maluj bloki na modelach 3D, dodaj efekty jednym kliknięciem i pobierz .zip lub .mcpack. Za darmo, Java ${LATEST}.`,
      label: 'Start',
    },
    '/textures': {
      title: 'Edytor paczek tekstur – zrób paczkę zasobów do Minecrafta',
      description: 'Edytuj każdą teksturę Minecrafta: maluj bloki, przedmioty i moby na modelach 3D, wgraj własne PNG albo zmień styl paczki. Eksport do .zip lub .mcpack.',
      label: 'Paczki tekstur',
    },
    '/painting-maker': {
      title: 'Kreator obrazów do Minecrafta – twoje grafiki jako obrazy',
      description: 'Zamień dowolną grafikę w obraz z Minecrafta: wybierz obraz, wgraj grafikę (dopasowaną do rozmiaru) albo ją namaluj i pobierz .zip lub .mcpack.',
      label: 'Kreator obrazów',
    },
    '/gui-maker': {
      title: 'Kreator GUI i HUD do Minecrafta – pasek, serca i menu',
      description: 'Zrób paczkę GUI do Minecrafta: przemaluj pasek szybkiego wyboru, serca, głód, celownik, ekwipunek i przyciski z podglądem na żywo. Java i Bedrock.',
      label: 'Kreator GUI',
    },
    '/music-disc-maker': {
      title: 'Kreator płyt muzycznych – twój utwór w Minecrafcie',
      description: 'Zamień płytę muzyczną w Minecrafcie na swój utwór: wgraj MP3, WAV albo OGG lub nagraj go, przytnij, przemaluj płytę i pobierz paczkę do Javy lub Bedrocka.',
      label: 'Kreator płyt',
    },
    '/enchantment-glint-maker': {
      title: 'Kreator połysku zaklęć – Minecraft Java i Bedrock',
      description: 'Zmień kolor połysku zaklęć w Minecrafcie: przemaluj albo zmień kolor połysku przedmiotów i zbroi z ruchomym podglądem, a potem pobierz paczkę.',
      label: 'Połysk zaklęć',
    },
    '/texture-pack-converter': {
      title: 'Konwerter paczek tekstur – z Javy na Bedrock i z powrotem',
      description: 'Zamień paczkę tekstur Minecrafta z Javy na Bedrock, z Bedrocka na Javę albo między wersjami Javy, lub zrób .mcpack z plików PNG. Za darmo w przeglądarce.',
      label: 'Konwerter paczek tekstur',
    },
    '/merge-texture-packs': {
      title: 'Łączenie paczek tekstur Minecraft – Java i Bedrock',
      description: 'Połącz kilka paczek tekstur Minecrafta w jeden plik .zip lub .mcpack. Ustaw kolejność: paczka na górze wygrywa, tak samo jak w grze. Za darmo.',
      label: 'Łączenie paczek tekstur',
    },
    '/pack-doctor': {
      title: 'Napraw zepsutą paczkę tekstur Minecraft – Pack Doctor',
      description: 'Paczka tekstur nie działa? Pack Doctor sprawdza paczkę do Javy lub Bedrocka, wyjaśnia każdy problem i naprawia go jednym kliknięciem. Za darmo.',
      label: 'Pack Doctor',
    },
    '/totem-maker': {
      title: 'Zrób własny totem do Minecrafta – Java i Bedrock',
      description: 'Zamień dowolny skin z Minecrafta w Totem nieśmiertelności: wgraj PNG albo wpisz nick, wybierz styl i pobierz .zip do Javy lub .mcpack do Bedrocka.',
      label: 'Kreator totemów',
    },
    '/font-maker': {
      title: 'Zrób czcionkę do Minecrafta – własna czcionka w paczce',
      description: 'Własna czcionka w Minecrafcie: narysuj pikselowe litery albo zamień plik TTF/OTF, sprawdź ją na czacie, tabliczkach i w książkach i pobierz paczkę.',
      label: 'Kreator czcionek',
    },
    '/skins': {
      title: 'Edytor skinów Minecraft – narysuj własnego skina w 2D i 3D',
      description: 'Zrób własnego skina do Minecrafta online: maluj szablon 64×64 albo HD w 2D lub prosto na modelu 3D, z szerokimi albo wąskimi rękami, i pobierz PNG.',
      label: 'Skiny',
    },
    '/skin-pack-maker': {
      title: 'Kreator paczek skinów Minecraft – własny skin pack za darmo',
      description: 'Darmowy kreator paczek skinów: narysuj albo wgraj tyle skinów, ile chcesz, mieszaj szerokie i wąskie ręce i pobierz jeden .mcpack do Minecrafta Bedrock.',
      label: 'Kreator paczek skinów',
    },
    '/cape-maker': {
      title: 'Zrób pelerynę do Minecrafta – kreator peleryn i elytr',
      description: 'Zaprojektuj własną pelerynę i elytry do Minecrafta na szablonie 64×32 z podglądem 3D. Pobierz PNG albo paczkę tekstur z elytrami. Za darmo.',
      label: 'Kreator peleryn',
    },
    '/shaders': {
      title: 'Zrób shadery do Minecrafta – Iris, OptiFine i bez modów',
      description: 'Twórz paczki shaderów do Irisa lub OptiFine, shadery bez modów do Javy albo paczki Vibrant Visuals do Bedrocka, z presetami, suwakami i podglądem 3D.',
      label: 'Shadery',
    },
    '/help': {
      title: 'Jak zainstalować paczki tekstur, skiny i shadery',
      description: 'Krok po kroku dla Javy i Bedrocka na Windowsie, Macu, Androidzie, iPhonie i konsoli: znajdź folder resourcepacks, włącz paczkę i napraw błędy.',
      label: 'Pomoc',
    },
    '/about': {
      title: 'O Texture Pack Maker – darmowe narzędzia open source',
      description: 'Kto stoi za Texture Pack Maker, co go wyróżnia (każda wersja Javy od 1.6.1, Bedrock, konwerter, open source) i dlaczego twoje dane zostają prywatne.',
      label: 'O projekcie',
    },
    '/privacy': {
      title: 'Prywatność – Texture Pack Maker',
      description: 'Texture Pack Maker nie ma kont, reklam ani śledzenia. Paczki, skiny i shadery zostają na twoim urządzeniu, nic nie jest wysyłane.',
      label: 'Prywatność',
    },
    '/all': {
      title: 'Wszystkie narzędzia do paczek, skinów i shaderów Minecraft',
      description: 'Wszystkie darmowe narzędzia, funkcje i poradniki Texture Pack Maker w jednym miejscu: paczki tekstur, modele 3D, dźwięki, skiny, paczki skinów i shadery.',
      label: 'Wszystko na jednej stronie',
    },
    '/guides': {
      title: 'Poradniki: paczki tekstur, skiny i shadery do Minecrafta',
      description: `Poradniki krok po kroku: jak zrobić i zainstalować paczkę tekstur, skina i shadery do Minecrafta, plus format paczki każdej wersji od 1.6.1 do ${LATEST}.`,
      label: 'Poradniki',
    },
  },
  guides: {
    'make-a-texture-pack': {
      title: 'Jak zrobić paczkę tekstur do Minecrafta (Java i Bedrock)',
      h1: 'Jak zrobić paczkę tekstur do Minecrafta',
      description: 'Zrób za darmo własną paczkę tekstur do Minecrafta: wybierz wersję, pomaluj tekstury i wyeksportuj .zip z pack.mcmeta (Java) lub .mcpack (Bedrock).',
      label: 'Jak zrobić paczkę tekstur',
      blurb: 'Wybierz wersję, pomaluj tekstury i wyeksportuj paczkę, którą Minecraft wczyta.',
    },
    'install-resource-packs': {
      title: 'Instalacja paczki tekstur w Minecrafcie (Java i Bedrock)',
      h1: 'Jak zainstalować paczki tekstur, shadery i pliki .mcpack',
      description: 'Zainstaluj paczkę zasobów w Javie, zaimportuj .mcpack w Bedrocku na PC lub telefonie, włącz shadery z Irisem lub OptiFine i napraw brakujące paczki.',
      label: 'Instalacja paczek i shaderów',
      blurb: 'Paczki zasobów do Javy, pliki .mcpack do Bedrocka i paczki shaderów, plus rozwiązania.',
    },
    'texture-pack-not-working': {
      title: 'Paczka tekstur nie działa w Minecrafcie? Napraw każdy błąd',
      h1: 'Paczka tekstur nie działa? Tak naprawisz każdy błąd',
      // Quotes the game's most searched message and promises the meaning, the fix and Pack Doctor.
      description: 'Widzisz „Stworzona dla starszej wersji Minecrafta” albo fioletowo-czarne bloki? Co znaczy każdy błąd, jak go naprawić i narzędzie, które naprawi paczkę.',
      label: 'Paczka nie działa? Rozwiązania',
      blurb: 'Brakujące paczki, ostrzeżenia o wersji, fioletowo-czarne bloki i inne rozwiązania.',
    },
    'minecraft-pack-format-versions': {
      title: `Format paczki Minecraft ${LATEST} i generator pack.mcmeta`,
      h1: `Format paczki dla każdej wersji Javy (${LATEST} używa ${F(LATEST)})`,
      description: `Wybierz wersję albo zakres i skopiuj pack.mcmeta bez ostrzeżenia „Stworzona dla starszej wersji”, od 1.6.1 do ${LATEST}, plus format każdej wersji.`,
      label: 'Formaty paczek wszystkich wersji',
      blurb: `Format paczki każdej wersji Javy do ${LATEST} i generator pack.mcmeta.`,
    },
    'minecraft-26-4-texture-pack-changes': {
      title: 'Minecraft 26.4: co się zmienia w paczkach tekstur',
      h1: 'Co się zmienia w paczkach tekstur w Minecraft 26.4',
      description: 'Minecraft 26.4 używa formatu paczki 104 i dodaje 54 tekstury. Co namalować, które sprite’y i modele się psują i jak za darmo zaktualizować paczkę.',
      label: 'Paczki tekstur w 26.4',
      blurb: 'Format paczki 104, nowe tekstury i to, co psuje się w paczce dla 26.3.',
    },
    'make-a-skin': {
      title: 'Jak zrobić własnego skina do Minecrafta (Java i Bedrock)',
      h1: 'Jak zrobić własnego skina do Minecrafta',
      description: 'Krok po kroku w darmowym edytorze: szerokie lub wąskie ręce, szablon 64×64 albo HD malowany w 3D, warstwa zewnętrzna i instalacja w Javie albo Bedrocku.',
      label: 'Jak zrobić skina',
      blurb: 'Pomaluj szablon 64×64 lub HD 128×128, do Javy albo do paczki skinów Bedrock.',
    },
    'make-shaders-without-mods': {
      title: 'Shadery do Minecrafta bez modów i OptiFine – zrób własne',
      h1: 'Czy da się mieć shadery w Minecrafcie bez modów?',
      description: 'Co shadery bez modów potrafią, a czego nie, w Javie 1.17+ i Bedrocku, na których wersjach działają i darmowy kreator z presetami, by zrobić własne.',
      label: 'Shadery bez modów',
      blurb: 'Co potrafią shadery bez modów w Javie i Vibrant Visuals w Bedrocku.',
    },
    'java-vs-bedrock-packs': {
      title: 'Paczka tekstur z Javy w Bedrocku? Zamień ją w minutę',
      h1: 'Paczki tekstur Java i Bedrock: różnice i konwersja',
      description: 'Nie bezpośrednio: paczka do Javy to .zip z pack.mcmeta, a Bedrock potrzebuje .mcpack. Zamień swoją za darmo w przeglądarce, plik po pliku.',
      label: 'Paczki Java a Bedrock',
      blurb: 'Pliki, foldery, formaty, shadery i skiny porównane obok siebie.',
    },
    'bedrock-vibrant-visuals-settings': {
      title: 'Jak włączyć Vibrant Visuals (i co, gdy opcja jest szara)',
      h1: 'Jak włączyć Vibrant Visuals i zmienić jego ustawienia',
      description: 'Dokładna ścieżka w menu, dlaczego opcja jest wyszarzona albo jej nie ma i jak to naprawić, które urządzenia ją obsługują i jak ustawić słońce, mgłę i wodę.',
      label: 'Ustawienia Vibrant Visuals',
      blurb: 'Słońce, niebo, mgła, woda i kolory, plus obsługiwane urządzenia.',
    },
    'convert-java-to-bedrock-texture-pack': {
      title: 'Jak zamienić paczkę tekstur z Javy na Bedrock (i z powrotem)',
      h1: 'Jak zamienić paczkę tekstur z Javy na Bedrock',
      description: 'Zamień za darmo paczkę tekstur z Javy na .mcpack do Bedrocka (albo z Bedrocka na Javę): co się da przenieść, czego nie i jak ją zainstalować.',
      label: 'Konwersja z Javy na Bedrock',
      blurb: 'Zrób z paczki do Javy plik .mcpack do Bedrocka w kilka kliknięć, albo odwrotnie.',
    },
    'merge-texture-packs': {
      title: 'Jak połączyć paczki tekstur w Minecrafcie: poradnik',
      h1: 'Jak połączyć paczki tekstur w Minecrafcie',
      description: 'Połącz kilka paczek tekstur w jedną, na serwer, Realm albo żeby się nią podzielić: która paczka wygrywa, co się łączy, online lub ręcznie.',
      label: 'Łączenie paczek tekstur',
      blurb: 'Połącz kilka paczek w jedną, w kolejności, którą wybierzesz.',
    },
    'make-a-bedrock-skin-pack': {
      title: 'Jak zrobić paczkę skinów do Minecraft Bedrock (.mcpack)',
      h1: 'Jak zrobić paczkę skinów do Minecraft Bedrock',
      description: 'Własna paczka skinów do Minecraft Bedrock: narysuj lub wgraj skiny, wyeksportuj .mcpack, zaimportuj na PC lub telefonie, zaktualizuj albo zbuduj ręcznie.',
      label: 'Paczka skinów do Bedrocka',
      blurb: 'Zbierz swoje skiny w jednym .mcpack i noś je w Przebieralni.',
    },
    'make-3d-items-texture-pack': {
      title: 'Przedmioty 3D w paczce tekstur do Minecrafta (Java)',
      h1: 'Przedmioty 3D i własne modele w paczce tekstur',
      description: 'Zamień płaskie przedmioty z Minecrafta w modele 3D i zmień kształty bloków w paczce zasobów do Javy: JSON modelu, definicje przedmiotów od 1.21.4.',
      label: 'Przedmioty 3D',
      blurb: 'Zrób z płaskich przedmiotów modele 3D i zmień kształt bloków, plik po pliku.',
    },
    'make-a-pvp-texture-pack': {
      title: 'Jak zrobić paczkę tekstur PvP do Minecrafta (Java i Bedrock)',
      h1: 'Jak zrobić paczkę tekstur PvP do Minecrafta',
      description: `Zrób za darmo paczkę PvP do Minecrafta: niski ogień, czyste szkło, mniejsze miecze, własny celownik i tekstury 8× dla FPS, od 1.8.9 do ${LATEST}.`,
      label: 'Paczka PvP',
      blurb: 'Niski ogień, czyste szkło, mniejsze miecze, celownik i tekstury dla FPS.',
    },
    'make-a-pbr-texture-pack': {
      title: 'Paczka tekstur PBR do Vibrant Visuals i shaderów',
      h1: 'Jak zrobić paczkę tekstur PBR do Vibrant Visuals i shaderów',
      description: 'Zrób za darmo paczkę PBR do Minecrafta: połysk, metal, świecenie i wypukłość jako zestawy tekstur do Vibrant Visuals i mapy labPBR do Irisa i OptiFine.',
      label: 'Paczka PBR',
      blurb: 'Połysk, metal, świecenie i wypukłość do Vibrant Visuals i shaderów labPBR.',
    },
    'rename-items-texture-pack': {
      title: 'Zmiana tekstury przedmiotu po zmianie nazwy (Minecraft)',
      h1: 'Zmień nazwę przedmiotu i jego teksturę',
      description: 'Zrób za darmo paczkę, w której przedmioty po zmianie nazwy wyglądają inaczej: definicje przedmiotów od Javy 1.21.5, CIT z OptiFine dla starszych wersji.',
      label: 'Zmiana nazwy przedmiotów',
      blurb: 'Daj przedmiotowi z nową nazwą własną teksturę, na przykład mieczowi „Excalibur”.',
    },
    'make-animated-textures': {
      title: 'Jak zrobić animowane tekstury do Minecrafta (Java i Bedrock)',
      h1: 'Jak zrobić animowane tekstury',
      description: 'Animuj za darmo w przeglądarce każdy blok i przedmiot z Minecrafta: klatki, czas w tickach, import GIF-ów, .png.mcmeta do Javy i flipbooki do Bedrocka.',
      label: 'Animowane tekstury',
      blurb: 'Animuj każdy blok i przedmiot: klatki, ticki, GIF-y, .mcmeta i flipbooki.',
    },
    'make-a-custom-totem': {
      title: 'Jak zrobić własny Totem nieśmiertelności w Minecrafcie',
      h1: 'Jak zrobić własny Totem nieśmiertelności',
      description: 'Zamień dowolnego skina we własny totem do Javy lub Bedrocka: który plik podmienia, totemy z własną nazwą, instalacja i rozwiązania problemów.',
      label: 'Własny totem',
      blurb: 'Zamień dowolnego skina w totem albo daj każdemu totemowi z nazwą własny wygląd.',
    },
  },
};
