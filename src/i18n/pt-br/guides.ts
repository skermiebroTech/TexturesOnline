// Brazilian Portuguese guides (see GuideText in src/tools/guides/content.ts). Facts come from the
// app data (src/app/content/facts.ts), menu names from the Brazilian Portuguese game files.

import { el, type Child, type ElNode } from '../../app/markup';
import { anchor, callout, code, ext, figure, folderTable, gameMessage, link, steps, strong, tabbed, toolCallout, uiPath } from '../../app/content/blocks';
import { BLOOM_SINCE, F, formatGroups, formatParts, IRIS_UP_TO, LATEST, maxFormat, mcmetaFor, mcmetaLegacy, mcmetaRange, mcmetaSpan, MIN_ENGINE, minFormat, MINOR_EXAMPLE } from '../../app/content/facts';
import type { GuideText, GuidesIndexText } from '../../tools/guides/content';
import { SHOTS } from './shots';
import { UI_PT_BR } from './ui';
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
const FOLDER = UI_PT_BR.folderTable;
const OPTIONS = 'Opções...';
const PACKS = 'Pacotes de recursos...';
const OPEN_FOLDER = 'Abrir pasta de pacotes';
const VIDEO = 'Gráficos...';
const IRIS_SHADERS = 'Pacote de sombreadores...';

export const GUIDES_INDEX: GuidesIndexText = {
  title: 'Guias de texture packs, skins e shaders de Minecraft',
  lead: 'Respostas claras e conferidas para criadores de Minecraft: como fazer e instalar texture packs, skins e shaders no Java e no Bedrock, e qual pack format cada versão do Java precisa.',
  more: ['Procurando instruções de instalação passo a passo para cada plataforma? Veja o ', link('/help', 'guia de instalação e perguntas frequentes'), '.'],
};

// ---------------------------------------------------------------- shared steps

const UPDATE_264_STEPS: Child[] = [
  ['Abra o ', link('/pack-doctor', 'Pack Doctor'), ' e escolha o ', code('.zip'), ' do seu pack.'],
  ['Verifique o pack para o ', strong('Java 26.4'), ' (escolha essa versão na lista se outra estiver selecionada). O Pack Doctor aponta o pack format antigo, os sprites da interface que mudaram de nome e qualquer modelo que aponte para um modelo que a 26.4 não tem.'],
  'Aperte o botão que conserta todos os problemas. Ele aumenta o pack format e dá aos sprites renomeados o nome novo. Depois baixe o pack consertado.',
  ['Em todo modelo cujo pai era ', code('block/cube_top'), ', coloque ', code('block/cube_bottom_top'), ' como pai e adicione uma textura ', code('bottom'), '.'],
  ['Para pintar as texturas novas, abra o pack no ', link('/textures', 'Texture Pack Maker'), ' e mude para a 26.4 na aba ', strong('Pack'), '. Na exportação, ele lista as texturas editadas que a 26.4 lê com outro nome.'],
];

const MAKE_PACK_STEPS: Child[] = [
  ['Abra o ', link('/textures', 'Texture Pack Maker'), ', dê um nome ao pack e escolha Java ou Bedrock, a versão que você joga e uma resolução, depois clique em ', strong('Criar pack'), '.'],
  'Ache uma textura pela busca ou pelas categorias e repinte no editor de pixels, ou envie seu próprio PNG.',
  'Opcional: mude o estilo do pack inteiro com efeitos de um clique como Dark Mode, Pastel ou Retro 8-bit.',
  ['Abra a aba ', strong('Pack'), ' para definir a descrição e o ícone, depois exporte um ', code('.zip'), ' (Java) ou um ', code('.mcpack'), ' (Bedrock).'],
  ['Instale o pack no Minecraft e teste. ', link('/guides/install-resource-packs', 'Como instalar'), '.'],
];

const INSTALL_JAVA_STEPS: Child[] = [
  ['Abra o Minecraft Java Edition e vá em ', uiPath(OPTIONS, PACKS), '.'],
  ['Clique em ', uiPath(OPEN_FOLDER), '. A pasta ', code('resourcepacks'), ' abre.'],
  ['Coloque o ', code('.zip'), ' do pack na pasta (sem descompactar). Você também pode arrastar para a tela de pacotes de recursos.'],
  ['Mova o pack de ', strong('Disponíveis'), ' para ', strong('Selecionados'), ' com a seta e coloque no topo se usar vários packs. Clique em ', strong('Concluído'), '.'],
];

const SKIN_STEPS: Child[] = [
  ['Abra o ', link('/skins', 'Skin Maker'), ' e escolha o tipo de braço, clássico (4 pixels de largura) ou fino (3 pixels), e o tamanho: 64×64, ou HD 128×128 para o Bedrock.'],
  'Escolha um ponto de partida: uma skin em branco, o modelo colorido por partes, um personagem inicial, um PNG que você já tem, a skin de um jogador do Java pelo nome de usuário ou uma das skins padrão.',
  'Pinte a camada base: rosto, corpo, braços e pernas. Ative Espelhar para pintar os dois braços ou as duas pernas de uma vez e bloqueie uma parte do corpo para a tinta não sair dela.',
  'Mude a visão para 3D (ou aperte D) para pintar direto no boneco, e esconda partes do corpo para alcançar os lados de baixo.',
  'Adicione a camada externa: cabelo, chapéu, capuz, jaqueta, mangas ou botas que ficam para fora do corpo.',
  ['Exporte: ', strong('Skin para Java (.png)'), ' para o Minecraft Launcher, ', strong('Skin para Bedrock (.png)'), ' para o Vestiário ou ', strong('Pacote de skins do Bedrock (.mcpack)'), ' para várias skins de uma vez.'],
  'Use a skin: envie o PNG no Minecraft Launcher no Java ou importe no Vestiário no Bedrock.',
];

const VANILLA_SHADER_STEPS: Child[] = [
  ['Abra o ', link('/shaders', 'Shader Maker'), ' e escolha ', strong('Java vanilla'), '.'],
  `Escolha exatamente a versão do Minecraft que você joga (Java 1.17 ou mais novo; a ${LATEST} é o padrão).`,
  'Comece com um preset e ajuste brilho, contraste, cor, vinheta e neblina enquanto a prévia se atualiza.',
  ['Exporte o ', code('.zip'), ' e instale como qualquer pacote de recursos: ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), '.'],
];

// ---------------------------------------------------------------- guides

const makeATexturePack: GuideText = {
  image: SHOTS.editor,
  intro: [
    p(
      'Um texture pack de Minecraft troca as imagens do jogo (blocos, itens, mobs, o céu e os menus) pelas suas. O Java Edition chama texture packs de ',
      el('em', null, 'pacotes de recursos'),
      ': um ',
      code('.zip'),
      ' com um arquivo ',
      code('pack.mcmeta'),
      ' e imagens PNG nos mesmos caminhos das originais. O Bedrock usa arquivos ',
      code('.mcpack'),
      ' com um ',
      code('manifest.json'),
      '. Dá para fazer qualquer um dos dois no navegador em poucos minutos.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: ['Escolha Java ou Bedrock e a versão que você joga.', 'Repinte texturas, envie suas próprias imagens ou aplique um efeito de um clique.', 'Exporte o pack e coloque no Minecraft.'],
  },
  howto: { name: 'Como fazer um texture pack de Minecraft com o Texture Pack Maker', steps: MAKE_PACK_STEPS },
  sections: [
    {
      id: 'step-1',
      title: 'Passo 1: crie o pack e escolha sua versão',
      body: [
        p(MAKE_PACK_STEPS[0]),
        ul([
          [strong('Edição: '), 'Java Edition (PC, Mac e Linux pelo Minecraft Launcher) ou Bedrock Edition (Windows, celulares, tablets e consoles). As duas precisam de arquivos diferentes, então faça um projeto para cada edição. ', link('/guides/java-vs-bedrock-packs', 'Qual eu tenho?')],
          [strong('Versão: '), `o Java ${LATEST} já vem selecionado; todas as versões até a 1.6.1 funcionam, então dá para fazer um pack para a 1.21.11, 26.2 ou 1.8.9 com a mesma facilidade. O pack recebe o `, code('pack.mcmeta'), ' certo para essa versão.'],
          [strong('Resolução: '), '16× é o visual vanilla (16×16 pixels por face de bloco). 32× e 64× deixam espaço para mais detalhes; 128× ou mais são para packs realistas.'],
        ]),
        p('Depois o seu navegador baixa as texturas originais dessa versão direto da Mojang e guarda no seu dispositivo, então o próximo pack começa na hora.'),
        figure(SHOTS.newPack),
      ],
    },
    {
      id: 'step-2',
      title: 'Passo 2: ache e repinte texturas',
      body: [
        p(MAKE_PACK_STEPS[1]),
        p(
          'Cada textura aparece no seu modelo 3D do jogo: uma fornalha mostra a frente, as laterais e o topo, escadas e lajes mostram o formato, e os mobs mostram as partes do corpo. Pinte com lápis, balde, linha, formas, ruído e seletor de cor, espelhe os traços e desfaça o que quiser. A prévia em mosaico mostra como um bloco se repete no chão, para as emendas não aparecerem.',
        ),
        p(
          'Prefere ver o bloco enquanto pinta? Mude o editor para ',
          strong('3D'),
          ' (ou aperte D) e pinte direto no modelo: cada face pinta a textura que mostra. Arraste o fundo ou use dois dedos para girar o bloco. As texturas de mobs funcionam do mesmo jeito: escolha Mobs na lista de texturas e esconda partes do corpo para alcançar os lados de baixo.',
        ),
        p(
          'No Java você também pode mudar formas: toque em ',
          strong('Editar forma'),
          ' na aba Preview para transformar um item plano em 3D ou dar outra forma a um bloco. ',
          link('/guides/make-3d-items-texture-pack', 'Como fazer itens 3D'),
          '.',
        ),
        p('Um pack para PvP ou para mais FPS? Escolha ', strong('Pack de PvP / FPS'), ' ao criar, e o editor liga para você o fogo baixo, o vidro transparente, uma mira mais limpa e espadas menores. ', link('/guides/make-a-pvp-texture-pack', 'Como fazer um texture pack de PvP'), '.'),
        ul([
          'Comece pelos blocos que você vê o tempo todo: grama, terra, pedra, troncos e tábuas.',
          'Grama, folhas, trepadeiras e água são guardadas em cinza e coloridas pelo jogo conforme o bioma. Mantenha em cinza-claro.',
          'Texturas animadas, como água, lava e lanternas marinhas, podem ser editadas quadro a quadro.',
        ]),
        figure(SHOTS.editor),
      ],
    },
    {
      id: 'step-3',
      title: 'Passo 3: mude o estilo do pack inteiro com um clique (opcional)',
      body: [
        p(MAKE_PACK_STEPS[2]),
        p('Os efeitos se empilham uns sobre os outros e sobre a sua pintura sem mudá-la, e são aplicados a todas as texturas na exportação. Combine Autumn com Smooth HD, ou Dark Mode com Neon Outline, e continue pintando à mão.'),
        figure(SHOTS.effects),
      ],
    },
    {
      id: 'step-4',
      title: 'Passo 4: adicione um ícone e uma descrição e exporte',
      body: [
        p(MAKE_PACK_STEPS[3]),
        p(
          'No Java você também pode escolher uma faixa de compatibilidade, para um pack carregar em várias versões sem o aviso de “feito para uma versão mais antiga”. A exportação escreve todos os arquivos de que o jogo precisa: ',
          code('pack.mcmeta'),
          ' e ',
          code('pack.png'),
          ' no Java, ou ',
          code('manifest.json'),
          ' com IDs únicos novos e ',
          code('pack_icon.png'),
          ' no Bedrock.',
        ),
        figure(SHOTS.packSettings),
        figure(SHOTS.export),
      ],
    },
    {
      id: 'step-5',
      title: 'Passo 5: instale e teste',
      body: [
        p(MAKE_PACK_STEPS[4]),
        ul([
          ['Java: abra ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', coloque o ', code('.zip'), ' lá (sem descompactar) e mova o pack para ', strong('Selecionados'), '. Aperte F3 + T no jogo para recarregar depois de mudanças.'],
          ['Bedrock: abra o ', code('.mcpack'), ' e ative em ', uiPath('Opções', 'Recursos globais'), '.'],
        ]),
        p('Alguma coisa ficou estranha? ', link('/guides/texture-pack-not-working', 'Texture pack não funciona: soluções'), '.'),
      ],
    },
    {
      id: 'inside',
      title: 'O que tem dentro de um texture pack?',
      body: [
        h3('Java Edition (.zip)'),
        ul([
          [code('pack.mcmeta'), ' na raiz do zip (obrigatório): a descrição do pack e as versões do jogo para as quais ele foi feito.'],
          [code('pack.png'), ' (opcional): o ícone na lista de packs. O do Minecraft tem 128×128 e é mostrado em 32×32.'],
          [code('assets/minecraft/textures/…'), ': suas imagens, com as mesmas pastas e nomes de arquivo das originais, por exemplo ', code('assets/minecraft/textures/block/stone.png'), '. Versões anteriores à 1.13 usam as pastas ', code('blocks'), ' e ', code('items'), ' em vez de ', code('block'), ' e ', code('item'), '.'],
          ['Texturas animadas têm um arquivo ', code('.png.mcmeta'), ' correspondente ao lado da imagem.'],
        ]),
        h3('Bedrock Edition (.mcpack)'),
        ul([
          [code('manifest.json'), ' na raiz (obrigatório): o nome, dois IDs únicos, um número de versão que sobe a cada atualização e a versão mais antiga do jogo compatível (aqui, por padrão, ', code(`"min_engine_version": ${MIN_ENGINE}`), ').'],
          [code('pack_icon.png'), ' (opcional): o ícone do pack.'],
          ['Texturas em ', code('textures/'), ', por exemplo ', code('textures/blocks/stone.png'), '. Algumas texturas vanilla são arquivos ', code('.tga'), '; mantenha o mesmo nome e a mesma extensão do original.'],
        ]),
        callout('tip', 'Os nomes de arquivo importam', 'O Minecraft só substitui uma textura quando o seu arquivo tem exatamente o mesmo caminho do original. No Java, os caminhos precisam estar em minúsculas (a-z, 0-9, _ - . e /). O Texture Pack Maker cuida disso para você.'),
        h3('Estrutura de pastas lado a lado'),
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
          ['', 'pack.mcmeta do Java', 'manifest.json do Bedrock'],
          [
            ['Obrigatório', 'Sim, na raiz do zip', 'Sim, na raiz do .mcpack'],
            ['Identifica o pack por', 'Nome do arquivo ou da pasta', 'Dois IDs únicos (UUIDs)'],
            ['Versão do jogo', `Números de pack format (a ${LATEST} usa ${F(LATEST)})`, [code('min_engine_version'), ', a versão mais antiga compatível']],
            ['Atualizações', 'Substituir o arquivo', 'Aumentar o número da versão e manter os IDs'],
          ],
        ),
      ],
    },
    {
      id: 'mcmeta',
      title: 'O arquivo pack.mcmeta (Java)',
      body: [
        p('Este arquivo diz ao Minecraft para quais versões o pack serve. O número do formato muda em quase toda atualização: o Java ', LATEST, ' usa o formato de pacote de recursos ', strong(F(LATEST)), '. Um pack feito só para a ', LATEST, ' fica assim:'),
        pre(mcmetaFor(LATEST, `Meu pack para Minecraft ${LATEST}`)),
        p(
          'Desde a 1.21.9, os packs indicam uma faixa com ',
          code('min_format'),
          ' e ',
          code('max_format'),
          '. Um pack que também precisa carregar em versões mais antigas precisa ainda de ',
          code('pack_format'),
          ' e ',
          code('supported_formats'),
          '. O Texture Pack Maker escreve a combinação certa para a versão e a faixa que você escolher. Veja ',
          link('/guides/minecraft-pack-format-versions', 'o pack format de cada versão'),
          '.',
        ),
        callout('warn', 'Faltou a descrição?', `No Java ${LATEST}, um pack cujo pack.mcmeta não tem descrição, ou não é um JSON válido, nem aparece na lista. Deixe o pack.mcmeta na raiz do zip, não dentro de uma pasta.`),
      ],
    },
    {
      id: 'by-hand',
      title: 'Fazer um texture pack à mão',
      body: [
        p('Você também pode montar um pack sozinho com qualquer editor de imagens. Demora mais, mas mostra como um pack funciona:'),
        h3('Java Edition'),
        steps([
          ['Ache as texturas originais: copie ', code('versions/<version>/<version>.jar'), ' da sua pasta ', code('.minecraft'), ', renomeie a cópia para ', code('.zip'), ' e abra. As imagens ficam em ', code('assets/minecraft/textures'), '.'],
          ['Crie uma pasta nova para o seu pack com um ', code('pack.mcmeta'), ' (veja abaixo) e as mesmas pastas ', code('assets/minecraft/textures/…'), ' das originais.'],
          'Copie só os PNGs que você quer mudar e edite, mantendo os nomes e os tamanhos na mesma proporção (16×16, 32×32 e assim por diante).',
          ['Compacte o ', strong('conteúdo'), ' da pasta, não a pasta em si, para o ', code('pack.mcmeta'), ' ficar na raiz do zip. Coloque o zip em ', code('resourcepacks'), '.'],
        ]),
        h3('Bedrock Edition'),
        steps([
          ['Pegue as texturas originais no repositório ', ext('https://github.com/Mojang/bedrock-samples', 'bedrock-samples'), ' da Mojang (', code('resource_pack/textures'), ').'],
          ['Crie uma pasta com um ', code('manifest.json'), ' com dois IDs únicos novos (UUIDs) e as suas imagens editadas em ', code('textures/'), '.'],
          ['Compacte o conteúdo da pasta, renomeie o arquivo de ', code('.zip'), ' para ', code('.mcpack'), ' e abra para importar.'],
        ]),
        callout('tip', 'Pule o trabalho chato', 'O Texture Pack Maker cuida da cópia, dos nomes de pasta, do pack.mcmeta, dos UUIDs e da compactação, e mostra cada textura no modelo 3D enquanto você pinta.'),
      ],
    },
    {
      id: 'tips',
      title: 'Dicas para um bom pack',
      body: [
        ul([
          'Comece pequeno: repinte alguns blocos que você vê o tempo todo (grama, terra, pedra, madeira) e teste no jogo antes de fazer tudo.',
          'Use a mesma resolução no pack inteiro. Misturar texturas 16× e 64× fica desigual.',
          'Use a prévia 3D do bloco para ver como as laterais se encaixam.',
          'Use a prévia em mosaico nos blocos que se repetem, para as emendas não aparecerem.',
          'Coloque seu pack no topo da lista de selecionados. Packs mais acima vencem.',
        ]),
      ],
    },
  ],
  faq: [
    {
      id: 'both',
      q: 'Um texture pack funciona no Java e no Bedrock?',
      a: [p('Não. As duas edições usam arquivos e pastas diferentes. Faça o pack para uma edição e depois passe para a outra com o ', link('/texture-pack-converter', 'conversor de texture pack'), '. ', link('/guides/java-vs-bedrock-packs', 'Packs do Java vs Bedrock'), '.')],
    },
    {
      id: 'free',
      q: 'Preciso instalar algum programa?',
      a: [p('Não. O Texture Pack Maker roda no navegador do computador, celular ou tablet, e nada é enviado.')],
    },
    {
      id: 'edit',
      q: 'Posso mudar um texture pack que já existe?',
      a: [p('Sim. No Texture Pack Maker escolha ', strong('Abrir um pack'), ' e selecione um ', code('.zip'), ' ou ', code('.mcpack'), '. Você pode continuar editando e exportar de novo.'), figure(SHOTS.openPack)],
    },
    {
      id: 'code',
      q: 'Preciso saber programar para fazer um texture pack?',
      a: [p('Não. Um texture pack são imagens e um pequeno arquivo de descrição, e o Texture Pack Maker escreve esse arquivo para você. Você só precisa pintar.')],
    },
    {
      id: 'older',
      q: 'Como faço um texture pack para uma versão antiga, como a 1.21.11 ou a 1.8.9?',
      a: [p('Escolha essa versão ao criar o pack. A ferramenta carrega as texturas e os nomes de pasta dessa versão e escreve o pack format dela. ', link('/guides/minecraft-pack-format-versions', 'Pack format de cada versão'), '.')],
    },
    {
      id: 'originals',
      q: 'Onde acho as texturas originais do Minecraft?',
      a: [p('Dentro do arquivo ', code('.jar'), ' do jogo no Java (', code('assets/minecraft/textures'), ') e no repositório bedrock-samples da Mojang no Bedrock. O Texture Pack Maker baixa as texturas da Mojang para você quando você escolhe uma versão.')],
    },
    {
      id: 'mobile',
      q: 'Posso fazer um texture pack no celular?',
      a: [p('Sim. O Texture Pack Maker funciona no navegador no Android, iPhone e iPad, além de computadores e Chromebooks. No Bedrock, abra o ', code('.mcpack'), ' exportado e o Minecraft importa.')],
    },
    {
      id: 'time',
      q: 'Quanto tempo leva para fazer um texture pack?',
      a: [p('Alguns minutos para um pack pequeno que muda poucos blocos, ou para um efeito no pack inteiro como Dark Mode. Um pack completo pintado à mão, com centenas de texturas, pode levar semanas; você pode exportar e testar a qualquer momento.')],
    },
    {
      id: 'hd',
      q: 'Qual resolução meu texture pack deve ter?',
      a: [p('16× é igual ao jogo vanilla e é o mais rápido de pintar. 32× e 64× deixam espaço para mais detalhes; 128× ou mais são para packs realistas e pedem um computador mais forte. Use uma só resolução no pack inteiro.')],
    },
  ],
  ctaLabel: 'Abrir o Texture Pack Maker',
};

const notWorking: GuideText = {
  image: SHOTS.packSettings,
  intro: [
    p(
      'A maioria dos problemas com texture packs vem de três coisas: o arquivo de descrição do pack (',
      code('pack.mcmeta'),
      ' no Java, ',
      code('manifest.json'),
      ' no Bedrock) está faltando ou no lugar errado, o pack foi feito para outra versão do jogo, ou uma textura não está exatamente no caminho que o Minecraft procura. Ache abaixo o que você está vendo e aplique a solução, ou procure a ',
      anchor('error-messages', 'mensagem de erro exata'),
      '.',
    ),
    toolCallout('Deixe o Pack Doctor achar o problema', ['Solte o pack no ', link('/pack-doctor', 'Pack Doctor'), ': ele verifica cada arquivo com as regras da versão que você joga, explica cada problema que encontra, conserta os seguros com um clique e entrega o pack consertado.'], { to: '/pack-doctor', label: 'Verificar meu pack', icon: 'potion' }),
  ],
  quick: {
    title: 'Confira isto primeiro',
    items: [
      ['Java: ao abrir o zip aparecem direto o ', code('pack.mcmeta'), ' e a pasta ', code('assets'), ', não outra pasta.'],
      'O pack foi feito para a versão que você joga (ou a faixa de compatibilidade dele inclui essa versão).',
      'O pack está na lista de selecionados (Java) ou de ativos (Bedrock), acima de packs que mudam as mesmas texturas.',
      'Os nomes de arquivo e as pastas são exatamente iguais aos originais, em minúsculas no Java.',
    ],
  },
  sections: [
    {
      id: 'not-listed',
      title: 'O pack não aparece na lista',
      body: [
        p('O Java só mostra um pack quando encontra um ', code('pack.mcmeta'), ' válido na raiz do zip ou da pasta.'),
        ul([
          [strong('Pasta dentro de pasta: '), 'compactar a própria pasta do pack coloca tudo um nível abaixo (', code('MyPack.zip/MyPack/pack.mcmeta'), '). Compacte o conteúdo da pasta.'],
          [strong('pack.mcmeta quebrado: '), `uma vírgula ou aspa faltando deixa o JSON inválido. No Java ${LATEST}, um pack sem descrição também não aparece.`],
          [strong('Pasta errada: '), 'o zip tem que estar em ', code('resourcepacks'), ', não em ', code('shaderpacks'), ' nem em ', code('mods'), '. Use ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ' para abrir a pasta certa.'],
          [strong('Download incompleto ou bloqueado: '), 'às vezes o navegador salva um arquivo baixado pela metade como ', code('.crdownload'), ' ou ', code('.part'), '. Baixe o pack de novo.'],
        ]),
      ],
    },
    {
      id: 'version',
      title: '“Feito para uma versão mais antiga / mais recente do Minecraft”',
      body: [
        p(
          'O Java compara o pack format do ',
          code('pack.mcmeta'),
          ' com o dele (a ',
          LATEST,
          ' usa ',
          strong(F(LATEST)),
          '). Um pack que só muda texturas costuma funcionar mesmo assim se você clicar em ',
          strong('Sim'),
          ', mas texturas que faltam ou foram renomeadas podem ficar erradas. A solução certa é exportar o pack de novo para a sua versão, ou dar a ele uma faixa de compatibilidade que inclua essa versão. Para um pack antigo que não foi você que fez, o ',
          link('/texture-pack-converter', 'conversor de texture pack'),
          ' renomeia as texturas para a sua versão e escreve um pack.mcmeta novo.',
        ),
        p(
          'A partir da 1.21.9, um pack que só tem um número ',
          code('pack_format'),
          ', ou campos que quebram as regras novas, pode aparecer como ',
          el('em', null, 'corrompido ou incompatível'),
          '. Packs novos usam ',
          code('min_format'),
          ' e ',
          code('max_format'),
          '. ',
          link('/guides/minecraft-pack-format-versions', 'O pack format de cada versão'),
          '.',
        ),
        figure(SHOTS.packSettings),
      ],
    },
    {
      id: 'purple',
      title: 'Blocos roxos e pretos',
      body: [
        p(
          'O xadrez roxo e preto é a “textura faltando”. Um modelo pede uma imagem que não existe naquele caminho: o arquivo foi renomeado, está na pasta errada ou o pack usa nomes de pasta de outra versão. Por exemplo, versões anteriores à 1.13 usam ',
          code('textures/blocks'),
          ' e ',
          code('textures/items'),
          ', enquanto a 1.13 e as mais novas usam ',
          code('textures/block'),
          ' e ',
          code('textures/item'),
          '.',
        ),
        p('Se você adicionou modelos próprios, confira cada caminho de textura dentro deles. Packs feitos no Texture Pack Maker usam os caminhos exatos da versão escolhida.'),
      ],
    },
    {
      id: 'some-textures',
      title: 'Só algumas texturas mudaram',
      body: [
        ul([
          [strong('Nome ou caminho com uma letra diferente: '), 'o arquivo precisa ter exatamente o mesmo nome e a mesma pasta do original. O Java ignora caminhos com letras maiúsculas ou espaços.'],
          [strong('Outro pack vence: '), 'packs mais acima na lista substituem as mesmas texturas. Mova o seu para o topo, ou junte os packs em um com ', link('/merge-texture-packs', 'Juntar texture packs'), ', na ordem que você quiser.'],
          [strong('Arquivo errado para aquele bloco: '), 'alguns blocos usam várias imagens (a frente, a lateral e o topo da fornalha; o topo, a lateral e a camada lateral do bloco de grama). Edite todas, ou use a prévia 3D para ver qual imagem vai onde.'],
          [strong('Tipo de imagem errado no Bedrock: '), 'algumas texturas vanilla do Bedrock são arquivos ', code('.tga'), '. Mantenha o mesmo nome e tipo de arquivo do original para o seu substituir.'],
        ]),
      ],
    },
    {
      id: 'grey',
      title: 'Grama e folhas ficam cinza',
      body: [
        p(
          'No arquivo de imagem isso é normal. Grama, folhas, trepadeiras, água e algumas outras texturas são guardadas em cinza e coloridas pelo jogo conforme o bioma, então pinte em tons de cinza-claro e confira no jogo. Se você pintar de verde, elas vão ficar muito mais escuras ou com cores estranhas depois que o jogo aplicar a cor.',
        ),
      ],
    },
    {
      id: 'animation',
      title: 'Uma textura animada aparece como uma faixa comprida',
      body: [
        p(
          'Texturas animadas são uma imagem alta com os quadros empilhados um sobre o outro, mais um arquivo ',
          code('.png.mcmeta'),
          ' com o mesmo nome (por exemplo ',
          code('sea_lantern.png.mcmeta'),
          '). Sem esse arquivo, o Java espreme a faixa inteira em um bloco. O Bedrock lista as texturas animadas em ',
          code('textures/flipbook_textures.json'),
          '. O Texture Pack Maker escreve esses arquivos quando você edita quadros de animação.',
        ),
      ],
    },
    {
      id: 'all-off',
      title: 'Todos os meus pacotes de recursos foram desativados (Java)',
      body: [
        p(
          'Quando um pacote de recursos tem um shader que não compila, o Java desativa todos os packs e volta ao padrão. Isso acontece com shader packs vanilla feitos para outra versão, porque a Mojang muda esses arquivos de shader com frequência. Remova o pack ou exporte de novo para a sua versão exata; cada shader que o ',
          link('/shaders', 'Shader Maker'),
          ' escreve é verificado na compilação antes.',
        ),
      ],
    },
    {
      id: 'bedrock-import',
      title: 'Bedrock: a importação falhou',
      body: [
        ul([
          [strong('Falha na importação: '), 'o ', code('manifest.json'), ' está faltando, é inválido ou não está na raiz do arquivo. Exporte o pack de novo e abra o arquivo novo.'],
          [strong('Pack duplicado: '), 'já existe um pack instalado com os mesmos IDs e o mesmo número de versão. Aumente a versão (o Texture Pack Maker faz isso a cada exportação) ou apague a cópia antiga em ', uiPath('Opções', 'Armazenamento'), '.'],
          [strong('Tipo de arquivo errado: '), 'um ', code('.zip'), ' do Java renomeado para ', code('.mcpack'), ' não funciona; o Bedrock precisa dos próprios arquivos e pastas. Converta com o ', link('/texture-pack-converter', 'conversor de texture pack'), '.'],
          [strong('Console: '), 'Xbox, PlayStation e Switch não importam arquivos. Entre em um mundo, Realm ou servidor que tenha o pack.'],
        ]),
      ],
    },
    {
      id: 'bedrock-nothing',
      title: 'Bedrock: importou, mas nada muda',
      body: [
        ul([
          ['Ative: ', uiPath('Opções', 'Recursos globais', 'Meus Pacotes'), ', selecione o pack e toque em ', strong('Ativar'), '. Para um só mundo, use ', uiPath('Editar Mundo', 'Pacotes de recursos'), '.'],
          'Coloque acima de outros packs ativos que mudam as mesmas texturas.',
          ['Se o pack precisa de um jogo mais novo que o seu, a ', code('min_engine_version'), ' dele está alta demais: atualize o Minecraft ou exporte com um mínimo mais baixo.'],
          'Packs feitos para os gráficos clássicos podem ficar diferentes, ou ser desligados, com os Visuais Vibrantes. Tente trocar o modo de gráfico.',
        ]),
      ],
    },
    {
      id: 'shaders',
      title: 'Um shader pack não aparece',
      body: [
        ul([
          ['Shader packs de Iris e OptiFine vão na pasta ', code('shaderpacks'), ', aberta em ', uiPath(OPTIONS, VIDEO, IRIS_SHADERS), ', não em ', code('resourcepacks'), '.'],
          ['O Iris precisa de OpenGL. No Java 26.2 e mais novos, coloque ', strong('API gráfica'), ' em ', strong('Padrão'), ' ou ', strong('Preferir OpenGL'), ' se o Iris disser que não roda com Vulkan.'],
          ['Shader packs vanilla (sem mods) são pacotes de recursos e só funcionam na versão para a qual foram feitos. ', link('/guides/make-shaders-without-mods', 'Shaders sem mods'), '.'],
        ]),
      ],
    },
    {
      id: 'error-messages',
      title: 'Mensagens de erro, palavra por palavra',
      body: [
        p(
          'Estas são as mensagens que o Minecraft mostra quando um pacote de recursos tem algum problema, copiadas dos arquivos de idioma do próprio jogo em português do Brasil (Java 26.3, Bedrock 1.26.50). Onde o jogo coloca um nome ou um número, aqui aparece “…”. Procure na página (Ctrl + F) algumas palavras do que o seu jogo mostra.',
        ),
        h3('Java Edition'),
        gameMessage(
          ['Incompatível', '(Feito para uma versão mais antiga do Minecraft)'],
          'Aparece em vermelho quando você passa o mouse sobre o pack na lista de pacotes de recursos: o pack format dele é mais antigo que o do seu jogo (em inglês, ',
          el('span', { lang: 'en' }, '“Made for an older version of Minecraft”'),
          '). Um pack de uma versão mais nova mostra “(Feito para uma versão mais recente do Minecraft)” e, a partir da 1.21.9, um pack cujas versões o jogo não consegue ler mostra “(Corrompido ou incompatível)”. ',
          strong('Solução: '),
          'exporte o pack de novo para a sua versão ou atualize um pack antigo com o ',
          link('/texture-pack-converter', 'conversor de texture pack'),
          '. Mais em ',
          anchor('version', '“Feito para uma versão mais antiga / mais recente do Minecraft”'),
          '.',
        ),
        gameMessage(
          ['Deseja mesmo carregar esse pacote?', 'Esse pacote foi feito para uma versão antiga do Minecraft e pode não funcionar corretamente.'],
          'Aparece quando você move um pack assim para ',
          strong('Selecionados'),
          '. Para um pack mais novo, a segunda linha é “Esse pacote foi feito para uma versão mais recente do Minecraft e pode não funcionar corretamente.”; para um corrompido, “Esse pacote está corrompido ou foi feito para uma versão desconhecida do Minecraft e pode não funcionar corretamente.” ',
          strong('Sim'),
          ' carrega mesmo assim; um pack que só muda texturas costuma funcionar. ',
          strong('Solução: '),
          'o ',
          link('/pack-doctor', 'Pack Doctor'),
          ' reescreve o ',
          code('pack.mcmeta'),
          ' para a sua versão (',
          link('/guides/minecraft-pack-format-versions', 'o pack format de cada versão'),
          ').',
        ),
        gameMessage(
          ['Entradas sem pacotes', 'As seguintes entradas não eram pacotes válidos e não foram copiadas:', '…'],
          'Depois de arrastar arquivos para a tela de pacotes de recursos (1.20.2 ou mais recente): o Minecraft não achou ',
          code('pack.mcmeta'),
          ' na raiz desses zips ou pastas. Shader packs e arquivos ',
          code('.mcpack'),
          ' do Bedrock também recebem essa mensagem. ',
          strong('Solução: '),
          'veja ',
          anchor('not-listed', 'O pack não aparece na lista'),
          '; o ',
          link('/texture-pack-converter', 'conversor de texture pack'),
          ' transforma um pack do Bedrock em um do Java.',
        ),
        gameMessage(
          ['Falha ao recarregar recursos', 'Erro detectado no pacote de recursos'],
          'Um aviso no canto da tela: um pack deu erro ao carregar ou, com a segunda linha (1.21.2 ou mais recente), enquanto você jogava, muitas vezes por causa de um shader de um shader pack vanilla. O Minecraft desativou todos os pacotes de recursos e voltou ao visual padrão. ',
          strong('Solução: '),
          'veja ',
          anchor('all-off', 'Todos os meus pacotes de recursos foram desativados'),
          '. O ',
          code('logs/latest.log'),
          ' diz qual arquivo falhou, e o ',
          link('/pack-doctor', 'Pack Doctor'),
          ' acha JSON e imagens quebrados.',
        ),
        gameMessage(
          ['Falha ao baixar … de … pacote(s)'],
          'Ao entrar em um servidor que envia um pacote de recursos (1.20.3 ou mais recente): o download não deu certo. ',
          strong('Solução: '),
          'entre de novo. Se o servidor for seu, o link no ',
          code('server.properties'),
          ' precisa baixar o zip direto (não uma página da web), o zip precisa ter menos de 250 MB e o ',
          code('resource-pack-sha1'),
          ' precisa bater com o arquivo ou ficar vazio.',
        ),
        h3('Bedrock Edition'),
        p(
          'Problemas na importação aparecem no topo da tela. As mensagens sobre o ',
          code('manifest.json'),
          ' vão para o registro de conteúdo: abra ',
          uiPath('Opções', 'Criador'),
          ' e escolha ',
          strong('Histórico do registro de conteúdo'),
          '.',
        ),
        gameMessage(
          ["Falha ao importar '…'", 'Pacote duplicado detectado'],
          'Já existe um pack instalado com o mesmo UUID e a mesma versão, normalmente uma cópia antiga do mesmo pack. ',
          strong('Solução: '),
          'aumente a versão no ',
          code('manifest.json'),
          ' (o Texture Pack Maker faz isso a cada exportação) ou apague a cópia antiga em ',
          uiPath('Opções', 'Armazenamento'),
          ' e importe de novo.',
        ),
        gameMessage(
          ["Falha ao importar '…'", 'Veja o registro de saída para mais detalhes'],
          'O Bedrock não conseguiu ler o arquivo como um pack. A segunda linha também pode ser “Não é um arquivo zip válido.”: o arquivo não é um zip ou o download foi interrompido. ',
          strong('Solução: '),
          'veja ',
          anchor('bedrock-import', 'Bedrock: a importação falhou'),
          ' e verifique o arquivo com o ',
          link('/pack-doctor', 'Pack Doctor'),
          '.',
        ),
        gameMessage(
          ['Não foi possível encontrar o manifesto no pacote.'],
          'Não há ',
          code('manifest.json'),
          ' na raiz do pack: ele está uma pasta abaixo, ou é um pack do Java (que tem ',
          code('pack.mcmeta'),
          ' no lugar). ',
          strong('Solução: '),
          'compacte o conteúdo da pasta do pack, não a pasta em si. Transforme um pack do Java em um do Bedrock com o ',
          link('/texture-pack-converter', 'conversor de texture pack'),
          '.',
        ),
        gameMessage(
          ["Elemento 'pack.name' fornecido tem um valor inválido no manifesto do pacote; revertendo para pacote de recursos."],
          'O jogo preenche a parte entre aspas; muitos jogadores veem ',
          code('pack.name'),
          ' ali (em inglês, ',
          el('span', { lang: 'en' }, "“Provided 'pack.name' element has an invalid value in pack manifest; Defaulting to resource pack.”"),
          '). O Bedrock não reconheceu o tipo do pack no ',
          code('manifest.json'),
          ' (o ',
          code('"type"'),
          ' dentro de ',
          code('"modules"'),
          ') e carrega o pack como pacote de recursos. ',
          strong('Solução: '),
          'o tipo do módulo de um pacote de recursos tem que ser exatamente ',
          code('"resources"'),
          ' (o de um pacote de comportamento, ',
          code('"data"'),
          '; o de um pacote de skins, ',
          code('"skin_pack"'),
          '). O ',
          link('/pack-doctor', 'Pack Doctor'),
          ' verifica isso.',
        ),
        gameMessage(
          ['Não foi possível analisar o manifesto do pacote com stack: …'],
          'O ',
          code('manifest.json'),
          ' não é um JSON válido: falta uma vírgula ou aspas, sobra uma vírgula depois do último item ou tem um colchete a mais. ',
          strong('Solução: '),
          'o ',
          link('/pack-doctor', 'Pack Doctor'),
          ' mostra a linha com o erro e pode escrever um manifesto que funciona.',
        ),
        gameMessage(
          ["Elemento UUID '…' fornecido já existe no manifesto do pacote."],
          'Dois UUIDs se chocam: o cabeçalho e um módulo usam o mesmo, ou outro pack instalado já usa esse. Cada pack precisa de UUIDs próprios. ',
          strong('Solução: '),
          'o ',
          link('/pack-doctor', 'Pack Doctor'),
          ' dá UUIDs novos ao pack; apague as cópias antigas em ',
          uiPath('Opções', 'Armazenamento'),
          '.',
        ),
        gameMessage(
          ['Dependências em falta', 'Falta uma ou mais dependências neste pacote. Gostaria de aplicá-lo mesmo assim?'],
          'Aparece quando você ativa um pack cujo ',
          code('manifest.json'),
          ' pede em ',
          code('"dependencies"'),
          " outros packs que não estão instalados, normalmente a outra metade de um add-on. O registro de conteúdo diz quais: “Dependência ausente com ID '…' e versão '…'.” ",
          strong('Solução: '),
          'importe também o pacote de comportamento ou de recursos que vem junto. Um texture pack sozinho não precisa de dependências.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'why-red',
      q: 'Por que meu texture pack aparece em vermelho na lista de pacotes de recursos?',
      a: [p('Vermelho quer dizer que o formato do pack não bate com a sua versão do jogo. Pode funcionar mesmo assim; exporte de novo para a sua versão para ter certeza.')],
    },
    {
      id: 'reload',
      q: 'Preciso reiniciar o Minecraft depois de mudar um pack?',
      a: [p('Não. No Java aperte F3 + T para recarregar os pacotes de recursos, ou desative e ative o pack. No Bedrock, saia do mundo e entre de novo.')],
    },
    {
      id: 'server',
      q: 'Por que um servidor muda minhas texturas?',
      a: [p('Servidores podem mandar o próprio pacote de recursos, que fica acima do seu. Você pode recusar nas configurações do servidor na tela de multijogador, mas alguns servidores exigem.')],
    },
    {
      id: 'pack-name-error',
      q: "O que significa “Elemento 'pack.name' fornecido tem um valor inválido no manifesto do pacote”?",
      a: [
        p(
          'O Bedrock não reconheceu o tipo do pack no ',
          code('manifest.json'),
          ' e carrega o pack como pacote de recursos (“revertendo para pacote de recursos”). Em um texture pack, coloque o ',
          code('"type"'),
          ' do módulo como ',
          code('"resources"'),
          '; o ',
          link('/pack-doctor', 'Pack Doctor'),
          ' verifica o manifesto.',
        ),
      ],
    },
  ],
  ctaLabel: 'Consertar meu pack com o Pack Doctor',
};

const install: GuideText = {
  intro: [
    p(
      'No ',
      strong('Java'),
      ', coloque o ',
      code('.zip'),
      ' do pack na pasta ',
      code('resourcepacks'),
      ' e ative em Opções › Pacotes de recursos. No ',
      strong('Bedrock'),
      ', abra o arquivo ',
      code('.mcpack'),
      ' e o Minecraft importa; depois ative em Opções › Recursos globais. Shader packs para o Java precisam de Iris ou OptiFine.',
    ),
  ],
  quick: {
    title: 'Resposta rápida',
    items: [
      ['Java: ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', coloque o ', code('.zip'), ' lá, mova o pack para Selecionados e clique em Concluído.'],
      ['Bedrock: abra o arquivo ', code('.mcpack'), ' e ative em ', uiPath('Opções', 'Recursos globais'), '.'],
      ['Shaders (Java): instale Iris ou OptiFine e coloque o zip do shader na pasta ', code('shaderpacks'), '.'],
    ],
  },
  howto: { name: 'Como instalar um pacote de recursos no Minecraft Java Edition', steps: INSTALL_JAVA_STEPS },
  sections: [
    {
      id: 'java',
      title: 'Instalar um pacote de recursos no Java',
      body: [steps(INSTALL_JAVA_STEPS), h3('Onde fica a pasta resourcepacks?'), folderTable('resourcepacks', FOLDER)],
    },
    {
      id: 'order',
      title: 'Usar mais de um pack',
      body: [
        p(
          'Você pode ativar quantos packs quiser. Quando dois packs mudam a mesma textura, vence o que está mais acima na lista de ',
          strong('Selecionados'),
          ' (Java) ou de ativos (Bedrock), e tudo o que ele não muda passa para os packs de baixo. Uma montagem comum é um pack pequeno com seus ajustes no topo e um pack completo embaixo.',
        ),
        p('Para transformar essa pilha em um só pack, para compartilhar ou para um servidor que manda um único pacote de recursos, use ', link('/merge-texture-packs', 'Juntar texture packs'), ': ele segue a mesma regra, então o pack do topo da lista vence.'),
        p('Launchers de terceiros como Lunar Client e Badlion Client usam por padrão a mesma pasta ', code('resourcepacks'), ' dentro de ', code('.minecraft'), ' e têm o próprio menu de pacotes de recursos para ativar os packs.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Instalar um .mcpack no Bedrock',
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
                  ['Clique duas vezes no ', code('.mcpack'), '. O Minecraft abre e mostra ', el('em', null, 'Importação iniciada...'), ' e depois que a importação deu certo.'],
                  ['Vá em ', uiPath('Opções', 'Recursos globais', 'Meus Pacotes'), ', selecione o pack e toque em ', strong('Ativar'), '.'],
                ]),
              ],
            },
            {
              value: 'mobile',
              label: 'Android e iOS',
              icon: 'smartphone',
              content: [
                steps([
                  ['Baixe o ', code('.mcpack'), ' no celular ou tablet.'],
                  [strong('Android: '), 'abra pelos Downloads ou pelo app de arquivos e escolha o Minecraft. ', strong('iPhone / iPad: '), 'toque nele no app Arquivos e depois em ', uiPath('Compartilhar', 'Minecraft'), '.'],
                  ['Ative em ', uiPath('Opções', 'Recursos globais'), '.'],
                ]),
              ],
            },
            {
              value: 'console',
              label: 'Consoles',
              icon: 'gamepad',
              content: [p('Xbox, PlayStation e Switch não importam arquivos. Adicione o pack a um mundo no PC ou no celular e entre nesse mundo, ou jogue em um Realm ou servidor que tenha o pack.')],
            },
          ],
          UI_PT_BR.platform,
        ),
        callout('tip', 'Só um mundo?', 'Abra ', uiPath('Editar Mundo', 'Pacotes de recursos'), ' e ative o pack lá em vez de em Recursos globais.'),
      ],
    },
    {
      id: 'shaders',
      title: 'Instalar um shader pack',
      body: [
        ul([
          [strong('Iris (Java):'), ' instale o Iris com o instalador de ', ext('https://www.irisshaders.dev/', 'irisshaders.dev'), ', jogue uma vez com o perfil do Iris, depois abra ', uiPath(OPTIONS, VIDEO, IRIS_SHADERS), ', clique em ', strong('Abrir pasta de pacotes'), ' e coloque o zip lá.'],
          [strong('OptiFine (Java):'), ' ', uiPath(OPTIONS, VIDEO, 'Shaders...'), ', depois ', strong('Pasta de shaders'), '.'],
          [strong('Shaders vanilla (Java, sem mods):'), ' são pacotes de recursos. Instale na pasta ', code('resourcepacks'), ' como qualquer outro pack.'],
          [strong('Visuais Vibrantes (Bedrock):'), ' abra o ', code('.mcpack'), ', ative e depois coloque ', uiPath('Opções', 'Vídeo', 'Modos de Gráfico'), ' em Visuais Vibrantes.'],
        ]),
        folderTable('shaderpacks', FOLDER),
      ],
    },
    {
      id: 'skins',
      title: 'Instalar uma skin',
      body: [
        ul([
          [strong('Java:'), ' Minecraft Launcher › Aparências › Nova aparência, escolha Clássico ou Fino, procure o PNG e clique em Salvar e usar. Ou envie no seu perfil em minecraft.net.'],
          [strong('Bedrock:'), ' abra um pacote de skins ', code('.mcpack'), ' e escolha a skin em Vestiário › Aparências Clássicas, ou importe lá um único PNG.'],
        ]),
        p('Mais detalhes em ', link('/guides/make-a-skin', 'Como fazer sua própria skin de Minecraft'), '.'),
      ],
    },
    {
      id: 'troubleshooting',
      title: 'O pack não funciona?',
      body: [
        p('Os problemas mais comuns estão abaixo. ', link('/guides/texture-pack-not-working', 'Todas as soluções, com explicações'), '.'),
        table(
          ['O que você vê', 'Por quê', 'Solução'],
          [
            ['“Feito para uma versão mais antiga / mais recente do Minecraft”', 'O pack format do pack.mcmeta não é o do seu jogo.', 'Exporte de novo para a sua versão ou aumente a faixa de compatibilidade. Packs só de texturas costumam funcionar se você clicar em Sim.'],
            ['“Corrompido ou incompatível” (Java 1.21.9+)', 'O pack.mcmeta só tem pack_format, ou os campos quebram as regras.', 'Exporte de novo pelo Texture Pack Maker, que escreve min_format e max_format.'],
            ['O pack nem aparece na lista', 'O pack.mcmeta está faltando, não está na raiz do zip, não é um JSON válido ou não tem descrição.', 'Confira se ao abrir o zip aparecem direto o pack.mcmeta e a pasta assets, e não outra pasta.'],
            ['O Bedrock diz que a importação falhou', 'O manifest.json está faltando, não está na raiz do arquivo ou é inválido.', 'Exporte de novo como .mcpack e abra o arquivo novo.'],
            ['O pack do Bedrock não muda nada', 'Outro pack acima dele substitui as mesmas texturas.', 'Mova o seu pack para o topo da lista de ativos.'],
          ],
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'unzip',
      q: 'Devo descompactar um pacote de recursos?',
      a: [p('Não. O Java carrega packs compactados direto. Uma pasta descompactada também funciona se o pack.mcmeta estiver logo dentro dela, mas manter o zip é mais simples.')],
    },
    {
      id: 'order',
      q: 'Qual pack vence quando dois mudam a mesma textura?',
      a: [p('O que está mais acima na lista de selecionados (Java) ou de ativos (Bedrock). ', link('/merge-texture-packs', 'Juntar texture packs'), ' usa a mesma ordem para juntar vários packs em um.')],
    },
    {
      id: 'realms',
      q: 'Jogadores de console podem usar packs personalizados?',
      a: [p('Não importando arquivos. Eles podem entrar em um mundo, Realm ou servidor que tenha o pack.')],
    },
  ],
  ctaLabel: 'Guia de instalação completo para cada plataforma',
};

const packFormats: GuideText = {
  maker: {
    title: 'Gerador de pack.mcmeta',
    lead: 'Escolha as versões do Java para as quais seu pack é feito e copie o arquivo. Ele segue as mesmas regras da exportação do Texture Pack Maker.',
    worksOn: 'Funciona em',
    one: 'Uma versão',
    range: 'Um intervalo de versões',
    version: 'Versão do Minecraft',
    from: 'Versão mais antiga',
    to: 'Versão mais nova',
    description: 'Descrição do pack',
    defaultDescription: 'Meu pacote de recursos',
    copy: 'Copiar',
    copied: 'Copiado',
    copyFailed: 'Aperte Ctrl+C (ou ⌘C) para copiar o texto selecionado',
    download: 'Baixar',
    format: (f) => `Formato do pack: ${f}`,
    formats: (r) => `Formatos do pack: ${r}`,
    notes: {
      new: 'Da 1.21.9 em diante, o Minecraft lê `min_format` e `max_format`. Um número simples em `max_format` cobre todas as versões menores dele.',
      all: 'O intervalo passa pela 1.21.9, então o arquivo tem todos os campos: `min_format` e `max_format` para a 1.21.9 e mais novas, `supported_formats` para 1.20.2 – 1.21.8 e `pack_format` para as versões mais antigas.',
      supported: '`pack_format` é o número que as versões antigas comparam, e `supported_formats` informa à 1.20.2 – 1.21.8 todos os formatos com que o pack funciona.',
      single: 'O Minecraft compara `pack_format` com o próprio número. Outras versões mostram um aviso de versão, mas você ainda pode ativar o pack.',
      older: 'Versões anteriores à 1.20.2 só leem `pack_format`, então algumas versões deste intervalo mostram um aviso de versão. Um pack só de texturas funciona mesmo assim se você ativar.',
    },
  },
  intro: [
    p(
      'Todo pacote de recursos do Java Edition informa um ',
      strong('pack format'),
      ' no arquivo ',
      code('pack.mcmeta'),
      ', e o Minecraft compara esse número com o dele para decidir se o pack serve. ',
      strong(`O Minecraft Java ${LATEST} usa o formato de pacote de recursos ${F(LATEST)}.`),
      ' Os pacotes de recursos começaram na 1.6.1; as versões mais antigas usavam texture packs, que funcionam de outro jeito.',
    ),
  ],
  quick: {
    title: `Resposta rápida: Minecraft ${LATEST}`,
    items: [
      ['Formato de pacote de recursos: ', strong(F(LATEST)), '.'],
      ['No ', code('pack.mcmeta'), ' escreva ', code(`"min_format": ${minFormat(LATEST)}`), ' e ', code(`"max_format": ${maxFormat(LATEST)}`), ' (desde a 1.21.9 o formato é dividido em um número principal e um secundário).'],
      ['Um pack que também serve para versões mais antigas precisa ainda de ', code('pack_format'), ' e ', code('supported_formats'), '. A tabela abaixo lista todas as versões.'],
    ],
  },
  sections: [
    {
      id: 'table',
      title: 'Formato de pacote de recursos de cada versão do Java',
      body: [
        p('Todas as versões completas de 1.6.1 a ', LATEST, '. Snapshots, pre-releases e release candidates têm números próprios.'),
        table(
          ['Pack format', 'Versões do Minecraft Java'],
          formatGroups()
            .reverse()
            .map((g) => [g.format, g.versions.join(', ')]),
          'guide-table formats-table',
        ),
        p(
          'Desde o ciclo da 1.21.9, um formato também pode ter um número secundário: ',
          F(MINOR_EXAMPLE),
          ` (${MINOR_EXAMPLE}) quer dizer principal ${formatParts(MINOR_EXAMPLE).major}, secundário ${formatParts(MINOR_EXAMPLE).minor}. A Mojang aumenta o número secundário em adições que não quebram packs mais antigos. Quando o número secundário é 0, ele não é escrito, como no ${F(LATEST)} da ${LATEST}.`,
        ),
      ],
    },
    {
      id: 'eras',
      title: 'Como o pack.mcmeta mudou',
      body: [
        table(
          ['Versões do jogo', 'Campos que o jogo lê'],
          [
            ['1.6.1 – 1.8.7', [code('pack_format'), ' e ', code('description'), '. Não há nenhuma checagem de versão, então qualquer número carrega.']],
            ['1.8.8 – 1.20.1', ['Só ', code('pack_format'), '. O pack é considerado compatível quando o número é igual ao do jogo; senão o Minecraft avisa, mas deixa usar.']],
            ['1.20.2 – 1.21.8', [code('pack_format'), ' (obrigatório) mais uma faixa opcional ', code('supported_formats'), ' como ', code('[15, 64]'), '.']],
            [`1.21.9 – ${LATEST}`, [code('min_format'), ' e ', code('max_format'), ' (obrigatórios juntos). Um pack cuja faixa volta até o formato 64 ou menos também precisa de ', code('pack_format'), ' e ', code('supported_formats'), '; um pack só para 1.21.9+ não pode usar ', code('supported_formats'), '.']],
          ],
        ),
      ],
    },
    {
      id: 'examples',
      title: 'Exemplos',
      body: [
        h3(`Só Java ${LATEST}`),
        pre(mcmetaFor(LATEST, `Meu pack para Minecraft ${LATEST}`)),
        p('Um número sozinho em ', code('max_format'), ` quer dizer “qualquer versão secundária”, então ${maxFormat(LATEST)} também cobre qualquer ${maxFormat(LATEST)}.x. Num formato com número secundário isso faz diferença: ${maxFormat(MINOR_EXAMPLE)} cobre o ${F(MINOR_EXAMPLE)} da ${MINOR_EXAMPLE}, mas escrever `, code(`[${maxFormat(MINOR_EXAMPLE)}, 0]`), ` ali deixaria o pack antigo demais para a ${MINOR_EXAMPLE}.`),
        h3(`Da 1.20.1 à ${LATEST}`),
        pre(mcmetaRange('1.20.1', LATEST, `Meu pack para Minecraft 1.20.1 - ${LATEST}`)),
        p('A 1.20.1 lê ', code('pack_format'), ', da 1.20.2 à 1.21.8 leem ', code('supported_formats'), ' e a 1.21.9 e as mais novas leem ', code('min_format'), ' e ', code('max_format'), '.'),
        h3('Só 1.20.1 (e 1.20)'),
        pre(mcmetaLegacy('1.20.1', 'Meu pack para Minecraft 1.20.1')),
        callout('tip', 'Deixe a ferramenta fazer isso', 'No Texture Pack Maker, escolha sua versão e, se quiser, uma faixa de compatibilidade na aba Pack. A exportação recebe exatamente os campos que cada versão precisa.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'E o Bedrock?',
      body: [
        p(
          'Packs do Bedrock não têm número de pack format. O ',
          code('manifest.json'),
          ' deles usa ',
          code('"format_version": 2'),
          ' e uma ',
          code('min_engine_version'),
          ' como ',
          code(MIN_ENGINE),
          '. Os números de versão do Bedrock agora seguem o ano (a 26.0 saiu em fevereiro de 2026), mas os manifestos mantêm o estilo antigo, então a 26.50 é escrita ',
          code('[1, 26, 50]'),
          '.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'latest',
      q: `Qual é o formato de pacote de recursos do Minecraft ${LATEST}?`,
      a: [p(`${F(LATEST)}. Escreva "min_format": ${minFormat(LATEST)} e "max_format": ${maxFormat(LATEST)} no pack.mcmeta de um pack só para a ${LATEST}.`)],
    },
    {
      id: '1211',
      q: 'Qual é o pack format da 1.21.1 e da 1.20.1?',
      a: [p(`A 1.21 e a 1.21.1 usam ${F('1.21.1')}; a 1.20 e a 1.20.1 usam ${F('1.20.1')}. A 1.8.9 e as versões 1.x mais antigas desde a 1.6.1 usam ${F('1.8.9')}.`)],
    },
    {
      id: 'broken',
      q: 'Por que meu pack diz “Corrompido ou incompatível”?',
      a: [p('Na 1.21.9 e nas mais novas, um pack que só tem um pack_format alto (acima de 64) e não tem min_format / max_format não passa na checagem. Ainda dá para ativar, mas é melhor adicionar os dois campos.')],
    },
  ],
  ctaLabel: 'Criar um pack com o formato certo',
};

const makeASkin: GuideText = {
  image: SHOTS.skin2d,
  intro: [
    p(
      'Uma skin de Minecraft é uma imagem PNG de 64×64 pixels que envolve o modelo do jogador; o Bedrock também aceita skins HD de 128×128 pixels. Você pode fazer uma de graça no navegador: escolha braços clássicos ou finos, pinte no modelo plano ou direto no boneco 3D, adicione uma segunda camada para cabelo e roupas e use no Java ou no Bedrock. Este guia passa por cada etapa com o ',
      link('/skins', 'Skin Maker'),
      ', explica como funcionam o modelo e suas duas camadas e mostra como instalar a skin em cada edição.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['Abra o ', link('/skins', 'Skin Maker'), ' e escolha braços clássicos ou finos e uma skin inicial.'],
      'Pinte a camada base e adicione cabelo, chapéu ou jaqueta na camada externa, de olho na prévia 3D.',
      ['Exporte um ', code('.png'), ': o Java usa no Minecraft Launcher e o Bedrock no Vestiário.'],
      ['Várias skins para o Bedrock? Junte todas com o ', link('/skin-pack-maker', 'criador de pacote de skins'), '.'],
    ],
  },
  howto: { name: 'Como fazer uma skin de Minecraft online', steps: SKIN_STEPS },
  sections: [
    { id: 'steps', title: 'Passo a passo', body: [steps(SKIN_STEPS), figure(SHOTS.skin2d)] },
    {
      id: 'classic-slim',
      title: 'Braços clássicos ou finos?',
      body: [
        p('Os dois modelos de jogador só mudam nos braços. Os ', strong('clássicos'), ' (Steve) têm 4 pixels de largura e os ', strong('finos'), ' (Alex), 3 pixels; cabeça, corpo e pernas são iguais.'),
        ul([
          'Escolha o modelo antes de pintar os braços: mangas, punhos e mãos são desenhados para uma largura.',
          ['Mudou de ideia? Troque ', strong('Braços'), ' no editor. Ele converte os pixels dos braços, removendo ou repetindo a coluna ao lado do corpo, para que mangas e mãos continuem alinhadas.'],
          'Escolha o mesmo modelo ao enviar a skin, ou os braços vão parecer esticados ou cortados no jogo.',
        ]),
      ],
    },
    {
      id: 'template',
      title: 'Como funciona o modelo de skin',
      body: [
        ul([
          ['A imagem tem ', strong('64×64'), ' pixels. O Java 1.7.10 e anteriores usam o layout antigo de ', strong('64×32'), ', sem braço e perna esquerdos separados; o Bedrock também aceita skins HD de ', strong('128×128'), '.'],
          ['São duas camadas. A ', strong('camada base'), ' é o corpo; a ', strong('camada externa'), ' (chapéu, jaqueta, mangas e pernas da calça) fica logo acima e pode ser transparente.'],
          ['Os braços ', strong('clássicos'), ' (Steve) têm 4 pixels de largura e os ', strong('finos'), ' (Alex) têm 3. Envie a skin com o mesmo modelo em que você pintou.'],
          'As partes do modelo que não são usadas devem ficar totalmente transparentes.',
        ]),
        p(
          'Cada parte do corpo é uma caixa aberta no plano: o modelo mostra em cima as faces de cima e de baixo e, embaixo delas, as faces direita, frontal, esquerda e traseira. A cabeça tem 8×8×8 pixels, o corpo 8×12×4, cada perna 4×12×4 e cada braço 4×12×4 (3×12×4 quando fino). Passe o mouse pelo modelo no Skin Maker para ver a que parte e face um pixel pertence, ou comece pela skin ',
          strong('Modelo'),
          ', com cada parte de uma cor e cada face identificada.',
        ),
      ],
    },
    {
      id: 'paint-3d',
      title: 'Pinte direto no boneco 3D',
      body: [
        p('O modelo plano é preciso, mas é difícil ver onde as bordas se encontram. Em 3D você pinta onde está olhando:'),
        ul([
          ['Mude a visão principal para ', strong('Boneco 3D'), ' (ou aperte ', el('kbd', null, 'D'), ') e pinte direto no boneco. Cada pixel cai no lugar certo do modelo plano.'],
          ['Esconda uma parte com o olho na lista ', strong('Partes do corpo'), ', ou clique nela no bonequinho, para alcançar o que ela cobre, como o lado de dentro dos braços. Um clique duplo mostra só essa parte.'],
          ['Bloqueie uma parte para pintar só dentro dela, e ative ', strong('Espelhar'), ' para pintar juntos o braço ou a perna da esquerda e da direita.'],
          ['Sombreie enquanto pinta: ', strong('Clarear'), ' e ', strong('Escurecer'), ' deixam os pixels mais claros ou mais escuros quando você pinta por cima, e ', strong('Ruído'), ' dá textura a roupas, cabelo e armadura.'],
          'Coloque a prévia em Andar ou Correr para ver como a skin fica em movimento.',
        ]),
        figure(SHOTS.skin3d),
      ],
    },
    {
      id: 'layers',
      title: 'A camada base e a camada externa',
      body: [
        p('Toda skin tem duas camadas na mesma imagem. A ', strong('camada base'), ' é o próprio corpo. A ', strong('camada externa'), ' (chapéu, jaqueta, mangas e pernas da calça) fica um pouco acima dela, então pode sobressair: cabelo, capuzes, capacetes, golas, punhos e botas.'),
        ul([
          'Pinte todas as faces da camada base. Só a camada externa pode ser transparente; pixels vazios na base aparecem no jogo como buracos ou manchas pretas.',
          'Deixe a camada externa transparente onde a base deve aparecer.',
          ['Escolha ', strong('Base'), ', ', strong('Externa'), ' ou ', strong('Ambas'), ' acima da área de pintura (teclas 1, 2 e 3) para pintar uma camada de cada vez.'],
          ['Ative ', strong('Camada externa transparente'), ' para ver a base embaixo de chapéus e jaquetas em 3D, e use ', strong('Mostrar'), ' para esconder uma camada na prévia.'],
          'No Java, os jogadores podem desligar partes da camada externa nas opções de skin, então confira se a skin fica boa só com a base.',
        ]),
      ],
    },
    {
      id: 'hd-skins',
      title: 'Skins HD de 128×128',
      body: [
        p(
          'Uma skin HD é o mesmo modelo com o dobro da resolução: 128×128 pixels em vez de 64×64, então cada rosto, manga e sapato tem quatro vezes mais pixels para sombras, olhos e estampas finas. Onde ela funciona:',
        ),
        ul([
          [strong('Bedrock Edition'), ' (Windows, Android, iPhone e iPad): importe o PNG no Vestiário ou coloque em um pacote de skins. Um pacote pode misturar skins de 64×64 e HD.'],
          [strong('Java Edition'), ': o Minecraft Launcher e o minecraft.net só aceitam skins de 64×64. Uma skin HD precisa de um mod que carregue skins HD, como o CustomSkinLoader.'],
        ]),
        h3('Como fazer uma no Skin Maker'),
        steps([
          ['Na tela inicial, coloque ', strong('Tamanho'), ' em ', strong('HD 128×128'), ' e escolha um ponto de partida. Modelos e skins iniciais são duplicados para 128×128, e um PNG de 128×128 que você enviar continua HD.'],
          ['Já está pintando uma skin de 64×64? Mude ', strong('Tamanho'), ' para ', strong('HD 128'), ' no editor e confirme com ', strong('Transformar em HD'), '. Cada pixel vira um bloco de 2×2, então a skin fica igual até você pintar detalhes mais finos. ', strong('Tamanho'), ' › ', strong('64×64'), ' e ', strong('Reduzir para 64×64'), ' voltam ao tamanho normal.'],
          ['Exporte ', strong('Skin para Bedrock (.png)'), ' para importar no Vestiário, ou um ', strong('Pacote de skins do Bedrock (.mcpack)'), '. Os dois mantêm os 128×128.'],
          ['Para o Java, ', strong('Java skin (.png)'), ' baixa uma cópia de 64×64 em que cada bloco de 2×2 vira um pixel; a sua skin HD continua como está. Usa um mod de skins HD? Escolha ', strong('128×128 para mods'), '.'],
        ]),
        callout(
          'warn',
          'Limites',
          'Consoles não importam arquivos de skin de nenhum tamanho. Skins maiores que 128×128 não são suportadas. Quem ativa “Apenas Permitir Aparências Confiáveis” vê qualquer skin personalizada, HD ou não, como uma skin padrão.',
        ),
      ],
    },
    {
      id: 'java',
      title: 'Usar no Java',
      body: [
        steps([
          ['Abra o Minecraft Launcher e vá em ', uiPath('Minecraft: Java Edition', 'Aparências'), '.'],
          ['Clique em ', strong('Nova aparência'), ', dê um nome e escolha ', strong('Clássico'), ' ou ', strong('Fino'), '.'],
          ['Clique em ', strong('Procurar'), ', escolha seu PNG e depois ', strong('Salvar e usar'), '.'],
        ]),
        p('Você também pode enviar no seu perfil em ', ext('https://www.minecraft.net/', 'minecraft.net'), '.'),
        p('Joga no Java 1.7.10 ou anterior, ou num servidor dessas versões? Exporte também ', strong('Skin antiga do Java (64×32)'), ': esse formato não tem braço e perna esquerdos separados, e da camada externa só fica o chapéu.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Usar no Bedrock',
      body: [
        p('No Windows, Android, iPhone e iPad dá para usar uma skin sua de dois jeitos.'),
        h3('Uma skin: importe o PNG'),
        steps([
          ['Exporte ', strong('Skin para Bedrock (.png)'), ' no Skin Maker.'],
          ['No Minecraft abra ', uiPath('Vestiário', 'Aparências Clássicas'), '.'],
          ['Em ', strong('Adquirido'), ', selecione o espaço vazio ', strong('Importar'), ' e depois ', strong('Escolher nova aparência'), '.'],
          'Escolha seu PNG e o modelo de braço clássico (Steve) ou fino (Alex).',
        ]),
        h3('Várias skins: um pacote de skins'),
        p(
          'Um pacote de skins é um ',
          code('.mcpack'),
          ' com várias skins, cada uma com seu nome e seus braços, que aparece em Aparências Clássicas como um pacote próprio. Crie um com o ',
          link('/skin-pack-maker', 'criador de pacote de skins'),
          ': pinte cada skin, escolha ',
          strong('Exportar'),
          ' › ',
          strong('Pacote de skins do Bedrock (.mcpack)'),
          ', marque as outras skins e abra o arquivo. ',
          link('/guides/make-a-bedrock-skin-pack', 'Como fazer um pacote de skins do Bedrock'),
          ' explica como instalar, atualizar e quais arquivos vão dentro.',
        ),
        figure(SHOTS.skinPack),
        callout('warn', 'Bom saber', 'Consoles não importam arquivos nem pacotes de skins. Quem ativa “Apenas Permitir Aparências Confiáveis” vê skins personalizadas como skins padrão.'),
      ],
    },
    {
      id: 'tips',
      title: 'Dicas para uma skin melhor',
      body: [
        ul([
          'Escolha de onde vem a luz, normalmente de cima, e mantenha: topo da cabeça e ombros mais claros, partes de baixo e lado de dentro de braços e pernas mais escuros.',
          'Use de três a cinco tons de cada cor em vez de uma cor chapada. Clarear e Escurecer criam esses tons para você.',
          'Evite o contorno preto em volta de cada parte: no jogo fica achatado. Use um tom mais escuro da cor ao lado.',
          'Dê espaço ao rosto. Os olhos costumam ter um ou dois pixels de altura, logo abaixo do meio do rosto de 8×8.',
          'Confira as costas, o topo da cabeça e as solas dos pés: no modelo plano é fácil esquecer deles.',
          'De vez em quando, olhe a prévia 3D de longe. É assim que os outros jogadores vão ver você.',
        ]),
      ],
    },
  ],
  faq: [
    { id: 'size', q: 'Qual deve ser o tamanho de uma skin de Minecraft?', a: [p('64×64 pixels, salva como PNG. Use 64×32 só para o Java 1.7.10 e anteriores. O Bedrock também aceita skins HD de 128×128 pixels.')] },
    {
      id: 'hd',
      q: 'Posso fazer uma skin de Minecraft de 128×128?',
      a: [
        p(
          'Sim, para a Bedrock Edition. No Skin Maker, coloque ',
          strong('Tamanho'),
          ' em ',
          strong('HD 128×128'),
          ' antes de começar, ou mude uma skin existente para ',
          strong('HD 128'),
          ', e exporte um PNG ou um pacote de skins do Bedrock. A Java Edition só mostra skins de 64×64 sem mods, então a exportação para Java cria uma cópia de 64×64; mods de skins HD como o CustomSkinLoader podem usar o arquivo de 128×128.',
        ),
      ],
    },
    {
      id: 'outer-layer',
      q: 'O que é a segunda camada de uma skin de Minecraft?',
      a: [p('A camada externa: uma cópia um pouco maior de cada parte do corpo para chapéus, cabelo, jaquetas, mangas e pernas da calça. Ela pode ser transparente e aparece por cima da camada base.')],
    },
    {
      id: 'black',
      q: 'Por que partes da minha skin ficam pretas ou transparentes no jogo?',
      a: [p('Quase sempre a camada base tem pixels vazios (transparentes). Só a camada externa pode ser transparente, então pinte todas as faces da cabeça, do corpo, dos braços e das pernas na camada base. Uma skin enviada com o modelo de braço errado também pode mostrar uma faixa vazia nos braços.')],
    },
    {
      id: 'java-bedrock',
      q: 'A mesma skin funciona no Java e no Bedrock?',
      a: [p('Sim. Um PNG de 64×64 funciona nos dois: envie no Minecraft Launcher para o Java e importe no Vestiário para o Bedrock, com o mesmo modelo de braço. Skins HD de 128×128 só funcionam no Bedrock.')],
    },
    {
      id: 'not-showing',
      q: 'Por que minha skin nova não aparece?',
      a: [p('No Java, saia do mundo ou do servidor e entre de novo depois de trocar, e confira se mudou a skin da conta com que você joga. No Bedrock, veja se a skin está equipada no Vestiário. Amigos que ativam “Apenas Permitir Aparências Confiáveis” veem uma skin padrão.')],
    },
    {
      id: 'consoles',
      q: 'Posso usar uma skin minha no Xbox, PlayStation ou Switch?',
      a: [p('Não. Consoles não importam arquivos nem pacotes de skins. Windows, Android, iPhone e iPad importam.')],
    },
    { id: 'username', q: 'Posso começar com a skin de outra pessoa?', a: [p('Sim. O Skin Maker carrega a skin atual de qualquer jogador do Java pelo nome de usuário, para você remixar. Respeite o trabalho dos outros.')] },
    { id: 'phone', q: 'Posso fazer uma skin no celular?', a: [p('Sim. O editor funciona com toque, inclusive o zoom com dois dedos.')] },
    {
      id: 'skin-pack',
      q: 'Como coloco várias skins em um pacote?',
      a: [p('Com o ', link('/skin-pack-maker', 'criador de pacote de skins'), ': pinte cada skin, exporte um pacote de skins do Bedrock e marque as outras. Skins clássicas e finas podem dividir o pacote, e exportar de novo atualiza o pacote instalado.')],
    },
  ],
  ctaLabel: 'Abrir o Skin Maker',
};

const shadersWithoutMods: GuideText = {
  image: SHOTS.shaderVanilla,
  intro: [
    p(
      strong('Sim, com limites.'),
      ` Você não precisa de OptiFine, Iris nem de nenhum outro mod para efeitos de shader básicos. No Java 1.17 e mais novos, um pacote de recursos comum pode substituir alguns dos arquivos de shader do próprio Minecraft, então você ganha correção de cor, vinheta, mudanças na neblina e, a partir da ${BLOOM_SINCE}, bloom sem instalar nada. No Bedrock não é permitido código de shader próprio, mas um pacote de Visuais Vibrantes ajusta a iluminação, o céu, a neblina e a água do jogo. Sombras do sol e reflexos no Java ainda precisam de Iris ou OptiFine.`,
    ),
  ],
  howto: { name: 'Como fazer um shader pack para Minecraft Java sem mods', steps: VANILLA_SHADER_STEPS },
  sections: [
    {
      id: 'java',
      title: 'Java: shaders em um pacote de recursos',
      body: [
        p('Desde a 1.17, o Minecraft desenha o mundo com arquivos de shader que um pacote de recursos pode substituir. O que um shader pack vanilla consegue fazer depende da versão:'),
        table(
          ['Efeito', 'Funciona em'],
          [
            ['Correção de cor (brilho, contraste, saturação, temperatura, preto e branco, sépia)', 'Java 1.17 e mais novos'],
            ['Vinheta', 'Java 1.17 e mais novos'],
            ['Distância e cor da neblina', 'Java 1.17 e mais novos'],
            ['Bloom (brilho em tela cheia)', `Java ${BLOOM_SINCE} e mais novos`],
            ['Plantas balançando', 'Só 1.17 – 1.21.4 e 1.21.6 – 1.21.10'],
            ['Sombras do sol, reflexos, raios de luz', 'Impossível sem Iris ou OptiFine'],
          ],
        ),
        p(`O Java ${BLOOM_SINCE} trouxe um efeito de tela cheia sempre ativo, por isso o bloom e uma correção de cor mais limpa funcionam nele. As versões 1.16.5 e anteriores não têm shaders do mundo substituíveis.`),
        callout('warn', 'Uma versão exata', 'A Mojang muda esses arquivos de shader com frequência, então um shader pack vanilla só funciona na versão para a qual foi feito. Um shader quebrado pode fazer o Minecraft desativar todos os seus pacotes de recursos; por isso cada shader que o Shader Maker escreve é verificado na compilação antes.'),
        h3('Faça um'),
        steps(VANILLA_SHADER_STEPS),
        figure(SHOTS.shaderVanilla),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock: Visuais Vibrantes no lugar de shaders',
      body: [
        p('O Bedrock parou de carregar código de shader próprio quando passou para o motor RenderDragon (1.16.200 no Windows e nos consoles, 1.18.30 nos outros aparelhos). Ferramentas que trocam os arquivos de shader compilados do jogo precisam de instalações modificadas e quebram com as atualizações.'),
        p(
          'O caminho oficial são os ',
          strong('Visuais Vibrantes'),
          ' (Vibrant Visuals): o renderizador moderno do Bedrock, no jogo estável desde a 1.21.90 (junho de 2025). Um pacote de recursos pode mudar as configurações dele: luz do sol e da lua, cores do céu, neblina, água, sombras e correção de cor, conforme a hora do dia e o bioma. ',
          link('/guides/bedrock-vibrant-visuals-settings', 'Configurações dos Visuais Vibrantes explicadas'),
          '.',
        ),
      ],
    },
    {
      id: 'mods',
      title: 'Shaders sem OptiFine: use o Iris',
      body: [
        p(
          `Se “sem mods” quer dizer “sem OptiFine”, a resposta é o Iris. Ele carrega os mesmos shader packs (sombras do sol, folhas balançando, água com reflexo, raios de luz), roda junto com o mod de desempenho Sodium e está disponível do Java 1.16.5 ao ${IRIS_UP_TO}. No momento em que este guia foi escrito, o OptiFine vai até a 26.2.`,
        ),
        steps([
          ['Baixe o instalador do Iris em ', ext('https://www.irisshaders.dev/', 'irisshaders.dev'), ' e execute. Ele instala o Iris e o Sodium para a versão que você escolher.'],
          'Inicie o jogo uma vez com o novo perfil do Iris no Minecraft Launcher.',
          ['Abra ', uiPath(OPTIONS, VIDEO, IRIS_SHADERS), ', clique em ', strong('Abrir pasta de pacotes'), ' e coloque lá o zip de um shader pack.'],
          'Escolha o pack na lista e clique em Aplicar. Packs mais leves combinam com notebooks; os mais pesados pedem uma placa de vídeo forte.',
        ]),
        figure(SHOTS.shaderIris),
        p('No Forge ou no NeoForge, procure uma versão do Iris para esse loader. Você também pode criar seu próprio shader pack de Iris / OptiFine, com presets e prévia ao vivo, no ', link('/shaders', 'Shader Maker'), '.'),
      ],
    },
  ],
  faq: [
    { id: 'optifine', q: 'Precisa de OptiFine para shaders vanilla?', a: [p('Não. Shader packs vanilla são pacotes de recursos comuns. Eles funcionam sem nenhum mod na versão para a qual foram feitos.')] },
    { id: 'servers', q: 'Shader packs vanilla funcionam em servidores?', a: [p('Sim. Os pacotes de recursos são aplicados pelo seu próprio jogo, então funcionam também quando você joga em um servidor.')] },
    { id: 'bedrock', q: 'Posso usar shaders do Java no Bedrock?', a: [p('Não. O Bedrock não carrega código de shader de packs. Use um pacote de Visuais Vibrantes.')] },
  ],
  ctaLabel: 'Abrir o Shader Maker',
};

const javaVsBedrock: GuideText = {
  intro: [
    p(
      'O Java e o Bedrock têm pacotes de recursos, mas os arquivos não são intercambiáveis. Um pack do ',
      strong('Java'),
      ' é um ',
      code('.zip'),
      ' com ',
      code('pack.mcmeta'),
      ' e texturas PNG em ',
      code('assets/minecraft/textures/'),
      '. Um pack do ',
      strong('Bedrock'),
      ' é um ',
      code('.mcpack'),
      ' com ',
      code('manifest.json'),
      ' e texturas em ',
      code('textures/'),
      '. Para ter os dois, você faz o pack duas vezes.',
    ),
  ],
  quick: {
    title: 'Resposta rápida: texture packs do Java funcionam no Bedrock?',
    items: [
      'Não. O Bedrock não carrega um .zip do Java, e renomear para .mcpack não adianta.',
      'As duas edições usam pastas, nomes de arquivo e arquivos de descrição diferentes.',
      'Dá para converter um pack movendo e renomeando as imagens e adicionando um manifest.json, ou refazer em um projeto do Bedrock.',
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
            ['Arquivo', [code('.zip'), ' (ou uma pasta)'], [code('.mcpack'), ' (um zip renomeado)']],
            ['Arquivo de descrição', [code('pack.mcmeta')], [code('manifest.json'), ' com dois UUIDs e um número de versão']],
            ['Versão de destino', ['Um número de pack format, por ex. ', F(LATEST), ' para a ', LATEST], ['Uma versão mínima do motor, por ex. ', code(MIN_ENGINE)]],
            ['Exemplo de caminho de textura', [code('assets/minecraft/textures/block/stone.png')], [code('textures/blocks/stone.png')]],
            ['Formatos de imagem', 'PNG', 'PNG ou TGA (mantenha a extensão do arquivo vanilla)'],
            ['Ícone', [code('pack.png')], [code('pack_icon.png')]],
            ['Instalação', ['Colocar na pasta ', code('resourcepacks')], 'Abrir o arquivo; o Minecraft importa'],
            ['Shaders', 'Shader packs de Iris / OptiFine, ou pacotes de recursos com shaders vanilla (1.17+)', 'Sem código de shader próprio; pacotes de configurações de Visuais Vibrantes'],
            ['Skins', 'Um PNG enviado no launcher ou em minecraft.net', 'Um pacote de skins (.mcpack) ou um PNG importado no Vestiário'],
            ['Consoles', 'Não se aplica', 'Não importam arquivos; use um mundo, Realm ou servidor que tenha o pack'],
          ],
        ),
      ],
    },
    {
      id: 'textures',
      title: 'Diferenças de textura para ficar de olho',
      body: [
        ul([
          'Os nomes de arquivo mudam entre as edições, por exemplo block/grass_block_top.png no Java e blocks/grass_top.png no Bedrock.',
          'Muitas texturas do Bedrock usam os pixels transparentes para guardar máscaras de tonalidade ou de tinta, então um editor nunca deve descartar a cor dos pixels invisíveis. O Texture Pack Maker mantém os pixels exatos.',
          'O Java pode misturar versões em um pack com uma faixa de compatibilidade; os packs do Bedrock declaram uma única versão mínima.',
        ]),
      ],
    },
    {
      id: 'convert',
      title: 'Dá para converter um texture pack do Java para o Bedrock?',
      body: [
        p('Sim, mas não renomeando o arquivo. Converter quer dizer remontar o pack na estrutura do Bedrock:'),
        steps([
          ['Copie as imagens de ', code('assets/minecraft/textures/'), ' para as pastas ', code('textures/'), ' do Bedrock (', code('block'), ' → ', code('blocks'), ', ', code('item'), ' → ', code('items'), ').'],
          ['Renomeie os arquivos com nomes diferentes, por exemplo ', code('grass_block_top.png'), ' → ', code('grass_top.png'), '. Texturas sem equivalente no Bedrock ficam de fora.'],
          ['Escreva um ', code('manifest.json'), ' com dois UUIDs novos, uma versão e uma ', code('min_engine_version'), ', e renomeie ', code('pack.png'), ' para ', code('pack_icon.png'), '.'],
          ['Confira os casos especiais: as animações do Bedrock ficam listadas em ', code('textures/flipbook_textures.json'), ' em vez de arquivos ', code('.png.mcmeta'), ', e algumas texturas são arquivos ', code('.tga'), ' que guardam máscaras de tonalidade nos pixels transparentes.'],
          ['Compacte o conteúdo e renomeie o zip para ', code('.mcpack'), '.'],
        ]),
        p(
          'A referência da própria Mojang é ',
          ext('https://learn.microsoft.com/pt-br/minecraft/creator/documents/convertingtexturepacks', 'Converting Texture Packs from Java Edition to Bedrock Edition'),
          '. O caminho rápido é o ',
          link('/texture-pack-converter', 'conversor de texture pack'),
          ': ele move e renomeia cada textura, transforma as animações em entradas de flipbook, escreve o manifesto e lista o que não conseguiu converter.',
        ),
      ],
    },
    {
      id: 'mcpack',
      title: 'Um .mcpack é só um arquivo zip?',
      body: [
        p(
          'Sim. Um ',
          code('.mcpack'),
          ' é um zip comum com outra extensão, para o Bedrock saber que deve importar. Renomeie para ',
          code('.zip'),
          ' para ver o que tem dentro. O que faz dele um pack do Bedrock é o conteúdo: o ',
          code('manifest.json'),
          ' na raiz e a estrutura de pastas do Bedrock. Arquivos ',
          code('.mcaddon'),
          ' juntam vários packs, e arquivos ',
          code('.mcworld'),
          ' guardam um mundo inteiro.',
        ),
      ],
    },
    {
      id: 'both',
      title: 'Fazer um pack para as duas edições',
      body: [
        steps([
          ['Crie um projeto do Java no ', link('/textures', 'Texture Pack Maker'), ' e pinte suas texturas.'],
          'Crie um projeto do Bedrock e repinte (ou envie) as mesmas texturas lá; a lista de arquivos é a do Bedrock.',
          'Exporte cada um e compartilhe os dois arquivos.',
        ]),
      ],
    },
  ],
  faq: [
    { id: 'convert', q: 'Posso converter um pack do Java para o Bedrock?', a: [p('Não renomeando o arquivo. As pastas, os nomes e o arquivo de descrição são diferentes, então as imagens precisam ser movidas, renomeadas e ganhar um manifest.json. O ', link('/texture-pack-converter', 'conversor de texture pack'), ' faz isso para você.')] },
    { id: 'back', q: 'Posso converter um pack do Bedrock para o Java?', a: [p('Do mesmo jeito, ao contrário: mova as imagens para ', code('assets/minecraft/textures/'), ', renomeie com os nomes do Java, converta os .tga para PNG e adicione um ', code('pack.mcmeta'), '.')] },
    { id: 'missing', q: 'Por que algumas texturas somem depois de converter?', a: [p('Cada edição tem texturas que a outra não tem, e algumas são divididas ou combinadas de outro jeito (por exemplo baús, pinturas e a interface). Essas precisam ser repintadas para a outra edição.')] },
    { id: 'which', q: 'Qual edição eu jogo?', a: [p('Se você joga em console, celular ou tablet, ou comprou o Minecraft na Microsoft Store como “Minecraft para Windows”, é o Bedrock. O Java roda no Windows, macOS e Linux pelo Minecraft Launcher.')] },
  ],
  ctaLabel: 'Abrir o Texture Pack Maker',
};

// ---------------------------------------------------------------- vibrant visuals

const VV_STEPS: Child[] = [
  ['Crie um pack no ', link('/shaders', 'Shader Maker'), ' (escolha ', strong('Bedrock Vibrant Visuals'), ') e exporte o ', code('.mcpack'), '.'],
  'Abra o arquivo. O Minecraft importa automaticamente.',
  ['Vá em ', uiPath('Opções', 'Recursos globais', 'Meus Pacotes'), ' e ative o pack. Desative os texture packs clássicos que não suportam Visuais Vibrantes.'],
  ['Abra ', uiPath('Opções', 'Vídeo'), ' e coloque ', strong('Modos de Gráfico'), ' em ', strong('Visuais Vibrantes'), '.'],
];

const vibrantVisuals: GuideText = {
  image: SHOTS.vibrantVisuals,
  intro: [
    p(
      strong('Visuais Vibrantes'),
      ' (Vibrant Visuals) é o modo gráfico moderno do Minecraft Bedrock, com luz do sol direcional, sombras suaves, neblina volumétrica, água com reflexos e materiais com renderização física (PBR). Saiu dos experimentos na 1.21.90 (junho de 2025) e é o modo gráfico padrão nos aparelhos compatíveis. Um pacote de recursos pode ajustar as configurações dele, mas não pode adicionar código de shader novo.',
    ),
  ],
  quick: {
    title: 'Resposta rápida: como ativar os Visuais Vibrantes',
    items: [
      ['Abra ', uiPath('Opções', 'Vídeo'), ' e coloque ', strong('Modos de Gráfico'), ' em ', strong('Visuais Vibrantes'), '.'],
      ['Está cinza? Todos os pacotes de recursos ativos precisam suportar: desative os texture packs clássicos em ', uiPath('Opções', 'Recursos globais'), '.'],
      'A opção nem aparece? Ela precisa de um aparelho compatível: PC com DirectX 12, Xbox Series, PS5, iPhone ou iPad com chip A12 ou mais novo, ou um Android recente.',
    ],
  },
  howto: { name: 'Como usar um pacote de Visuais Vibrantes no Minecraft Bedrock', steps: VV_STEPS },
  sections: [
    {
      id: 'settings',
      title: 'O que um pacote de Visuais Vibrantes pode mudar',
      body: [
        table(
          ['Pasta do pack', 'O que controla'],
          [
            [code('lighting/'), 'Brilho, cor e inclinação da trajetória do sol e da lua, luz ambiente (em cavernas), luz do céu e o quanto os blocos que brilham são coloridos.'],
            [code('atmospherics/'), 'As cores do céu no alto e no horizonte, e como a luz se espalha no ar (densidade do céu, brilho do pôr do sol).'],
            [code('color_grading/'), 'O operador de mapeamento de tons, contraste, saturação, ganho, gama e temperatura de cor: o visual de filme.'],
            [code('water/'), 'Cor da água, ondas e cáusticas (os desenhos de luz embaixo d’água).'],
            [code('shadows/'), 'Sombras quadradas ou suaves.'],
            [code('fogs/'), 'Densidade e cor da neblina volumétrica, e a neblina de distância clássica.'],
            [code('local_lighting/'), 'A cor da luz de blocos como tochas e lanternas.'],
          ],
        ),
        p('As configurações podem mudar com a hora do dia, e os valores do próprio Minecraft variam conforme o bioma, então um bom pack ajusta cada bioma em vez de substituir um único arquivo global.'),
        p(strong('Não dá para ajustar com packs: '), 'bloom, exposição, reflexos em espaço de tela, iluminação das nuvens, a própria curva de mapeamento de tons, distância de renderização e anti-aliasing. Isso fica no motor gráfico do jogo, não nos pacotes de recursos.'),
      ],
    },
    {
      id: 'devices',
      title: 'Quais aparelhos suportam',
      body: [
        ul(['PCs com Windows e DirectX 12.', 'Xbox Series e PlayStation 5; no Xbox One e no PS4 vem desligado por padrão.', 'iPhone e iPad com chip A12 ou mais novo.', 'Muitos aparelhos Android recentes.']),
        p('Não está disponível no Nintendo Switch original, em Chromebooks nem em tablets Fire. Servidores podem desligar, e a tela dividida usa os gráficos clássicos no lugar.'),
      ],
    },
    {
      id: 'enable',
      title: 'Ative com um pack',
      body: [
        steps(VV_STEPS),
        callout(
          'warn',
          'Visuais Vibrantes aparece em cinza?',
          'O Minecraft só libera quando todos os pacotes de recursos ativos suportam. Texture packs clássicos desligam o modo, então desative-os (ou use um pack feito para Visuais Vibrantes). A opção também precisa de um aparelho compatível.',
        ),
        figure(SHOTS.vibrantVisuals),
      ],
    },
  ],
  faq: [
    { id: 'what', q: 'O que é Visuais Vibrantes no Minecraft?', a: [p('O modo gráfico moderno que já vem no Bedrock, lançado na 1.21.90. Ele traz iluminação direcional, sombras, neblina volumétrica, reflexos na água e materiais PBR sem add-ons.')] },
    { id: 'textures', q: 'Visuais Vibrantes precisa de um texture pack especial?', a: [p('Não, funciona com as texturas padrão. Mas um texture pack clássico que não declara suporte a Visuais Vibrantes desliga o modo enquanto estiver ativo.')] },
    { id: 'classic-fog', q: 'Mudanças na neblina funcionam sem Visuais Vibrantes?', a: [p('A neblina de distância clássica pode ser mudada em qualquer modo gráfico. A neblina volumétrica e as configurações de iluminação só valem com Visuais Vibrantes.')] },
  ],
  ctaLabel: 'Criar um pacote de Visuais Vibrantes',
};

// ---------------------------------------------------------------- convert java to bedrock

const CONVERT_STEPS: Child[] = [
  ['Abra o ', link('/texture-pack-converter', 'conversor de texture pack'), ' e escolha seu pack: um ', code('.zip'), ' do Java, um ', code('.mcpack'), ' do Bedrock ou texturas PNG.'],
  ['Escolha para o que converter: ', strong('Bedrock Edition'), ', ou ', strong('Java Edition'), ' e uma versão.'],
  ['Clique em ', strong('Convert'), '. Seu navegador carrega a lista de texturas da edição de destino e converte todas as que consegue.'],
  'Leia o relatório: quantas texturas foram convertidas, quais foram puladas e por quê.',
  'Baixe o pack convertido, ou abra no editor para repintar antes as texturas puladas.',
];

const convertJavaToBedrock: GuideText = {
  image: SHOTS.convertResult,
  intro: [
    p(
      'Um texture pack do Java não funciona no Bedrock, e renomear o ',
      code('.zip'),
      ' para ',
      code('.mcpack'),
      ' não resolve: as duas edições usam pastas, nomes de arquivo e arquivos de descrição diferentes. Para converter um pack, cada textura precisa ir para a pasta do Bedrock, ganhar o nome de arquivo do Bedrock e vir com um ',
      code('manifest.json'),
      '. O ',
      link('/texture-pack-converter', 'conversor de texture pack'),
      ' grátis faz isso no seu navegador em poucos segundos, e funciona no sentido contrário também.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['Abra o ', link('/texture-pack-converter', 'conversor de texture pack'), ' e escolha seu ', code('.zip'), ' do Java.'],
      ['Escolha ', strong('Bedrock Edition'), ' e clique em ', strong('Convert to Bedrock'), '.'],
      ['Baixe o ', code('.mcpack'), ' e abra: o Minecraft importa.'],
    ],
  },
  howto: { name: 'Como converter um texture pack do Java para o Bedrock', steps: CONVERT_STEPS },
  sections: [
    { id: 'steps', title: 'Passo a passo', body: [steps(CONVERT_STEPS), figure(SHOTS.convertPack), figure(SHOTS.convertResult)] },
    {
      id: 'what',
      title: 'O que converte e o que não converte',
      body: [
        p('O conversor sabe qual textura do Java faz o mesmo papel de cada textura do Bedrock, com base nos arquivos do jogo das duas edições. A maioria das texturas tem a mesma imagem nas duas, então dá para copiar como está.'),
        table(
          ['Converte', 'Não converte'],
          [
            ['A maioria das texturas de blocos e itens (umas quatro em cada cinco)', 'Texturas que só existem em uma edição'],
            ['Muitas texturas de mobs e do ambiente (sol, lua, nuvens)', 'Texturas com outro layout: baús, muitas skins de mobs, estandartes, os menus e as partículas'],
            ['Texturas animadas: o .png.mcmeta vira uma entrada de flipbook', 'Modelos, sons, fontes, textos de abertura e shaders'],
            ['O ícone, o nome e a descrição do pack', 'Extras do OptiFine como texturas conectadas e texturas de itens personalizadas'],
          ],
        ),
        p('Tudo o que foi pulado aparece no relatório com o motivo, então você sabe exatamente o que repintar. Abra o pack convertido no ', link('/textures', 'Texture Pack Maker'), ' para arrumar essas texturas nos modelos 3D antes de baixar.'),
        callout('tip', 'O mesmo pack nas duas edições', 'Guarde seu pack do Java como original e converta de novo depois de cada mudança. Antes de importar a versão nova no Bedrock, apague a antiga em Opções › Armazenamento para não ficar com duas cópias.'),
      ],
    },
    {
      id: 'bedrock-to-java',
      title: 'Converter um pack do Bedrock para o Java',
      body: [
        p(
          'Escolha um ',
          code('.mcpack'),
          ' (ou ',
          code('.mcaddon'),
          ') do Bedrock e selecione ',
          strong('Java Edition'),
          ' e a versão que você joga. As texturas vão para as pastas e os nomes do Java, imagens ',
          code('.tga'),
          ' viram PNG, animações de flipbook viram arquivos ',
          code('.png.mcmeta'),
          ' e o pack recebe o ',
          code('pack.mcmeta'),
          ' certo para essa versão.',
        ),
      ],
    },
    {
      id: 'old-java',
      title: 'Atualizar um pack antigo do Java para uma versão nova',
      body: [
        p(
          'O mesmo conversor atualiza packs do Java entre versões. Muitas texturas mudaram de nome ao longo dos anos, principalmente na 1.13, quando ',
          code('textures/blocks'),
          ' virou ',
          code('textures/block'),
          ' e centenas de arquivos ganharam nomes novos. Escolha o pack antigo, selecione ',
          strong('Java'),
          ' e a sua versão, e cada textura renomeada vai para o nome novo. Os nomes de textura dentro dos modelos do próprio pack também são atualizados.',
        ),
        p(`Funciona ao contrário também, por exemplo para transformar um pack da ${LATEST} em um para a 1.8.9.`),
      ],
    },
    {
      id: 'install',
      title: 'Instalar o pack convertido',
      body: [
        ul([
          ['Bedrock: abra o ', code('.mcpack'), ' (clique duas vezes no Windows, “Abrir com o Minecraft” no celular) e ative em ', uiPath('Opções', 'Recursos globais'), '.'],
          ['Java: coloque o ', code('.zip'), ' na pasta ', code('resourcepacks'), ' e passe para Selecionados.'],
        ]),
        p('Mais detalhes em ', link('/guides/install-resource-packs', 'Como instalar texture packs'), '. Se algo parecer errado, veja ', link('/guides/texture-pack-not-working', 'Texture pack não funciona'), '.'),
      ],
    },
  ],
  faq: [
    { id: 'free', q: 'O conversor é grátis?', a: [p('Sim, sem conta e sem limites. O pack é convertido no seu navegador e nunca é enviado.')] },
    { id: 'look', q: 'O pack vai ficar igual no Bedrock?', a: [p('As texturas convertidas ficam iguais. As puladas usam as do próprio Bedrock, e a iluminação do Bedrock e os Visuais Vibrantes podem deixar as cores um pouco diferentes.')] },
    { id: 'shaders', q: 'Posso converter um shader pack do Java para o Bedrock?', a: [p('Não. O Bedrock não carrega código de shader próprio. Use no lugar um pacote de ', link('/guides/bedrock-vibrant-visuals-settings', 'Visuais Vibrantes'), ', que você pode criar no ', link('/shaders', 'Shader Maker'), '.')] },
    { id: 'png', q: 'Posso transformar arquivos PNG em um .mcpack?', a: [p('Sim. Escolha um PNG, ou um zip de PNGs, com os nomes das texturas do jogo (por exemplo ', code('stone.png'), '), e converta para o Bedrock.')] },
    { id: 'console', q: 'Posso usar o pack convertido no console?', a: [p('Consoles não importam arquivos. Adicione o pack a um mundo em um PC ou celular e entre nesse mundo, ou use um Realm ou servidor que tenha o pack.')] },
  ],
  ctaLabel: 'Abrir o conversor de texture pack',
};

// ---------------------------------------------------------------- merge packs

const MERGE_STEPS: Child[] = [
  ['Abra ', link('/merge-texture-packs', 'Juntar texture packs'), ' e adicione de dois a oito packs: arquivos ', code('.zip'), ' do Java ou ', code('.mcpack'), ' do Bedrock.'],
  'Coloque em ordem arrastando ou com os botões de seta. O pack de cima vence onde dois packs mudam o mesmo arquivo.',
  'Dê um nome ao pack juntado e escolha o ícone. No Java, escolha também a versão que você joga.',
  ['Clique em ', strong('Merge'), ' e confira a lista de conflitos.'],
  'Baixe o pack juntado, ou abra no editor para continuar trabalhando nele.',
];

const mergePacks: GuideText = {
  image: SHOTS.mergeResult,
  intro: [
    p(
      'O Minecraft já empilha texture packs: ative vários, e o que estiver mais acima na lista vence onde dois mudam a mesma textura. Juntar cria um pack só a partir de vários, com essa mesma ordem já embutida. É útil para um servidor ou Realm que aceita um único pack, para compartilhar sua combinação favorita ou para deixar sua lista de packs curta. A ferramenta grátis ',
      link('/merge-texture-packs', 'Juntar texture packs'),
      ' faz isso no seu navegador.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['Abra ', link('/merge-texture-packs', 'Juntar texture packs'), ' e adicione de dois a oito packs da mesma edição.'],
      'Arraste para colocar em ordem: o pack de cima vence todos os conflitos.',
      'Clique em Merge, confira a lista de conflitos e baixe o pack.',
    ],
  },
  howto: { name: 'Como juntar texture packs de Minecraft', steps: MERGE_STEPS },
  sections: [
    { id: 'steps', title: 'Passo a passo', body: [steps(MERGE_STEPS), figure(SHOTS.mergeSettings), figure(SHOTS.mergeResult)] },
    {
      id: 'wins',
      title: 'Qual pack vence?',
      body: [
        p('A mesma regra do Minecraft: em cada arquivo, vence o pack mais acima na lista. Uma textura e seu arquivo de animação sempre andam juntos, então a animação de um pack de baixo nunca fica presa à imagem de um pack de cima.'),
        p('Alguns arquivos são combinados em vez de substituídos, para nada útil se perder:'),
        ul([
          [strong('Java: '), 'arquivos de idioma (chave por chave), ', code('sounds.json'), ' (som por som), atlas de texturas e fontes.'],
          [strong('Bedrock: '), code('terrain_texture.json'), ', ', code('item_texture.json'), ', ', code('flipbook_textures.json'), ', ', code('blocks.json'), ', definições de som e arquivos de idioma.'],
        ]),
        p('O resultado lista cada conflito, como “block/stone.png do Pack A, por cima do Pack B”, e quantos arquivos cada pack trouxe.'),
      ],
    },
    {
      id: 'versions',
      title: 'Packs para versões diferentes',
      body: [
        p(
          'Dá para juntar packs do Java feitos para versões diferentes: escolha a versão que você joga e os packs mais antigos recebem antes os nomes de textura dela (as mesmas renomeações que o ',
          link('/texture-pack-converter', 'conversor'),
          ` usa), então um pack da 1.12 e um da ${LATEST} se encaixam. Packs do Java e do Bedrock não podem ser juntados direto: converta um deles primeiro.`,
        ),
      ],
    },
    {
      id: 'by-hand',
      title: 'Juntar packs à mão',
      body: [
        steps([
          'Descompacte cada pack em uma pasta própria.',
          'Crie uma pasta nova e copie primeiro o pack de menor prioridade, depois cada pack de cima por cima dele, substituindo os arquivos quando perguntar.',
          ['Junte à mão os arquivos que devem ser combinados (', code('sounds.json'), ', arquivos de idioma, atlas), senão a última cópia vence.'],
          ['Deixe um só ', code('pack.mcmeta'), ' (Java) ou escreva um ', code('manifest.json'), ' novo com IDs novos (Bedrock) e compacte o conteúdo em um zip.'],
        ]),
        p('A ferramenta faz tudo isso, inclusive os arquivos combinados e o pack format certo, então juntar à mão só vale a pena com packs fora do comum.'),
      ],
    },
  ],
  faq: [
    { id: 'how-many', q: 'Quantos packs posso juntar?', a: [p('De dois a oito por vez. Para juntar mais, junte o resultado de novo com os próximos packs.')] },
    { id: 'shaders', q: 'Posso juntar shader packs?', a: [p('Não. Shader packs do Iris e do OptiFine só rodam um de cada vez. Pacotes de recursos de shaders vanilla podem ser juntados como qualquer pacote de recursos, mas dois packs que mudam o mesmo arquivo de shader não somam os efeitos.')] },
    { id: 'server', q: 'Posso usar um pack juntado como pacote de recursos do servidor?', a: [p('Sim. Envie o ', code('.zip'), ' juntado para onde você hospeda os packs do servidor e configure no ', code('server.properties'), ' como qualquer outro pack.')] },
    { id: 'upload', q: 'Meus packs são enviados para algum lugar?', a: [p('Não. Os packs são juntados no seu navegador e ficam no seu dispositivo.')] },
  ],
  ctaLabel: 'Abrir Juntar texture packs',
};

// ---------------------------------------------------------------- bedrock skin pack

const SKIN_PACK_STEPS: Child[] = [
  ['Abra o ', link('/skin-pack-maker', 'criador de pacote de skins'), ' e comece uma skin: um modelo em branco ou por cores, um PNG que você já tem, a skin de um jogador do Java pelo nome de usuário ou uma das skins padrão. Escolha braços clássicos (4 pixels) ou finos (3 pixels).'],
  'Pinte no modelo 64×64 ou direto no modelo 3D. Cada skin fica salva no seu dispositivo como um projeto separado, e o nome dela é o nome que os jogadores veem no jogo.',
  'Faça as outras skins do pacote do mesmo jeito.',
  ['Abra uma delas, escolha ', strong('Exportar'), ' › ', strong('Pacote de skins do Bedrock (.mcpack)'), ', dê um nome ao pacote, marque as outras skins que vão junto e toque em ', strong('Baixar pacote'), '.'],
  ['Abra o ', code('.mcpack'), ' no Windows, Android, iPhone ou iPad. O Minecraft importa.'],
  ['No Minecraft vá em ', uiPath('Vestiário', 'Aparências Clássicas'), ', ache seu pacote, escolha uma skin e toque em ', strong('Equipar'), '.'],
];

const bedrockSkinPack: GuideText = {
  image: SHOTS.skinPack,
  intro: [
    p(
      strong('Sim, dá para fazer seu próprio pacote de skins para o Minecraft Bedrock, de graça.'),
      ' Um pacote de skins (skin pack) é um arquivo ',
      code('.mcpack'),
      ' com uma ou mais skins e dois arquivos pequenos de descrição, ',
      code('manifest.json'),
      ' e ',
      code('skins.json'),
      '. Pinte ou envie suas skins no ',
      link('/skin-pack-maker', 'criador de pacote de skins'),
      ', baixe o pacote, abra no Windows, Android, iPhone ou iPad e use suas skins pelo Vestiário. Vender um pacote no Marketplace do Minecraft é outra história: só parceiros do Marketplace aprovados pela Mojang podem publicar lá.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['Pinte ou envie cada skin no ', link('/skin-pack-maker', 'criador de pacote de skins'), ', com braços clássicos ou finos.'],
      ['Escolha ', strong('Exportar'), ' › ', strong('Pacote de skins do Bedrock (.mcpack)'), ', dê um nome ao pacote e marque as outras skins.'],
      ['Abra o ', code('.mcpack'), ' e equipe uma skin em ', uiPath('Vestiário', 'Aparências Clássicas'), '.'],
    ],
  },
  howto: { name: 'Como fazer um pacote de skins do Minecraft Bedrock', steps: SKIN_PACK_STEPS },
  sections: [
    {
      id: 'what',
      title: 'O que tem dentro de um pacote de skins?',
      body: [
        p('Um pacote de skins é um arquivo zip renomeado para ', code('.mcpack'), '. Na raiz dele ficam estes arquivos:'),
        table(
          ['Arquivo', 'Para que serve'],
          [
            [code('manifest.json'), ['O nome do pacote, dois IDs únicos (UUIDs) e um número de versão. O tipo de módulo ', code('skin_pack'), ' avisa o Minecraft que é um pacote de skins, não um texture pack.']],
            [code('skins.json'), ['A lista de skins: de cada uma, a chave do nome, o PNG, o modelo (', code('geometry.humanoid.custom'), ' para braços clássicos, ', code('geometry.humanoid.customSlim'), ' para finos) e ', code('"type": "free"'), '.']],
            ['Imagens das skins', ['Um PNG 64×64 por skin, ao lado do ', code('manifest.json'), '.']],
            [code('texts/en_US.lang'), ['Os nomes que aparecem no Vestiário, do pacote e de cada skin. O ', code('texts/languages.json'), ' lista os arquivos de idioma.']],
          ],
        ),
        p(code('"type": "free"'), ' quer dizer que qualquer um que tenha o pacote pode usar a skin. Pacotes do Marketplace marcam a maioria das skins como ', code('"paid"'), ', que só são liberadas depois da compra, então um pacote feito por você sempre usa “free”.'),
      ],
    },
    {
      id: 'steps',
      title: 'Faça no criador de pacote de skins',
      body: [
        steps(SKIN_PACK_STEPS),
        figure(SHOTS.skinPack),
        p(
          'O criador escreve para você o ',
          code('manifest.json'),
          ', o ',
          code('skins.json'),
          ' e o arquivo de idioma, com IDs novos para cada pacote. Skins clássicas e finas podem dividir o pacote, cada skin mantém o próprio nome, e o nome que você der ao pacote é o título que os jogadores veem acima das skins.',
        ),
        figure(SHOTS.skin3d),
      ],
    },
    {
      id: 'install',
      title: 'Instale no Windows, Android e iOS',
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
                  ['Clique duas vezes no ', code('.mcpack'), '. O Minecraft abre e mostra ', el('em', null, 'Importação iniciada...'), ' e depois que a importação deu certo.'],
                  ['Abra ', uiPath('Vestiário', 'Aparências Clássicas'), ', escolha uma skin do seu pacote e toque em ', strong('Equipar'), '.'],
                ]),
              ],
            },
            {
              value: 'mobile',
              label: 'Android e iOS',
              icon: 'smartphone',
              content: [
                steps([
                  ['Baixe o ', code('.mcpack'), ' no celular ou tablet.'],
                  [strong('Android: '), 'abra pelos Downloads ou pelo app de arquivos e escolha o Minecraft. ', strong('iPhone / iPad: '), 'toque no arquivo no app Arquivos e depois em ', uiPath('Compartilhar', 'Minecraft'), '.'],
                  ['Abra ', uiPath('Vestiário', 'Aparências Clássicas'), ' e equipe uma skin do seu pacote.'],
                ]),
              ],
            },
            {
              value: 'console',
              label: 'Consoles',
              icon: 'gamepad',
              content: [p('Xbox, PlayStation e Switch não importam pacotes de skins nem arquivos de skin. Nos consoles, o visual personalizado vem do Criador de Personagens ou de pacotes de skins do Marketplace.')],
            },
          ],
          UI_PT_BR.platform,
        ),
        callout(
          'tip',
          'Só uma skin?',
          'Para uma skin só, você não precisa de pacote: em Aparências Clássicas, abra as suas aparências, escolha Importar e selecione um PNG 64×64. Um pacote é mais prático para várias skins, mantém os nomes e instala do mesmo jeito em qualquer aparelho.',
        ),
      ],
    },
    {
      id: 'update',
      title: 'Atualizar ou apagar um pacote de skins',
      body: [
        p('Para mudar um pacote que você já importou, edite as skins, exporte o pacote de novo a partir do mesmo projeto e abra o arquivo novo. O criador mantém os dois IDs do pacote e aumenta a versão (1.0.0, depois 1.0.1 e assim por diante), então o Minecraft substitui o pacote instalado em vez de mostrar dois.'),
        p('Fez o pacote à mão? Mantenha os dois UUIDs e aumente a versão no ', code('manifest.json'), ', no cabeçalho e no módulo. UUIDs novos criam um segundo pacote, e a mesma versão não é importada de novo porque esse pacote já está instalado.'),
        p('Para apagar um pacote, vá em ', uiPath('Opções', 'Armazenamento'), ', selecione e apague.'),
      ],
    },
    {
      id: 'arms',
      title: 'Braços clássicos ou finos',
      body: [
        p(
          'Cada skin do pacote tem o próprio modelo, então um pacote pode misturar os dois. Braços ',
          strong('clássicos'),
          ' (Steve) têm 4 pixels de largura e usam ',
          code('geometry.humanoid.custom'),
          '; braços ',
          strong('finos'),
          ' (Alex) têm 3 pixels e usam ',
          code('geometry.humanoid.customSlim'),
          '. O modelo precisa combinar com o jeito que a skin foi pintada; senão os braços parecem cortados ou ganham uma faixa transparente.',
        ),
        p('Pacotes importados só podem usar esses dois modelos. Formatos próprios, como uma cabeça gigante, não são permitidos em um pacote de skins que você mesmo importa.'),
      ],
    },
    {
      id: 'by-hand',
      title: 'Fazer um pacote de skins à mão',
      body: [
        p('Você também pode escrever os arquivos em qualquer editor de texto. Um pacote com duas skins fica assim:'),
        pre(SKIN_PACK_TREE),
        p('O ', code('manifest.json'), ' precisa de dois UUIDs diferentes. Gere os seus em qualquer gerador de UUID em vez de copiar os de baixo, e guarde para as próximas atualizações:'),
        pre(SKIN_PACK_MANIFEST.trimEnd()),
        p('O ', code('skins.json'), ' lista as skins. ', code('serialize_name'), ' e ', code('localization_name'), ' são o ID do pacote: uma palavra sem espaços que nenhum outro pacote usa. O criador de pacote de skins acrescenta o começo do UUID do pacote para garantir.'),
        pre(SKIN_PACK_SKINS_JSON.trimEnd()),
        p('O ', code('texts/en_US.lang'), ' guarda os nomes que aparecem no jogo, e o ', code('texts/languages.json'), ' contém ', code('["en_US"]'), ':'),
        pre(SKIN_PACK_LANG.trimEnd()),
        steps([
          ['Coloque os arquivos em uma pasta como mostrado, com os PNGs ao lado do ', code('manifest.json'), '.'],
          'Selecione os arquivos dentro da pasta, não a pasta em si, e compacte em um zip.',
          ['Renomeie o zip de ', code('.zip'), ' para ', code('.mcpack'), ' e abra.'],
        ]),
        p('Se a importação falhar, a causa costuma ser uma pasta em volta dos arquivos dentro do zip, um erro de digitação no JSON ou dois UUIDs iguais. O ', link('/skin-pack-maker', 'criador de pacote de skins'), ' escreve exatamente esses arquivos, então você também pode exportar um pacote, renomear para ', code('.zip'), ' e olhar dentro.'),
      ],
    },
    {
      id: 'marketplace',
      title: 'Pacotes do Marketplace e pacotes pessoais',
      body: [
        p('Quer fazer um pacote de skins para o Marketplace do Minecraft? Só parceiros do Marketplace publicam lá: estúdios e criadores que a Mojang aceitou no programa de parceiros e que enviam cada pacote para análise. Não tem como enviar um pacote para o Marketplace pelo jogo ou por um site.'),
        ul([
          [strong('Pacote de skins pessoal: '), 'grátis, qualquer um pode fazer, importado de um ', code('.mcpack'), ' no Windows, Android, iPhone e iPad. Dá para compartilhar o arquivo com os amigos.'],
          [strong('Pacote de skins do Marketplace: '), 'feito por um parceiro aprovado, comprado com Minecoins ou grátis, disponível em todos os aparelhos, inclusive consoles.'],
        ]),
        p('Coloque em um pacote só skins que você mesmo fez ou que tem permissão para compartilhar.'),
      ],
    },
    {
      id: 'trusted',
      title: 'Por que seus amigos podem ver uma skin padrão',
      body: [
        p('O Bedrock tem uma configuração chamada ', strong('Apenas Permitir Aparências Confiáveis'), '. Quem ativa vê toda skin personalizada, inclusive as de pacotes importados, como uma skin padrão, tipo Steve ou Alex. É uma configuração do lado deles, então você não consegue mudar por eles. Todo mundo que não ativou vê sua skin do jeito que você fez.'),
      ],
    },
  ],
  faq: [
    { id: 'free', q: 'Dá para fazer pacotes de skins para o Minecraft Bedrock de graça?', a: [p('Sim. Pacotes de skins pessoais são grátis para fazer e usar no Windows, Android, iPhone e iPad. O criador de pacote de skins não precisa de conta, e suas skins ficam no seu dispositivo.')] },
    { id: 'java', q: 'Pacotes de skins funcionam no Java Edition?', a: [p('Não. Pacotes de skins são do Bedrock. No Java você usa uma skin por vez, enviada como PNG no Minecraft Launcher. ', link('/guides/make-a-skin', 'Como fazer uma skin'), '.')] },
    { id: 'console', q: 'Posso usar um pacote de skins próprio no Xbox, PlayStation ou Switch?', a: [p('Não. Consoles não importam pacotes de skins nem arquivos de skin. Windows, Android, iPhone e iPad importam.')] },
    { id: 'marketplace', q: 'Posso vender meu pacote de skins no Marketplace?', a: [p('Só como parceiro aprovado do Marketplace do Minecraft. Um pacote pessoal pode ser compartilhado como arquivo .mcpack, mas não vendido no jogo.')] },
    { id: 'failed', q: 'Por que a importação falha?', a: [p('Normalmente o zip tem uma pasta em volta dos arquivos, o JSON tem um erro de digitação, os dois UUIDs são iguais ou já tem um pacote instalado com os mesmos IDs e a mesma versão. Pacotes exportados pelo criador de pacote de skins evitam os quatro problemas.')] },
  ],
  ctaLabel: 'Abrir o criador de pacote de skins',
};

// ---------------------------------------------------------------- 3D items

const MODEL_STEPS: Child[] = [
  ['Abra o ', link('/textures', 'Texture Pack Maker'), ' e crie um pack de ', strong('Java'), ' para a versão que você joga: 1.8 ou mais nova, ou 1.21.4 ou mais nova se quiser que o item continue plano no inventário.'],
  ['Mude a lista para ', strong('Items'), ' e abra o item, por exemplo a espada de diamante. Na aba ', strong('Preview'), ', toque em ', strong('Editar forma'), '.'],
  ['Escolha ', strong('Item 3D a partir do sprite'), '. Cada pixel da imagem plana vira parte de um cubo de 1 pixel de espessura.'],
  ['Mude a forma: clique em um cubo na vista 3D ou na lista e mova, redimensione ou copie esse cubo, ou adicione novos. Em ', strong('Faces'), ', dê a uma face outra textura ou outra parte de uma.'],
  ['Abra ', strong('Exibição'), ' e confira o modelo no inventário, em primeira e terceira pessoa, no chão, na moldura e na cabeça. Ajuste a rotação, a posição ou o tamanho onde não ficar bom.'],
  ['Opcional, a partir do 1.21.4: na aba ', strong('Modelo'), ', ative ', strong('Plano no inventário'), ' para manter o ícone plano ali e mostrar o modelo 3D na mão.'],
  ['Toque em ', strong('Concluído'), ', exporte o pack como ', code('.zip'), ', coloque na sua pasta ', code('resourcepacks'), ' e teste no jogo.'],
];

const make3dItems: GuideText = {
  image: SHOTS.model3dSword,
  intro: [
    p(
      'A forma de um bloco ou item no Minecraft Java Edition vem do seu ',
      strong('modelo'),
      ': um pequeno arquivo JSON feito de cubos dentro do pacote de recursos. Coloque um modelo novo no seu texture pack e a forma muda, sem mods e sem OptiFine: uma espada plana vira 3D, um bloco vira uma laje ou um degrau. O ',
      link('/textures', 'Texture Pack Maker'),
      ' tem um editor de modelos que faz isso no navegador. Ele transforma o sprite plano de um item em cubos 3D com um clique, deixa você mudar cada cubo e escreve os arquivos que a sua versão do jogo precisa. O Bedrock funciona de outro jeito, como você vai ver mais abaixo.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['No Texture Pack Maker, mostre o item na aba ', strong('Preview'), ' e toque em ', strong('Editar forma'), '.'],
      ['Escolha ', strong('Item 3D a partir do sprite'), ' e depois ajuste os cubos e o jeito como o item fica na mão.'],
      ['Exporte o pack. Ele leva o modelo em ', code('models/item/'), ' e, a partir do 1.21.4, uma definição de item em ', code('items/'), ' quando precisa.'],
    ],
  },
  howto: { name: 'Como fazer um item 3D em um texture pack de Minecraft', steps: MODEL_STEPS },
  sections: [
    {
      id: 'what',
      title: 'O que é um modelo do Minecraft',
      body: [
        p('O Java Edition 1.8 e mais novos desenha a maioria dos blocos e itens a partir de arquivos de modelo do pacote de recursos:'),
        ul([
          [code('assets/minecraft/models/block/'), ' guarda os modelos de bloco, como ', code('oak_slab.json'), '. Um arquivo de ', strong('estado de bloco'), ' em ', code('blockstates/'), ' diz qual modelo um bloco usa em cada estado: uma laje embaixo ou em cima, um tronco deitado.'],
          [code('assets/minecraft/models/item/'), ' guarda os modelos de item. A maioria dos itens usa um modelo plano (', code('item/generated'), '): o próprio jogo transforma o sprite de 16×16 em uma forma fina. Desde o 1.21.4, uma ', strong('definição de item'), ' em ', code('assets/minecraft/items/'), ' diz qual modelo um item mostra.'],
        ]),
        p('Um arquivo de modelo tem quatro partes principais:'),
        ul([
          [code('textures'), ': nomes para as texturas que o modelo usa, como ', code('"oak_planks": "minecraft:block/oak_planks"'), '. ', code('particle'), ' é a textura das partículas ao quebrar.'],
          [code('elements'), ': os cubos. Cada um vai de um canto (', code('from'), ') até o oposto (', code('to'), '), medido em pixels de um bloco de 16 × 16 × 16, e pode ir de -16 a 32 em cada eixo. Com ', code('rotation'), ' dá para girar um cubo.'],
          [code('faces'), ': para cada lado de um cubo (', code('down'), ', ', code('up'), ', ', code('north'), ', ', code('south'), ', ', code('west'), ', ', code('east'), '), a textura que ele mostra, a parte da textura (', code('uv'), ') e ', code('cullface'), ', que pula a face quando um bloco inteiro cobre aquele lado.'],
          [code('display'), ': como o modelo é girado, movido e redimensionado no inventário (', code('gui'), '), nas mãos, no chão, na moldura (', code('fixed'), ') e na cabeça.'],
        ]),
        p('Este é um modelo de um cubo só com forma de laje, organizado do jeito que o editor de modelos escreve. Um arquivo feito no editor traz a exibição de todos os lugares, não só a do inventário:'),
        pre(MODEL_BLOCK_EXAMPLE.trimEnd()),
        p(
          'Modelos feitos à mão costumam usar ',
          code('"parent"'),
          ' para pegar as texturas, os cubos ou a exibição de outro modelo. O editor de modelos escreve arquivos completos: tudo o que ele leu dos modelos pais vai copiado para dentro, então o seu arquivo não depende de nenhum outro.',
        ),
        callout('tip', 'As coordenadas são pixels', 'Um bloco tem 16 unidades em cada eixo, então 8 é meio bloco. O editor de modelos encaixa nessa grade, ou em ½ ou ¼ de pixel, e mostra os tamanhos como “16 = one block”.'),
      ],
    },
    {
      id: 'steps',
      title: 'Fazer um item 3D passo a passo',
      body: [steps(MODEL_STEPS), figure(SHOTS.modelEditShape), figure(SHOTS.modelSpriteStart), figure(SHOTS.model3dSword)],
    },
    {
      id: 'sprite',
      title: 'Como funciona o “3D item from sprite”',
      body: [
        p(
          'Um item plano é uma imagem só, o seu sprite, normalmente de 16×16 pixels. Esse ponto de partida pega cada pixel que não é transparente e monta com eles cubos de 1 pixel de espessura, centralizados como os itens planos do jogo (de 7,5 a 8,5 no eixo Z). Pixels seguidos em uma linha viram um cubo comprido, e linhas iguais uma embaixo da outra viram um retângulo, então a espada de diamante fica com 19 cubos em vez de um cubo por pixel. Faces que um pixel vizinho cobre por inteiro ficam de fora.',
        ),
        p('Cada face mostra os pixels correspondentes do sprite. Três pixels seguidos, nas colunas 5 a 7 da linha 3, formam este cubo:'),
        pre(MODEL_SPRITE_CUBE.trimEnd()),
        p(
          'A face da frente (',
          code('south'),
          ') mostra os pixels como são e a de trás (',
          code('north'),
          ') espelhados, como você vê um desenho por trás. Os cubos continuam usando a textura do próprio item (',
          code('#layer0'),
          '), então repintar o sprite muda as cores do item 3D. Pixels que você adiciona ou apaga só mudam a forma quando você escolhe ',
          strong('Item 3D a partir do sprite'),
          ' de novo. Itens com várias camadas, como poções ou armadura de couro, ganham cubos para cada camada, e o jogo continua colorindo esses cubos.',
        ),
        p('Depois, deixe com a sua cara:'),
        ul([
          'Deixe a lâmina mais grossa: selecione os cubos dela e mude a posição e o tamanho em Z, por exemplo de 7,5 e 1 para 7 e 2.',
          ['Adicione um cubo para a guarda ou uma gema com o botão ', strong('+'), ' (ou N) e dê outra textura às faces dele em ', uiPath('Faces', 'Change'), '.'],
          ['Gire um cubo em ', strong('Rotation'), '. Antes do Minecraft 1.21.6 um cubo só gira em um eixo, -45°, -22,5°, 0°, 22,5° ou 45°; o editor oferece o que a sua versão aceita.'],
          'Desfaça qualquer mudança com Ctrl+Z.',
        ]),
      ],
    },
    {
      id: 'display',
      title: 'Como ele fica na mão: Display',
      body: [
        p('A aba ', strong('Exibição'), ' mostra o modelo em seis lugares. Cada um tem uma rotação em graus, uma posição em pixels (até ±80) e um tamanho (1 é normal, 4 no máximo).'),
        table(
          ['No editor', 'Onde aparece', 'Nome no arquivo'],
          [
            ['Inventory', 'Inventário e barra de atalhos', code('gui')],
            ['First person', 'Na sua própria mão', [code('firstperson_righthand'), ' (a mão esquerda é o reflexo)']],
            ['Third person', 'Na mão de um jogador que você está vendo, ou na visão F5', code('thirdperson_righthand')],
            ['Ground', 'Jogado no chão', code('ground')],
            ['Item frame', 'Em uma moldura', code('fixed')],
            ['Head', 'Usado na cabeça', code('head')],
          ],
        ),
        p(
          strong('Item 3D a partir do sprite'),
          ' mantém a exibição do próprio item, então uma espada 3D fica na mão como a plana. ',
          strong('Game’s default'),
          ' volta um lugar para os valores do jogo, e ',
          strong('No change'),
          ' remove o ajuste. O Java 1.21.9 trouxe o lugar ',
          code('on_shelf'),
          ' para as prateleiras; o editor mantém o valor do modelo do jogo.',
        ),
        figure(SHOTS.modelDisplay),
      ],
    },
    {
      id: 'flat',
      title: 'Manter o ícone plano no inventário (1.21.4+)',
      body: [
        p(
          'Muitos packs 3D mantêm o ícone plano de sempre no inventário e mostram o modelo 3D só na mão. Desde o Java 1.21.4, uma definição de item pode escolher o modelo conforme onde o item aparece. Ative ',
          strong('Plano no inventário'),
          ' na aba ',
          strong('Modelo'),
          ' e o editor:',
        ),
        ul([
          ['salva a sua forma como um segundo modelo, ', code('models/item/diamond_sword_3d.json'), ', e deixa o ', code('diamond_sword.json'), ' plano como está;'],
          ['escreve ', code('items/diamond_sword.json'), ', que mostra o modelo plano no inventário (', code('gui'), '), no chão e nas molduras (', code('fixed'), '), e o 3D em todo o resto:'],
        ]),
        pre(MODEL_FLAT_DEFINITION.trimEnd()),
        p('As versões anteriores ao 1.21.4 não têm definições de item, então um item mostra o mesmo modelo em todo lugar e a opção não aparece.'),
        figure(SHOTS.modelFlatInventory),
      ],
    },
    {
      id: 'blocks',
      title: 'Mudar a forma de um bloco',
      body: [
        p(
          'Com blocos é igual. Mostre um bloco na aba Preview e toque em ',
          strong('Editar forma'),
          '. O editor abre o modelo que o bloco usa no estado que você está vendo, e o menu no topo lista os outros modelos dele, como a laje de cima e a dupla. Fique com o modelo do jogo ou comece por ',
          strong('Full cube'),
          ', ',
          strong('Slab'),
          ', ',
          strong('Cross (plant)'),
          ' ou ',
          strong('Empty'),
          ', e depois adicione, mova e redimensione cubos. Para transformar a pedra em um degrau, basta o ponto de partida Slab e mais um cubo:',
        ),
        figure(SHOTS.modelBlock),
        ul([
          [strong('Modelos compartilhados: '), 'alguns blocos usam o mesmo arquivo de modelo. Quando outro bloco usa o modelo que você edita, o editor avisa qual; ele muda também.'],
          [strong('Os itens ficam separados: '), 'um item que mostra um modelo de bloco, como uma laje na mão, ganha o próprio modelo de item quando você edita o item, então o bloco mantém a forma.'],
          [strong('Só a aparência muda: '), 'a hitbox, a colisão e a luz vêm do código do jogo. Um bloco de pedra com forma de degrau continua barrando você como um bloco inteiro, e os blocos ao lado continuam escondendo as faces que encostam nele, o que pode deixar buracos por onde dá para ver através.'],
          [strong('Blocos desenhados pelo código: '), 'baús, camas, placas, estandartes e outros blocos que o próprio jogo desenha não têm modelo de bloco, então não oferecem Edit shape. Itens desenhados pelo código, como o escudo, podem ganhar um modelo, que substitui essa aparência.'],
        ]),
        p(
          'A pedra e alguns outros blocos escolhem ao acaso entre dois modelos: a pedra e uma cópia espelhada, cada uma também girada. ',
          strong('Use for every random variant'),
          ' na aba Model coloca a sua forma em todos eles escrevendo o arquivo de estado do bloco. A entrada ',
          code('"y": 180'),
          ' mantém o giro ao acaso, e ',
          code('weight'),
          ' define com que frequência cada entrada é escolhida:',
        ),
        pre(MODEL_STONE_BLOCKSTATE.trimEnd()),
      ],
    },
    {
      id: 'files',
      title: 'Quais arquivos vão para o pack',
      body: [
        table(
          ['O que você muda', 'Arquivos no pack'],
          [
            ['Um item 3D', code(MODEL_FILES.sword.latest[0])],
            ['Um item 3D, plano no inventário (1.21.4+)', [code(MODEL_FILES.swordFlat.latest[0]), ' e ', code(MODEL_FILES.swordFlat.latest[1])]],
            ['A forma de um bloco', code(MODEL_FILES.slab.latest[0])],
            ['A forma de um bloco em cada variante aleatória', [code(MODEL_FILES.stoneEvery.latest[0]), ' e ', code(MODEL_FILES.stoneEvery.latest[1])]],
          ],
        ),
        p(
          'Todos os caminhos ficam dentro de ',
          code('assets/minecraft/'),
          '. Todas as versões do Java desde o 1.8 recebem os mesmos arquivos; só o plano no inventário precisa do 1.21.4 ou mais novo. O editor só adiciona uma definição de item ou um estado de bloco quando o jogo precisa, e os arquivos de modelo que já estão em um pack que você abre são mantidos e podem ser editados. Ao exportar, cada modelo é conferido para a sua versão do jogo, e você recebe um aviso sobre tudo o que não carregaria.',
        ),
        h3('O que mudou entre as versões'),
        table(
          ['Versão', 'O que mudou nos modelos'],
          [
            ['1.8', 'Os modelos de blocos e itens viraram arquivos JSON que os pacotes de recursos podem substituir. Os cubos giram em um eixo, -45°, -22,5°, 0°, 22,5° ou 45°.'],
            ['1.13', ['As pastas de texturas mudaram de ', code('blocks'), ' e ', code('items'), ' para ', code('block'), ' e ', code('item'), ', então os nomes de textura dos modelos mudaram também.']],
            ['1.15.2', [code('gui_light'), ' define se o ícone do inventário é iluminado de lado (blocos) ou de frente (itens).']],
            ['1.19.3', ['As texturas dos modelos precisam ficar em uma pasta que os atlas de texturas do jogo leem, como ', code('textures/block/'), ' ou ', code('textures/item/'), '.']],
            ['1.21.4', ['As definições de item em ', code('items/'), ' escolhem o modelo de um item, também conforme onde ele aparece.']],
            ['1.21.6', 'Os cubos podem girar em qualquer ângulo de -45° a 45°.'],
            ['1.21.9', ['Novo lugar de exibição ', code('on_shelf'), '.']],
            ['1.21.11', 'Os cubos podem girar em vários eixos ao mesmo tempo e em qualquer ângulo.'],
          ],
        ),
        p('O editor de modelos segue essas regras para a versão para a qual o seu pack foi feito.'),
      ],
    },
    {
      id: 'install',
      title: 'Instalar e testar',
      body: [
        steps([
          ['Toque em ', strong('Concluído'), ' para sair do editor de modelos e depois exporte o pack com ', strong('Exportar'), ' como ', code('.zip'), '.'],
          ['No Minecraft, abra ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', coloque o zip lá (sem descompactar) e mova o pack para ', strong('Selecionados'), ', acima de outros packs.'],
          'Segure o item, aperte F5 para a terceira pessoa, jogue o item no chão e coloque em uma moldura para conferir cada exibição.',
          'Depois de mudar o modelo, exporte de novo, substitua o zip e aperte F3 + T no jogo para recarregar os packs.',
        ]),
        p('Mais ajuda: ', link('/guides/install-resource-packs', 'Como instalar pacotes de recursos'), ' e ', link('/guides/texture-pack-not-working', 'Texture pack não funciona'), '.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition',
      body: [
        p('Os packs do Bedrock funcionam de outro jeito, e o editor de modelos só faz modelos do Java:'),
        ul([
          [strong('Blocos: '), 'um pacote de recursos do Bedrock não muda a forma dos blocos do jogo. Um bloco com forma própria é um bloco novo, adicionado por um complemento com um pacote de comportamento e um arquivo de geometria.'],
          [strong('Itens na mão: '), 'o Bedrock dá aos itens um modelo 3D na mão com attachables, arquivos de um pacote de recursos que usam geometria e animações do Bedrock. O Texture Pack Maker não cria esses arquivos; o ', ext('https://www.blockbench.net/', 'Blockbench'), ' cria.'],
          [strong('Um ponto de partida: '), 'no menu do editor de modelos, ', strong('Baixar como geometria do Bedrock'), ' salva o seu modelo como um arquivo ', code('.geo.json'), ' (formato 1.12.0, um osso, todos os cubos) para importar no Blockbench ou em um complemento. A geometria do Bedrock usa uma textura só, então cada face mantém o seu lugar na própria textura.'],
        ]),
        p('Em um pack do Bedrock, ', strong('Editar forma'), ' explica isso em vez de abrir o editor. Pintar texturas funciona como sempre.'),
      ],
    },
    {
      id: 'problems',
      title: 'Problemas comuns',
      body: [
        ul([
          [strong('Faces roxas e pretas: '), 'uma face usa uma textura que o jogo não encontra: um nome (', code('#…'), ') que não está em ', code('textures'), ', um arquivo que não está nem no jogo nem no pack ou, desde o 1.19.3, uma textura fora das pastas do atlas. A aba Model lista esses problemas com o cubo em que estão.'],
          [strong('Um cubo roxo e preto no lugar do modelo: '), 'o arquivo não carregou. As causas comuns são JSON quebrado, um cubo fora de -16 a 32 ou uma rotação que a versão não permite. O log do jogo diz qual é o arquivo.'],
          [strong('O modelo não aparece: '), 'confira se o pack está selecionado e acima de outros packs, se o arquivo tem exatamente o nome e a pasta do modelo que substitui e, desde o 1.21.4, se um modelo novo (como uma cópia ', code('_3d'), ') tem uma definição de item apontando para ele.'],
          [strong('Bom na mão, estranho no inventário: '), ['ajuste a exibição Inventory, teste a outra luz do inventário (de lado ou de frente) ou ative ', strong('Plano no inventário'), '.']],
          [strong('Cubos demais: '), 'cada cubo adiciona faces para desenhar. Para um item na mão isso quase não pesa, mas um bloco colocado milhares de vezes deve ficar simples. Fique com os cubos juntados pelo 3D item from sprite em vez de separá-los.'],
          [strong('Um ângulo não é permitido: '), 'antes do 1.21.6 um cubo gira em passos de 22,5° até 45°, em um eixo. Para um quarto de volta, troque o tamanho do cubo em dois eixos; outras formas, monte com mais cubos.'],
        ]),
        p('Mais soluções para packs em geral: ', link('/guides/texture-pack-not-working', 'Texture pack não funciona? Soluções'), '.'),
      ],
    },
  ],
  faq: [
    {
      id: 'mods',
      q: 'Preciso do OptiFine ou de um mod para itens 3D?',
      a: [p('Não. Os pacotes de recursos do Java podem substituir modelos de blocos e itens desde o 1.8, então um pack com arquivos de modelo funciona no jogo normal. Ele muda todos os itens daquele tipo.')],
    },
    {
      id: 'renamed',
      q: 'Dá para deixar 3D só um item renomeado?',
      a: [
        p(
          'Sim. Uma simples troca de modelo muda todos os itens de um tipo, mas uma textura por nome pode ter uma forma 3D própria: no Java 1.21.5 e mais novos a definição de item escolhe esse modelo pelo nome do item, e versões mais antigas recebem arquivos CIT do OptiFine. Desde o 1.21.4, as definições de item também podem escolher um modelo por ',
          code('custom_model_data'),
          ' ou pelo componente ',
          code('item_model'),
          ', que servidores e criadores de mapas definem com comandos. ',
          link('/guides/rename-items-texture-pack', 'Como funciona renomear itens'),
          '.',
        ),
      ],
    },
    {
      id: 'bedrock',
      q: 'Posso fazer itens 3D no Bedrock?',
      a: [p('Sim, com attachables em um pacote de recursos do Bedrock, feitos em uma ferramenta como o Blockbench. Este editor de modelos faz modelos do Java, mas pode baixar um modelo como geometria do Bedrock para começar. Os pacotes de recursos do Bedrock não mudam a forma dos blocos do jogo.')],
    },
    {
      id: 'blockbench',
      q: 'Posso usar modelos feitos no Blockbench?',
      a: [p('Sim. Modelos de bloco e de item do Java exportados do Blockbench são arquivos de modelo comuns. Coloque no seu pack com o nome do modelo que substituem e abra o pack com ', strong('Abrir um pack'), ': os arquivos são mantidos, e o editor de modelos consegue abrir e mudar esses modelos.')],
    },
    {
      id: 'undo',
      q: 'Como volto para a forma original?',
      a: [p('No menu do editor de modelos, escolha ', strong('Put back the original model'), '. Os seus arquivos daquele modelo saem do pack e o jogo volta a usar o próprio modelo.')],
    },
    {
      id: 'phone',
      q: 'Dá para fazer itens 3D no celular?',
      a: [p('Sim. No celular a vista 3D fica acima dos painéis e você trabalha com toque. O pack continua sendo do Java, então você joga com ele em um computador.')],
    },
  ],
  ctaLabel: 'Abrir o Texture Pack Maker',
};

// ---------------------------------------------------------------- PvP pack

const PVP_STEPS: Child[] = [
  ['Abra o ', link('/textures', 'Texture Pack Maker'), ', dê um nome ao pack e escolha ', strong('Pack de PvP / FPS'), '. Ligue ', strong('Também um pack de FPS'), ' se quiser texturas 8× e sem animações.'],
  ['Escolha Java ou Bedrock e a versão que você joga, por exemplo Java 1.8.9 para servidores de PvP da 1.8, e clique em ', strong('Criar pack de PvP'), '.'],
  ['O editor carrega as texturas dessa versão e liga o preset de PvP: fogo baixo, vidro transparente, sem borda de abóbora, uma mira mais limpa, espadas menores e um escudo mais baixo, quando a versão tiver.'],
  ['Na aba ', strong('PvP'), ', mude o que quiser: a altura do fogo, o desenho da mira, o tamanho da espada, a altura do escudo. Toda mudança pode ser desfeita pela mensagem dela.'],
  'Opcional: pinte o que mais quiser, como cores de lã mais claras ou uma textura de espada mais curta.',
  ['Clique em ', strong('Exportar'), ', coloque o pack no Minecraft e selecione-o acima dos seus outros packs.'],
];

const pvpLabel = (l: string) => l;

const pvpPack: GuideText = {
  image: SHOTS.pvpTweaks,
  intro: [
    p(
      'Um texture pack de PvP muda o que atrapalha numa luta: o fogo que cobre metade da tela quando você queima, o vidro que não deixa ver nada, a visão escura da abóbora, uma mira grande e uma espada que esconde o jogador que você acerta. Packs de FPS vão além e deixam as texturas menores e paradas, para computadores mais fracos darem conta. Tudo isso são arquivos normais de um pacote de recursos, sem mods. O ',
      link('/textures', 'Texture Pack Maker'),
      ' faz isso no navegador com um interruptor para cada coisa, do Java 1.8.9 (a versão em que muitos servidores de PvP se baseiam) até o ',
      LATEST,
      ', e em parte para o Bedrock.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['No Texture Pack Maker, escolha ', strong('Pack de PvP / FPS'), ' e a versão do Minecraft que você joga, depois ', strong('Criar pack de PvP'), '.'],
      ['Na aba ', strong('PvP'), ', escolha a altura do fogo, a mira, o tamanho da espada e as opções de FPS que quiser.'],
      ['Exporte o pack e selecione-o no Minecraft acima dos seus outros packs.'],
    ],
  },
  howto: { name: 'Como fazer um texture pack de PvP com o Texture Pack Maker', steps: PVP_STEPS },
  sections: [
    {
      id: 'what',
      title: 'O que um pack de PvP muda',
      body: [
        p('A maioria dos packs de PvP e de FPS, de packs de Bedwars a packs de “FPS boost”, mistura as mesmas poucas mudanças. Cada uma é um interruptor na aba PvP do editor:'),
        table(
          ['Mudança', 'O que faz', 'Java', 'Bedrock'],
          [
            ['Fogo baixo', 'As chamas na sua tela ficam mais baixas quando você queima.', 'Todas as versões', 'Não'],
            ['Vidro transparente', 'Vidro, vidro tingido e painéis ficam transparentes por dentro e mantêm a borda.', 'Todas as versões', 'Sim'],
            ['Sem borda de abóbora', 'Usar uma abóbora esculpida não escurece mais a tela.', 'Todas as versões', 'Sim'],
            ['Mira personalizada', 'Uma mira menor: ponto, cruz pequena, cruz com espaço, círculo ou em X, ou uma desenhada por você.', 'Todas as versões', 'Sim'],
            ['Espadas menores', 'As espadas, ou todas as armas, ficam menores e mais baixas em primeira pessoa.', '1.8 ou mais recente', 'Não'],
            ['Escudo mais baixo', 'O escudo fica mais baixo em primeira pessoa, também ao bloquear.', '1.9 ou mais recente', 'Não'],
            ['Texturas 8×', 'Blocos (e itens) com 8 × 8 pixels.', 'Todas as versões', 'Sim'],
            ['Sem animações', 'Água, lava, fogo e portais ficam parados.', 'Todas as versões', 'Não'],
          ],
        ),
        p('Cada interruptor grava arquivos normais do pack, então você ainda pode pintar por cima. Ao desligar um, os arquivos que ele mudou voltam, menos os que você pintou ou editou depois. A tabela no final traz os arquivos exatos de cada versão.'),
      ],
    },
    {
      id: 'steps',
      title: 'Um pack de PvP passo a passo',
      body: [steps(PVP_STEPS), figure(SHOTS.pvpStart), figure(SHOTS.pvpTweaks)],
    },
    {
      id: 'fire',
      title: 'Fogo baixo',
      body: [
        p(
          'O Java desenha o fogo da tela com uma única textura: ',
          code('textures/block/fire_1.png'),
          ' (',
          code('textures/blocks/fire_layer_1.png'),
          ' antes da 1.13). Ela é uma tira animada de 32 quadros, e o fogo baixo desce as chamas de cada quadro em 5, 8 ou 11 pixels de 16 (',
          strong('Baixo'),
          ', ',
          strong('Mais baixo'),
          ', ',
          strong('O mais baixo'),
          '), para a parte de cima da tela ficar livre. A animação continua.',
        ),
        p(
          'Os blocos de fogo usam a mesma textura, então um pack de fogo baixo simples também deixa o fogo do mundo cortado. Com ',
          strong('Deixar os blocos de fogo como estão'),
          ' (Java 1.8 ou mais recente), o pack ganha uma cópia da textura original, ',
          code('fire_1_world.png'),
          ', e os modelos dos blocos de fogo passam a usá-la. Jogadores e mobs pegando fogo continuam com as chamas baixas.',
        ),
      ],
    },
    {
      id: 'glass',
      title: 'Vidro transparente e sem borda de abóbora',
      body: [
        p(
          'O vidro transparente mantém o anel de pixels de fora, um pixel em 16× e dois em 32×, e deixa tudo lá dentro transparente. Isso vale para ',
          code('glass.png'),
          ' e para as 16 texturas de vidro tingido (',
          code('red_stained_glass.png'),
          ' etc.; antes da 1.13 ',
          code('glass_red.png'),
          ', com ',
          code('glass_silver.png'),
          ' para o cinza-claro). Os painéis de vidro usam as mesmas texturas, então também ficam transparentes. Escolha ',
          strong('Tom suave'),
          ' para o vidro tingido manter uma cor fraca e os times continuarem diferentes.',
        ),
        p('Sem borda de abóbora troca ', code('textures/misc/pumpkinblur.png'), ', a imagem que o jogo põe sobre a sua visão enquanto você usa uma abóbora esculpida, por uma totalmente transparente do mesmo tamanho. No Bedrock o arquivo também é ', code('textures/misc/pumpkinblur.png'), '.'),
      ],
    },
    {
      id: 'crosshair',
      title: 'Mira personalizada',
      body: [
        p('Onde fica a mira depende da versão:'),
        ul([
          [strong('Java 1.20.1 e anteriores, e Bedrock: '), 'o quadrado de 16 × 16 no canto superior esquerdo de ', code('textures/gui/icons.png'), ', uma folha que também tem os corações, a fome e a armadura. Só esse quadrado muda.'],
          [strong('Java 1.20.2 e mais recentes: '), 'um arquivo próprio de 15 × 15, ', code('textures/gui/sprites/hud/crosshair.png'), '.'],
        ]),
        p(
          'Escolha um dos cinco desenhos, feitos para o editor, ou clique em ',
          strong('Desenhar a sua'),
          ': o editor abre a textura da mira e, numa folha, já seleciona o quadrado da mira. O Java desenha a mira invertida sobre o que está atrás, então pinte de branco ou cinza; outras cores saem mudadas. O jogo centraliza o pixel do meio, (7, 7).',
        ),
        figure(SHOTS.pvpCrosshair),
      ],
    },
    {
      id: 'swords',
      title: 'Espadas menores e um escudo mais baixo',
      body: [
        p(
          'Como um item fica na sua mão vem da parte ',
          code('display'),
          ' do arquivo de modelo dele: uma rotação, uma posição e um tamanho para cada lugar onde ele aparece. Espadas menores muda só a primeira pessoa, para 80, 65 ou 50 % do tamanho e um pouco mais baixo, para o cabo ficar perto da mão. Os outros jogadores, a terceira pessoa e o inventário continuam mostrando a espada normal. ',
          strong('Todas as armas'),
          ' faz o mesmo com machados, a maça e as lanças, quando a sua versão tiver.',
        ),
        p('O Java 1.8 tem uma entrada só, ', code('firstperson'), ', no arquivo de cada espada. Esta é a espada de diamante com ', strong('Menor'), ':'),
        pre(PVP_SWORD_189.trimEnd()),
        p(
          'Desde a 1.9 há duas entradas, ',
          code('firstperson_righthand'),
          ' e ',
          code('firstperson_lefthand'),
          ', e as espadas pegam as duas de ',
          code('item/handheld'),
          '. O arquivo mantém o modelo pai, então a espada continua sendo um item plano, e ganha as duas entradas:',
        ),
        pre(PVP_SWORD_LATEST.trimEnd()),
        p(
          'Escudo mais baixo desce o escudo 3 ou 6 pixels em ',
          code('models/item/shield.json'),
          ' e ',
          code('shield_blocking.json'),
          ' (Java 1.9 ou mais recente; desde a 1.21.4 o jogo ainda lê desses arquivos como o escudo é segurado). Se você fez o seu próprio modelo de espada ou escudo no ',
          link('/guides/make-3d-items-texture-pack', 'editor de modelos'),
          ', só as entradas de primeira pessoa dele mudam e a sua forma continua.',
        ),
      ],
    },
    {
      id: 'fps',
      title: 'Mais FPS: texturas 8× e sem animações',
      body: [
        p(
          strong('Texturas 8×'),
          ' reduz as texturas de blocos, e se quiser as de itens, para 8 × 8 pixels ao exportar. Folhas, vidro e plantas mantêm as bordas nítidas. ',
          strong('Sem animações'),
          ' mantém só o primeiro quadro das texturas animadas e tira a animação do arquivo ',
          code('.mcmeta'),
          ', então o jogo para de atualizá-las a cada tick (Java; bússolas e relógios continuam funcionando). As duas são camadas de efeito, que também aparecem na aba Efeitos, então as suas próprias texturas não mudam.',
        ),
        callout(
          'info',
          'Quanto mais rápido?',
          'Texturas menores e paradas usam menos memória de vídeo e menos trabalho por quadro, o que ajuda mais em computadores antigos e gráficos integrados. Os maiores ganhos de FPS vêm da distância de renderização, das partículas e de mods como Sodium ou OptiFine, que um texture pack não consegue mudar.',
        ),
      ],
    },
    {
      id: 'files',
      title: 'Quais arquivos vão no pack',
      body: [
        table(
          ['', ...PVP_EXAMPLE_FILES.map((e) => pvpLabel(e.label))],
          [
            ['Fogo baixo', ...PVP_EXAMPLE_FILES.map((e) => (e.files.lowFire ? code(e.files.lowFire) : '—'))],
            ['Vidro transparente', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.glass))],
            ['Sem borda de abóbora', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.pumpkin))],
            ['Mira', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.crosshair))],
            ['Espadas menores', ...PVP_EXAMPLE_FILES.map((e) => (e.files.sword ? code(e.files.sword) : '—'))],
            ['Escudo mais baixo', ...PVP_EXAMPLE_FILES.map((e) => (e.files.shield ? code(e.files.shield) : '—'))],
          ],
        ),
        p('O vidro representa todas as texturas de vidro ao lado dele, e a espada todas as espadas. O editor descobre os caminhos para a versão do seu pack, então você não precisa.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition',
      body: [
        p('Vidro transparente, sem borda de abóbora, a mira e as texturas 8× funcionam num pack do Bedrock. Os outros ficam desligados lá, com o motivo:'),
        ul([
          [strong('Fogo baixo: '), 'o Bedrock desenha o fogo da sua tela do jeito dele, e um texture pack não consegue abaixá-lo de forma confiável.'],
          [strong('Espadas e escudo: '), 'o Bedrock posiciona os itens na mão com arquivos attachable, como os add-ons, e o editor não os cria.'],
          [strong('Sem animações: '), 'o Bedrock anima as texturas com uma lista de quadros em ', code('flipbook_textures.json'), ' que um pack não consegue tirar.'],
        ]),
        figure(SHOTS.pvpBedrock),
      ],
    },
    {
      id: 'install',
      title: 'Instalar e testar',
      body: [
        steps([
          ['Clique em ', strong('Exportar'), ' e baixe o ', code('.zip'), ' (Java) ou o ', code('.mcpack'), ' (Bedrock).'],
          ['Java: abra ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', coloque o zip lá e mova o pack para o topo de ', strong('Selecionados'), '. Bedrock: abra o .mcpack e ative o pack em ', uiPath('Opções', 'Recursos globais'), '.'],
          'Pegue fogo, olhe através do vidro, use uma abóbora e segure uma espada e um escudo para conferir cada mudança.',
        ]),
        p(
          'Não ficou como esperado? Outro pack acima do seu pode trocar os mesmos arquivos. Mais ajuda: ',
          link('/guides/install-resource-packs', 'Como instalar pacotes de recursos'),
          ' e ',
          link('/guides/texture-pack-not-working', 'Texture pack não funciona'),
          '.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'allowed',
      q: 'Texture packs de PvP são permitidos nos servidores?',
      a: [p('Um texture pack só muda a aparência do jogo, e estas mudanças (fogo mais baixo, vidro transparente, uma espada menor) são do tipo que a maioria dos servidores permite. Packs que mostram o que você não veria de outro jeito, como minérios através da pedra, costumam ser proibidos. Cada servidor tem as suas regras, então confira.')],
    },
    {
      id: 'fps',
      q: 'Um pack de FPS dá mesmo mais FPS?',
      a: [p('Um pouco, principalmente em computadores mais fracos: texturas 8× usam menos memória de vídeo e texturas paradas poupam trabalho a cada tick. Num PC rápido a diferença é pequena. Distância de renderização, partículas e mods como Sodium ou OptiFine contam muito mais.')],
    },
    {
      id: 'version',
      q: 'Para qual versão faço o meu pack de PvP?',
      a: [p('Para a versão que você joga. Muitos servidores de PvP rodam na 1.8.9, e um pack da 1.8.9 tem nomes de arquivo diferentes dos de um pack atual. Para usar um pack em várias versões, defina um intervalo na aba ', strong('Pack'), ': o jogo o mostra como compatível, mas os arquivos só funcionam onde os nomes batem.')],
    },
    {
      id: 'short',
      q: 'Posso fazer uma espada curta em vez de pequena?',
      a: [p('Sim: pinte uma lâmina mais curta na textura da espada, como muitos packs da 1.8.9 fazem. Isso muda a espada em todo lugar, também no inventário e nas mãos de outros jogadores. Espadas menores muda só o tamanho que ela parece ter na sua própria mão. Dá para fazer os dois.')],
    },
    {
      id: 'crosshair',
      q: 'Por que a minha mira colorida sai com outra cor?',
      a: [p('O Java desenha a mira invertida sobre o que está atrás: uma mira branca aparece escura contra o céu claro e clara contra o chão escuro. As cores se misturam com o fundo do mesmo jeito. Use branco ou cinza.')],
    },
    {
      id: 'mods',
      q: 'Um texture pack pode adicionar zoom, contador de FPS ou tirar a névoa?',
      a: [p('Não. Zoom, contadores de FPS e de teclas, correr sempre, tirar a névoa e desfoque de movimento precisam de um mod (OptiFine, Sodium e outros), de um cliente de PvP ou das configurações do próprio jogo. Um pack só muda texturas, modelos, sons e arquivos parecidos.')],
    },
  ],
  ctaLabel: 'Fazer um pack de PvP',
};

const PBR_STEPS: Child[] = [
  ['Abra o ', link('/textures', 'Texture Pack Maker'), ' e crie um pack para Java ou Bedrock, ou abra um que você já tem.'],
  'Escolha uma textura de bloco ou de item, por exemplo o minério de diamante, e abra a aba Material, ao lado de Prévia.',
  ['Escolha um material rápido como ', strong('Metal'), ', ', strong('Vidro'), ' ou ', strong('Pontos luminosos'), '. O bloco 3D iluminado mostra o material sob um sol que se move.'],
  ['Ajuste ', strong('Brilho'), ', ', strong('Metal'), ', ', strong('Luz própria'), ' e ', strong('Luz através'), ' para a textura inteira, ou adicione uma parte (pixels coloridos, claros ou escuros, algumas cores ou uma área que você seleciona) com valores próprios.'],
  ['Ligue ', strong('Relevo a partir das cores'), ' e escolha a força; depois use ', strong('Usar em texturas parecidas'), ' para dar o mesmo material a todos os minérios, tábuas ou troncos.'],
  ['Clique em ', strong('Exportar'), '. O Java recebe ', code('_n.png'), ' e ', code('_s.png'), ' ao lado de cada textura; o Bedrock, conjuntos de texturas e a capacidade ', code('pbr'), '.'],
];

const pbrPack: GuideText = {
  intro: [
    p(
      'Um texture pack PBR dá aos blocos mais do que cores: quanto eles brilham, que partes são de metal, quais emitem luz e quanto relevo eles mostram na luz. Os Visuais Vibrantes do Minecraft Bedrock leem esses mapas de conjuntos de texturas, e no Java os shaders PBR para Iris e OptiFine os leem no formato labPBR. O ',
      link('/textures', 'Texture Pack Maker'),
      ' cria os dois no seu navegador a partir das suas texturas, com materiais rápidos como metal, vidro e pontos luminosos de minério.',
    ),
  ],
  quick: {
    title: 'Resumindo',
    items: [
      ['Abra uma textura e a aba ', strong('Material'), '.'],
      ['Escolha um material rápido e ajuste o brilho, o metal, a luz própria e o relevo no bloco 3D iluminado.'],
      ['Exporte: o editor grava os arquivos certos para a sua edição ao lado das texturas.'],
    ],
  },
  howto: { name: 'Como fazer um texture pack PBR com o Texture Pack Maker', steps: PBR_STEPS },
  sections: [
    {
      id: 'maps',
      title: 'O que os mapas fazem',
      body: [
        p('Cada pixel de uma textura ganha alguns números a mais. A aba Material os chama pelo que você vê; a tabela mostra onde cada um vai nos arquivos:'),
        table(
          ['No editor', 'O que faz', 'Java (labPBR)', 'Bedrock (conjunto de texturas)'],
          [
            ['Brilho', 'Superfícies lisas mostram reflexos nítidos; as ásperas ficam foscas.', [code('_s'), ' vermelho: lisura'], ['MER azul: aspereza']],
            ['Metal', 'Metal reflete o céu na própria cor, como ferro ou ouro.', [code('_s'), ' verde: 230–255'], ['MER vermelho: metalicidade']],
            ['Luz própria', 'Emite luz, até de noite, como a pedra luminosa ou as gemas dos minérios.', [code('_s'), ' alfa: 0–254'], ['MER verde: emissão']],
            ['Luz através', 'A luz passa pelas partes finas, como nas folhas.', [code('_s'), ' azul: 65–255'], ['MERS alfa (só Visuais Vibrantes)']],
            ['Relevo', 'A luz e a sombra mostram saliências e buracos numa face plana.', [code('_n'), ' vermelho e verde, altura no alfa'], ['Um mapa de normais']],
          ],
        ),
        p('Sem material, uma textura fica como sempre. No Java a textura de cor fica onde está e os mapas vão ao lado dela.'),
      ],
    },
    {
      id: 'steps',
      title: 'Passo a passo',
      body: [steps(PBR_STEPS)],
    },
    {
      id: 'parts',
      title: 'Pontos luminosos de minério e outras partes',
      body: [
        p(
          'Uma parte dá valores próprios a alguns pixels. ',
          strong('Pixels coloridos'),
          ' encontra as gemas de um minério na pedra cinza, ',
          strong('Pixels claros'),
          ' a luz de uma lâmpada, ',
          strong('Pixels de algumas cores'),
          ' exatamente as cores em que você clica, e ',
          strong('Uma área que você seleciona'),
          ' um retângulo feito com a ferramenta de seleção. Uma imagem pequena mostra quais pixels cada parte cobre.',
        ),
        p(
          strong('Usar em texturas parecidas'),
          ' copia o material para os outros lados do mesmo bloco e para cada textura cujo nome termina ou começa com a mesma palavra: todas as texturas ',
          code('*_ore'),
          ', todas as ',
          code('oak_*'),
          ' e assim por diante. Cada uma mantém as próprias cores, então as partes e o relevo seguem os pixels dela.',
        ),
      ],
    },
    {
      id: 'java',
      title: 'Java: mapas labPBR para shaders',
      body: [
        p(
          'O Java não tem PBR próprio: quem desenha é um shader pack no Iris ou no OptiFine. O editor grava os dois mapas labPBR ao lado de cada textura, por exemplo ',
          code('assets/minecraft/textures/block/stone_n.png'),
          ' e ',
          code('stone_s.png'),
          ' (',
          code('textures/blocks/'),
          ' antes da 1.13), no tamanho com que a textura é exportada. A lisura é perceptual (1 menos a aspereza), o que não é metal recebe um F0 de cerca de 4 %, e um pixel sem luz própria tem alfa 255, para que imagens sem alfa nunca brilhem.',
        ),
        p(
          'Ligue um shader que leia mapas labPBR; nas configurações dele isso costuma se chamar labPBR ou suporte a pacotes de recursos, e o shader decide a força dos reflexos e da luz. Os shaders do ',
          link('/shaders', 'criador de shaders'),
          ' deste site ainda não usam esses mapas.',
        ),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock: conjuntos de texturas para os Visuais Vibrantes',
      body: [
        p('O Bedrock lê um conjunto de texturas ao lado da textura de cor. Pontos luminosos e relevo são imagens:'),
        pre(PBR_TEXTURE_SET.trimEnd()),
        p('Um valor só para a textura inteira não precisa de imagem:'),
        pre(PBR_UNIFORM_SET.trimEnd()),
        p(
          'A luz através é o quarto canal de ',
          code('metalness_emissive_roughness_subsurface'),
          ' (formato 1.21.30, só Visuais Vibrantes) e é gravada como TGA para que o alfa fique como está. Um conjunto de texturas só pode citar imagens do mesmo pack, então o editor também põe a textura de cor, mesmo que você não a tenha pintado. O pack declara a capacidade ',
          code('pbr'),
          ', sem a qual os Visuais Vibrantes ficam desligados:',
        ),
        pre(PBR_MANIFEST.trimEnd()),
        p(
          'O jogo tem conjuntos de texturas próprios para a maioria dos blocos. Com os Visuais Vibrantes, um conjunto do jogo mostraria a textura de cor dele em vez da sua, então cada textura que você muda sem material recebe uma cópia do conjunto do jogo no seu pack. ',
          link('/guides/bedrock-vibrant-visuals-settings', 'As configurações dos Visuais Vibrantes explicadas'),
          '.',
        ),
      ],
    },
    {
      id: 'open',
      title: 'Abrir um pack com mapas PBR',
      body: [p('Abra um pack de Java com mapas labPBR ou um de Bedrock com conjuntos de texturas, e os mapas aparecem na aba Material das texturas deles. Eles são exportados exatamente como estavam até você mudar aquele material.')],
    },
  ],
  faq: [
    {
      id: 'rtx',
      q: 'Preciso de uma placa de vídeo RTX?',
      a: [p('Não. Os Visuais Vibrantes rodam em muitos PCs, consoles e celulares mais novos, e os shaders labPBR rodam na maioria das placas de vídeo que aguentam shaders. O modo de traçado de raios, mais antigo, do Bedrock lê os mesmos conjuntos de texturas, exceto os materiais que deixam a luz passar: esses usam uma camada que só os Visuais Vibrantes leem.')],
    },
    {
      id: 'same',
      q: 'Por que meu pack fica igual no jogo?',
      a: [p('Bedrock: coloque o modo gráfico em Visuais Vibrantes e deixe o pack no topo dos recursos globais. Java: ligue um shader com suporte a labPBR e confira a configuração de materiais ou de pacotes de recursos dele. Sem um dos dois, o Minecraft só mostra as cores.')],
    },
    {
      id: 'items',
      q: 'Os materiais funcionam em itens e mobs?',
      a: [p('Sim, nos Visuais Vibrantes e na maioria dos shaders labPBR. O editor sempre grava mapas de normais, nunca mapas de altura, porque os Visuais Vibrantes não conseguem usar mapas de altura em itens.')],
    },
    {
      id: 'metal',
      q: 'Por que o metal deve ser 0 ou 100?',
      a: [p('Um material é de metal ou não, e tanto o labPBR quanto os Visuais Vibrantes tratam cada pixel como uma coisa ou outra. Valores no meio ficam cinzentos e sem graça. Para uma pedra brilhante, aumente o Brilho e deixe o Metal em 0.')],
    },
  ],
  ctaLabel: 'Abrir o Texture Pack Maker',
};

const NAMES_STEPS: Child[] = [
  ['Abra o ', link('/textures', 'Texture Pack Maker'), ' e crie um pacote do Java, ou abra um que você já tem.'],
  ['Abra a textura de um item, por exemplo a espada de diamante, e escolha ', strong('Texturas por nome'), ' no menu dela (⋮), ou ', strong('Nomes'), ' embaixo da prévia 3D.'],
  ['Digite o nome, por exemplo ', strong('Excalibur'), '. Adicione mais nomes se eles devem usar a mesma textura.'],
  ['Clique em ', strong('Criar e pintar'), '. A nova textura começa como uma cópia da do item, então pinte por cima. ', strong('Forma 3D'), ' dá a ela um modelo próprio também.'],
  ['Clique em ', strong('Exportar'), ', instale o pacote, renomeie o item numa bigorna exatamente com esse nome e segure-o.'],
];

const renameItems: GuideText = {
  intro: [
    p(
      'No Minecraft você pode renomear qualquer item numa bigorna. Um pacote de recursos pode dar a um item renomeado uma textura própria: uma espada de diamante chamada “Excalibur” pode brilhar dourada enquanto todas as outras espadas de diamante continuam iguais. O Java 1.21.5 e mais novos fazem isso sem mods; versões anteriores precisam do OptiFine ou do mod CIT Resewn. O ',
      link('/textures', 'Texture Pack Maker'),
      ' escreve os arquivos certos para a sua versão.',
    ),
  ],
  quick: {
    title: 'A versão curta',
    items: [
      ['Abra a textura de um item e escolha ', strong('Texturas por nome'), '.'],
      ['Digite o nome e pinte a nova textura.'],
      ['Exporte e renomeie o item numa bigorna exatamente com esse nome.'],
    ],
  },
  howto: { name: 'Como dar a um item renomeado uma textura própria com o Texture Pack Maker', steps: NAMES_STEPS },
  sections: [
    {
      id: 'steps',
      title: 'Passo a passo',
      body: [steps(NAMES_STEPS)],
    },
    {
      id: 'names',
      title: 'Quando um nome vale',
      body: [
        ul([
          ['O nome precisa ser exatamente igual, maiúsculas também: ', strong('Excalibur'), ' e ', strong('excalibur'), ' são nomes diferentes. Adicione os dois se quiser que ambos funcionem.'],
          'Vários nomes podem usar a mesma textura, e um item pode ter muitas texturas por nome.',
          'A bigorna aceita nomes de até 50 caracteres, sem códigos de cor. Um nome colorido ou em negrito com comandos não vale como um nome simples.',
          'O item muda na mão, no inventário, no chão e nas molduras. Um bloco colocado a partir de um item renomeado fica como sempre.',
        ]),
      ],
    },
    {
      id: 'compare',
      title: 'Vanilla ou CIT do OptiFine: qual funciona',
      body: [
        p('Os dois dão a um item renomeado uma textura própria. Qual funciona depende da versão do jogo e dos mods dos seus jogadores:'),
        table(
          ['', 'Definição de item vanilla', 'CIT do OptiFine'],
          [
            ['Versões do Java', `1.21.5 e mais novas, incluindo a ${LATEST}`, 'Qualquer versão em que o OptiFine ou o CIT Resewn rode'],
            ['O que os jogadores precisam', 'Só o pacote', 'O pacote e o OptiFine ou o CIT Resewn'],
            ['Arquivo no pacote', code('items/<item>.json'), code('optifine/cit/…/<name>.properties')],
            ['Como os nomes batem', 'Exatamente, maiúsculas também', 'Exatamente, ou com um padrão ou regex'],
            ['Bedrock', 'Não', 'Não'],
          ],
        ),
        p('Para um pacote que funcione em tudo, dê a ele uma faixa de versões de antes da 1.21.5 até a mais nova: o editor escreve os dois tipos de arquivo, e cada jogo lê o que entende.'),
      ],
    },
    {
      id: 'vanilla',
      title: 'Java 1.21.5 e mais novos: sem mods',
      body: [
        p(
          'Desde a 1.21.5, uma definição de item (',
          code('assets/minecraft/items/<item>.json'),
          ') pode escolher um modelo pelo nome do item com um ',
          code('minecraft:select'),
          ' na propriedade ',
          code('minecraft:component'),
          ' e no componente ',
          code('minecraft:custom_name'),
          '. Qualquer outro nome mostra o modelo normal do item:',
        ),
        pre(NAMES_DEFINITION.trimEnd()),
        p('O modelo do nome é o próprio modelo do item com a nova imagem, então a espada continua sendo segurada como espada:'),
        pre(NAMES_MODEL.trimEnd()),
        p(
          'Se o pacote já muda essa definição de item, por exemplo com um modelo 3D feito no editor de modelos, os nomes vêm na frente. O Java 1.21.4 também tem definições de item, mas ainda não lê o nome de um item, então recebe os arquivos do OptiFine abaixo. ',
          link('/guides/make-3d-items-texture-pack', 'Como funcionam as definições de item e os itens 3D'),
          '.',
        ),
      ],
    },
    {
      id: 'commands',
      title: 'Itens de comandos e servidores: item_model e custom_model_data',
      body: [
        p(
          'A bigorna só muda o nome de um item. Servidores, mapas e pacotes de dados podem dar a um item um visual próprio com um componente, e o pacote de recursos fornece o modelo. Desde o Java 1.21.4, o componente ',
          code('minecraft:item_model'),
          ' indica qual definição de item usar, em qualquer namespace:',
        ),
        pre(NAMES_ITEM_MODEL_GIVE),
        p(
          'Essa espada lê ',
          code('assets/mypack/items/excalibur.json'),
          ' em vez da definição da espada de diamante, seja qual for o nome dela, e todas as outras espadas de diamante continuam iguais. O modelo vai em ',
          code('assets/mypack/models/item/excalibur.json'),
          ' e a imagem em ',
          code('assets/mypack/textures/item/excalibur.png'),
          ':',
        ),
        pre(NAMES_ITEM_MODEL.trimEnd()),
        p(
          'O outro componente é ',
          code('minecraft:custom_model_data'),
          '. Desde o 1.21.4 ele guarda listas de números, flags, textos e cores, e uma definição de item escolhe um modelo com um ',
          code('minecraft:select'),
          ' (textos), um ',
          code('minecraft:condition'),
          ' (flags) ou um ',
          code('minecraft:range_dispatch'),
          ' (números). Antes do 1.21.4 era um único número, lido pelos ',
          code('overrides'),
          ' no arquivo de modelo do item.',
        ),
        p(
          'Para mudar todo item renomeado, seja qual for o nome, use um ',
          code('minecraft:condition'),
          ' em ',
          code('minecraft:has_component'),
          ' com ',
          code('minecraft:custom_name'),
          ' (1.21.4 e mais novos). A bigorna guarda o nome em ',
          code('custom_name'),
          '. Um item nomeado por comando com ',
          code('minecraft:item_name'),
          ' não tem nome personalizado, então escolha por esse componente. O editor escreve só nomes de bigorna; esses arquivos são para pacotes feitos para um servidor ou um mapa.',
        ),
      ],
    },
    {
      id: 'optifine',
      title: 'Antes da 1.21.5: OptiFine ou CIT Resewn',
      body: [
        p(
          'As versões anteriores não escolhem uma textura pelo nome sozinhas. As Custom Item Textures (CIT) do OptiFine escolhem, e o mod CIT Resewn para Fabric também. O editor escreve um arquivo ',
          code('.properties'),
          ' para cada textura por nome em ',
          code('assets/minecraft/optifine/cit/'),
          ':',
        ),
        pre(NAMES_CIT.trimEnd()),
        p(
          'Um nome só é escrito como está; vários viram uma regra ',
          code('regex:'),
          '. A partir da 1.20.5 o editor escreve ',
          code('components.custom_name'),
          ' em vez de ',
          code('nbt.display.Name'),
          '; os dois mods leem os dois. Uma textura com forma 3D usa ',
          code('model='),
          ' em vez de ',
          code('texture='),
          '. Um pacote cuja faixa de versões vai de antes da 1.21.5 até depois recebe os dois tipos de arquivo.',
        ),
        callout('warn', 'Os jogadores precisam do mod', 'Sem o OptiFine ou o CIT Resewn, o Minecraft antes da 1.21.5 mostra a textura normal, seja qual for o nome do item.'),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition',
      body: [
        p('Pacotes de recursos da Bedrock não podem mudar a aparência de um item pelo nome. Os nomes de item no Molang (como ', code('query.is_item_name_any'), ') são IDs como ', code('minecraft:diamond_sword'), ', não os nomes que os jogadores dão numa bigorna, então o editor não oferece texturas por nome para pacotes da Bedrock.'),
      ],
    },
    {
      id: 'open',
      title: 'Abrir um pacote que já tem',
      body: [
        p(
          'Abra um pacote do Java e as texturas por nome dele aparecem embaixo da textura do item e na janela: regras CIT do OptiFine para um item com um nome e uma textura ou modelo, e definições de item da 1.21.5+ que escolhem um modelo pelo nome. Regras que verificam mais do que o nome (dano, encantamentos, vários itens) ficam no pacote como estão. Uma regra com um padrão do OptiFine como ',
          code('ipattern:*sword*'),
          ' o mantém e continua funcionando só com o OptiFine e o CIT Resewn.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'not-working',
      q: 'Meu item renomeado continua normal. Por quê?',
      a: [p('Confira se o nome é exatamente igual, com maiúsculas e espaços, se o pacote está ativado e acima dos outros pacotes, e se você joga a 1.21.5 ou mais nova, ou tem o OptiFine ou o CIT Resewn numa versão anterior. Um item renomeado antes de você adicionar o pacote também funciona: o nome é verificado sempre que o item é desenhado.')],
    },
    {
      id: 'case',
      q: 'Um nome pode ignorar maiúsculas?',
      a: [p('No Minecraft sem mods, não: o nome precisa ser exatamente igual. Adicione cada jeito de escrever que você quiser como um nome a mais. Pacotes do OptiFine podem usar padrões que ignoram maiúsculas; pacotes abertos mantêm os deles.')],
    },
    {
      id: 'shape',
      q: 'Um item renomeado pode ser 3D?',
      a: [p('Sim. Clique em Forma 3D numa textura por nome para abri-la no editor de modelos e comece com um item 3D feito da sua nova imagem.')],
    },
    {
      id: 'servers',
      q: 'Outros jogadores veem?',
      a: [p('Quem usa o seu pacote vê, em servidores também. O nome faz parte do item, então todo mundo vê o nome; só a textura precisa do pacote.')],
    },
    {
      id: 'command',
      q: 'Um item pode ter textura própria sem ser renomeado?',
      a: [p('Sim, no Java 1.21.4 e mais novos, quando um comando, pacote de dados ou servidor dá a ele o componente item_model ou custom_model_data e o seu pacote tem a definição de item para onde ele aponta. Jogadores não conseguem colocar isso numa bigorna, então num mundo de sobrevivência normal o jeito é renomear.')],
    },
  ],
  ctaLabel: 'Abrir o Texture Pack Maker',
};

const ANIM_STEPS: Child[] = [
  ['Abra o ', link('/textures', 'Texture Pack Maker'), ' e crie um pacote, ou abra um que você já tem.'],
  ['Abra a textura de um bloco ou item e escolha ', strong('Animar'), ' no menu dela (⋮). Ela ganha dois quadros, e uma faixa de quadros aparece embaixo da tela de pintura.'],
  ['Pinte cada quadro. ', strong('+'), ' adiciona uma cópia do quadro escolhido; o menu ⋯ duplica, copia, cola, move e apaga quadros. Ligue o papel vegetal para ver o quadro anterior bem clarinho enquanto pinta.'],
  ['O relógio abre os ', strong('Tempos'), ': quantos ticks cada quadro aparece (20 ticks são 1 segundo), tempos para quadros soltos e ', strong('Mesclar quadros'), '. Aperte o play para ver na velocidade do jogo.'],
  ['Clique em ', strong('Exportar'), '. Pacotes de Java recebem a faixa com o ', code('.png.mcmeta'), ' dela, e pacotes de Bedrock uma entrada em ', code('flipbook_textures.json'), '.'],
];

const animatedTextures: GuideText = {
  intro: [
    p(
      'Uma textura animada é uma imagem alta com quadros um embaixo do outro, que o jogo mostra um depois do outro. A água, a lava, o fogo e os portais funcionam assim, e um pacote também pode animar outros blocos e itens. O ',
      link('/textures', 'Texture Pack Maker'),
      ' transforma qualquer bloco ou item numa animação, toca ela na velocidade do jogo enquanto você pinta, importa GIFs e grava os arquivos de que cada edição precisa: um arquivo ',
      code('.png.mcmeta'),
      ' para o Java e uma entrada de flipbook para o Bedrock.',
    ),
  ],
  quick: {
    title: 'A versão curta',
    items: [
      ['Abra uma textura e escolha ', strong('Animar'), ' no menu dela.'],
      ['Pinte os quadros, adicione mais com ', strong('+'), ' e ajuste a velocidade em ticks.'],
      ['Exporte: o editor grava os arquivos da animação para a sua edição.'],
    ],
  },
  howto: { name: 'Como fazer uma textura animada com o Texture Pack Maker', steps: ANIM_STEPS },
  sections: [
    {
      id: 'steps',
      title: 'Passo a passo',
      body: [steps(ANIM_STEPS)],
    },
    {
      id: 'frames',
      title: 'Quadros, papel vegetal e a faixa',
      body: [
        ul([
          ['Arraste um quadro para outro lugar com o mouse. No celular ou tablet, use ', strong('Mover para antes'), ' e ', strong('Mover para depois'), ' no menu ⋯.'],
          ['Depois de clicar num quadro: Alt + setas movem o quadro, Delete apaga, e Ctrl+C e Ctrl+V copiam e colam como um quadro novo, em qualquer animação do pacote. As teclas vírgula e ponto passam pelos quadros enquanto você pinta.'],
          'O papel vegetal mostra o quadro anterior bem clarinho por cima do que você pinta, para o movimento se encaixar. O menu ⋯ mostra também o próximo.',
          ['Apagar quadros até sobrar um, ou escolher ', strong('Parar de animar'), ', deixa a textura parada de novo. Dá para desfazer as duas coisas.'],
        ]),
      ],
    },
    {
      id: 'ticks',
      title: 'Tempos em ticks',
      body: [
        p('O Minecraft conta o tempo em ticks: 20 ticks são 1 segundo, então um tick é 0,05 segundo. Cada quadro aparece por um número inteiro de ticks:'),
        table(
          ['Ticks por quadro', 'Segundos', 'Quadros por segundo'],
          [
            ['1', '0,05 s', '20'],
            ['2', '0,1 s', '10'],
            ['4', '0,2 s', '5'],
            ['10', '0,5 s', '2'],
            ['20', '1 s', '1'],
          ],
        ),
        ul([
          [strong('Cada quadro aparece por'), ' define a velocidade de todos os quadros. Uma animação nova começa com 4 ticks.'],
          [strong('Tempo de cada quadro'), ' dá a quadros soltos um tempo próprio, para uma pausa ou um brilho rápido.'],
          [strong('Mesclar quadros'), ' mistura cada quadro com o próximo, tick a tick, como água correndo. Fica melhor com quadros lentos.'],
          [strong('Ordem de exibição'), ' toca os quadros em qualquer ordem e quantas vezes você quiser: ', code('1, 2, 3, 2'), ' volta, ', code('1-8'), ' toca um trecho e ', code('3:40'), ' segura o quadro 3 por 40 ticks.'],
        ]),
      ],
    },
    {
      id: 'java',
      title: 'Java Edition: o arquivo .png.mcmeta',
      body: [
        p(
          'O Java lê uma animação de um arquivo com o nome da textura mais ',
          code('.mcmeta'),
          ', ao lado dela: ',
          code('stone.png'),
          ' ganha ',
          code('stone.png.mcmeta'),
          '. Os quadros vão de cima para baixo, ',
          code('frametime'),
          ' é a velocidade em ticks (1 quando falta) e ',
          code('frames'),
          ' é a ordem de exibição, com um ',
          code('time'),
          ' para quadros que aparecem por mais tempo:',
        ),
        pre(ANIM_MCMETA.trimEnd()),
        p('Quadros que não são quadrados precisam do tamanho deles, a partir da 1.13. O jogo então lê os quadros em linhas, da esquerda para a direita:'),
        pre(ANIM_MCMETA_WIDE.trimEnd()),
        table(
          ['Versão', 'O que a animação pode fazer'],
          [
            ['1.6.1 – 1.7.10', ['Velocidade (', code('frametime'), ') e ordem com tempos (', code('frames'), '). Os quadros são quadrados da largura da imagem.']],
            ['1.8 – 1.12.2', ['Também mesclagem (', code('interpolate'), ').']],
            ['1.13 e mais novas', ['Quadros de qualquer tamanho (', code('width'), ', ', code('height'), ').']],
            ['1.21.2 e mais novas', 'A mesclagem também mistura os pixels transparentes. Antes, só as cores se misturam e cada quadro mantém a própria transparência.'],
          ],
        ),
        p(
          'O editor grava o que a versão mais antiga do seu pacote lê e avisa na exportação quando uma versão da faixa dele não consegue tocar alguma parte. O Java anima as texturas que junta num atlas de texturas: blocos e itens em todas as versões, partículas, pinturas e ícones de efeitos a partir da 1.14, baús, camas, placas, estandartes, escudos e caixas de shulker a partir da 1.15, e os sprites da interface a partir da 1.20.2. Skins de criaturas, armaduras, fontes, mapas de cor e o ícone do pacote são desenhados à parte e ficam parados, então o editor avisa em vez de animar.',
        ),
      ],
    },
    {
      id: 'bedrock',
      title: 'Bedrock Edition: texturas flipbook',
      body: [
        p(
          'O Bedrock lista as animações em ',
          code('textures/flipbook_textures.json'),
          '. Cada entrada nomeia a textura e o bloco de ',
          code('terrain_texture.json'),
          ' que a mostra:',
        ),
        pre(ANIM_FLIPBOOK.trimEnd()),
        table(
          ['Campo', 'O que faz'],
          [
            [code('flipbook_texture'), 'O caminho da textura, sem a extensão.'],
            [code('atlas_tile'), ['O bloco de ', code('terrain_texture.json'), ' que é animado.']],
            [[code('atlas_index'), ', ', code('atlas_tile_variant')], 'Qual textura de um bloco que tem várias (a partir de 0).'],
            [code('ticks_per_frame'), 'Ticks de cada quadro (20 ticks = 1 segundo). Uma só velocidade para todos.'],
            [code('frames'), 'A ordem de exibição. Um quadro que aparece por mais tempo é listado de novo.'],
            [code('blend_frames'), ['Mistura os quadros; ligado quando falta. O editor grava ', code('false'), ' a menos que você ligue Mesclar quadros.']],
            [code('replicate'), 'Usado pelo jogo na água e na lava correntes; fica como está.'],
          ],
        ),
        p('Os quadros são quadrados da largura da imagem, de cima para baixo. O editor grava as entradas do jogo junto com as suas, para a água, a lava, o fogo e os outros blocos animados continuarem se mexendo.'),
        callout(
          'info',
          'O Bedrock só anima blocos',
          'Os pacotes de recursos do Bedrock não têm animações para itens: ',
          code('item_texture.json'),
          ' não tem nada parecido com um flipbook. O editor avisa quando você tenta animar um item num pacote de Bedrock. Pacotes de Java podem animar itens.',
        ),
      ],
    },
    {
      id: 'gif',
      title: 'Importar um GIF, salvar como GIF',
      body: [
        ul([
          [strong('Importar GIF ou quadros…'), ' no menu da textura ou no menu ⋯ aceita um GIF animado, uma folha de sprites (quadros do tamanho da textura lado a lado, ou uma faixa de quadrados) ou várias imagens, na ordem dos nomes. Você também pode soltar um GIF na tela de pintura.'],
          'Cada quadro é redimensionado para o tamanho da textura sem suavizar, então a pixel art continua nítida.',
          'Os tempos de um GIF são em centésimos de segundo: 5 centésimos são um tick, então os tempos do GIF viram ticks, arredondados. Você também pode manter a velocidade atual.',
          [strong('Salvar como GIF…'), ' salva a animação para compartilhar, até 16 vezes maior. Quadros mesclados são salvos tick a tick, como o jogo mostra. GIFs não têm pixels semitransparentes: eles viram sólidos ou transparentes.'],
        ]),
      ],
    },
    {
      id: 'open',
      title: 'Abrir um pacote com animações',
      body: [
        p(
          'Abra um ',
          code('.zip'),
          ' de Java ou um ',
          code('.mcpack'),
          ' de Bedrock e as animações dele tocam no editor, prontas para mudar: quadros, velocidade, tempos de cada quadro e mesclagem vêm dos arquivos ',
          code('.png.mcmeta'),
          ' ou da lista de flipbooks dele. As animações são salvas com o projeto, então arquivos de projeto e backups também as guardam.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'not-moving',
      q: 'Minha animação não se mexe no jogo. Por quê?',
      a: [
        p(
          'No Java, o ',
          code('.png.mcmeta'),
          ' tem que ficar ao lado da imagem, com exatamente o nome dela mais ',
          code('.mcmeta'),
          ', e a textura tem que ser uma que o jogo anima (blocos, itens e outras texturas de atlas). No Bedrock, só texturas de blocos com uma entrada de flipbook se mexem. Confira se o pacote está ativado e acima de outros pacotes que mudam a mesma textura.',
        ),
      ],
    },
    {
      id: 'bedrock-items',
      q: 'Posso animar itens no Bedrock?',
      a: [p('Não. Os pacotes de recursos do Bedrock só animam texturas de blocos, pelo flipbook_textures.json. Pacotes de Java podem animar itens.')],
    },
    {
      id: 'speed',
      q: 'Quão rápida uma animação pode ser?',
      a: [p('O mais rápido é um quadro por tick: 20 quadros por segundo. O editor aceita até 12.000 ticks (10 minutos) para um quadro.')],
    },
    {
      id: 'sizes',
      q: 'Todos os quadros precisam ter o mesmo tamanho?',
      a: [p('Sim. Os quadros são recortados de uma só imagem, então têm a mesma largura e a mesma altura. As imagens que você importa são redimensionadas para o tamanho do quadro.')],
    },
  ],
  ctaLabel: 'Abrir o Texture Pack Maker',
};

// ---------------------------------------------------------------- custom totem

const TOTEM_STEPS: Child[] = [
  ['Abra o ', link('/totem-maker', 'Criador de totens'), ' e escolha uma skin: digite seu nome de usuário do Java, envie um PNG de 64×64 ou do antigo formato 64×32, ou escolha uma das suas skins salvas ou um personagem padrão como Steve ou Alex.'],
  ['Escolha um estilo: ', strong('Classic'), ', ', strong('Big head'), ' ou ', strong('Full body'), '. Ligue ou desligue a ', strong('Camada externa'), ', o ', strong('Contorno dourado'), ' e as ', strong('Asas douradas'), '.'],
  ['Confira as prévias: a textura de 16×16, a animação de quando o totem te salva e a sua barra de atalhos. Clique em ', strong('Editar pixels'), ' para mudar pixels soltos.'],
  ['Escolha ', strong('Java Edition'), ' e a versão que você joga, ou ', strong('Bedrock Edition'), ', e clique em ', strong('Baixar .zip'), ' ou ', strong('Baixar .mcpack'), '.'],
  ['Instale o pack e coloque no topo da sua lista de packs. ', link('/guides/install-resource-packs', 'Como instalar'), '.'],
];

const customTotem: GuideText = {
  image: SHOTS.totemMaker,
  intro: [
    p(
      'O totem da imortalidade salva você da morte enquanto você segura ele, e quando isso acontece a figura dourada dele aparece na tela. Um pacote de recursos pode trocar essa imagem de 16×16 pela sua, e o mais pedido é um totem personalizado com a sua cara ou a de um amigo. O ',
      link('/totem-maker', 'Criador de totens'),
      ' gratuito transforma qualquer skin de Minecraft em um totem e empacota tudo para o Java (1.11 e mais novos) ou o Bedrock, direto no navegador.',
    ),
  ],
  quick: {
    title: 'A versão curta',
    items: [
      ['Abra o ', link('/totem-maker', 'Criador de totens'), ' e escolha uma skin.'],
      'Escolha um estilo, confira as prévias e baixe um .zip (Java) ou um .mcpack (Bedrock).',
      'Instale o pack e coloque no topo da sua lista de packs.',
    ],
  },
  howto: { name: 'Como fazer um totem da imortalidade personalizado com o Criador de totens', steps: TOTEM_STEPS },
  sections: [
    {
      id: 'steps',
      title: 'Passo a passo',
      body: [steps(TOTEM_STEPS), figure(SHOTS.totemMaker)],
    },
    {
      id: 'styles',
      title: 'Estilos, camada externa e dourado',
      body: [
        ul([
          [strong('Classic'), ' coloca o rosto inteiro em cima e abre os braços como as asas do totem, com o corpo e as pernas embaixo. ', strong('Big head'), ' desenha uma cabeça enorme em um corpo pequeno. ', strong('Full body'), ' mostra o jogador inteiro de pé com os braços para baixo, para a roupa aparecer.'],
          [strong('Camada externa'), ' desenha o chapéu, a jaqueta, as mangas e a calça por cima da skin. Desligue se um chapéu grande cobrir o rosto.'],
          [strong('Contorno dourado'), ' mantém o contorno do totem vanilla e recorta a figura no formato dele. ', strong('Asas douradas'), ' deixa o totem vanilla aparecer onde a figura deixa um buraco, como nas pontas das asas. Os dois vêm do totem vanilla da versão que você escolhe para o download.'],
          [strong('Editar pixels'), ' abre um lápis, uma borracha, um balde de tinta, um conta-gotas e a pintura espelhada. Mudar o estilo depois substitui os seus retoques, então escolha o estilo primeiro.'],
        ]),
        p('O nome de usuário do Java de um amigo funciona igual ao seu: a skin atual dele é carregada. Gamertags do Bedrock não podem ser buscadas, então envie a skin do seu amigo do Bedrock como PNG. Skins HD de 128×128 são lidas em 64×64, já que o totem tem só 16×16.'),
      ],
    },
    {
      id: 'files',
      title: 'Qual arquivo o pack muda',
      body: [
        p('Um pack de totem substitui uma única textura. O caminho dela depende da edição e, no Java, da versão, porque a 1.13 renomeou as texturas dos itens:'),
        table(
          ['Edição e versão', 'Textura do totem'],
          [
            ['Java 1.11 – 1.12.2', code('assets/minecraft/textures/items/totem.png')],
            ['Java 1.13 e mais novos', code('assets/minecraft/textures/item/totem_of_undying.png')],
            ['Bedrock', code('textures/items/totem.png')],
          ],
        ),
        p('A animação de quando um totem te salva mostra a mesma textura, então ela muda também. O Criador de totens escreve o caminho certo para a versão que você escolher. Como só o totem muda, o pack funciona junto com qualquer outro: coloque ele acima dos outros.'),
      ],
    },
    {
      id: 'names',
      title: 'Vários totens com nomes diferentes',
      body: [
        p(
          'No Java 1.21.5 e mais novos, um pack pode dar a um totem a própria textura quando ele é renomeado numa bigorna, sem mods: um totem chamado “Steve” e outro chamado “Alex”, cada um com o seu rosto. Versões mais antigas do Java precisam do OptiFine ou do mod CIT Resewn para isso. Packs do Bedrock não conseguem escolher uma textura pelo nome, então lá todos os totens ficam iguais.',
        ),
        steps([
          ['No Criador de totens, escolha Java e a sua versão e clique em ', strong('Abrir no Texture Pack Maker'), '.'],
          ['Abra a textura do totem e escolha ', strong('Texturas por nome'), ' no menu dela (⋮). Digite o nome e clique em ', strong('Criar e pintar'), '.'],
          ['Pinte a nova textura, ou faça um segundo totem no Criador de totens, clique em ', strong('Baixar PNG'), ' e coloque com ', strong('Enviar'), '.'],
          'Exporte o pack, renomeie um totem numa bigorna exatamente com esse nome e segure-o.',
        ]),
        p('O nome tem que ser exatamente igual, maiúsculas também. ', link('/guides/rename-items-texture-pack', 'Como mudar a textura de um item renomeando'), '.'),
      ],
    },
    {
      id: 'by-hand',
      title: 'Fazer o pack à mão',
      body: [
        p('Você também pode montar um pack de totem com qualquer editor de imagens. Desenhe um PNG de 16×16 com fundo transparente e depois:'),
        h3('Java Edition'),
        steps([
          ['Crie uma pasta com o PNG em ', code('assets/minecraft/textures/item/totem_of_undying.png'), ' e um ', code('pack.mcmeta'), ' ao lado de ', code('assets'), '. Um ícone ', code('pack.png'), ' é opcional.'],
          ['Compacte o ', strong('conteúdo'), ' da pasta, não a pasta em si, para o ', code('pack.mcmeta'), ' ficar no topo do zip.'],
        ]),
        pre(TOTEM_JAVA_TREE),
        p(`Um pack para o Java ${LATEST} (formato de pacote de recursos ${F(LATEST)}) tem este pack.mcmeta:`),
        pre(mcmetaFor(LATEST, 'Um totem da imortalidade personalizado')),
        p(
          'Para o Java 1.11 a 1.12.2 a textura vai em ',
          code('assets/minecraft/textures/items/totem.png'),
          ' e o pack.mcmeta tem um único ',
          code('pack_format'),
          '. ',
          link('/guides/minecraft-pack-format-versions', 'O pack format de cada versão'),
          '.',
        ),
        pre(mcmetaLegacy('1.12.2', 'Um totem da imortalidade personalizado')),
        h3('Bedrock Edition'),
        steps([
          ['Coloque o PNG em ', code('textures/items/totem.png'), ' e escreva um ', code('manifest.json'), ' com dois UUIDs novos seus (qualquer gerador de UUID faz). Um ', code('pack_icon.png'), ' é opcional.'],
          ['Compacte o conteúdo da pasta em um zip e troque a extensão do arquivo de ', code('.zip'), ' para ', code('.mcpack'), '.'],
        ]),
        pre(TOTEM_BEDROCK_TREE),
        pre(totemManifest('Um totem da imortalidade personalizado')),
        callout('tip', 'Pack novo, UUIDs novos', 'O Bedrock diferencia os packs pelos UUIDs. Se você reaproveitar os IDs de outro pack, os dois se misturam: um substitui o outro ou o novo não é importado.'),
      ],
    },
    {
      id: 'install',
      title: 'Instalar e resolver problemas',
      body: [
        ul([
          ['Java: abra ', uiPath(OPTIONS, PACKS, OPEN_FOLDER), ', coloque o ', code('.zip'), ' lá sem descompactar, mova o pack para ', strong('Selecionados'), ' e para o topo da lista, e clique em ', strong('Concluído'), '.'],
          ['Bedrock: abra o ', code('.mcpack'), '. O Minecraft importa; depois ative em ', uiPath('Opções', 'Recursos globais', 'Meus Pacotes'), ' e coloque no topo. Baixar de novo no Criador de totens com a página aberta atualiza o mesmo pack em vez de adicionar outro.'],
        ]),
        p('Ainda aparece o totem normal?'),
        ul([
          'Outro pack acima do seu também muda o totem: coloque o seu no topo.',
          'O pack foi feito para outra versão do Java: antes da 1.13 o arquivo tem outro nome. Faça de novo para a versão que você joga.',
          ['O zip tem uma pasta em vez dos arquivos: o ', code('pack.mcmeta'), ' ou o ', code('manifest.json'), ' precisa ficar no topo do zip.'],
        ]),
        p(link('/guides/install-resource-packs', 'Como instalar pacotes de recursos'), ', ', link('/guides/texture-pack-not-working', 'Texture pack não funciona: soluções')),
      ],
    },
  ],
  faq: [
    {
      id: 'others',
      q: 'Os outros jogadores vão ver o meu totem personalizado?',
      a: [p('Não. Pacotes de recursos só mudam o que você vê, então os outros veem o totem normal, a não ser que usem o mesmo pack. Um servidor pode mandar o pack para todo mundo como pacote de recursos do servidor (Java) ou pack obrigatório (Bedrock); aí todos veem.')],
    },
    {
      id: 'bedrock',
      q: 'Funciona no Bedrock e nos consoles?',
      a: [p('No Bedrock, sim: Windows, Android, iPhone e iPad importam o .mcpack quando você abre o arquivo. Xbox, PlayStation e Switch não importam arquivos de packs, mas lá o pack aparece ao entrar em um mundo, Realm ou servidor que tenha ele.')],
    },
    {
      id: 'versions',
      q: 'Quais versões podem ter um totem personalizado?',
      a: [p('Java 1.11 e mais novos, quando o totem da imortalidade foi adicionado, e todas as versões atuais do Bedrock. Escolha a sua versão do Java no Criador de totens e o pack recebe o nome de arquivo e o pack.mcmeta certos.')],
    },
    {
      id: 'normal',
      q: 'Por que o meu totem continua normal?',
      a: [
        p(
          'Normalmente outro pack acima do seu também muda o totem, ou o pack é para outra versão do Java (o arquivo foi renomeado na 1.13). Um totem com nome só muda com o nome exato, no Java 1.21.5 e mais novos, ou com OptiFine ou CIT Resewn em versões mais antigas. ',
          link('/guides/texture-pack-not-working', 'Mais soluções'),
          '.',
        ),
      ],
    },
    {
      id: 'animated',
      q: 'Dá para animar um totem?',
      a: [
        p(
          'No Java, sim: texturas de itens podem ser animadas com um arquivo .png.mcmeta. Abra o seu totem no Texture Pack Maker e escolha Animar no menu da textura. Pacotes de recursos do Bedrock não animam texturas de itens, só de blocos. ',
          link('/guides/make-animated-textures', 'Como fazer texturas animadas'),
          '.',
        ),
      ],
    },
  ],
  ctaLabel: 'Abrir o Criador de totens',
};

const changes264: GuideText = {
  intro: [
    p(
      'O Minecraft Java Edition 26.4 saiu em 8 de dezembro de 2026. Para os texture packs, ele traz o formato de pacote de recursos ',
      strong(F('26.4')),
      ', blocos novos de gelo e de calcita, um mob novo chamado Gélido e alguns arquivos renomeados ou removidos que podem quebrar um pack feito para a 26.3. Esta página passa por cada mudança na pasta ',
      code('assets'),
      ' do jogo entre a 26.3 e a 26.4, diz o que fazer em cada caso e mostra quais ferramentas grátis fazem o trabalho por você.',
    ),
  ],
  quick: {
    title: 'O que mudar para a 26.4',
    items: [
      ['Aumente o pack format: escreva ', code(`"max_format": ${maxFormat('26.4')}`), ' no ', code('pack.mcmeta'), ' (a 26.3 usava ', F('26.3'), ').'],
      ['Mova os quatro sprites da interface que mudaram de nome, por exemplo ', code('friends/button.png'), ', que agora é ', code('friends/tab.png'), '.'],
      ['Troque o pai de qualquer modelo baseado em ', code('block/cube_top'), ', porque a 26.4 removeu esse modelo.'],
      'Pinte as texturas novas se quiser que os blocos e itens novos e o Gélido combinem com o resto do seu pack.',
    ],
  },
  howto: { name: 'Como atualizar um texture pack para o Minecraft 26.4', steps: UPDATE_264_STEPS },
  sections: [
    {
      id: 'pack-format',
      title: 'Pack format 104',
      body: [
        p(
          'O Minecraft 26.4 usa o formato de pacote de recursos ',
          strong(F('26.4')),
          '; a 26.3 usava ',
          F('26.3'),
          '. Um pack cujo ',
          code('max_format'),
          ` é ${maxFormat('26.3')} aparece na 26.4 como “Feito para uma versão mais antiga do Minecraft”. Você ainda pode ativá-lo, mas o jogo avisa, então aumente o número. Todo o resto do `,
          code('pack.mcmeta'),
          ' funciona como na 26.3: os mesmos campos, verificados do mesmo jeito.',
        ),
        h3('Um pack só para a 26.4'),
        pre(mcmetaFor('26.4', 'Meu pack para o Minecraft 26.4')),
        h3('Um pack para a 26.3 e a 26.4'),
        pre(mcmetaSpan('26.3', '26.4', 'Meu pack para o Minecraft 26.3 - 26.4')),
        p('Se o pack também deve funcionar em versões mais antigas, escolha a mais antiga no ', link('/guides/minecraft-pack-format-versions', 'gerador de pack.mcmeta'), '. Ele acrescenta os campos que essas versões leem.'),
      ],
    },
    {
      id: 'new-textures',
      title: 'Blocos, itens e texturas novos',
      body: [
        p('A 26.4 traz 25 blocos e 28 itens (os blocos, mais a bola de gelo, o ovo gerador de Gélido e o disco musical “Flurry”), com 54 texturas PNG novas e 76 modelos novos. São arquivos novos, então um pack mais antigo continua funcionando. As novidades ficam com a cara do jogo original até você pintá-las.'),
        table(
          ['O quê', 'Texturas novas (em textures/)'],
          [
            ['Pingente de gelo', [code('block/icicle_base'), ', ', code('icicle_frustum'), ', ', code('icicle_middle'), ', ', code('icicle_side'), ', ', code('icicle_tip'), ', ', code('icicle_tip_merge'), ', ', code('icicle_top')]],
            ['Cristal de gelo', [code('block/ice_crystal')]],
            ['Gelo quebradiço', [code('block/brittle_ice_0'), ' a ', code('brittle_ice_3'), ', uma para cada estágio']],
            ['Tijolos de gelo e de neve', [code('block/chiseled_packed_ice'), ', ', code('packed_ice_bricks'), ', ', code('snow_bricks')]],
            ['Calcita', [code('block/calcite_pillar_side'), ', ', code('calcite_pillar_top'), ', ', code('polished_calcite'), ', ', code('polished_calcite_bricks'), ', ', code('polished_calcite_slab_side')]],
            ['Folhelho das almas cinzelado', [code('block/chiseled_soulshale')]],
            ['Jukebox', [code('block/jukebox_bottom')]],
            ['Itens', [code('item/ice_ball'), ', ', code('icicle'), ', ', code('ice_crystal'), ', ', code('frostbite_spawn_egg'), ', ', code('music_disc_flurry')]],
            ['Gélido', [code('entity/zombie/frostbite'), ', ', code('frostbite_baby'), ', ', code('frostbite_outer_layer'), ', cada uma com 64×64 como a do zumbi']],
            ['Efeito de congelamento', [code('mob_effect/freezing'), ' (18×18) e as partículas ', code('particle/freezing_0'), ' a ', code('freezing_5'), ' (8×8)']],
            ['Sprites da interface', ['12 para a tela “Amigos” em ', code('gui/sprites/friends/'), ', mais ', code('pause_menu/feedback'), ', ', code('pause_menu/other_players'), ', ', code('widget/loading'), ', ', code('recipe_book/slot_highlight_back'), ' e ', code('slot_highlight_front')]],
          ],
        ),
        p('Alguns dos blocos novos escolhem o modelo pelos estados do bloco:'),
        ul([
          ['Pingente de gelo: ', code('thickness'), ' (base, frustum, middle, tip, tip_merge), ', code('vertical_direction'), ' (up ou down) e ', code('attached'), ' (true ou false). Os dez modelos dele, ', code('icicle_*'), ' e ', code('icicle_base_*'), ', usam dois modelos-base novos: ', code('template_icicle'), ' e ', code('template_icicle_base'), '.'],
          ['Gelo quebradiço: ', code('age'), ' de 0 a 3, com um modelo e uma textura para cada estágio.'],
          ['Cristal de gelo: ', code('facing'), ', uma de seis direções. Pilar de calcita: ', code('axis'), ', como um tronco.'],
          'A calcita, a calcita polida, os tijolos de calcita polida, os tijolos de gelo compactado e os tijolos de neve ganham lajes, escadas e muros com os modelos de sempre.',
        ]),
        callout('tip', 'Veja em 3D', ['Escolha o Java 26.4 no ', link('/textures', 'Texture Pack Maker'), ' e as texturas novas aparecem na lista, nas categorias delas. A pré-visualização mostra cada bloco novo no modelo 3D enquanto você pinta.']),
      ],
    },
    {
      id: 'breaks',
      title: 'O que quebra num pack para a 26.3',
      body: [
        h3('Sprites da interface renomeados'),
        p('Estes sprites de ', code('textures/gui/sprites/'), ' têm nomes novos. O jogo ignora um arquivo com o nome antigo, então aparece o sprite original.'),
        table(
          ['Nome na 26.3', 'Nome na 26.4'],
          [
            [code('friends/button.png'), code('friends/tab.png')],
            [code('friends/button_highlighted.png'), code('friends/tab_highlighted.png')],
            [code('friends/loading.png'), code('widget/loading.png')],
            [code('pause_menu/social_interactions.png'), code('pause_menu/feedback.png')],
          ],
        ),
        p('Estes quatro foram removidos e o jogo não os lê mais: ', code('friends/button_disabled'), ', ', code('friends/remove'), ', ', code('pause_menu/player_reporting'), ' e ', code('toast/social_interactions'), '.'),
        h3('O modelo block/cube_top não existe mais'),
        p(
          'A 26.4 removeu ',
          code('models/block/cube_top.json'),
          '. Na 26.3 só a jukebox usava esse modelo. Um modelo do seu pack cujo ',
          code('parent'),
          ' seja ',
          code('block/cube_top'),
          ' agora aponta para um modelo que não existe, e o bloco vira um cubo roxo e preto. Troque o pai para ',
          code('block/cube_bottom_top'),
          ' e adicione uma textura ',
          code('bottom'),
          '. Para manter o visual de antes, use a textura da lateral também para a parte de baixo, como neste modelo da jukebox:',
        ),
        pre(CUBE_TOP_FIX),
        h3('A jukebox'),
        p(
          'A jukebox agora tem uma textura própria para a parte de baixo, ',
          code('block/jukebox_bottom'),
          ', e o modelo dela usa ',
          code('block/cube_bottom_top'),
          '. ',
          code('jukebox_side'),
          ' e ',
          code('jukebox_top'),
          ' foram redesenhadas. Se o seu pack muda a jukebox, adicione também um ',
          code('jukebox_bottom.png'),
          ', senão a parte de baixo mostra a textura original nova.',
        ),
        h3('Outros arquivos alterados'),
        p(
          'Estas texturas mantêm o nome, mas têm desenhos novos na 26.4. As suas versões continuam carregando, mas talvez você queira compará-las com as novas: ',
          code('item/desert_pyramid_map'),
          ', ',
          code('gui/realms/minigames'),
          ' e os sprites da interface ',
          code('friends/friends'),
          ', ',
          code('friends/background'),
          ', ',
          code('spectator/close'),
          ', ',
          code('spectator/teleport_to_player'),
          ' e ',
          code('spectator/teleport_to_team'),
          '. O modelo de uma camada de neve de dois pixels, ',
          code('block/snow_height2'),
          ', perdeu o segundo elemento, a face extra da parte de baixo.',
        ),
      ],
    },
    {
      id: 'sounds',
      title: 'Sons',
      body: [
        p('O ', code('sounds.json'), ' tem 58 eventos de som novos e o jogo tem 270 arquivos de som novos, para o Gélido, a bola de gelo, o pingente de gelo, o cristal de gelo, o gelo quebradiço, o folhelho das almas cinzelado, o efeito de congelamento e o disco musical “Flurry”.'),
        p(
          'O gelo, o gelo compactado, o gelo azul e o gelo fosco agora têm sons próprios: ',
          code('block.ice.*'),
          ', ',
          code('block.packed_ice.*'),
          ', ',
          code('block.blue_ice.*'),
          ' e ',
          code('block.frosted_ice.*'),
          '. Até a 26.3 eles tocavam os sons do vidro, então um pack que trocava os sons do vidro mudava o gelo também. Na 26.4 isso não acontece mais, e você precisa substituir os eventos novos também.',
        ),
        p('“Flurry” toca por 2:34. Para colocar a sua própria música nele, use o ', link('/music-disc-maker', 'criador de discos de música'), '.'),
      ],
    },
    {
      id: 'shaders',
      title: 'Shaders do núcleo e efeitos de pós-processamento',
      body: [
        p('Esta parte só importa para packs que mudam os arquivos de shader do próprio Minecraft em ', code('shaders/'), ' ou ', code('post_effect/'), '.'),
        ul([
          ['Removidos: ', code('core/screenquad.vsh'), ' e ', code('core/blit_depth.fsh'), '.'],
          ['Novos: ', code('core/screentriangle.vsh'), ', ', code('include/fullscreen_triangle.glsl'), ', ', code('core/blit_clouds.fsh'), ', ', code('core/blit_depth_bounds.fsh'), ' e ', code('core/sky_occluder.vsh'), ' com ', code('core/sky_occluder.fsh'), '.'],
          'Alterados: 21 shaders do núcleo e 7 arquivos de inclusão, entre eles os do terreno, das entidades, dos itens, das partículas, da interface, do texto e das nuvens.',
        ]),
        p(
          'Os efeitos de pós-processamento do jogo agora desenham com ',
          code('minecraft:core/screentriangle'),
          '. Um efeito do seu pack que ainda cite ',
          code('minecraft:core/screenquad'),
          ' aponta para um shader que não existe mais, então ele não carrega na 26.4. Passe as suas mudanças para os arquivos da 26.4 em vez de manter os da 26.3.',
        ),
        p('O ', link('/shaders', 'Shader Maker'), ' escreve os shaders vanilla com o vertex shader certo para a versão que você escolher, inclusive a 26.4.'),
      ],
    },
    {
      id: 'update',
      title: 'Atualize o seu pack para a 26.4',
      body: [
        steps(UPDATE_264_STEPS),
        p(
          'O ',
          link('/texture-pack-converter', 'conversor de texture pack'),
          ' e o ',
          link('/merge-texture-packs', 'Juntar texture packs'),
          ' também renomeiam os sprites movidos quando você escolhe a 26.4 como versão. Se algo ainda parecer errado no jogo, veja ',
          link('/guides/texture-pack-not-working', 'Texture pack não funciona'),
          '.',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'works',
      q: 'Um texture pack para a 26.3 funciona na 26.4?',
      a: [p(`Quase tudo funciona. O Minecraft diz que o pack foi feito para uma versão mais antiga, porque o pack format dele é menor que ${F('26.4')}, mas você ainda pode ativá-lo. Só param de funcionar os sprites da interface renomeados, os modelos baseados em block/cube_top e os efeitos de pós-processamento que usam core/screenquad.`)],
    },
    {
      id: 'format',
      q: 'Qual é o pack format do Minecraft 26.4?',
      a: [p(`${F('26.4')}. Para um pack só para a 26.4, escreva "min_format": ${minFormat('26.4')} e "max_format": ${maxFormat('26.4')} no pack.mcmeta. A 26.3 usava ${F('26.3')}.`)],
    },
    {
      id: 'new',
      q: 'Quais texturas são novas na 26.4?',
      a: [p('Texturas para o pingente de gelo, o cristal de gelo, o gelo quebradiço, o gelo compactado cinzelado, os tijolos de gelo compactado, os tijolos de neve, o pilar de calcita, a calcita polida e seus tijolos, o folhelho das almas cinzelado e a parte de baixo da jukebox. Também há novas para a bola de gelo, o Gélido, o efeito de congelamento e suas partículas e o disco musical “Flurry”, além de sprites da interface para a tela “Amigos”.')],
    },
    {
      id: 'ice-sounds',
      q: 'Por que o meu pack de sons não muda mais o gelo?',
      a: [p('Até a 26.3, o gelo tocava os sons do vidro. Na 26.4, o gelo, o gelo compactado, o gelo azul e o gelo fosco têm eventos de som próprios, como block.ice.break, então um pack que só troca os sons do vidro não chega mais a eles.')],
    },
  ],
  ctaLabel: 'Verificar meu pack para a 26.4',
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
