// Japanese guides (see GuideText in src/tools/guides/content.ts). Facts come from the app data
// (src/app/content/facts.ts), menu names from the Japanese game files.

import { el, type Child, type ElNode } from '../../app/markup';
import { anchor, callout, code, ext, figure, folderTable, gameMessage, link, steps, strong, tabbed, toolCallout, uiPath } from '../../app/content/blocks';
import { BLOOM_SINCE, F, formatGroups, formatParts, IRIS_UP_TO, LATEST, maxFormat, mcmetaFor, mcmetaLegacy, mcmetaRange, mcmetaSpan, MIN_ENGINE, minFormat, MINOR_EXAMPLE } from '../../app/content/facts';
import type { GuideText, GuidesIndexText } from '../../tools/guides/content';
import { SHOTS } from './shots';
import { UI_JA } from './ui';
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
const FOLDER = UI_JA.folderTable;
const OPTIONS = '設定…';
const PACKS = 'リソースパック…';
const OPEN_FOLDER = 'パックフォルダーを開く';
const VIDEO = 'ビデオ設定…';
const IRIS_SHADERS = 'シェーダーパック...';

export const GUIDES_INDEX: GuidesIndexText = {
  title: 'Minecraftのパック・スキン・シェーダーのガイド',
  lead: 'Minecraftクリエイターのための、わかりやすく確かな情報。Java版と統合版でのテクスチャパック・スキン・シェーダーの作り方と入れ方、Java版の各バージョンに必要なパックフォーマットを解説します。',
  more: ['すべての環境の導入手順を知りたいときは、', link('/help', '導入ガイドとよくある質問'), 'をご覧ください。'],
};

// ---------------------------------------------------------------- shared steps

const UPDATE_264_STEPS: Child[] = [
  [link('/pack-doctor', 'パックドクター'), 'を開き、パックの', code('.zip'), 'を選びます。'],
  [strong('Java版26.4'), '向けにチェックします（別のバージョンが選ばれていたら、バージョンの一覧から選び直してください）。パックドクターは、古いパックフォーマット、名前が変わったGUIのスプライト、26.4にないモデルを指しているモデルを知らせてくれます。'],
  'すべての問題を修復するボタンを押します。パックフォーマットが上がり、名前が変わったスプライトは新しい名前になります。そのあと、修復したパックをダウンロードします。',
  ['親モデルが', code('block/cube_top'), 'だったモデルは、親を', code('block/cube_bottom_top'), 'に変え、', code('bottom'), 'のテクスチャを追加します。'],
  ['新しいテクスチャを描くには、パックを', link('/textures', 'Texture Pack Maker'), 'で開き、', strong('Pack'), 'タブで26.4に切り替えます。書き出すときに、26.4では別の名前で読まれる編集済みのテクスチャが一覧で表示されます。'],
];

const MAKE_PACK_STEPS: Child[] = [
  [link('/textures', 'Texture Pack Maker'), 'を開き、パックに名前をつけて、Java版か統合版、遊んでいるバージョン、解像度を選び、', strong('パックを作る'), 'をクリックします。'],
  '検索ボックスやカテゴリからテクスチャを探し、ピクセルエディターで描き直すか、自分のPNGを読み込みます。',
  'お好みで：ダークモード、パステルドリーム、レトロ8ビットなどのワンクリック効果で、パック全体の雰囲気を変えます。',
  [strong('パック'), 'タブで説明文とアイコンを設定し、', code('.zip'), '（Java版）か', code('.mcpack'), '（統合版）で書き出します。'],
  ['Minecraftにパックを入れて確認します。', link('/guides/install-resource-packs', '入れ方'), '。'],
];

const INSTALL_JAVA_STEPS: Child[] = [
  ['Minecraft Java版を起動し、', uiPath(OPTIONS, PACKS), 'を開きます。'],
  [uiPath(OPEN_FOLDER), 'をクリックすると、', code('resourcepacks'), 'フォルダーが開きます。'],
  ['パックの', code('.zip'), 'をフォルダーに入れます（解凍しません）。リソースパックの画面にドラッグしても入れられます。'],
  ['矢印で', strong('利用可能'), 'から', strong('選択中'), 'へパックを移し、複数使うならいちばん上に置きます。', strong('完了'), 'をクリックします。'],
];

const SKIN_STEPS: Child[] = [
  [link('/skins', 'スキンエディター'), 'を開き、腕の形をクラシック（幅4ピクセル）かスリム（幅3ピクセル）から、サイズを64×64か統合版向けのHD 128×128から選びます。'],
  '始め方を選びます：白紙のスキン、色分けテンプレート、最初から使えるキャラクター、手持ちのPNG、Java版プレイヤーのユーザー名から取ったスキン、デフォルトのスキンのどれかです。',
  'ベースレイヤーを塗ります：顔、体、腕、脚。ミラーをオンにすると両腕・両脚を一度に塗れ、体の部位をロックすればその部位からはみ出しません。',
  '表示を3Dに切り替え（またはDキー）、モデルに直接描きます。部位を隠せば、その下の面にも届きます。',
  '外側のレイヤーを足します：髪、帽子、フード、上着、袖、ブーツなど、体から少し浮き出る部分です。',
  ['書き出します：Minecraft Launcher用は', strong('Java版スキン（.png）'), '、着せ替え用は', strong('統合版スキン（.png）'), '、複数のスキンをまとめるなら', strong('統合版スキンパック（.mcpack）'), 'です。'],
  '着てみます：Java版はMinecraft LauncherでPNGをアップロードし、統合版は着せ替えでインポートします。',
];

const VANILLA_SHADER_STEPS: Child[] = [
  [link('/shaders', 'シェーダー作成ツール'), 'を開き、', strong('Java版バニラ'), 'を選びます。'],
  `遊んでいるMinecraftのバージョンを正確に選びます（Java版1.17以降。標準は${LATEST}）。`,
  'プリセットから始め、プレビューを見ながら明るさ、コントラスト、色、ビネット、霧を調整します。',
  [code('.zip'), 'を書き出し、ほかのリソースパックと同じように入れます：', uiPath(OPTIONS, PACKS, OPEN_FOLDER), '。'],
];

// ---------------------------------------------------------------- guides

const makeATexturePack: GuideText = {
  image: SHOTS.editor,
  intro: [
    p(
      'Minecraftのテクスチャパックは、ゲームの絵（ブロック、アイテム、モブ、空、メニュー）を自分の絵に置き換えるものです。Java版ではテクスチャパックを',
      el('em', null, 'リソースパック'),
      'と呼び、',
      code('pack.mcmeta'),
      'ファイルと、元と同じパスに置いたPNG画像を含む',
      code('.zip'),
      'です。統合版は',
      code('manifest.json'),
      'を含む',
      code('.mcpack'),
      'ファイルを使います。どちらもブラウザで数分あれば作れます。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: ['Java版か統合版と、遊んでいるバージョンを選ぶ。', 'テクスチャを描き直すか、自分の画像を読み込むか、ワンクリック効果をかける。', 'パックを書き出してMinecraftに入れる。'],
  },
  howto: { name: 'Texture Pack MakerでMinecraftのテクスチャパックを作る方法', steps: MAKE_PACK_STEPS },
  sections: [
    {
      id: 'step-1',
      title: 'ステップ1：パックを作ってバージョンを選ぶ',
      body: [
        p(MAKE_PACK_STEPS[0]),
        ul([
          [strong('エディション：'), 'Java版（Minecraft LauncherでPC・Mac・Linux）か統合版（Windows、スマホ、タブレット、ゲーム機）。必要なファイルが違うので、エディションごとにプロジェクトを作ります。', link('/guides/java-vs-bedrock-packs', '自分はどちら？')],
          [strong('バージョン：'), `最初はJava版${LATEST}が選ばれています。1.6.1までのすべてのバージョンに対応しているので、1.21.11、26.2、1.8.9向けのパックも同じように作れます。パックにはそのバージョンに合った`, code('pack.mcmeta'), 'がつきます。'],
          [strong('解像度：'), '16×がバニラの見た目（ブロックの1面が16×16ピクセル）。32×や64×なら細かく描け、128×以上はリアル系のパック向けです。'],
        ]),
        p('するとブラウザがそのバージョンの元のテクスチャをMojangから直接ダウンロードして端末に保存するので、次のパックはすぐに始められます。'),
        figure(SHOTS.newPack),
      ],
    },
    {
      id: 'step-2',
      title: 'ステップ2：テクスチャを探して描き直す',
      body: [
        p(MAKE_PACK_STEPS[1]),
        p(
          'どのテクスチャもゲームの3Dモデルの上に表示されます。かまどなら正面・側面・上面、階段やハーフブロックなら形、モブなら体の部位が見えます。ペン、塗りつぶし、直線、図形、ノイズ、カラーピッカーで描き、左右対称にしたり、何でも元に戻したりできます。タイル表示で地面に並べたときの見え方がわかるので、つなぎ目が目立ちません。',
        ),
        p(
          'ブロックを見ながら描きたいなら、エディターを',
          strong('3D'),
          'に切り替えて（またはDキー）モデルに直接描けます。各面は表示しているテクスチャを塗ります。背景をドラッグするか2本指でブロックを回せます。モブのテクスチャも同じで、テクスチャ一覧で「モブ」を選び、部位を隠せば下の面にも届きます。',
        ),
        p(
          'Java版では形も変えられます。「プレビュー」タブで',
          strong('形を編集'),
          'を押すと、平らなアイテムを3Dにしたり、ブロックの形を変えたりできます。',
          link('/guides/make-3d-items-texture-pack', '3Dアイテムの作り方'),
          '。',
        ),
        p('PvP用やFPSを上げたいパックなら、作るときに', strong('PvP／FPSパック'), 'を選びます。低い炎、透明なガラス、すっきりした照準、小さい剣をエディターがオンにします。', link('/guides/make-a-pvp-texture-pack', 'PvPテクスチャパックの作り方'), '。'),
        ul([
          'よく目にするブロックから始めましょう：草、土、石、原木、板材。',
          '草、葉、ツタ、水は灰色で保存され、バイオームに合わせてゲームが色をつけます。明るい灰色のままにしておきましょう。',
          '水、溶岩、シーランタンなどのアニメーションテクスチャは、1コマずつ編集できます。',
        ]),
        figure(SHOTS.editor),
      ],
    },
    {
      id: 'step-3',
      title: 'ステップ3：ワンクリックでパック全体の雰囲気を変える（任意）',
      body: [
        p(MAKE_PACK_STEPS[2]),
        p('効果は互いに重ねられ、自分で描いた部分を変えずにその上にかかります。書き出すときにすべてのテクスチャに適用されます。「秋」と「なめらかHD」、「ダークモード」と「ネオン輪郭」を組み合わせてから、手で描き足すこともできます。'),
        figure(SHOTS.effects),
      ],
    },
    {
      id: 'step-4',
      title: 'ステップ4：アイコンと説明をつけて書き出す',
      body: [
        p(MAKE_PACK_STEPS[3]),
        p(
          'Java版では対応範囲も選べるので、1つのパックを「旧バージョン向けに制作」の警告なしで複数のバージョンで読み込めます。書き出しではゲームに必要なファイルがすべて作られます：Java版は',
          code('pack.mcmeta'),
          'と',
          code('pack.png'),
          '、統合版は新しい固有ID入りの',
          code('manifest.json'),
          'と',
          code('pack_icon.png'),
          'です。',
        ),
        figure(SHOTS.packSettings),
        figure(SHOTS.export),
      ],
    },
    {
      id: 'step-5',
      title: 'ステップ5：入れて確認する',
      body: [
        p(MAKE_PACK_STEPS[4]),
        ul([
          ['Java版：', uiPath(OPTIONS, PACKS, OPEN_FOLDER), 'を開いて', code('.zip'), 'を入れ（解凍しない）、パックを', strong('選択中'), 'へ移します。変更したらゲーム内でF3 + Tを押して再読み込みします。'],
          ['統合版：', code('.mcpack'), 'を開き、', uiPath('設定', 'グローバル リソース'), 'で有効にします。'],
        ]),
        p('どこかおかしい？', link('/guides/texture-pack-not-working', 'テクスチャパックが反映されないときの直し方'), '。'),
      ],
    },
    {
      id: 'inside',
      title: 'テクスチャパックの中身',
      body: [
        h3('Java版（.zip）'),
        ul([
          [code('pack.mcmeta'), '（zipの直下に必須）：パックの説明と、対応するゲームのバージョン。'],
          [code('pack.png'), '（任意）：パック一覧のアイコン。Minecraft自身のものは128×128で、32×32で表示されます。'],
          [code('assets/minecraft/textures/…'), '：元と同じフォルダーとファイル名で置いた画像。たとえば', code('assets/minecraft/textures/block/stone.png'), '。1.13より前のバージョンは', code('block'), 'と', code('item'), 'ではなく', code('blocks'), 'と', code('items'), 'フォルダーを使います。'],
          ['アニメーションテクスチャには、画像の隣に対応する', code('.png.mcmeta'), 'ファイルがあります。'],
        ]),
        h3('統合版（.mcpack）'),
        ul([
          [code('manifest.json'), '（直下に必須）：名前、2つの固有ID、更新のたびに上がるバージョン番号、対応する最も古いゲームのバージョン（ここでは標準で', code(`"min_engine_version": ${MIN_ENGINE}`), '）。'],
          [code('pack_icon.png'), '（任意）：パックのアイコン。'],
          [code('textures/'), '以下のテクスチャ。たとえば', code('textures/blocks/stone.png'), '。バニラのテクスチャには', code('.tga'), 'ファイルもあるので、元と同じ名前と拡張子を保ってください。'],
        ]),
        callout('tip', 'ファイル名が大事', 'Minecraftは、元とまったく同じパスのファイルだけを置き換えます。Java版のパスは小文字（a-z、0-9、_ - . と /）でなければなりません。Texture Pack Makerが自動で対応します。'),
        h3('フォルダー構成の比較'),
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
          ['', 'Java版 pack.mcmeta', '統合版 manifest.json'],
          [
            ['必須', 'はい、zipの直下', 'はい、.mcpackの直下'],
            ['パックの識別', 'ファイル名かフォルダー名', '2つの固有ID（UUID）'],
            ['ゲームのバージョン', `パックフォーマット番号（${LATEST}は${F(LATEST)}）`, [code('min_engine_version'), '（対応する最も古いバージョン）']],
            ['更新', 'ファイルを置き換える', 'IDはそのままでバージョン番号を上げる'],
          ],
        ),
      ],
    },
    {
      id: 'mcmeta',
      title: 'pack.mcmetaファイル（Java版）',
      body: [
        p('このファイルで、パックがどのバージョン向けかをMinecraftに伝えます。フォーマット番号はほぼアップデートのたびに変わり、Java版', LATEST, 'のリソースパックのフォーマットは', strong(F(LATEST)), 'です。', LATEST, '専用のパックは次のようになります：'),
        pre(mcmetaFor(LATEST, `Minecraft ${LATEST}用のパック`)),
        p(
          '1.21.9以降、パックは',
          code('min_format'),
          'と',
          code('max_format'),
          'で範囲を指定します。古いバージョンでも読み込ませたいパックには、さらに',
          code('pack_format'),
          'と',
          code('supported_formats'),
          'が必要です。Texture Pack Makerは、選んだバージョンと範囲に合った組み合わせを書き込みます。',
          link('/guides/minecraft-pack-format-versions', '全バージョンのパックフォーマット'),
          'もご覧ください。',
        ),
        callout('warn', '説明がない？', `Java版${LATEST}では、pack.mcmetaに説明がないパックや、正しいJSONでないパックは一覧にすら表示されません。pack.mcmetaはフォルダーの中ではなく、zipの直下に置いてください。`),
      ],
    },
    {
      id: 'by-hand',
      title: '手作業でテクスチャパックを作る',
      body: [
        p('好きな画像編集ソフトで自分でパックを組み立てることもできます。時間はかかりますが、パックの仕組みがよくわかります：'),
        h3('Java版'),
        steps([
          ['元のテクスチャを探します：', code('.minecraft'), 'フォルダーから', code('versions/<version>/<version>.jar'), 'をコピーし、コピーの拡張子を', code('.zip'), 'に変えて開きます。画像は', code('assets/minecraft/textures'), 'にあります。'],
          ['パック用の新しいフォルダーを作り、', code('pack.mcmeta'), '（下記参照）と、元と同じ', code('assets/minecraft/textures/…'), 'のフォルダーを用意します。'],
          '変えたいPNGだけをコピーして編集します。名前はそのまま、サイズの比率（16×16、32×32など）も保ちます。',
          ['フォルダーそのものではなく、フォルダーの', strong('中身'), 'をzipにして、', code('pack.mcmeta'), 'がzipの直下に来るようにします。zipを', code('resourcepacks'), 'に入れます。'],
        ]),
        h3('統合版'),
        steps([
          ['Mojangの', ext('https://github.com/Mojang/bedrock-samples', 'bedrock-samples'), 'リポジトリ（', code('resource_pack/textures'), '）から元のテクスチャを入手します。'],
          ['新しい固有ID（UUID）を2つ書いた', code('manifest.json'), 'と、', code('textures/'), '以下に編集した画像を置いたフォルダーを作ります。'],
          ['フォルダーの中身をzipにし、拡張子を', code('.zip'), 'から', code('.mcpack'), 'に変えて、開いてインポートします。'],
        ]),
        callout('tip', '面倒な作業はおまかせ', 'Texture Pack Makerなら、コピー、フォルダー名、pack.mcmeta、UUID、zip化をすべて自動で行い、描いている間もテクスチャを3Dモデル上で見られます。'),
      ],
    },
    {
      id: 'tips',
      title: 'いいパックを作るコツ',
      body: [
        ul([
          '小さく始めましょう：よく見るブロック（草、土、石、木）をいくつか描き直し、全部やる前にゲームで確認します。',
          'パック全体で解像度をそろえます。16×と64×が混ざるとちぐはぐに見えます。',
          '3Dブロックプレビューで、ブロックの各面のつながりを確認します。',
          '繰り返し並ぶブロックはタイル表示で確認し、つなぎ目が目立たないようにします。',
          '自分のパックは「選択中」の一番上に置きます。上にあるパックが優先されます。',
        ]),
      ],
    },
  ],
  faq: [
    {
      id: 'both',
      q: '1つのテクスチャパックでJava版と統合版の両方に使えますか？',
      a: [p('使えません。2つのエディションはファイルもフォルダーも違います。どちらかのエディション用に作り、', link('/texture-pack-converter', 'テクスチャパック変換ツール'), 'でもう一方に変換してください。', link('/guides/java-vs-bedrock-packs', 'Java版と統合版のパック'), '。')],
    },
    {
      id: 'free',
      q: 'ソフトをインストールする必要はありますか？',
      a: [p('ありません。Texture Pack Makerはパソコン、スマホ、タブレットのブラウザで動き、何もアップロードされません。')],
    },
    {
      id: 'edit',
      q: '既存のテクスチャパックを変更できますか？',
      a: [p('はい。Texture Pack Makerで', strong('パックを開く'), 'を選び、', code('.zip'), 'か', code('.mcpack'), 'を選びます。編集を続けて書き出し直せます。'), figure(SHOTS.openPack)],
    },
    {
      id: 'code',
      q: 'テクスチャパックを作るのにプログラミングの知識は必要ですか？',
      a: [p('必要ありません。テクスチャパックは画像と小さな説明ファイルだけで、そのファイルはTexture Pack Makerが書いてくれます。あなたは絵を描くだけです。')],
    },
    {
      id: 'older',
      q: '1.21.11や1.8.9のような古いバージョン用のテクスチャパックはどう作りますか？',
      a: [p('パックを作るときにそのバージョンを選んでください。そのバージョン自身のテクスチャとフォルダー名を読み込み、そのパックフォーマットを書き込みます。', link('/guides/minecraft-pack-format-versions', '全バージョンのパックフォーマット'), '。')],
    },
    {
      id: 'originals',
      q: 'Minecraftの元のテクスチャはどこにありますか？',
      a: [p('Java版はゲームの', code('.jar'), 'ファイルの中（', code('assets/minecraft/textures'), '）、統合版はMojangのbedrock-samplesリポジトリにあります。Texture Pack Makerなら、バージョンを選ぶとMojangから自動で読み込みます。')],
    },
    {
      id: 'mobile',
      q: 'スマホでテクスチャパックを作れますか？',
      a: [p('はい。Texture Pack Makerはパソコンや Chromebook と同じように、Android、iPhone、iPadのブラウザでも動きます。統合版なら、書き出した', code('.mcpack'), 'を開けばMinecraftに取り込まれます。')],
    },
    {
      id: 'time',
      q: 'テクスチャパックを作るのにどれくらいかかりますか？',
      a: [p('いくつかのブロックを変えるだけの小さなパックや、ダークモードのようなパック全体の効果なら数分です。数百枚のテクスチャを手描きする本格的なパックは何週間もかかることがありますが、途中でいつでも書き出して確認できます。')],
    },
    {
      id: 'hd',
      q: 'テクスチャパックの解像度はどれがいいですか？',
      a: [p('16×はバニラと同じで、いちばん早く描けます。32×や64×なら細かく描け、128×以上はリアル系のパック向けで、高性能なパソコンが必要です。パック全体で解像度はそろえましょう。')],
    },
  ],
  ctaLabel: 'Texture Pack Makerを開く',
};

const notWorking: GuideText = {
  image: SHOTS.packSettings,
  intro: [
    p(
      'テクスチャパックのトラブルの原因は、ほとんどが次の3つです。パックの説明ファイル（Java版は',
      code('pack.mcmeta'),
      '、統合版は',
      code('manifest.json'),
      '）がない、または場所が違う。パックが別のバージョン向けに作られている。テクスチャがMinecraftの探すパスにぴったり置かれていない。下から今の症状を探して、直し方を試してください。',
      anchor('error-messages', 'エラーメッセージの文面'),
      'からも探せます。',
    ),
    toolCallout('原因はパックドクターにおまかせ', [link('/pack-doctor', 'パックドクター'), 'にパックをドロップしてください。プレイしているバージョンのルールですべてのファイルをチェックし、見つけた問題をひとつずつ説明して、安全なものはワンクリックで修復し、修復したパックを渡します。'], { to: '/pack-doctor', label: 'パックをチェック', icon: 'potion' }),
  ],
  quick: {
    title: 'まずはここを確認',
    items: [
      ['Java版：zipを開くと、フォルダーではなく', code('pack.mcmeta'), 'と', code('assets'), 'がすぐに見える。'],
      'パックが遊んでいるバージョン向けに作られている（または対応範囲にそのバージョンが含まれている）。',
      'パックが「選択中」（Java版）や有効な一覧（統合版）にあり、同じテクスチャを変えるパックより上にある。',
      'ファイル名とフォルダーが元とまったく同じ（Java版は小文字）。',
    ],
  },
  sections: [
    {
      id: 'not-listed',
      title: 'パックが一覧に表示されない',
      body: [
        p('Java版は、zipやフォルダーの直下に正しい', code('pack.mcmeta'), 'がある場合だけパックを表示します。'),
        ul([
          [strong('フォルダーが二重：'), 'パックのフォルダーごとzipにすると、すべてが1階層深くなります（', code('MyPack.zip/MyPack/pack.mcmeta'), '）。フォルダーの中身をzipにしてください。'],
          [strong('pack.mcmetaが壊れている：'), `カンマや引用符が1つ欠けるだけで正しいJSONではなくなります。Java版${LATEST}では、説明のないパックも表示されません。`],
          [strong('フォルダーが違う：'), 'zipは', code('shaderpacks'), 'や', code('mods'), 'ではなく', code('resourcepacks'), 'に入れます。', uiPath(OPTIONS, PACKS, OPEN_FOLDER), 'で正しいフォルダーを開けます。'],
          [strong('ダウンロード途中・ブロックされている：'), 'ブラウザが途中までのファイルを', code('.crdownload'), 'や', code('.part'), 'として保存していることがあります。もう一度ダウンロードしてください。'],
        ]),
      ],
    },
    {
      id: 'version',
      title: '「旧バージョン向けに制作」「新バージョン向けに制作」',
      body: [
        p(
          'Java版は',
          code('pack.mcmeta'),
          'のパックフォーマットを自分の番号と比べています（',
          LATEST,
          'は',
          strong(F(LATEST)),
          '）。テクスチャだけを変えるパックなら、',
          strong('はい'),
          'を押せばたいてい動きますが、ないテクスチャや名前の変わったテクスチャがおかしく見えることがあります。きちんと直すには、自分のバージョン向けに書き出し直すか、そのバージョンを含む対応範囲を設定します。自分で作っていない古いパックなら、',
          link('/texture-pack-converter', 'テクスチャパック変換ツール'),
          'がテクスチャを自分のバージョンの名前に変え、新しいpack.mcmetaを書き出します。',
        ),
        p(
          '1.21.9以降、',
          code('pack_format'),
          'の番号しかないパックや、新しいルールに合わない項目があるパックは、',
          el('em', null, '破損または非対応'),
          'と表示されることがあります。新しいパックは',
          code('min_format'),
          'と',
          code('max_format'),
          'を使います。',
          link('/guides/minecraft-pack-format-versions', '全バージョンのパックフォーマット'),
          '。',
        ),
        figure(SHOTS.packSettings),
      ],
    },
    {
      id: 'purple',
      title: '紫と黒のブロック',
      body: [
        p(
          '紫と黒のチェック柄は「テクスチャが見つからない」ことを表します。モデルが、そのパスに存在しない画像を求めています。ファイル名が変わった、フォルダーが違う、別のバージョンのフォルダー名を使っている、などが原因です。たとえば1.13より前のバージョンは',
          code('textures/blocks'),
          'と',
          code('textures/items'),
          '、1.13以降は',
          code('textures/block'),
          'と',
          code('textures/item'),
          'を使います。',
        ),
        p('独自のモデルを追加した場合は、その中のテクスチャのパスをすべて確認してください。Texture Pack Makerで作ったパックは、選んだバージョンと同じパスを正確に使います。'),
      ],
    },
    {
      id: 'some-textures',
      title: '一部のテクスチャしか変わらない',
      body: [
        ul([
          [strong('名前やパスが1文字違う：'), 'ファイルは元とまったく同じ名前とフォルダーでなければなりません。Java版は大文字や空白を含むパスを無視します。'],
          [strong('別のパックが優先されている：'), '一覧で上にあるパックが同じテクスチャを置き換えます。自分のパックをいちばん上に移すか、', link('/merge-texture-packs', 'テクスチャパックを結合'), 'で好きな順番に1つにまとめてください。'],
          [strong('そのブロックの別のファイル：'), '複数の画像を使うブロックがあります（かまどの正面・側面・上面、草ブロックの上面・側面・側面の重ね）。すべて編集するか、3Dプレビューでどの画像がどこに使われるか確認してください。'],
          [strong('統合版で画像の形式が違う：'), '統合版のバニラテクスチャには', code('.tga'), 'ファイルもあります。元と同じ名前と形式にしないと置き換わりません。'],
        ]),
      ],
    },
    {
      id: 'grey',
      title: '草や葉が灰色に見える',
      body: [
        p(
          '画像ファイルではそれが普通です。草、葉、ツタ、水などのテクスチャは灰色で保存され、バイオームごとにゲームが色をつけます。明るい灰色で塗り、ゲームで確認してください。緑で塗ると、ゲームが色をつけたときにずっと暗く、または変な色に見えます。',
        ),
      ],
    },
    {
      id: 'animation',
      title: 'アニメーションテクスチャが縦長の帯になる',
      body: [
        p(
          'アニメーションテクスチャは、コマを縦に積み重ねた縦長の画像と、同じ名前の',
          code('.png.mcmeta'),
          'ファイル（たとえば',
          code('sea_lantern.png.mcmeta'),
          '）でできています。このファイルがないと、Java版は帯全体を1つのブロックに押し込めます。統合版はアニメーションテクスチャを',
          code('textures/flipbook_textures.json'),
          'に登録します。Texture Pack Makerは、アニメーションのコマを編集するとこれらのファイルを書き出します。',
        ),
      ],
    },
    {
      id: 'all-off',
      title: 'リソースパックがすべてオフになった（Java版）',
      body: [
        p(
          'コンパイルできないシェーダーを含むリソースパックがあると、Java版はすべてのパックをオフにして標準に戻します。Mojangはこれらのシェーダーファイルをよく変更するため、別のバージョン向けに作られたバニラのシェーダーパックでよく起こります。パックを外すか、自分のバージョン向けに書き出し直してください。',
          link('/shaders', 'シェーダー作成ツール'),
          'が書き出すシェーダーは、すべて事前にコンパイルチェックされています。',
        ),
      ],
    },
    {
      id: 'bedrock-import',
      title: '統合版：インポートに失敗した',
      body: [
        ul([
          [strong('インポート失敗：'), code('manifest.json'), 'がない、正しくない、またはファイルの直下にありません。パックを書き出し直して、新しいファイルを開いてください。'],
          [strong('パックの重複：'), '同じIDと同じバージョン番号のパックがすでに入っています。バージョンを上げるか（Texture Pack Makerは書き出すたびに上げます）、', uiPath('設定', 'ストレージ'), 'で古いものを削除してください。'],
          [strong('ファイルの種類が違う：'), 'Java版の', code('.zip'), 'を', code('.mcpack'), 'に名前変更しても動きません。統合版には専用のファイルとフォルダーが必要です。', link('/texture-pack-converter', 'テクスチャパック変換ツール'), 'で変換してください。'],
          [strong('ゲーム機：'), 'Xbox、PlayStation、Switchではファイルをインポートできません。パックを含むワールド、Realm、サーバーに参加してください。'],
        ]),
      ],
    },
    {
      id: 'bedrock-nothing',
      title: '統合版：インポートしたのに何も変わらない',
      body: [
        ul([
          ['有効にします：', uiPath('設定', 'グローバル リソース', 'マイ パック'), 'でパックを選び、', strong('有効化'), 'を押します。1つのワールドだけなら', uiPath('ワールドを編集', 'リソースパック'), 'を使います。'],
          '同じテクスチャを変える、ほかの有効なパックより上に移します。',
          ['パックがあなたより新しいゲームを必要としているなら、', code('min_engine_version'), 'が高すぎます。Minecraftを更新するか、最小バージョンを下げて書き出してください。'],
          '従来のグラフィック向けのパックは、バイブラントビジュアルズがオンだと見た目が変わったりオフにされたりします。グラフィックモードを切り替えてみてください。',
        ]),
      ],
    },
    {
      id: 'shaders',
      title: 'シェーダーパックが表示されない',
      body: [
        ul([
          ['IrisやOptiFineのシェーダーパックは、', code('resourcepacks'), 'ではなく、', uiPath(OPTIONS, VIDEO, IRIS_SHADERS), 'から開く', code('shaderpacks'), 'フォルダーに入れます。'],
          ['IrisにはOpenGLが必要です。Java版26.2以降で「Vulkanでは動作しない」と出たら、', strong('グラフィックスAPI'), 'を', strong('デフォルト'), 'か', strong('OpenGLを優先'), 'にしてください。'],
          ['バニラ（MODなし）のシェーダーパックはリソースパックで、作ったバージョンでしか動きません。', link('/guides/make-shaders-without-mods', 'MODなしのシェーダー'), '。'],
        ]),
      ],
    },
    {
      id: 'error-messages',
      title: 'エラーメッセージ（ゲームの表示そのまま）',
      body: [
        p(
          'リソースパックに問題があるときにMinecraftが表示するメッセージを、ゲームの日本語ファイルからそのまま写しました（Java版26.3、統合版1.26.50）。ゲームが名前や数字を入れる部分は「…」にしています。表示された文の一部をこのページで検索（Ctrl + F）してください。',
        ),
        h3('Java版'),
        gameMessage(
          ['非対応', '（旧バージョン向けに制作）'],
          'リソースパックの一覧でパックにマウスを合わせると赤く表示されます。パックフォーマットがゲームより古いという意味です（英語では',
          el('span', { lang: 'en' }, '“Made for an older version of Minecraft”'),
          '）。新しいバージョン向けのパックは「（新バージョン向けに制作）」、1.21.9以降でゲームが対応バージョンを読み取れないパックは「（破損または非対応）」と表示されます。',
          strong('直し方：'),
          '自分のバージョン向けに書き出し直すか、古いパックなら',
          link('/texture-pack-converter', 'テクスチャパック変換ツール'),
          'で更新します。詳しくは',
          anchor('version', '「旧バージョン向けに制作」「新バージョン向けに制作」'),
          'へ。',
        ),
        gameMessage(
          ['このパックを読み込みますか？', 'このパックは古いバージョンのMinecraft向けに作られたため、正しく動作しない可能性があります。'],
          'そのようなパックを',
          strong('選択中'),
          'に移すと出ます。新しいパックなら2行目は「このパックは新しいバージョンのMinecraft向けに作られたもので、正しく動作しない可能性があります。」、破損したパックなら「このパックは破損しているか未知のバージョンのMinecraft向けに作られたもので、正常に動作しない可能性があります。」です。',
          strong('はい'),
          'を押せばそのまま読み込み、テクスチャだけを変えるパックならたいてい動きます。',
          strong('直し方：'),
          link('/pack-doctor', 'パックドクター'),
          'が',
          code('pack.mcmeta'),
          'を自分のバージョン向けに書き直します（',
          link('/guides/minecraft-pack-format-versions', '全バージョンのパックフォーマット'),
          '）。',
        ),
        gameMessage(
          ['パックでない項目', '以下の項目は有効なパックではないため、コピーされませんでした', '…'],
          'リソースパックの画面にファイルをドラッグしたあとに出ます（1.20.2以降）。そのzipやフォルダーの直下に',
          code('pack.mcmeta'),
          'が見つからなかったという意味です。シェーダーパックや統合版の',
          code('.mcpack'),
          'でも出ます。',
          strong('直し方：'),
          anchor('not-listed', 'パックが一覧に表示されない'),
          'を見てください。統合版のパックは',
          link('/texture-pack-converter', 'テクスチャパック変換ツール'),
          'でJava版のパックに変換できます。',
        ),
        gameMessage(
          ['リソースの再読み込みに失敗しました', 'リソースパックのエラーを検出しました'],
          '画面の隅に出る通知です。パックの読み込み中に、または（2行目があるときは1.21.2以降で）プレイ中に、パックが原因のエラーが起きました。多くはバニラのシェーダーパックのシェーダーです。Minecraftはリソースパックをすべてオフにして標準の見た目に戻しています。',
          strong('直し方：'),
          anchor('all-off', 'リソースパックがすべてオフになった'),
          'を見てください。',
          code('logs/latest.log'),
          'に失敗したファイル名が出ます。',
          link('/pack-doctor', 'パックドクター'),
          'は壊れたJSONや画像を見つけます。',
        ),
        gameMessage(
          ['…個中…個のパックのダウンロードに失敗しました'],
          'リソースパックを送ってくるサーバーに入ったときに出ます（1.20.3以降）。ダウンロードがうまくいきませんでした。',
          strong('直し方：'),
          'もう一度入り直してください。自分のサーバーなら、',
          code('server.properties'),
          'のリンクはzipを直接ダウンロードできるもの（Webページではないもの）にし、zipは250 MB未満にして、',
          code('resource-pack-sha1'),
          'はファイルと一致させるか空にします。',
        ),
        h3('統合版'),
        p(
          'インポートの問題は画面の上に表示されます。',
          code('manifest.json'),
          'についてのメッセージはコンテンツ ログに書かれます。',
          uiPath('設定', 'クリエイター'),
          'を開き、',
          strong('コンテンツ ログの履歴'),
          'を選んでください。',
        ),
        gameMessage(
          ["'…' のインポート失敗", '重複したパックを検出'],
          '同じUUIDと同じバージョンのパックがすでに入っています。たいていは同じパックの古いコピーです。',
          strong('直し方：'),
          code('manifest.json'),
          'のバージョンを上げる（Texture Pack Makerは書き出すたびに上げます）か、',
          uiPath('設定', 'ストレージ'),
          'で古いコピーを削除してからインポートし直します。',
        ),
        gameMessage(
          ["'…' のインポート失敗", '詳細は出力ログをご覧ください'],
          '統合版がファイルをパックとして読めませんでした。2行目が「有効な ZIP アーカイブではありません」のときは、ファイルがzipではないか、ダウンロードが途中で切れています。',
          strong('直し方：'),
          anchor('bedrock-import', '統合版：インポートに失敗した'),
          'を見て、',
          link('/pack-doctor', 'パックドクター'),
          'でファイルをチェックしてください。',
        ),
        gameMessage(
          ['パック内のマニフェストが見つかりません。'],
          'パックの直下に',
          code('manifest.json'),
          'がありません。フォルダーが1段深いか、Java版のパック（代わりに',
          code('pack.mcmeta'),
          'がある）です。',
          strong('直し方：'),
          'パックのフォルダーそのものではなく、中身をzipにします。Java版のパックは',
          link('/texture-pack-converter', 'テクスチャパック変換ツール'),
          'で統合版用に変換します。',
        ),
        gameMessage(
          ["パック マニフェスト内で指定された 'pack.name' エレメントの値が無効です。リソースパックをデフォルトにします。"],
          '引用符の中はゲームが入れる部分で、',
          code('pack.name'),
          'と表示されることがよくあります（英語では',
          el('span', { lang: 'en' }, "“Provided 'pack.name' element has an invalid value in pack manifest; Defaulting to resource pack.”"),
          '）。統合版が',
          code('manifest.json'),
          'のパックの種類（',
          code('"modules"'),
          'の中の',
          code('"type"'),
          '）を認識できず、リソースパックとして読み込んでいます。',
          strong('直し方：'),
          'リソースパックのモジュールの種類はぴったり',
          code('"resources"'),
          'にします（ビヘイビアーパックは',
          code('"data"'),
          '、スキンパックは',
          code('"skin_pack"'),
          '）。',
          link('/pack-doctor', 'パックドクター'),
          'でチェックできます。',
        ),
        gameMessage(
          ['パック マニフェストとスタックを解析できません: …'],
          code('manifest.json'),
          'が正しいJSONではありません。カンマや引用符が足りない、最後の項目のあとにカンマがある、かっこが1つ多い、などです。',
          strong('直し方：'),
          link('/pack-doctor', 'パックドクター'),
          'が間違いのある行を示し、動くマニフェストを書き出せます。',
        ),
        gameMessage(
          ["指定された UUID '…' エレメントは、既にパック マニフェストに存在します。"],
          'UUIDがぶつかっています。ヘッダーとモジュールが同じUUIDを使っているか、入っている別のパックがすでに使っています。パックごとに別のUUIDが必要です。',
          strong('直し方：'),
          link('/pack-doctor', 'パックドクター'),
          'が新しいUUIDを付けます。古いコピーは',
          uiPath('設定', 'ストレージ'),
          'で削除してください。',
        ),
        gameMessage(
          ['依存関係が失われています', 'このパックは 1 つ以上の依存関係が失われています。それでも適用しますか?'],
          '入っていない別のパックを',
          code('manifest.json'),
          'の',
          code('"dependencies"'),
          "で指定しているパックを有効にすると出ます。多くはアドオンのもう半分です。コンテンツ ログにはその名前が「ID '…'、バージョン '…' の依存関係が失われています。」と出ます。",
          strong('直し方：'),
          '対になるビヘイビアーパックやリソースパックもインポートします。テクスチャパックだけなら依存関係はいりません。',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'why-red',
      q: 'リソースパックの一覧でパックが赤く表示されるのはなぜ？',
      a: [p('赤は、パックのフォーマットがゲームのバージョンと合っていないことを示します。それでも動くことはありますが、確実にするなら自分のバージョン向けに書き出し直してください。')],
    },
    {
      id: 'reload',
      q: 'パックを変えたらMinecraftを再起動する必要がありますか？',
      a: [p('ありません。Java版ではF3 + Tでリソースパックを再読み込みするか、パックをオフにしてからオンにします。統合版ではワールドから出て入り直します。')],
    },
    {
      id: 'server',
      q: 'サーバーでテクスチャが変わるのはなぜ？',
      a: [p('サーバーは独自のリソースパックを送ることができ、それはあなたのパックより上に来ます。マルチプレイ画面のサーバー設定で断れますが、必須にしているサーバーもあります。')],
    },
    {
      id: 'pack-name-error',
      q: "「パック マニフェスト内で指定された 'pack.name' エレメントの値が無効です」とはどういう意味ですか？",
      a: [
        p(
          '統合版が',
          code('manifest.json'),
          'のパックの種類を認識できず、リソースパックとして読み込んでいるという意味です（「リソースパックをデフォルトにします。」）。テクスチャパックなら、モジュールの',
          code('"type"'),
          'を',
          code('"resources"'),
          'にしてください。',
          link('/pack-doctor', 'パックドクター'),
          'でマニフェストをチェックできます。',
        ),
      ],
    },
  ],
  ctaLabel: 'パックドクターでパックを修復',
};

const install: GuideText = {
  intro: [
    p(
      strong('Java版'),
      'では、パックの',
      code('.zip'),
      'を',
      code('resourcepacks'),
      'フォルダーに入れ、「設定 › リソースパック」でオンにします。',
      strong('統合版'),
      'では、',
      code('.mcpack'),
      'ファイルを開くとMinecraftに取り込まれるので、「設定 › グローバル リソース」で有効にします。Java版のシェーダーパックにはIrisかOptiFineが必要です。',
    ),
  ],
  quick: {
    title: 'かんたんな答え',
    items: [
      ['Java版：', uiPath(OPTIONS, PACKS, OPEN_FOLDER), 'に', code('.zip'), 'を入れ、パックを「選択中」に移して「完了」をクリック。'],
      ['統合版：', code('.mcpack'), 'ファイルを開き、', uiPath('設定', 'グローバル リソース'), 'で有効にする。'],
      ['シェーダー（Java版）：IrisかOptiFineを入れ、シェーダーのzipを', code('shaderpacks'), 'フォルダーに入れる。'],
    ],
  },
  howto: { name: 'Minecraft Java版にリソースパックを入れる方法', steps: INSTALL_JAVA_STEPS },
  sections: [
    {
      id: 'java',
      title: 'Java版にリソースパックを入れる',
      body: [steps(INSTALL_JAVA_STEPS), h3('resourcepacksフォルダーはどこ？'), folderTable('resourcepacks', FOLDER)],
    },
    {
      id: 'order',
      title: '複数のパックを使う',
      body: [
        p(
          'パックはいくつでもオンにできます。2つのパックが同じテクスチャを変えている場合は、',
          strong('選択中'),
          '（Java版）や有効な一覧（統合版）で上にあるほうが優先され、変えていない部分は下のパックのものが使われます。よくある使い方は、自分で調整した小さなパックを上に、まるごとのパックを下に置く方法です。',
        ),
        p('重ねたパックを1つのパックにまとめたいとき（共有したいときや、リソースパックを1つしか送れないサーバー用）は、', link('/merge-texture-packs', 'テクスチャパックを結合'), 'を使います。同じルールで、一覧のいちばん上のパックが優先されます。'),
        p('Lunar ClientやBadlion Clientなどのサードパーティ製ランチャーも、標準で', code('.minecraft'), '内の同じ', code('resourcepacks'), 'フォルダーを使い、パックをオンにする独自のリソースパックメニューがあります。'),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版に.mcpackを入れる',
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
                  [code('.mcpack'), 'をダブルクリックします。Minecraftが開き、', el('em', null, 'インポート開始...'), 'のあとにインポート完了と表示されます。'],
                  [uiPath('設定', 'グローバル リソース', 'マイ パック'), 'でパックを選び、', strong('有効化'), 'を押します。'],
                ]),
              ],
            },
            {
              value: 'mobile',
              label: 'Android・iOS',
              icon: 'smartphone',
              content: [
                steps([
                  ['スマホやタブレットに', code('.mcpack'), 'をダウンロードします。'],
                  [strong('Android：'), 'ダウンロードやファイルアプリから開き、Minecraftを選びます。', strong('iPhone / iPad：'), 'ファイルアプリでタップし、', uiPath('共有', 'Minecraft'), 'を選びます。'],
                  [uiPath('設定', 'グローバル リソース'), 'で有効にします。'],
                ]),
              ],
            },
            {
              value: 'console',
              label: 'ゲーム機',
              icon: 'gamepad',
              content: [p('Xbox、PlayStation、Switchではファイルをインポートできません。PCやスマホでワールドにパックを追加してそのワールドに参加するか、パックを含むRealmやサーバーで遊んでください。')],
            },
          ],
          UI_JA.platform,
        ),
        callout('tip', '1つのワールドだけ？', 'グローバル リソースではなく、', uiPath('ワールドを編集', 'リソースパック'), 'を開いてそこでパックを有効にします。'),
      ],
    },
    {
      id: 'shaders',
      title: 'シェーダーパックを入れる',
      body: [
        ul([
          [strong('Iris（Java版）：'), ext('https://www.irisshaders.dev/', 'irisshaders.dev'), 'のインストーラーでIrisを入れ、Irisのプロフィールで一度プレイしてから、', uiPath(OPTIONS, VIDEO, IRIS_SHADERS), 'を開いて', strong('パックフォルダーを開く...'), 'をクリックし、zipを入れます。'],
          [strong('OptiFine（Java版）：'), uiPath(OPTIONS, VIDEO, 'シェーダーの詳細設定...'), 'から', strong('シェーダーフォルダー'), 'を開きます。'],
          [strong('バニラシェーダー（Java版・MODなし）：'), 'リソースパックなので、ほかのパックと同じく', code('resourcepacks'), 'フォルダーに入れます。'],
          [strong('バイブラントビジュアルズ（統合版）：'), code('.mcpack'), 'を開いて有効にし、', uiPath('設定', 'ビデオ', 'グラフィックモード'), 'をバイブラントビジュアルズにします。'],
        ]),
        folderTable('shaderpacks', FOLDER),
      ],
    },
    {
      id: 'skins',
      title: 'スキンを入れる',
      body: [
        ul([
          [strong('Java版：'), 'Minecraft Launcher › スキン › 新しいスキンで、クラシックかスリムを選び、PNGを参照して「保存して使用」をクリック。minecraft.netのプロフィールからアップロードすることもできます。'],
          [strong('統合版：'), 'スキンパックの', code('.mcpack'), 'を開き、着せ替え › クラシック スキンでスキンを選ぶか、そこでPNGを1枚インポートします。'],
        ]),
        p('詳しくは', link('/guides/make-a-skin', 'Minecraftのオリジナルスキンの作り方'), 'をご覧ください。'),
      ],
    },
    {
      id: 'troubleshooting',
      title: 'パックが動かない？',
      body: [
        p('よくある問題をまとめました。', link('/guides/texture-pack-not-working', '原因と直し方をすべて見る'), '。'),
        table(
          ['症状', '原因', '直し方'],
          [
            ['「旧バージョン向けに制作」「新バージョン向けに制作」', 'pack.mcmetaのパックフォーマットがゲームと合っていない。', '自分のバージョン向けに書き出し直すか、対応範囲を広げる。テクスチャだけのパックなら「はい」でたいてい動く。'],
            ['「破損または非対応」（Java版1.21.9以降）', 'pack.mcmetaにpack_formatしかない、または項目がルールに合っていない。', 'min_formatとmax_formatを書き込むTexture Pack Makerで書き出し直す。'],
            ['パックが一覧にまったく表示されない', 'pack.mcmetaがない、zipの直下にない、正しいJSONでない、または説明がない。', 'zipを開いたとき、フォルダーではなくpack.mcmetaとassetsがすぐ見えるようにする。'],
            ['統合版でインポートに失敗する', 'manifest.jsonがない、ファイルの直下にない、または正しくない。', '.mcpackとして書き出し直し、新しいファイルを開く。'],
            ['統合版のパックで何も変わらない', '上にある別のパックが同じテクスチャを置き換えている。', '有効な一覧で自分のパックをいちばん上に移す。'],
          ],
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'unzip',
      q: 'リソースパックは解凍したほうがいいですか？',
      a: [p('いいえ。Java版はzipのままのパックを直接読み込めます。pack.mcmetaが直下にあれば解凍したフォルダーでも動きますが、zipのままのほうが簡単です。')],
    },
    {
      id: 'order',
      q: '2つのパックが同じテクスチャを変えている場合、どちらが優先されますか？',
      a: [p('「選択中」（Java版）や有効な一覧（統合版）で上にあるほうです。', link('/merge-texture-packs', 'テクスチャパックを結合'), 'も、同じ順番で複数のパックを1つにまとめます。')],
    },
    {
      id: 'realms',
      q: 'ゲーム機のプレイヤーもカスタムパックを使えますか？',
      a: [p('ファイルのインポートではできません。パックを含むワールド、Realm、サーバーに参加すれば使えます。')],
    },
  ],
  ctaLabel: 'すべての環境の導入ガイド',
};

const packFormats: GuideText = {
  maker: {
    title: 'pack.mcmeta作成ツール',
    lead: 'パックが対応するJava版のバージョンを選んで、ファイルをコピーしましょう。Texture Pack Makerの書き出しと同じルールで作られます。',
    worksOn: '対応バージョン',
    one: '1つのバージョン',
    range: 'バージョンの範囲',
    version: 'Minecraftのバージョン',
    from: '最も古いバージョン',
    to: '最も新しいバージョン',
    description: 'パックの説明',
    defaultDescription: 'マイリソースパック',
    copy: 'コピー',
    copied: 'コピーしました',
    copyFailed: '選択したテキストをCtrl+C（または⌘C）でコピーしてください',
    download: 'ダウンロード',
    format: (f) => `パックフォーマット ${f}`,
    formats: (r) => `パックフォーマット ${r}`,
    notes: {
      new: '1.21.9以降は`min_format`と`max_format`を読みます。`max_format`に整数だけを書くと、そのマイナーバージョンすべてが対象になります。',
      all: '範囲が1.21.9をまたぐので、すべての項目が入ります。1.21.9以降は`min_format`と`max_format`、1.20.2〜1.21.8は`supported_formats`、それより古いバージョンは`pack_format`を読みます。',
      supported: '`pack_format`は古いバージョンが比べる番号で、`supported_formats`は1.20.2〜1.21.8に、このパックが使えるすべてのフォーマットを伝えます。',
      single: 'Minecraftは`pack_format`を自分の番号と比べます。ほかのバージョンではバージョンの警告が出ますが、パックはそのまま有効にできます。',
      older: '1.20.2より前のバージョンは`pack_format`しか読まないため、この範囲の一部のバージョンではバージョンの警告が出ます。テクスチャだけのパックなら、有効にすればそのまま使えます。',
    },
  },
  intro: [
    p(
      'Java版のリソースパックは、',
      code('pack.mcmeta'),
      'ファイルに',
      strong('パックフォーマット'),
      'の番号を書き、Minecraftは自分の番号と比べてパックが合うかを判断します。',
      strong(`Minecraft Java版${LATEST}のリソースパックのフォーマットは${F(LATEST)}です。`),
      'リソースパックは1.6.1から始まりました。それより前のバージョンは仕組みの違うテクスチャパックを使っていました。',
    ),
  ],
  quick: {
    title: `かんたんな答え：Minecraft ${LATEST}`,
    items: [
      ['リソースパックのフォーマット：', strong(F(LATEST)), '。'],
      [code('pack.mcmeta'), 'には', code(`"min_format": ${minFormat(LATEST)}`), 'と', code(`"max_format": ${maxFormat(LATEST)}`), 'を書きます（1.21.9以降、フォーマットはメジャー番号とマイナー番号に分かれています）。'],
      ['古いバージョンでも使うパックには、さらに', code('pack_format'), 'と', code('supported_formats'), 'が必要です。全バージョンは下の表のとおりです。'],
    ],
  },
  sections: [
    {
      id: 'table',
      title: 'Java版の全リリースのリソースパックフォーマット',
      body: [
        p('1.6.1から', LATEST, 'までのすべての正式リリースです。スナップショット、プレリリース、リリース候補には別の番号があります。'),
        table(
          ['パックフォーマット', 'Minecraft Java版のバージョン'],
          formatGroups()
            .reverse()
            .map((g) => [g.format, g.versions.join(', ')]),
          'guide-table formats-table',
        ),
        p(
          '1.21.9の開発サイクル以降、フォーマットにはマイナー番号もつきます。',
          F(MINOR_EXAMPLE),
          `（${MINOR_EXAMPLE}）はメジャー${formatParts(MINOR_EXAMPLE).major}、マイナー${formatParts(MINOR_EXAMPLE).minor}という意味です。Mojangは、古いパックを壊さない追加のときにマイナー番号を上げます。マイナー番号が0のときは、${LATEST}の${F(LATEST)}のように省略して書きます。`,
        ),
      ],
    },
    {
      id: 'eras',
      title: 'pack.mcmetaの移り変わり',
      body: [
        table(
          ['ゲームのバージョン', 'ゲームが読む項目'],
          [
            ['1.6.1 – 1.8.7', [code('pack_format'), 'と', code('description'), '。バージョンの確認はまったくないので、どの番号でも読み込まれます。']],
            ['1.8.8 – 1.20.1', [code('pack_format'), 'だけ。ゲームの番号と同じなら対応とみなし、違えば警告が出ますが使うことはできます。']],
            ['1.20.2 – 1.21.8', [code('pack_format'), '（必須）と、任意の範囲指定', code('supported_formats'), '（例：', code('[15, 64]'), '）。']],
            [`1.21.9 – ${LATEST}`, [code('min_format'), 'と', code('max_format'), '（両方必須）。範囲がフォーマット64以下まで及ぶパックは、', code('pack_format'), 'と', code('supported_formats'), 'も必要です。1.21.9以降専用のパックは', code('supported_formats'), 'を使ってはいけません。']],
          ],
        ),
      ],
    },
    {
      id: 'examples',
      title: '例',
      body: [
        h3(`Java版${LATEST}専用`),
        pre(mcmetaFor(LATEST, `Minecraft ${LATEST}用のパック`)),
        p(code('max_format'), `に数字だけを書くと「マイナー番号は問わない」という意味になり、${maxFormat(LATEST)}なら${maxFormat(LATEST)}.xもすべて含まれます。マイナー番号のあるフォーマットでは特に大事で、${maxFormat(MINOR_EXAMPLE)}なら${MINOR_EXAMPLE}の${F(MINOR_EXAMPLE)}も含まれますが、`, code(`[${maxFormat(MINOR_EXAMPLE)}, 0]`), `と書くと${MINOR_EXAMPLE}には古すぎるパックになります。`),
        h3(`1.20.1から${LATEST}まで`),
        pre(mcmetaRange('1.20.1', LATEST, `Minecraft 1.20.1 - ${LATEST}用のパック`)),
        p('1.20.1は', code('pack_format'), 'を、1.20.2〜1.21.8は', code('supported_formats'), 'を、1.21.9以降は', code('min_format'), 'と', code('max_format'), 'を読みます。'),
        h3('1.20.1（と1.20）専用'),
        pre(mcmetaLegacy('1.20.1', 'Minecraft 1.20.1用のパック')),
        callout('tip', 'ツールにおまかせ', 'Texture Pack Makerでバージョンを選び、必要ならPackタブで対応範囲を選ぶだけ。書き出したパックには、各バージョンに必要な項目がぴったり入ります。'),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版は？',
      body: [
        p(
          '統合版のパックにはパックフォーマットの番号がありません。',
          code('manifest.json'),
          'は',
          code('"format_version": 2'),
          'と、',
          code(MIN_ENGINE),
          'のような',
          code('min_engine_version'),
          'を使います。統合版のバージョン番号は今は年にもとづいています（26.0は2026年2月に公開）が、マニフェストは昔の書き方のままなので、26.50は',
          code('[1, 26, 50]'),
          'と書きます。',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'latest',
      q: `Minecraft ${LATEST}のリソースパックのフォーマットは？`,
      a: [p(`${F(LATEST)}です。${LATEST}専用のパックなら、pack.mcmetaに"min_format": ${minFormat(LATEST)}と"max_format": ${maxFormat(LATEST)}を書きます。`)],
    },
    {
      id: '1211',
      q: '1.21.1と1.20.1のパックフォーマットは？',
      a: [p(`1.21と1.21.1は${F('1.21.1')}、1.20と1.20.1は${F('1.20.1')}です。1.8.9と、1.6.1以降のそれより古い1.xは${F('1.8.9')}です。`)],
    },
    {
      id: 'broken',
      q: 'パックに「破損または非対応」と表示されるのはなぜ？',
      a: [p('1.21.9以降では、大きなpack_format（64より上）だけがあり、min_format / max_formatがないパックはチェックに通りません。それでも有効にはできますが、両方の項目を追加するのがおすすめです。')],
    },
  ],
  ctaLabel: '正しいフォーマットでパックを作る',
};

const makeASkin: GuideText = {
  image: SHOTS.skin2d,
  intro: [
    p(
      'Minecraftのスキンは、プレイヤーのモデルを包む64×64ピクセルのPNG画像です。統合版では128×128ピクセルのHDスキンも使えます。スキンはブラウザで無料で作れます。クラシックかスリムの腕を選び、平らなテンプレートか3Dモデルに直接描いて、髪や服のための2つ目のレイヤーを足したら、Java版や統合版で着るだけです。このガイドでは',
      link('/skins', 'スキンエディター'),
      'での手順をひとつずつ追い、テンプレートと2つのレイヤーの仕組み、各エディションへのスキンの入れ方を説明します。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      [link('/skins', 'スキンエディター'), 'を開き、クラシックかスリムの腕と、最初のスキンを選びます。'],
      'ベースレイヤーを塗り、外側のレイヤーに髪や帽子、上着を足します。3Dプレビューで確認しながら進めましょう。',
      [code('.png'), 'を書き出します。Java版はMinecraft Launcher、統合版は着せ替えで使います。'],
      ['統合版用に何枚も作るなら、', link('/skin-pack-maker', 'スキンパック作成ツール'), 'でまとめられます。'],
    ],
  },
  howto: { name: 'Minecraftのオリジナルスキンをオンラインで作る方法', steps: SKIN_STEPS },
  sections: [
    { id: 'steps', title: '手順', body: [steps(SKIN_STEPS), figure(SHOTS.skin2d)] },
    {
      id: 'classic-slim',
      title: 'クラシックとスリム、どちらの腕？',
      body: [
        p('2つのプレイヤーモデルの違いは腕だけです。', strong('クラシック'), '（スティーブ）の腕は幅4ピクセル、', strong('スリム'), '（アレックス）の腕は幅3ピクセルで、頭、体、脚は同じです。'),
        ul([
          '腕を塗る前にモデルを決めましょう。袖や袖口、手はどちらかの幅に合わせて描くことになります。',
          ['あとで変えたくなったら、エディターで', strong('腕'), 'を切り替えます。体の隣の列を削るか繰り返して腕のピクセルを変換するので、袖や手の位置がずれません。'],
          'アップロードするときも同じモデルを選びます。違うと、ゲーム内で腕が引き伸ばされたり欠けたりして見えます。',
        ]),
      ],
    },
    {
      id: 'template',
      title: 'スキンテンプレートの仕組み',
      body: [
        ul([
          ['画像は', strong('64×64'), 'ピクセルです。Java版1.7.10以前は、左腕と左脚が独立していない古い', strong('64×32'), 'の形式を使います。統合版は', strong('128×128'), 'のHDスキンにも対応しています。'],
          ['レイヤーは2つあります。', strong('ベースレイヤー'), 'が体で、', strong('外側レイヤー'), '（帽子、上着、袖、ズボンのすそ）はそのすぐ外側に浮いていて、透明にもできます。'],
          [strong('クラシック'), '（スティーブ）の腕は幅4ピクセル、', strong('スリム'), '（アレックス）は3ピクセルです。描いたときと同じモデルでスキンを登録してください。'],
          'テンプレートの使わない部分は、完全に透明のままにしておきます。',
        ]),
        p(
          '体の各部位は箱を平らに開いた形です。テンプレートでは上に上面と底面、その下に右・正面・左・背面が並びます。頭は8×8×8ピクセル、体は8×12×4、脚は1本4×12×4、腕は1本4×12×4（スリムは3×12×4）です。スキンエディターでテンプレートにカーソルを合わせると、そのピクセルがどの部位のどの面かがわかります。各面に名前が入った色分けの',
          strong('テンプレート'),
          'スキンから始めるのもおすすめです。',
        ),
      ],
    },
    {
      id: 'paint-3d',
      title: '3Dモデルに直接描く',
      body: [
        p('平らなテンプレートは正確ですが、面と面のつなぎ目が見えにくいのが難点です。3Dなら見たところにそのまま描けます：'),
        ul([
          ['メイン表示を', strong('3Dモデル'), 'に切り替え（または', el('kbd', null, 'D'), 'キー）、モデルに直接描きます。描いたピクセルはテンプレートの正しい位置に入ります。'],
          [strong('体の部位'), 'の一覧の目のボタンか、小さな人形のクリックで部位を隠すと、腕の内側など隠れていた面に届きます。ダブルクリックするとその部位だけを表示します。'],
          ['部位をロックするとその中だけを塗れます。', strong('ミラー'), 'をオンにすれば、左右の腕や脚を一緒に塗れます。'],
          ['描きながら陰影をつけましょう：', strong('明るくする'), 'と', strong('暗くする'), 'は上から塗ったピクセルを明るく・暗くし、', strong('ノイズ'), 'は服や髪、鎧に質感を加えます。'],
          'プレビューを「歩く」や「走る」にすると、動いたときの見え方を確かめられます。',
        ]),
        figure(SHOTS.skin3d),
      ],
    },
    {
      id: 'layers',
      title: 'ベースレイヤーと外側のレイヤー',
      body: [
        p('どのスキンも、1枚の画像に2つのレイヤーを持っています。', strong('ベースレイヤー'), 'は体そのもの。', strong('外側のレイヤー'), '（帽子、上着、袖、ズボン）はその少し外側にあるので、髪、フード、ヘルメット、襟、袖口、ブーツのように体から浮き出せます。'),
        ul([
          'ベースレイヤーはすべての面を塗りましょう。透明にしてよいのは外側のレイヤーだけで、ベースの空いたピクセルはゲーム内で穴や黒い部分になります。',
          'ベースを見せたいところは、外側のレイヤーを透明のままにします。',
          ['キャンバスの上で', strong('ベース'), '、', strong('外側'), '、', strong('両方'), 'を選ぶと（キー1、2、3）、1つのレイヤーだけを塗れます。'],
          [strong('外側のレイヤーを透かす'), 'をオンにすると、3Dで帽子や上着の下のベースが見えます。', strong('表示'), 'でプレビューからレイヤーを1つ隠すこともできます。'],
          'Java版ではプレイヤーがスキンの設定で外側のレイヤーの部位をオフにできるので、ベースだけでもきれいに見えるか確かめておきましょう。',
        ]),
      ],
    },
    {
      id: 'hd-skins',
      title: '128×128のHDスキン',
      body: [
        p(
          'HDスキンは、同じテンプレートを2倍の解像度にしたものです。64×64ではなく128×128ピクセルなので、顔、袖、靴のどこでも4倍のピクセルで陰影や目、細かい模様を描けます。使える場所は次のとおりです。',
        ),
        ul([
          [strong('統合版'), '（Windows、Android、iPhone、iPad）：PNGを着せ替えで読み込むか、スキンパックに入れます。1つのパックに64×64とHDのスキンを混ぜられます。'],
          [strong('Java版'), '：Minecraft Launcherとminecraft.netは64×64のスキンしか受け付けません。HDスキンを使うには、CustomSkinLoaderなどHDスキンを読み込むMODが必要です。'],
        ]),
        h3('スキンエディターで作る'),
        steps([
          ['スタート画面で', strong('サイズ'), 'を', strong('HD 128×128'), 'にしてから、元にするものを選びます。テンプレートや最初のスキンは128×128に拡大され、128×128のPNGを読み込んだ場合はHDのままです。'],
          ['64×64のスキンをもう描いているなら、エディターで', strong('サイズ'), 'を', strong('HD 128'), 'に切り替え、', strong('HDにする'), 'で確定します。1ピクセルが2×2のブロックになるだけなので、細かく描き足すまで見た目は変わりません。', strong('サイズ'), ' › ', strong('64×64'), 'と', strong('64×64に縮小'), 'で元に戻せます。'],
          ['着せ替えで読み込むなら', strong('統合版スキン（.png）'), '、スキンパックなら', strong('統合版スキンパック（.mcpack）'), 'を書き出します。どちらも128×128のままです。'],
          ['Java版用には、', strong('Java版スキン（.png）'), 'が2×2のブロックを1ピクセルにした64×64のコピーをダウンロードします。HDスキン自体はそのまま残ります。HDスキンMODを使うなら、代わりに', strong('MOD用の128×128'), 'を選びます。'],
        ]),
        callout(
          'warn',
          '制限',
          'ゲーム機では、どのサイズのスキンファイルも読み込めません。128×128より大きいスキンには対応していません。「信頼できるスキンのみ許可」をオンにしているプレイヤーには、HDかどうかにかかわらずカスタムスキンがデフォルトのスキンに見えます。',
        ),
      ],
    },
    {
      id: 'java',
      title: 'Java版で使う',
      body: [
        steps([
          ['Minecraft Launcherを開き、', uiPath('Minecraft: Java Edition', 'スキン'), 'に進みます。'],
          [strong('新しいスキン'), 'をクリックし、名前をつけて', strong('クラシック'), 'か', strong('スリム'), 'を選びます。'],
          [strong('参照'), 'をクリックしてPNGを選び、', strong('保存して使用'), 'をクリックします。'],
        ]),
        p(ext('https://www.minecraft.net/', 'minecraft.net'), 'のプロフィールからアップロードすることもできます。'),
        p('Java版1.7.10以前や、そのバージョンのサーバーで遊ぶなら、', strong('古いJava版スキン（64×32）'), 'も書き出します。この形式には独立した左腕と左脚がなく、外側のレイヤーは帽子しか残りません。'),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版で使う',
      body: [
        p('Windows、Android、iPhone、iPadでは、オリジナルスキンを2つの方法で着られます。'),
        h3('1つのスキン：PNGをインポート'),
        steps([
          ['スキンエディターで', strong('統合版スキン（.png）'), 'を書き出します。'],
          ['Minecraftで', uiPath('着せ替え', 'クラシック スキン'), 'を開きます。'],
          [strong('所有中'), 'の空いた', strong('インポート'), '枠を選び、', strong('新しいスキンを選択'), 'を押します。'],
          'PNGを選び、腕のモデルをクラシック（スティーブ）かスリム（アレックス）から選びます。',
        ]),
        h3('複数のスキン：スキンパック'),
        p(
          'スキンパックは、それぞれ名前と腕のモデルを持つ複数のスキンを1つにまとめた',
          code('.mcpack'),
          'で、クラシック スキンに独立したパックとして並びます。',
          link('/skin-pack-maker', 'スキンパック作成ツール'),
          'なら、スキンを1つずつ描き、',
          strong('書き出し'),
          ' › ',
          strong('統合版スキンパック（.mcpack）'),
          'を選んでほかのスキンにチェックを入れ、ファイルを開くだけです。インストールや更新、中のファイルについては',
          link('/guides/make-a-bedrock-skin-pack', '統合版スキンパックの作り方'),
          'で詳しく説明しています。',
        ),
        figure(SHOTS.skinPack),
        callout('warn', '知っておきたいこと', 'ゲーム機ではスキンファイルもスキンパックもインポートできません。「信頼できるスキンのみ許可」をオンにしているプレイヤーには、カスタムスキンがデフォルトのスキンに見えます。'),
      ],
    },
    {
      id: 'tips',
      title: 'スキンをきれいに仕上げるコツ',
      body: [
        ul([
          '光の向きを決めて（ふつうは上から）、最後まで守りましょう。頭のてっぺんや肩は明るく、下側や腕・脚の内側は暗くします。',
          '1色をべた塗りせず、1つの色につき3〜5段階の濃さを使いましょう。明るくする・暗くするで簡単に作れます。',
          '各部位を黒でふちどるのは避けましょう。ゲーム内では平たく見えます。代わりに隣の色の濃い色を使います。',
          '顔には余白を。目はたいてい高さ1〜2ピクセルで、8×8の顔の真ん中より少し下に置きます。',
          '背中、頭のてっぺん、足の裏も確認しましょう。平らなテンプレートでは忘れがちです。',
          'ときどき3Dプレビューを遠くから眺めましょう。ほかのプレイヤーからはそう見えます。',
        ]),
      ],
    },
  ],
  faq: [
    { id: 'size', q: 'Minecraftのスキンのサイズは？', a: [p('64×64ピクセルのPNGです。64×32はJava版1.7.10以前のときだけ使います。統合版では128×128ピクセルのHDスキンも使えます。')] },
    {
      id: 'hd',
      q: '128×128のMinecraftスキンは作れますか？',
      a: [
        p(
          'はい、統合版向けに作れます。スキンエディターで始める前に',
          strong('サイズ'),
          'を',
          strong('HD 128×128'),
          'にするか、今のスキンを',
          strong('HD 128'),
          'に切り替えて、統合版のPNGかスキンパックを書き出します。Java版はMODなしでは64×64のスキンしか表示しないため、Java用の書き出しでは64×64のコピーを作ります。CustomSkinLoaderなどのHDスキンMODなら128×128のファイルを使えます。',
        ),
      ],
    },
    {
      id: 'outer-layer',
      q: 'Minecraftのスキンの2つ目のレイヤーとは？',
      a: [p('外側のレイヤーのことで、体の各部位を少し大きくした写しです。帽子、髪、上着、袖、ズボンに使います。透明にでき、ベースレイヤーの上に重なって見えます。')],
    },
    {
      id: 'black',
      q: 'ゲーム内でスキンの一部が黒くなったり透けたりするのはなぜ？',
      a: [p('たいていはベースレイヤーに空いた（透明な）ピクセルがあるためです。透明にしてよいのは外側のレイヤーだけなので、ベースレイヤーで頭、体、腕、脚のすべての面を塗りましょう。違う腕のモデルでアップロードしたスキンでも、腕に空いた帯が出ることがあります。')],
    },
    {
      id: 'java-bedrock',
      q: '同じスキンをJava版と統合版の両方で使えますか？',
      a: [p('はい。64×64のPNGならどちらでも使えます。Java版はMinecraft Launcherでアップロードし、統合版は着せ替えでインポートします。どちらも同じ腕のモデルを選んでください。HD 128×128のスキンは統合版でしか使えません。')],
    },
    {
      id: 'not-showing',
      q: '新しいスキンが反映されないのはなぜ？',
      a: [p('Java版では、変更したあとワールドやサーバーから一度抜けて入り直し、遊んでいるアカウントのスキンを変えたか確かめましょう。統合版では、着せ替えでスキンを装備しているか確認します。「信頼できるスキンのみ許可」をオンにしている友達には、デフォルトのスキンに見えます。')],
    },
    {
      id: 'consoles',
      q: 'Xbox、PlayStation、Switchでオリジナルスキンを使えますか？',
      a: [p('いいえ。ゲーム機ではスキンファイルもスキンパックもインポートできません。Windows、Android、iPhone、iPadならできます。')],
    },
    { id: 'username', q: 'ほかの人のスキンをもとにできますか？', a: [p('はい。スキンエディターは、Java版プレイヤーの今のスキンをユーザー名から読み込めるので、アレンジできます。ほかの人の作品は尊重してください。')] },
    { id: 'phone', q: 'スマホでスキンを作れますか？', a: [p('はい。エディターはタッチ操作に対応し、ピンチでのズームもできます。')] },
    {
      id: 'skin-pack',
      q: '複数のスキンを1つのパックにまとめるには？',
      a: [p(link('/skin-pack-maker', 'スキンパック作成ツール'), 'を使います。スキンを1つずつ描き、統合版スキンパックとして書き出して、ほかのスキンにチェックを入れます。クラシックとスリムのスキンを同じパックに入れられ、書き出し直すとインストール済みのパックが更新されます。')],
    },
  ],
  ctaLabel: 'スキンエディターを開く',
};

const shadersWithoutMods: GuideText = {
  image: SHOTS.shaderVanilla,
  intro: [
    p(
      strong('はい、ある程度までは。'),
      `基本的なシェーダー効果なら、OptiFineやIrisなどのMODは必要ありません。Java版1.17以降では、普通のリソースパックでMinecraft自身のシェーダーファイルの一部を差し替えられるので、何もインストールせずにカラーグレーディング、ビネット、霧の変更、${BLOOM_SINCE}以降はブルームも使えます。統合版では独自のシェーダーコードは使えませんが、バイブラントビジュアルズのパックで組み込みのライティング、空、霧、水を調整できます。Java版で太陽の影や反射を出すには、今もIrisかOptiFineが必要です。`,
    ),
  ],
  howto: { name: 'MODなしでMinecraft Java版のシェーダーパックを作る方法', steps: VANILLA_SHADER_STEPS },
  sections: [
    {
      id: 'java',
      title: 'Java版：リソースパックでシェーダー',
      body: [
        p('1.17以降、Minecraftはリソースパックで差し替えられるシェーダーファイルで世界を描いています。バニラのシェーダーパックでできることはバージョンによって違います：'),
        table(
          ['効果', '対応バージョン'],
          [
            ['カラーグレーディング（明るさ、コントラスト、彩度、色温度、白黒、セピア）', 'Java版1.17以降'],
            ['ビネット', 'Java版1.17以降'],
            ['霧の距離と色', 'Java版1.17以降'],
            ['ブルーム（画面全体の光のにじみ）', `Java版${BLOOM_SINCE}以降`],
            ['揺れる植物', '1.17〜1.21.4と1.21.6〜1.21.10のみ'],
            ['太陽の影、反射、光の筋', 'IrisかOptiFineなしでは不可能'],
          ],
        ),
        p(`Java版${BLOOM_SINCE}で常に有効な画面全体のエフェクトが追加されたため、ブルームやきれいなカラーグレーディングが使えるようになりました。1.16.5以前には差し替えられるワールドのシェーダーがありません。`),
        callout('warn', '特定のバージョン専用', 'Mojangはこれらのシェーダーファイルをよく変更するので、バニラのシェーダーパックは作ったバージョンでしか動きません。壊れたシェーダーがあるとMinecraftがすべてのリソースパックをオフにすることがあるため、シェーダー作成ツールが書き出すシェーダーはすべて事前にコンパイルチェックされています。'),
        h3('作ってみる'),
        steps(VANILLA_SHADER_STEPS),
        figure(SHOTS.shaderVanilla),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版：シェーダーの代わりにバイブラントビジュアルズ',
      body: [
        p('統合版は、RenderDragonエンジンに移行したとき（Windowsとゲーム機は1.16.200、その他の端末は1.18.30）から独自のシェーダーコードを読み込まなくなりました。ゲームのコンパイル済みシェーダーファイルを差し替えるツールは、ゲームを改造して入れる必要があり、アップデートで動かなくなります。'),
        p(
          '公式の方法は',
          strong('バイブラントビジュアルズ'),
          '（Vibrant Visuals）です。統合版の新しいレンダラーで、1.21.90（2025年6月）から正式版に入っています。リソースパックで、太陽と月の光、空の色、霧、水、影、カラーグレーディングを、時間帯やバイオームごとに変えられます。',
          link('/guides/bedrock-vibrant-visuals-settings', 'バイブラントビジュアルズの設定解説'),
          '。',
        ),
      ],
    },
    {
      id: 'mods',
      title: 'OptiFineなしでシェーダー：Irisを使う',
      body: [
        p(
          `「MODなし」が「OptiFineなし」という意味なら、答えはIrisです。同じシェーダーパック（太陽による影、揺れる葉、反射する水、光の筋）を読み込め、軽量化MODのSodiumと一緒に動き、Java版1.16.5〜${IRIS_UP_TO}に対応しています。この記事の執筆時点で、OptiFineは26.2までの対応です。`,
        ),
        steps([
          [ext('https://www.irisshaders.dev/', 'irisshaders.dev'), 'からIrisのインストーラーをダウンロードして実行します。選んだバージョン用にIrisとSodiumが入ります。'],
          'Minecraft Launcherで新しいIrisのプロフィールを使い、一度ゲームを起動します。',
          [uiPath(OPTIONS, VIDEO, IRIS_SHADERS), 'を開き、', strong('パックフォルダーを開く...'), 'をクリックしてシェーダーパックのzipを入れます。'],
          '一覧からパックを選んで「適応」をクリックします。軽いパックはノートパソコン向け、重いパックには高性能なグラフィックカードが必要です。',
        ]),
        figure(SHOTS.shaderIris),
        p('ForgeやNeoForgeでは、そのローダー向けのIrisの移植版を探してください。プリセットとリアルタイムプレビューつきで、Iris / OptiFine用のオリジナルシェーダーパックを', link('/shaders', 'シェーダー作成ツール'), 'で作ることもできます。'),
      ],
    },
  ],
  faq: [
    { id: 'optifine', q: 'バニラシェーダーにOptiFineは必要ですか？', a: [p('いいえ。バニラのシェーダーパックは普通のリソースパックです。作ったバージョンなら、MODなしで動きます。')] },
    { id: 'servers', q: 'バニラのシェーダーパックはサーバーでも動きますか？', a: [p('はい。リソースパックは自分のゲームが適用するので、サーバーで遊ぶときも動きます。')] },
    { id: 'bedrock', q: 'Java版のシェーダーを統合版で使えますか？', a: [p('使えません。統合版はパックからシェーダーコードを読み込めません。代わりにバイブラントビジュアルズのパックを使ってください。')] },
  ],
  ctaLabel: 'シェーダー作成ツールを開く',
};

const javaVsBedrock: GuideText = {
  intro: [
    p(
      'Java版にも統合版にもリソースパックはありますが、ファイルに互換性はありません。',
      strong('Java版'),
      'のパックは、',
      code('pack.mcmeta'),
      'と',
      code('assets/minecraft/textures/'),
      '以下のPNGテクスチャを含む',
      code('.zip'),
      'です。',
      strong('統合版'),
      'のパックは、',
      code('manifest.json'),
      'と',
      code('textures/'),
      '以下のテクスチャを含む',
      code('.mcpack'),
      'です。両方に対応するには、パックを2回作ります。',
    ),
  ],
  quick: {
    title: 'かんたんな答え：Java版のテクスチャパックは統合版で使える？',
    items: [
      '使えません。統合版はJava版の.zipを読み込めず、.mcpackに名前を変えても同じです。',
      '2つのエディションは、フォルダー、ファイル名、説明ファイルがそれぞれ違います。',
      '画像を移動・改名してmanifest.jsonを加えれば変換できます。または統合版のプロジェクトで作り直します。',
    ],
  },
  sections: [
    {
      id: 'compare',
      title: '並べて比較',
      body: [
        table(
          ['', 'Java版', '統合版'],
          [
            ['ファイル', [code('.zip'), '（またはフォルダー）'], [code('.mcpack'), '（名前を変えたzip）']],
            ['説明ファイル', [code('pack.mcmeta')], [code('manifest.json'), '（2つのUUIDとバージョン番号）']],
            ['対象バージョン', ['パックフォーマット番号（例：', LATEST, 'は', F(LATEST), '）'], ['最小エンジンバージョン（例：', code(MIN_ENGINE), '）']],
            ['テクスチャのパスの例', [code('assets/minecraft/textures/block/stone.png')], [code('textures/blocks/stone.png')]],
            ['画像形式', 'PNG', 'PNGまたはTGA（バニラのファイルと同じ拡張子）'],
            ['アイコン', [code('pack.png')], [code('pack_icon.png')]],
            ['導入', [code('resourcepacks'), 'フォルダーに入れる'], 'ファイルを開くとMinecraftが取り込む'],
            ['シェーダー', 'Iris / OptiFineのシェーダーパック、またはバニラシェーダーのリソースパック（1.17以降）', '独自のシェーダーコードは不可。バイブラントビジュアルズの設定パック'],
            ['スキン', 'ランチャーかminecraft.netでPNGを登録', 'スキンパック（.mcpack）、または着せ替えでPNGをインポート'],
            ['ゲーム機', '該当なし', 'ファイルのインポートは不可。パックを含むワールド、Realm、サーバーを使う'],
          ],
        ),
      ],
    },
    {
      id: 'textures',
      title: '気をつけたいテクスチャの違い',
      body: [
        ul([
          'ファイル名がエディションで違います。たとえばJava版のblock/grass_block_top.pngは、統合版ではblocks/grass_top.pngです。',
          '統合版の多くのテクスチャは、透明なピクセルに色付けや染色のマスクを保存しているので、エディターは見えないピクセルの色を捨ててはいけません。Texture Pack Makerはピクセルを正確に保ちます。',
          'Java版は対応範囲で1つのパックを複数のバージョンに対応させられますが、統合版のパックは最小バージョンを1つだけ指定します。',
        ]),
      ],
    },
    {
      id: 'convert',
      title: 'Java版のテクスチャパックは統合版に変換できる？',
      body: [
        p('できますが、ファイル名を変えるだけではだめです。変換とは、統合版の構成でパックを組み直すことです：'),
        steps([
          [code('assets/minecraft/textures/'), 'の画像を、統合版の', code('textures/'), 'フォルダーにコピーします（', code('block'), ' → ', code('blocks'), '、', code('item'), ' → ', code('items'), '）。'],
          ['名前が違うファイルの名前を変えます。たとえば', code('grass_block_top.png'), ' → ', code('grass_top.png'), '。統合版に対応するものがないテクスチャは外します。'],
          ['新しいUUIDを2つ、バージョン、', code('min_engine_version'), 'を書いた', code('manifest.json'), 'を作り、', code('pack.png'), 'を', code('pack_icon.png'), 'に名前変更します。'],
          ['特別な場合を確認します：統合版のアニメーションは', code('.png.mcmeta'), 'ファイルではなく', code('textures/flipbook_textures.json'), 'に登録し、一部のテクスチャは透明ピクセルに色付けマスクを持つ', code('.tga'), 'ファイルです。'],
          ['中身をzipにして、拡張子を', code('.mcpack'), 'に変えます。'],
        ]),
        p(
          'Mojang自身の資料は',
          ext('https://learn.microsoft.com/ja-jp/minecraft/creator/documents/convertingtexturepacks', 'Converting Texture Packs from Java Edition to Bedrock Edition'),
          'です。手早く済ませるなら',
          link('/texture-pack-converter', 'テクスチャパック変換ツール'),
          'を使いましょう。すべてのテクスチャを移動・改名し、アニメーションをフリップブックの項目に変え、マニフェストを書き、変換できなかったものを一覧にします。',
        ),
      ],
    },
    {
      id: 'mcpack',
      title: '.mcpackはただのzipファイル？',
      body: [
        p(
          'そうです。',
          code('.mcpack'),
          'は、統合版にインポートするものだと伝えるために拡張子を変えた普通のzipです。',
          code('.zip'),
          'に名前を変えれば中身を見られます。統合版のパックかどうかは中身で決まります。直下の',
          code('manifest.json'),
          'と、統合版のフォルダー構成です。',
          code('.mcaddon'),
          'ファイルは複数のパックをまとめたもので、',
          code('.mcworld'),
          'ファイルにはワールドがまるごと入っています。',
        ),
      ],
    },
    {
      id: 'both',
      title: '両方のエディション用にパックを作る',
      body: [
        steps([
          [link('/textures', 'Texture Pack Maker'), 'でJava版のプロジェクトを作り、テクスチャを描きます。'],
          '統合版のプロジェクトを作り、同じテクスチャを描き直すか読み込みます。ファイルの一覧は統合版のものです。',
          'それぞれ書き出し、両方のファイルを共有します。',
        ]),
      ],
    },
  ],
  faq: [
    { id: 'convert', q: 'Java版のパックを統合版に変換できますか？', a: [p('ファイル名を変えるだけではできません。フォルダー、名前、説明ファイルが違うので、画像を移動・改名してmanifest.jsonをつける必要があります。', link('/texture-pack-converter', 'テクスチャパック変換ツール'), 'なら自動でやってくれます。')] },
    { id: 'back', q: '統合版のパックをJava版に変換できますか？', a: [p('逆の手順でできます。画像を', code('assets/minecraft/textures/'), 'に移し、Java版の名前に変え、.tgaファイルをPNGにして、', code('pack.mcmeta'), 'を加えます。')] },
    { id: 'missing', q: '変換したら一部のテクスチャがなくなったのはなぜ？', a: [p('エディションごとに、もう一方にないテクスチャがあり、分け方やまとめ方が違うものもあります（チェスト、絵画、GUIなど）。それらはもう一方のエディション用に描き直す必要があります。')] },
    { id: 'which', q: '自分が遊んでいるのはどちらのエディション？', a: [p('ゲーム機、スマホ、タブレットで遊んでいる場合や、Microsoft Storeの「Minecraft for Windows」で入手した場合は統合版です。Java版はMinecraft LauncherからWindows、macOS、Linuxで動きます。')] },
  ],
  ctaLabel: 'Texture Pack Makerを開く',
};

// ---------------------------------------------------------------- vibrant visuals

const VV_STEPS: Child[] = [
  [link('/shaders', 'シェーダー作成ツール'), 'でパックを作り（', strong('統合版 バイブラントビジュアルズ'), 'を選びます）、', code('.mcpack'), 'を書き出します。'],
  'ファイルを開きます。Minecraftが自動でインポートします。',
  [uiPath('設定', 'グローバル リソース', 'マイ パック'), 'でパックを有効にします。バイブラントビジュアルズに対応していない従来のテクスチャパックは無効にします。'],
  [uiPath('設定', 'ビデオ'), 'を開き、', strong('グラフィックモード'), 'を', strong('バイブラントビジュアルズ'), 'にします。'],
];

const vibrantVisuals: GuideText = {
  image: SHOTS.vibrantVisuals,
  intro: [
    p(
      strong('バイブラントビジュアルズ'),
      '（Vibrant Visuals）は、Minecraft統合版の新しいグラフィックモードです。向きのある太陽光、やわらかい影、ボリュームのある霧、反射する水、物理ベースの質感（PBR）が使えます。1.21.90（2025年6月）で実験的機能を卒業し、対応端末では標準のグラフィックモードになっています。リソースパックで設定を調整できますが、新しいシェーダーコードは追加できません。',
    ),
  ],
  quick: {
    title: 'すぐわかる：バイブラントビジュアルズをオンにする方法',
    items: [
      [uiPath('設定', 'ビデオ'), 'を開き、', strong('グラフィックモード'), 'を', strong('バイブラントビジュアルズ'), 'にします。'],
      ['グレーで選べないときは、有効なリソースパックがすべて対応している必要があります。', uiPath('設定', 'グローバル リソース'), 'で従来のテクスチャパックを無効にします。'],
      '項目そのものがないときは、対応端末が必要です。DirectX 12対応のPC、Xbox Series、PS5、A12チップ以降のiPhone・iPad、最近のAndroid端末で使えます。',
    ],
  },
  howto: { name: 'Minecraft統合版でバイブラントビジュアルズ用パックを使う方法', steps: VV_STEPS },
  sections: [
    {
      id: 'settings',
      title: 'バイブラントビジュアルズのパックで変えられること',
      body: [
        table(
          ['パックのフォルダー', '調整できる内容'],
          [
            [code('lighting/'), '太陽と月の明るさ・色・通り道の傾き、環境光（洞窟の中）、空からの光、光るブロックの色の鮮やかさ。'],
            [code('atmospherics/'), '頭上と地平線の空の色と、空気中での光の散らばり方（空の濃さ、夕焼けの光）。'],
            [code('color_grading/'), 'トーンマッピングの方式、コントラスト、彩度、ゲイン、ガンマ、色温度。映画のような色味を決めます。'],
            [code('water/'), '水の色、波、コースティクス（水中にできる光の模様）。'],
            [code('shadows/'), 'ブロック状の影か、やわらかい影か。'],
            [code('fogs/'), 'ボリュームフォグの濃さと色、従来の距離による霧。'],
            [code('local_lighting/'), '松明やランタンなど、ブロックが出す光の色。'],
          ],
        ),
        p('設定は時間帯で変えられ、Minecraft自体の値もバイオームごとに違います。いいパックは、全体用のファイルを1つ置き換えるのではなく、バイオームごとに調整しています。'),
        p(strong('パックでは変えられないもの：'), 'ブルーム、露出、スクリーンスペース反射、雲のライティング、トーンマッピングのカーブそのもの、描画距離、アンチエイリアス。これらはリソースパックではなく、ゲームのレンダラー側にあります。'),
      ],
    },
    {
      id: 'devices',
      title: '対応している端末',
      body: [
        ul(['DirectX 12対応のWindows PC。', 'Xbox SeriesとPlayStation 5。Xbox OneとPS4では初期設定でオフです。', 'A12チップ以降のiPhoneとiPad。', '多くの最近のAndroid端末。']),
        p('初代Nintendo Switch、Chromebook、Fireタブレットでは使えません。サーバー側でオフにされることもあり、画面分割プレイでは代わりに従来のグラフィックになります。'),
      ],
    },
    {
      id: 'enable',
      title: 'パックを使ってオンにする',
      body: [
        steps(VV_STEPS),
        callout('warn', 'バイブラントビジュアルズが選べない？', '有効なリソースパックがすべて対応しているときだけ選べます。従来のテクスチャパックはこれをオフにするので、無効にしてください（またはバイブラントビジュアルズ向けに作られたパックを使います）。対応端末であることも必要です。'),
        figure(SHOTS.vibrantVisuals),
      ],
    },
  ],
  faq: [
    { id: 'what', q: 'Minecraftのバイブラントビジュアルズとは？', a: [p('統合版に組み込まれた新しいグラフィックモードで、1.21.90で正式に登場しました。アドオンなしで、向きのある光、影、ボリュームフォグ、水の反射、PBRの質感が加わります。')] },
    { id: 'textures', q: 'バイブラントビジュアルズには専用のテクスチャパックが必要？', a: [p('いいえ、デフォルトのテクスチャで動きます。ただし、バイブラントビジュアルズ対応を宣言していない従来のテクスチャパックが有効な間は、このモードがオフになります。')] },
    { id: 'classic-fog', q: '霧の変更はバイブラントビジュアルズ以外でも効きますか？', a: [p('従来の距離による霧は、どのグラフィックモードでも変えられます。ボリュームフォグとライティングの設定は、バイブラントビジュアルズのときだけ効きます。')] },
  ],
  ctaLabel: 'バイブラントビジュアルズのパックを作る',
};

// ---------------------------------------------------------------- convert java to bedrock

const CONVERT_STEPS: Child[] = [
  [link('/texture-pack-converter', 'テクスチャパック変換ツール'), 'を開き、パックを選びます。Java版の', code('.zip'), '、統合版の', code('.mcpack'), '、またはPNGのテクスチャです。'],
  ['変換先を選びます：', strong('統合版'), '、または', strong('Java版'), 'とバージョン。'],
  [strong('統合版に変換'), '（または', strong('Java版に変換'), '）をクリックします。ブラウザが変換先のテクスチャ一覧を読み込み、変換できるテクスチャをすべて変換します。'],
  'レポートを確認します。いくつ変換できたか、どれがなぜスキップされたかがわかります。',
  '変換したパックをダウンロードするか、エディターで開いてスキップされたテクスチャを先に描き直します。',
];

const convertJavaToBedrock: GuideText = {
  image: SHOTS.convertResult,
  intro: [
    p(
      'Java版のテクスチャパックは統合版では動きません。',
      code('.zip'),
      'を',
      code('.mcpack'),
      'に名前変更してもだめです。2つのエディションでは、フォルダー、ファイル名、説明ファイルが違うからです。変換するには、テクスチャを1つずつ統合版のフォルダーに移し、統合版のファイル名に変え、',
      code('manifest.json'),
      'を付ける必要があります。無料の',
      link('/texture-pack-converter', 'テクスチャパック変換ツール'),
      'なら、ブラウザで数秒で終わり、逆方向の変換もできます。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      [link('/texture-pack-converter', 'テクスチャパック変換ツール'), 'を開き、Java版の', code('.zip'), 'を選びます。'],
      [strong('統合版'), 'を選び、', strong('統合版に変換'), 'をクリックします。'],
      [code('.mcpack'), 'をダウンロードして開けば、Minecraftに取り込まれます。'],
    ],
  },
  howto: { name: 'Java版のテクスチャパックを統合版に変換する方法', steps: CONVERT_STEPS },
  sections: [
    { id: 'steps', title: '手順', body: [steps(CONVERT_STEPS), figure(SHOTS.convertPack), figure(SHOTS.convertResult)] },
    {
      id: 'what',
      title: '変換できるもの・できないもの',
      body: [
        p('変換ツールは、Java版のどのテクスチャが統合版のどのテクスチャと同じ役割かを知っています。両方のエディションのゲームファイルから調べたものです。ほとんどのテクスチャは両方で同じ絵なので、そのままコピーできます。'),
        table(
          ['変換できる', '変換できない'],
          [
            ['ほとんどのブロックとアイテムのテクスチャ（およそ5つに4つ）', '片方のエディションにしかないテクスチャ'],
            ['多くのモブや環境のテクスチャ（太陽、月、雲）', '配置が違うテクスチャ：チェスト、多くのモブのスキン、旗、メニュー、パーティクル'],
            ['アニメーションするテクスチャ：.png.mcmetaはフリップブックの項目になります', 'モデル、サウンド、フォント、スプラッシュテキスト、シェーダー'],
            ['パックのアイコン、名前、説明', 'OptiFineの追加機能（連結テクスチャ、カスタムアイテムテクスチャなど）'],
          ],
        ),
        p('スキップされたものは理由と一緒にレポートに載るので、何を描き直せばいいかがはっきりわかります。変換したパックを', link('/textures', 'Texture Pack Maker'), 'で開けば、ダウンロードする前にそれらのテクスチャを3Dモデルの上で直せます。'),
        callout('tip', '1つのパックを両方のエディションで', 'Java版のパックを元データとして残し、変更するたびに変換し直しましょう。新しいバージョンを統合版にインポートする前に、設定 › ストレージで古いほうを削除すると、2つに増えません。'),
      ],
    },
    {
      id: 'bedrock-to-java',
      title: '統合版のパックをJava版に変換する',
      body: [
        p(
          '統合版の',
          code('.mcpack'),
          '（または',
          code('.mcaddon'),
          '）を選び、',
          strong('Java版'),
          'と遊んでいるバージョンを選びます。テクスチャはJava版のフォルダーと名前に移り、',
          code('.tga'),
          '画像はPNGに、フリップブックのアニメーションは',
          code('.png.mcmeta'),
          'ファイルになり、パックにはそのバージョン用の正しい',
          code('pack.mcmeta'),
          'が付きます。',
        ),
      ],
    },
    {
      id: 'old-java',
      title: '古いJava版のパックを新しいバージョンに更新する',
      body: [
        p(
          '同じ変換ツールで、Java版のパックをバージョン間で更新できます。多くのテクスチャは年々名前が変わってきました。とくに1.13では',
          code('textures/blocks'),
          'が',
          code('textures/block'),
          'になり、何百ものファイルが新しい名前になりました。古いパックを選び、',
          strong('Java版'),
          'と自分のバージョンを選ぶと、名前が変わったテクスチャはすべて新しい名前に移ります。パック内のモデルに書かれたテクスチャ名も更新されます。',
        ),
        p(`逆方向にも使えます。たとえば${LATEST}用のパックを1.8.9用にできます。`),
      ],
    },
    {
      id: 'install',
      title: '変換したパックを入れる',
      body: [
        ul([
          ['統合版：', code('.mcpack'), 'を開き（Windowsはダブルクリック、スマホは「Minecraftで開く」）、', uiPath('設定', 'グローバル リソース'), 'で有効にします。'],
          ['Java版：', code('.zip'), 'を', code('resourcepacks'), 'フォルダーに入れ、「選択中」に移します。'],
        ]),
        p('くわしくは', link('/guides/install-resource-packs', 'テクスチャパックの入れ方'), 'へ。おかしいところがあれば', link('/guides/texture-pack-not-working', 'テクスチャパックが反映されないとき'), 'を見てください。'),
      ],
    },
  ],
  faq: [
    { id: 'free', q: '変換ツールは無料ですか？', a: [p('はい。アカウントも制限もありません。パックはブラウザの中で変換され、アップロードされることはありません。')] },
    { id: 'look', q: '統合版でも同じ見た目になりますか？', a: [p('変換したテクスチャは同じ見た目です。スキップされたテクスチャは統合版のものになり、統合版のライティングやバイブラントビジュアルズで色が少し違って見えることがあります。')] },
    { id: 'shaders', q: 'Java版のシェーダーパックを統合版に変換できますか？', a: [p('できません。統合版は独自のシェーダーコードを読み込みません。代わりに', link('/guides/bedrock-vibrant-visuals-settings', 'バイブラントビジュアルズ'), 'のパックを使いましょう。', link('/shaders', 'シェーダー作成ツール'), 'で作れます。')] },
    { id: 'png', q: 'PNGファイルを.mcpackにできますか？', a: [p('はい。ゲームのテクスチャと同じ名前（たとえば', code('stone.png'), '）のPNG、またはPNGをまとめたzipを選び、統合版に変換します。')] },
    { id: 'console', q: '変換したパックをゲーム機で使えますか？', a: [p('ゲーム機ではファイルをインポートできません。PCやスマホでパックをワールドに追加してそのワールドに参加するか、パックの入ったRealmやサーバーを使ってください。')] },
  ],
  ctaLabel: 'テクスチャパック変換ツールを開く',
};

// ---------------------------------------------------------------- merge packs

const MERGE_STEPS: Child[] = [
  [link('/merge-texture-packs', 'テクスチャパックを結合'), 'を開き、Java版の', code('.zip'), 'か統合版の', code('.mcpack'), 'のパックを2〜8個追加します。'],
  'ドラッグか矢印ボタンで順番を決めます。2つのパックが同じファイルを変えているところでは、上のパックが優先されます。',
  '結合したパックの名前とアイコンを決めます。Java版なら、遊んでいるバージョンも選びます。',
  [strong('パックを結合'), 'をクリックし、競合の一覧を確認します。'],
  '結合したパックをダウンロードするか、エディターで開いて作業を続けます。',
];

const mergePacks: GuideText = {
  image: SHOTS.mergeResult,
  intro: [
    p(
      'Minecraftはもともとテクスチャパックを重ねて使えます。いくつか有効にすると、同じテクスチャを変えているところでは一覧で上にあるパックが優先されます。結合は、その順番を組み込んだまま、複数のパックから1つのパックを作ることです。パックを1つしか受け付けないサーバーやRealm、お気に入りの組み合わせを配りたいとき、パック一覧をすっきりさせたいときに便利です。無料の',
      link('/merge-texture-packs', 'テクスチャパックを結合'),
      'ツールなら、ブラウザでできます。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      [link('/merge-texture-packs', 'テクスチャパックを結合'), 'を開き、同じエディションのパックを2〜8個追加します。'],
      'ドラッグして並べます。競合はすべて上のパックが優先されます。',
      'Mergeをクリックし、競合の一覧を確認してパックをダウンロードします。',
    ],
  },
  howto: { name: 'Minecraftのテクスチャパックを結合する方法', steps: MERGE_STEPS },
  sections: [
    { id: 'steps', title: '手順', body: [steps(MERGE_STEPS), figure(SHOTS.mergeSettings), figure(SHOTS.mergeResult)] },
    {
      id: 'wins',
      title: 'どのパックが優先される？',
      body: [
        p('Minecraftと同じルールです。ファイルごとに、一覧でいちばん上にあるパックが優先されます。テクスチャとそのアニメーションファイルはいつもセットなので、下のパックのアニメーションが上のパックの絵にくっつくことはありません。'),
        p('役に立つ内容が消えないよう、置き換えるのではなく中身を合わせるファイルもあります：'),
        ul([
          [strong('Java版：'), '言語ファイル（キーごと）、', code('sounds.json'), '（サウンドごと）、テクスチャアトラス、フォント。'],
          [strong('統合版：'), code('terrain_texture.json'), '、', code('item_texture.json'), '、', code('flipbook_textures.json'), '、', code('blocks.json'), '、サウンド定義、言語ファイル。'],
        ]),
        p('結果には「block/stone.pngはパックAのものを使用、パックBを上書き」のように競合がすべて表示され、各パックから何ファイル入ったかもわかります。'),
      ],
    },
    {
      id: 'versions',
      title: 'バージョンの違うパック',
      body: [
        p(
          '別々のバージョン向けに作られたJava版のパックも結合できます。遊んでいるバージョンを選ぶと、古いパックは先にそのバージョンのテクスチャ名に変えられます（',
          link('/texture-pack-converter', '変換ツール'),
          `と同じ名前変更です）。なので1.12のパックと${LATEST}のパックも組み合わせられます。Java版と統合版のパックは直接結合できないので、先にどちらかを変換してください。`,
        ),
      ],
    },
    {
      id: 'by-hand',
      title: '手作業でパックを結合する',
      body: [
        steps([
          'それぞれのパックを別々のフォルダーに展開します。',
          '新しいフォルダーを作り、優先度のいちばん低いパックを最初にコピーし、その上に優先度の高いパックを順にコピーします。聞かれたらファイルを置き換えます。',
          ['合わせるべきファイル（', code('sounds.json'), '、言語ファイル、アトラス）は手で合わせます。そうしないと最後にコピーしたものだけが残ります。'],
          [code('pack.mcmeta'), 'を1つだけ残すか（Java版）、新しいIDで', code('manifest.json'), 'を書き直し（統合版）、中身をzipにまとめます。'],
        ]),
        p('ツールなら、合わせるファイルや正しいパックフォーマットも含めて全部やってくれます。手作業が向いているのは、特殊なパックのときだけです。'),
      ],
    },
  ],
  faq: [
    { id: 'how-many', q: 'いくつのパックを結合できますか？', a: [p('一度に2〜8個です。もっと結合したいときは、結果を次のパックと一緒にもう一度結合します。')] },
    { id: 'shaders', q: 'シェーダーパックも結合できますか？', a: [p('できません。IrisやOptiFineのシェーダーパックは一度に1つしか動きません。バニラのシェーダー用リソースパックは普通のリソースパックと同じように結合できますが、同じシェーダーファイルを変える2つのパックの効果が足し合わされることはありません。')] },
    { id: 'server', q: '結合したパックをサーバーリソースパックに使えますか？', a: [p('はい。結合した', code('.zip'), 'をサーバー用パックの置き場所にアップロードし、ほかのパックと同じように', code('server.properties'), 'で指定します。')] },
    { id: 'upload', q: 'パックはアップロードされますか？', a: [p('いいえ。パックはブラウザの中で結合され、端末に残ります。')] },
  ],
  ctaLabel: 'テクスチャパックを結合を開く',
};

// ---------------------------------------------------------------- bedrock skin pack

const SKIN_PACK_STEPS: Child[] = [
  [link('/skin-pack-maker', 'スキンパック作成ツール'), 'を開き、スキンを始めます。白紙か色分けのテンプレート、手元のPNG、ユーザー名から取ったJava版プレイヤーのスキン、デフォルトスキンから選べます。腕はクラシック（4ピクセル）かスリム（3ピクセル）を選びます。'],
  '64×64のテンプレートか3Dモデルの上で直接塗ります。スキンはそれぞれ別のプロジェクトとして端末に保存され、その名前がゲーム内で表示されるスキン名になります。',
  'パックに入れるほかのスキンも同じように作ります。',
  ['そのうちの1つを開き、', strong('書き出し'), ' › ', strong('統合版スキンパック（.mcpack）'), 'を選んでパックに名前をつけ、入れるほかのスキンにチェックして', strong('パックをダウンロード'), 'を押します。'],
  ['Windows、Android、iPhone、iPadで', code('.mcpack'), 'を開きます。Minecraftに取り込まれます。'],
  ['Minecraftで', uiPath('着せ替え', 'クラシック スキン'), 'を開き、自分のパックからスキンを選んで', strong('装備'), 'を押します。'],
];

const bedrockSkinPack: GuideText = {
  image: SHOTS.skinPack,
  intro: [
    p(
      strong('はい、Minecraft統合版のスキンパックは無料で自作できます。'),
      'スキンパックは、1つ以上のスキンと、',
      code('manifest.json'),
      'と',
      code('skins.json'),
      'という2つの小さな説明ファイルが入った',
      code('.mcpack'),
      'ファイルです。',
      link('/skin-pack-maker', 'スキンパック作成ツール'),
      'でスキンを描くか読み込み、パックをダウンロードしてWindows、Android、iPhone、iPadで開けば、着せ替えから自分のスキンを着られます。Minecraftマーケットプレイスでパックを販売するのは別の話で、Mojangに認められたマーケットプレイスのパートナーしか公開できません。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      [link('/skin-pack-maker', 'スキンパック作成ツール'), 'で、スキンを1つずつ描くか読み込みます（クラシックかスリム）。'],
      [strong('書き出し'), ' › ', strong('統合版スキンパック（.mcpack）'), 'を選び、パックに名前をつけてほかのスキンにチェックします。'],
      [code('.mcpack'), 'を開き、', uiPath('着せ替え', 'クラシック スキン'), 'でスキンを装備します。'],
    ],
  },
  howto: { name: 'Minecraft統合版のスキンパックを作る方法', steps: SKIN_PACK_STEPS },
  sections: [
    {
      id: 'what',
      title: 'スキンパックの中身',
      body: [
        p('スキンパックは、拡張子を', code('.mcpack'), 'に変えたzipファイルです。いちばん上の階層に次のファイルが入っています：'),
        table(
          ['ファイル', '役割'],
          [
            [code('manifest.json'), ['パックの名前、2つの固有ID（UUID）、バージョン番号。モジュールタイプの', code('skin_pack'), 'で、テクスチャパックではなくスキンパックだとMinecraftに伝えます。']],
            [code('skins.json'), ['スキンの一覧。スキンごとに名前のキー、PNG、モデル（クラシックの腕は', code('geometry.humanoid.custom'), '、スリムの腕は', code('geometry.humanoid.customSlim'), '）、', code('"type": "free"'), 'を書きます。']],
            ['スキン画像', ['スキン1つにつき64×64のPNGを1枚、', code('manifest.json'), 'と同じ場所に置きます。']],
            [code('texts/en_US.lang'), ['着せ替えに表示されるパックとスキンの名前。', code('texts/languages.json'), 'には言語ファイルの一覧を書きます。']],
          ],
        ),
        p(code('"type": "free"'), 'は、パックを持っている人なら誰でもそのスキンを着られるという意味です。マーケットプレイスのパックはほとんどのスキンが', code('"paid"'), 'で、パックを買わないと使えません。自作のパックはいつも「free」です。'),
      ],
    },
    {
      id: 'steps',
      title: 'スキンパック作成ツールで作る',
      body: [
        steps(SKIN_PACK_STEPS),
        figure(SHOTS.skinPack),
        p(
          'ツールが',
          code('manifest.json'),
          '、',
          code('skins.json'),
          '、言語ファイルを、パックごとに新しいIDで自動作成します。クラシックとスリムのスキンを1つのパックに入れられ、スキンはそれぞれの名前のまま。入力したパック名は、スキンの上に見出しとして表示されます。',
        ),
        figure(SHOTS.skin3d),
      ],
    },
    {
      id: 'install',
      title: 'Windows・Android・iOSで入れる',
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
                  [code('.mcpack'), 'をダブルクリックします。Minecraftが開き、', el('em', null, 'インポート開始...'), 'のあとにインポート完了と表示されます。'],
                  [uiPath('着せ替え', 'クラシック スキン'), 'を開き、自分のパックのスキンを選んで', strong('装備'), 'を押します。'],
                ]),
              ],
            },
            {
              value: 'mobile',
              label: 'Android・iOS',
              icon: 'smartphone',
              content: [
                steps([
                  ['スマホやタブレットに', code('.mcpack'), 'をダウンロードします。'],
                  [strong('Android：'), 'ダウンロードかファイルアプリから開き、Minecraftを選びます。', strong('iPhone / iPad：'), 'ファイルアプリでファイルをタップし、', uiPath('共有', 'Minecraft'), 'を選びます。'],
                  [uiPath('着せ替え', 'クラシック スキン'), 'を開き、自分のパックのスキンを装備します。'],
                ]),
              ],
            },
            {
              value: 'console',
              label: 'ゲーム機',
              icon: 'gamepad',
              content: [p('Xbox、PlayStation、Switchでは、スキンパックもスキンファイルもインポートできません。ゲーム機で見た目を変えるには、キャラクタークリエイターかマーケットプレイスのスキンパックを使います。')],
            },
          ],
          UI_JA.platform,
        ),
        callout('tip', 'スキンが1つだけなら', 'スキン1つならパックは要りません。クラシック スキンで自分のスキンを開き、インポートを選んで64×64のPNGを指定します。スキンがいくつもあるならパックが便利で、名前もそのまま残り、どの端末でも同じ手順で入れられます。'),
      ],
    },
    {
      id: 'update',
      title: 'スキンパックを更新・削除する',
      body: [
        p('インポート済みのパックを変えたいときは、スキンを編集し、同じプロジェクトからパックを書き出し直して新しいファイルを開きます。ツールはパックの2つのIDをそのままにバージョンを上げる（1.0.0、次は1.0.1……）ので、Minecraftは2つ並べずに導入済みのパックを置き換えます。'),
        p('手作業で作ったパックなら、2つのUUIDはそのままにして、', code('manifest.json'), 'のヘッダーとモジュールの両方でバージョンを上げます。UUIDを新しくすると別のパックになり、同じバージョンのままだと導入済みとみなされてインポートされません。'),
        p('パックを削除するには、', uiPath('設定', 'ストレージ'), 'でパックを選んで削除します。'),
      ],
    },
    {
      id: 'arms',
      title: 'クラシックとスリムの腕',
      body: [
        p(
          'パックの各スキンはそれぞれのモデルを持つので、1つのパックに両方を混ぜられます。',
          strong('クラシック'),
          '（スティーブ）の腕は幅4ピクセルで',
          code('geometry.humanoid.custom'),
          '、',
          strong('スリム'),
          '（アレックス）の腕は幅3ピクセルで',
          code('geometry.humanoid.customSlim'),
          'を使います。スキンを描いたときの腕に合ったモデルにしないと、腕が欠けて見えたり、透明なすき間ができたりします。',
        ),
        p('インポートするパックで使えるのはこの2つのモデルだけです。大きな頭のような独自の形は、自分でインポートするスキンパックでは使えません。'),
      ],
    },
    {
      id: 'by-hand',
      title: 'スキンパックを手作業で作る',
      body: [
        p('ファイルはテキストエディターで自分で書くこともできます。スキン2つのパックはこうなります：'),
        pre(SKIN_PACK_TREE),
        p(code('manifest.json'), 'には、違うUUIDが2つ必要です。下の例をコピーせず、UUIDジェネレーターで自分用のものを作り、あとの更新のためにとっておきましょう：'),
        pre(SKIN_PACK_MANIFEST.trimEnd()),
        p(code('skins.json'), 'にはスキンを並べます。', code('serialize_name'), 'と', code('localization_name'), 'はパックのIDで、ほかのパックと重ならない、スペースなしの1語にします。スキンパック作成ツールは、念のためパックのUUIDの先頭を付け足しています。'),
        pre(SKIN_PACK_SKINS_JSON.trimEnd()),
        p(code('texts/en_US.lang'), 'にはゲーム内に表示される名前を書き、', code('texts/languages.json'), 'には', code('["en_US"]'), 'と書きます：'),
        pre(SKIN_PACK_LANG.trimEnd()),
        steps([
          ['図のようにファイルを1つのフォルダーに置きます。PNGは', code('manifest.json'), 'と同じ場所です。'],
          'フォルダーそのものではなく、フォルダーの中のファイルを選んでzipにまとめます。',
          ['zipの拡張子を', code('.zip'), 'から', code('.mcpack'), 'に変えて開きます。'],
        ]),
        p('インポートに失敗するときは、たいていzipの中でファイルがフォルダーに入っている、JSONに打ち間違いがある、2つのUUIDが同じ、のどれかです。', link('/skin-pack-maker', 'スキンパック作成ツール'), 'はまさにこのファイルを書き出すので、パックを書き出して拡張子を', code('.zip'), 'に変え、中を見てみるのも手です。'),
      ],
    },
    {
      id: 'marketplace',
      title: 'マーケットプレイスのパックと自作のパック',
      body: [
        p('マーケットプレイス向けのスキンパックを作りたい？マーケットプレイスで公開できるのは、Mojangのパートナープログラムに参加を認められたスタジオやクリエイターだけで、パックは1つずつ審査に出されます。ゲームやWebサイトから、マーケットプレイスにパックをアップロードする方法はありません。'),
        ul([
          [strong('自作のスキンパック：'), '無料で誰でも作れ、Windows、Android、iPhone、iPadで', code('.mcpack'), 'からインポートします。ファイルは友達と共有できます。'],
          [strong('マーケットプレイスのスキンパック：'), '認められたパートナーが作るもので、マインコインで買うか無料。ゲーム機を含むすべての端末で使えます。'],
        ]),
        p('パックに入れるのは、自分で作ったスキンか、共有してよいと許可されたスキンだけにしましょう。'),
      ],
    },
    {
      id: 'trusted',
      title: '友達にデフォルトのスキンで見えるのはなぜ？',
      body: [
        p('統合版には', strong('信頼できるスキンのみ許可'), 'という設定があります。これをオンにしたプレイヤーには、インポートしたパックのものも含め、カスタムスキンがすべてスティーブやアレックスなどのデフォルトのスキンに見えます。相手側の設定なので、こちらから変えることはできません。それ以外のプレイヤーには、作ったとおりのスキンで見えます。'),
      ],
    },
  ],
  faq: [
    { id: 'free', q: '統合版のスキンパックは無料で作れますか？', a: [p('はい。自作のスキンパックは、Windows、Android、iPhone、iPadで無料で作って使えます。スキンパック作成ツールはアカウント不要で、スキンは端末に残ります。')] },
    { id: 'java', q: 'スキンパックはJava版で使えますか？', a: [p('使えません。スキンパックは統合版の機能です。Java版では一度に1つのスキンを、Minecraft LauncherでPNGとして登録して使います。', link('/guides/make-a-skin', 'スキンの作り方'), '。')] },
    { id: 'console', q: '自作のスキンパックをXbox、PlayStation、Switchで使えますか？', a: [p('使えません。ゲーム機はスキンパックもスキンファイルもインポートできません。Windows、Android、iPhone、iPadならできます。')] },
    { id: 'marketplace', q: '自作のスキンパックをマーケットプレイスで売れますか？', a: [p('Minecraftマーケットプレイスの認定パートナーでなければ売れません。自作のパックは.mcpackファイルとして共有できますが、ゲーム内で販売はできません。')] },
    { id: 'failed', q: 'インポートに失敗するのはなぜ？', a: [p('たいていは、zipの中でファイルがフォルダーに入っている、JSONに打ち間違いがある、2つのUUIDが同じ、同じIDとバージョンのパックがすでに入っている、のどれかです。スキンパック作成ツールで書き出したパックなら、この4つは起きません。')] },
  ],
  ctaLabel: 'スキンパック作成ツールを開く',
};

// ---------------------------------------------------------------- 3D items

const MODEL_STEPS: Child[] = [
  [link('/textures', 'Texture Pack Maker'), 'を開き、遊んでいるバージョンの', strong('Java版'), 'のパックを作ります。1.8以降に対応し、インベントリでアイテムを平らなままにするなら1.21.4以降が必要です。'],
  ['一覧を', strong('アイテム'), 'に切り替えて、ダイヤモンドの剣などのアイテムを開きます。', strong('プレビュー'), 'タブで', strong('形を編集'), 'を押します。'],
  [strong('スプライトから3Dアイテム'), 'を選びます。平らな絵のピクセルがすべて、奥行き1ピクセルのキューブの一部になります。'],
  ['形を変えます。3Dビューか一覧でキューブをクリックし、動かす、大きさを変える、コピーする、新しく追加するといった操作をします。', strong('面'), 'では、面に別のテクスチャやテクスチャの別の部分を割り当てます。'],
  [strong('表示'), 'を開き、インベントリ、一人称と三人称、地面、額縁、頭の上でのモデルを確認します。おかしく見えるところは回転、位置、大きさを直します。'],
  ['必要なら（1.21.4以降）：', strong('モデル'), 'タブで', strong('インベントリでは平面'), 'をオンにすると、インベントリでは平らなアイコンのまま、手に持つと3Dモデルになります。'],
  [strong('完了'), 'を押し、パックを', code('.zip'), 'で書き出して', code('resourcepacks'), 'フォルダーに入れ、ゲームで確かめます。'],
];

const make3dItems: GuideText = {
  image: SHOTS.model3dSword,
  intro: [
    p(
      'Minecraft Java版のブロックやアイテムの形は、その',
      strong('モデル'),
      'で決まります。リソースパックの中にある、キューブを並べた小さなJSONファイルです。テクスチャパックに新しいモデルを入れれば、MODもOptiFineもなしで形が変わります。平らな剣が3Dの剣になり、ブロックがハーフブロックや階段の段になります。',
      link('/textures', 'Texture Pack Maker'),
      'には、これをブラウザでできるモデルエディターがあります。アイテムの平らなスプライトを1クリックで3Dのキューブにし、キューブを1つずつ変えられ、ゲームのバージョンに必要なファイルを書き出します。統合版のしくみは違うので、下で説明します。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      ['Texture Pack Makerの', strong('プレビュー'), 'タブにアイテムを表示し、', strong('形を編集'), 'を押す。'],
      [strong('スプライトから3Dアイテム'), 'を選び、キューブと手に持ったときの見え方を整える。'],
      ['パックを書き出す。モデルは', code('models/item/'), 'に入り、1.21.4以降は必要なときだけ', code('items/'), 'にアイテム定義が入る。'],
    ],
  },
  howto: { name: 'Minecraftのテクスチャパックで3Dアイテムを作る方法', steps: MODEL_STEPS },
  sections: [
    {
      id: 'what',
      title: 'Minecraftのモデルとは',
      body: [
        p('Java版1.8以降では、ほとんどのブロックとアイテムをリソースパックのモデルファイルから描きます。'),
        ul([
          [code('assets/minecraft/models/block/'), 'にはブロックのモデルが入っています（', code('oak_slab.json'), 'など）。', code('blockstates/'), 'にある', strong('ブロックステート'), 'のファイルが、状態ごとにどのモデルを使うかを決めます。下付きか上付きのハーフブロック、横倒しの原木などです。'],
          [code('assets/minecraft/models/item/'), 'にはアイテムのモデルが入っています。ほとんどのアイテムは平らなモデル（', code('item/generated'), '）で、16×16のスプライトをゲームが自動で薄い形にします。1.21.4からは、', code('assets/minecraft/items/'), 'の', strong('アイテム定義'), 'が、アイテムに表示するモデルを決めます。'],
        ]),
        p('モデルファイルの主な部分は4つです。'),
        ul([
          [code('textures'), '：モデルが使うテクスチャの名前。たとえば', code('"oak_planks": "minecraft:block/oak_planks"'), 'です。', code('particle'), 'は壊したときのパーティクルのテクスチャです。'],
          [code('elements'), '：キューブ。それぞれ一方の角（', code('from'), '）から反対の角（', code('to'), '）までで、16 × 16 × 16のブロックのピクセル単位で表し、各軸-16から32まで使えます。', code('rotation'), 'でキューブを回転できます。'],
          [code('faces'), '：キューブの各面（', code('down'), '、', code('up'), '、', code('north'), '、', code('south'), '、', code('west'), '、', code('east'), '）に表示するテクスチャ、その範囲（', code('uv'), '）、そして', code('cullface'), '。', code('cullface'), 'は、その側を完全なブロックがふさいでいるときに面を描かない設定です。'],
          [code('display'), '：インベントリ（', code('gui'), '）、手の中、地面、額縁（', code('fixed'), '）、頭の上で、モデルをどう回し、動かし、拡大縮小するか。'],
        ]),
        p('これはハーフブロックの形をしたキューブ1つだけのモデルで、モデルエディターが書き出すのと同じ並びです。エディターで作ったファイルには、インベントリだけでなくすべての表示場所の設定が入ります。'),
        pre(MODEL_BLOCK_EXAMPLE.trimEnd()),
        p(
          '手書きのモデルは、よく',
          code('"parent"'),
          'で別のモデルのテクスチャ、キューブ、表示設定を借ります。モデルエディターは単体で完結したファイルを書き出します。親モデルから読み込んだものはすべてコピーされるので、ほかのファイルに頼りません。',
        ),
        callout('tip', '座標はピクセル単位', '1ブロックは各軸16なので、8で半ブロックです。モデルエディターはこのグリッドか、½や¼ピクセルにスナップし、大きさを「16 = one block」として表示します。'),
      ],
    },
    {
      id: 'steps',
      title: '3Dアイテムを作る手順',
      body: [steps(MODEL_STEPS), figure(SHOTS.modelEditShape), figure(SHOTS.modelSpriteStart), figure(SHOTS.model3dSword)],
    },
    {
      id: 'sprite',
      title: '「3D item from sprite」のしくみ',
      body: [
        p(
          '平らなアイテムは1枚の絵、つまりスプライトで、ふつうは16×16ピクセルです。このスタート地点は透明でないピクセルをすべて拾い、奥行き1ピクセルのキューブにします。位置はゲームの平らなアイテムと同じく中央（Z軸の7.5から8.5）です。横に並んだピクセルは1本の長いキューブにまとめ、同じ並びの行が縦に続けば長方形にまとめるので、ダイヤモンドの剣はピクセルごとではなく19個のキューブになります。隣のピクセルで完全に隠れる面は省きます。',
        ),
        p('各面にはスプライトの対応するピクセルが表示されます。3行目の5～7列に並んだ3つのピクセルは、次のキューブになります。'),
        pre(MODEL_SPRITE_CUBE.trimEnd()),
        p(
          '表（',
          code('south'),
          '）はピクセルをそのまま、裏（',
          code('north'),
          '）は絵を裏から見たように左右反転して表示します。キューブはアイテム自身のテクスチャ（',
          code('#layer0'),
          '）を使い続けるので、スプライトを塗り直せば3Dアイテムの色も変わります。ピクセルを足したり消したりしたときは、もう一度',
          strong('スプライトから3Dアイテム'),
          'を選ぶまで形は変わりません。ポーションや革の防具のように複数のレイヤーがあるアイテムは、レイヤーごとにキューブができ、ゲームによる色付けもそのまま残ります。',
        ),
        p('そこから自分らしく仕上げましょう。'),
        ul([
          '刃を厚くする：刃のキューブを選び、Zの位置と大きさを、たとえば7.5と1から7と2に変えます。',
          [strong('+'), 'ボタン（またはNキー）でつばや宝石のキューブを足し、', uiPath('Faces', 'Change'), 'で面に別のテクスチャを割り当てます。'],
          [strong('回転'), 'でキューブを回転します。Minecraft 1.21.6より前は1つの軸だけで、-45°、-22.5°、0°、22.5°、45°のどれかです。エディターはバージョンで使える角度だけを出します。'],
          'どの変更もCtrl+Zで元に戻せます。',
        ]),
      ],
    },
    {
      id: 'display',
      title: '持ったときの見え方：Display',
      body: [
        p(strong('表示'), 'タブでは、6か所でのモデルをプレビューできます。それぞれ回転（度）、位置（ピクセル、±80まで）、大きさ（1が標準、最大4）があります。'),
        table(
          ['エディターの表示', '見える場所', 'ファイル内の名前'],
          [
            ['Inventory', 'インベントリとホットバー', code('gui')],
            ['First person', '自分の手の中', [code('firstperson_righthand'), '（左手は左右反転）']],
            ['Third person', 'ほかのプレイヤーの手の中、またはF5の視点', code('thirdperson_righthand')],
            ['Ground', '地面に落としたとき', code('ground')],
            ['Item frame', '額縁の中', code('fixed')],
            ['Head', '頭にかぶったとき', code('head')],
          ],
        ),
        p(
          strong('スプライトから3Dアイテム'),
          'はアイテム本来の表示設定を引き継ぐので、3Dの剣も平らな剣と同じように持ちます。',
          strong('Game’s default'),
          'でその場所をゲームの値に戻し、',
          strong('変更なし'),
          'で設定を消します。Java版1.21.9では棚用の',
          code('on_shelf'),
          'が加わりました。エディターはゲームのモデルにある値をそのまま残します。',
        ),
        figure(SHOTS.modelDisplay),
      ],
    },
    {
      id: 'flat',
      title: 'インベントリでは平らなアイコンのままにする（1.21.4以降）',
      body: [
        p(
          '3Dパックの多くは、インベントリではおなじみの平らなアイコンを残し、手に持ったときだけ3Dモデルを見せます。Java版1.21.4からは、アイテム定義でアイテムの表示場所ごとにモデルを選べます。',
          strong('モデル'),
          'タブで',
          strong('インベントリでは平面'),
          'をオンにすると、エディターは次のようにします。',
        ),
        ul([
          ['形を2つ目のモデル', code('models/item/diamond_sword_3d.json'), 'として保存し、平らな', code('diamond_sword.json'), 'はそのまま残します。'],
          [code('items/diamond_sword.json'), 'を書き出します。インベントリ（', code('gui'), '）、地面、額縁（', code('fixed'), '）では平らなモデル、それ以外では3Dモデルを表示します。'],
        ]),
        pre(MODEL_FLAT_DEFINITION.trimEnd()),
        p('1.21.4より前のバージョンにはアイテム定義がないため、アイテムはどこでも同じモデルになり、このスイッチは表示されません。'),
        figure(SHOTS.modelFlatInventory),
      ],
    },
    {
      id: 'blocks',
      title: 'ブロックの形を変える',
      body: [
        p(
          'ブロックも同じです。「プレビュー」タブにブロックを表示し、',
          strong('形を編集'),
          'を押します。エディターは、表示している状態でブロックが使うモデルを開き、上のメニューにはほかのモデル（上付きのハーフブロックや2枚重ねなど）が並びます。ゲームのモデルをそのまま使うか、',
          strong('フルキューブ'),
          '、',
          strong('ハーフブロック'),
          '、',
          strong('Cross (plant)'),
          '、',
          strong('空'),
          'から始めて、キューブを足し、動かし、大きさを変えます。石を階段の段にするなら、Slabから始めてキューブを1つ足すだけです。',
        ),
        figure(SHOTS.modelBlock),
        ul([
          [strong('共有されるモデル：'), '同じモデルファイルを使うブロックもあります。編集中のモデルをほかのブロックも使っていると、エディターがそのブロックを教えてくれます。そちらも一緒に変わります。'],
          [strong('アイテムは別扱い：'), '手に持ったハーフブロックのように、ブロックのモデルを表示するアイテムは、アイテムを編集すると専用のアイテムモデルができます。ブロックの形は変わりません。'],
          [strong('変わるのは見た目だけ：'), '当たり判定、衝突、光はゲームのコードで決まります。段の形にした石ブロックも完全なブロックとして体を止め、隣のブロックは接している面を隠したままなので、すき間から向こうが見えてしまうことがあります。'],
          [strong('コードで描かれるブロック：'), 'チェスト、ベッド、看板、旗など、ゲーム自身が描くブロックにはブロックモデルがないので、Edit shapeは出ません。盾のようにコードで描かれるアイテムにはモデルを付けられ、その見た目を置き換えます。'],
        ]),
        p(
          '石などいくつかのブロックは、2つのモデル（石と左右反転したコピー、それぞれ向きを回したもの）からランダムに選ばれます。Modelタブの',
          strong('すべてのランダムなバリエーションに使う'),
          'を使うと、ブロックのブロックステートファイルを書き出して、すべてに自分の形を使います。',
          code('"y": 180'),
          'の項目でランダムな向きが残り、',
          code('weight'),
          'は各項目が選ばれる頻度です。',
        ),
        pre(MODEL_STONE_BLOCKSTATE.trimEnd()),
      ],
    },
    {
      id: 'files',
      title: 'パックに入るファイル',
      body: [
        table(
          ['変えるもの', 'パックに入るファイル'],
          [
            ['3Dアイテム', code(MODEL_FILES.sword.latest[0])],
            ['3Dアイテム（インベントリでは平ら、1.21.4以降）', [code(MODEL_FILES.swordFlat.latest[0]), 'と', code(MODEL_FILES.swordFlat.latest[1])]],
            ['ブロックの形', code(MODEL_FILES.slab.latest[0])],
            ['ランダムな種類すべてのブロックの形', [code(MODEL_FILES.stoneEvery.latest[0]), 'と', code(MODEL_FILES.stoneEvery.latest[1])]],
          ],
        ),
        p(
          'パスはすべて',
          code('assets/minecraft/'),
          'の中です。1.8以降のJava版ならどれも同じファイルになり、インベントリで平らにするのだけは1.21.4以降が必要です。エディターがアイテム定義やブロックステートを加えるのはゲームが必要とするときだけで、開いたパックにすでにあるモデルファイルは残り、編集もできます。書き出すときには、すべてのモデルをゲームのバージョンに照らしてチェックし、読み込めないものがあれば警告します。',
        ),
        h3('バージョンごとの変更点'),
        table(
          ['バージョン', 'モデルについての変更'],
          [
            ['1.8', 'ブロックとアイテムのモデルが、リソースパックで差し替えられるJSONファイルになりました。キューブは1つの軸で-45°、-22.5°、0°、22.5°、45°に回せます。'],
            ['1.13', ['テクスチャのフォルダー名が', code('blocks'), 'と', code('items'), 'から', code('block'), 'と', code('item'), 'に変わり、モデル内のテクスチャ名も変わりました。']],
            ['1.15.2', [code('gui_light'), 'で、インベントリのアイコンを横から（ブロック向け）照らすか正面から（アイテム向け）照らすかを決められるようになりました。']],
            ['1.19.3', ['モデルのテクスチャは、ゲームのテクスチャアトラスが読むフォルダー（', code('textures/block/'), 'や', code('textures/item/'), 'など）に置く必要があります。']],
            ['1.21.4', [code('items/'), 'のアイテム定義がアイテムのモデルを選びます。表示場所ごとに選ぶこともできます。']],
            ['1.21.6', 'キューブを-45°から45°の好きな角度で回せるようになりました。'],
            ['1.21.9', ['表示場所', code('on_shelf'), 'が加わりました。']],
            ['1.21.11', 'キューブを複数の軸で同時に、好きな角度で回せるようになりました。'],
          ],
        ),
        p('モデルエディターは、パックの対象バージョンのルールに従います。'),
      ],
    },
    {
      id: 'install',
      title: '入れて試す',
      body: [
        steps([
          [strong('完了'), 'でモデルエディターを閉じ、', strong('書き出す'), 'でパックを', code('.zip'), 'として書き出します。'],
          ['Minecraftで', uiPath(OPTIONS, PACKS, OPEN_FOLDER), 'を開き、zipを入れて（解凍しません）、パックをほかのパックより上の', strong('選択中'), 'に移します。'],
          'アイテムを持ち、F5で三人称にし、地面に落とし、額縁に入れて、すべての表示を確かめます。',
          'モデルを変えたら書き出し直してzipを置き換え、ゲーム内でF3 + Tを押してパックを再読み込みします。',
        ]),
        p('くわしくは', link('/guides/install-resource-packs', 'リソースパックの入れ方'), 'と', link('/guides/texture-pack-not-working', 'テクスチャパックが反映されないとき'), 'をご覧ください。'),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版（Bedrock Edition）',
      body: [
        p('統合版のパックはしくみが違い、モデルエディターが作るのはJava版のモデルだけです。'),
        ul([
          [strong('ブロック：'), '統合版のリソースパックでは、ゲームのブロックの形を変えられません。独自の形のブロックは新しいブロックで、ビヘイビアーパックとジオメトリファイルを含むアドオンで追加します。'],
          [strong('手に持つアイテム：'), '統合版ではアタッチャブル（attachables）で、手に持ったアイテムに3Dモデルを付けます。統合版のジオメトリとアニメーションを使うリソースパックのファイルです。Texture Pack Makerでは作れませんが、', ext('https://www.blockbench.net/', 'Blockbench'), 'で作れます。'],
          [strong('出発点として：'), 'モデルエディターのメニューの', strong('統合版のジオメトリとしてダウンロード'), 'で、モデルを', code('.geo.json'), 'ファイル（フォーマット1.12.0、ボーン1つ、すべてのキューブ）として保存し、Blockbenchやアドオンに読み込めます。統合版のジオメトリはテクスチャを1枚しか使わないので、各面は自分のテクスチャ上の位置をそのまま保ちます。'],
        ]),
        p('統合版のパックでは、', strong('形を編集'), 'を押すとエディターを開く代わりにこの説明が出ます。テクスチャを描くのはいつもどおりできます。'),
      ],
    },
    {
      id: 'problems',
      title: 'よくある問題',
      body: [
        ul([
          [strong('紫と黒の面：'), 'ゲームが見つけられないテクスチャを面が使っています。', code('textures'), 'にない名前（', code('#…'), '）、ゲームにもパックにもないファイル、1.19.3以降ならアトラスのフォルダー外のテクスチャです。Modelタブに、どのキューブの問題かとともに一覧が出ます。'],
          [strong('モデルの代わりに紫と黒のキューブ：'), 'ファイルが読み込まれていません。よくある原因は、壊れたJSON、-16～32からはみ出したキューブ、そのバージョンで使えない回転です。ゲームのログにファイル名が出ます。'],
          [strong('モデルがまったく出ない：'), 'パックが選択中でほかのパックより上にあるか、ファイルが置き換えるモデルとまったく同じ名前とフォルダーか、1.21.4以降なら新しいモデル（', code('_3d'), 'のコピーなど）を指すアイテム定義があるかを確かめます。'],
          [strong('手では良いのにインベントリで変：'), ['Inventoryの表示を調整するか、インベントリの光（横か正面）を切り替えるか、', strong('インベントリでは平面'), 'をオンにします。']],
          [strong('キューブが多すぎる：'), 'キューブが増えるほど描く面が増えます。手に持つアイテムならほとんど影響しませんが、何千個も置くブロックはシンプルにしましょう。3D item from spriteがまとめたキューブは分けずに使いましょう。'],
          [strong('角度が使えない：'), '1.21.6より前は、キューブは1つの軸で22.5°刻み、45°までしか回せません。90°回したいならキューブの2つの軸の大きさを入れ替え、それ以外の形はキューブを増やして作ります。'],
        ]),
        p('パック全般の直し方：', link('/guides/texture-pack-not-working', 'テクスチャパックが反映されない？原因と直し方'), '。'),
      ],
    },
  ],
  faq: [
    {
      id: 'mods',
      q: '3DアイテムにはOptiFineやMODが必要ですか？',
      a: [p('いいえ。Java版のリソースパックは1.8からブロックとアイテムのモデルを差し替えられるので、モデルファイルの入ったパックは通常のゲームで動きます。その種類のアイテムがすべて変わります。')],
    },
    {
      id: 'renamed',
      q: '名前を変えたアイテムだけを3Dにできますか？',
      a: [
        p(
          'はい。モデルを差し替えるだけだとその種類のアイテムがすべて変わりますが、名前で変わるテクスチャには専用の3D形状を付けられます。Java版1.21.5以降はアイテム定義がアイテムの名前でそのモデルを選び、それより前のバージョンにはOptiFineのCITファイルが書き出されます。1.21.4からはアイテム定義で',
          code('custom_model_data'),
          'や',
          code('item_model'),
          'コンポーネントによってモデルを選ぶこともでき、サーバーや配布マップの作者がコマンドで設定します。',
          link('/guides/rename-items-texture-pack', '名前を変えたアイテムのしくみ'),
          '。',
        ),
      ],
    },
    {
      id: 'bedrock',
      q: '統合版で3Dアイテムを作れますか？',
      a: [p('はい。Blockbenchなどで作ったアタッチャブルを統合版のリソースパックに入れます。このモデルエディターが作るのはJava版のモデルですが、出発点としてモデルを統合版のジオメトリでダウンロードできます。統合版のリソースパックでは、ゲームのブロックの形は変えられません。')],
    },
    {
      id: 'blockbench',
      q: 'Blockbenchで作ったモデルは使えますか？',
      a: [p('はい。BlockbenchからエクスポートしたJava版のブロックやアイテムのモデルは、普通のモデルファイルです。置き換えるモデルと同じ名前でパックに入れ、', strong('パックを開く'), 'でパックを開けば、ファイルはそのまま残り、モデルエディターで開いて変更できます。')],
    },
    {
      id: 'undo',
      q: '元の形に戻すには？',
      a: [p('モデルエディターのメニューで', strong('元のモデルに戻す'), 'を選びます。そのモデルのファイルがパックから消え、ゲームのモデルに戻ります。')],
    },
    {
      id: 'phone',
      q: 'スマホで3Dアイテムを作れますか？',
      a: [p('はい。スマホでは3Dビューがパネルの上に表示され、タッチで操作します。ただしパックはJava版用なので、遊ぶのはパソコンです。')],
    },
  ],
  ctaLabel: 'Texture Pack Makerを開く',
};

// ---------------------------------------------------------------- PvP pack

const PVP_STEPS: Child[] = [
  [link('/textures', 'Texture Pack Maker'), 'を開き、パックに名前を付けて', strong('PvP／FPSパック'), 'を選びます。8×テクスチャとアニメーションなしも使うなら', strong('FPSパックにもする'), 'をオンにします。'],
  ['Java版か統合版と、遊んでいるバージョンを選びます（1.8のPvPサーバーならJava版 1.8.9など）。', strong('PvPパックを作る'), 'を押します。'],
  ['エディターがそのバージョンのテクスチャを読み込み、PvPプリセットをオンにします。低い炎、透明なガラス、カボチャの視界なし、すっきりした照準、小さい剣、低い盾のうち、そのバージョンにあるものです。'],
  [strong('PvP'), 'タブで好きなように変えます。炎の高さ、照準の形、剣の大きさ、盾の高さなどです。どの変更もメッセージから元に戻せます。'],
  '必要なら、ほかのところも描きます。見分けやすい羊毛の色や、短い剣のテクスチャなどです。',
  [strong('書き出す'), 'を押し、パックをMinecraftに入れて、ほかのパックより上で選択します。'],
];

const pvpLabel = (l: string) => l.replace('Java ', 'Java版 ').replace('Bedrock', '統合版');

const pvpPack: GuideText = {
  image: SHOTS.pvpTweaks,
  intro: [
    p(
      'PvPテクスチャパックは、戦いのじゃまになるものを変えます。燃えているときに画面の半分をおおう炎、向こうが見えないガラス、暗くなるカボチャの視界、大きな照準、そして殴っている相手を隠してしまう剣です。FPSパックはさらに、テクスチャを小さく、動かないようにして、性能の低いPCでも軽くします。どれもリソースパックのふつうのファイルで、MODはいりません。',
      link('/textures', 'Texture Pack Maker'),
      'なら、Java版 1.8.9（多くのPvPサーバーの基本になっているバージョン）から',
      LATEST,
      'まで、そして一部は統合版でも、ブラウザーでスイッチひとつずつで作れます。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      ['Texture Pack Makerで', strong('PvP／FPSパック'), 'と遊んでいるバージョンを選び、', strong('PvPパックを作る'), 'を押します。'],
      [strong('PvP'), 'タブで、炎の高さ、照準、剣の大きさ、FPSの設定を選びます。'],
      ['パックを書き出し、Minecraftでほかのパックより上で選択します。'],
    ],
  },
  howto: { name: 'Texture Pack MakerでPvPテクスチャパックを作る方法', steps: PVP_STEPS },
  sections: [
    {
      id: 'what',
      title: 'PvPパックで変わるもの',
      body: [
        p('ベッドウォーズ用のパックから「FPS向上」パックまで、PvPパックやFPSパックの多くは、同じいくつかの変更の組み合わせです。どれもエディターのPvPタブのスイッチになっています。'),
        table(
          ['変更', '内容', 'Java版', '統合版'],
          [
            ['低い炎', '燃えているときの画面の炎が下にさがります。', '全バージョン', '×'],
            ['透明なガラス', 'ガラス、色付きガラス、ガラス板の内側が透明になり、ふちは残ります。', '全バージョン', '○'],
            ['カボチャの視界なし', 'くり抜かれたカボチャをかぶっても画面が暗くなりません。', '全バージョン', '○'],
            ['照準を変える', '小さな照準にします。点、小さい十字、すき間のある十字、円、バツ印、または自分で描いたもの。', '全バージョン', '○'],
            ['小さい剣', '一人称視点で、剣（またはすべての武器）が小さく、低く見えます。', '1.8以降', '×'],
            ['低い盾', '一人称視点で盾が低い位置になります。ガード中も同じです。', '1.9以降', '×'],
            ['8×テクスチャ', 'ブロック（とアイテム）を8 × 8ピクセルにします。', '全バージョン', '○'],
            ['アニメーションなし', '水、溶岩、炎、ポータルが止まります。', '全バージョン', '×'],
          ],
        ),
        p('どのスイッチもふつうのパックファイルを書き込むので、上から描き直せます。スイッチをオフにすると、変更したファイルが元に戻ります。ただし、そのあとで描いたり編集したりしたファイルはそのまま残ります。各バージョンの正確なファイルは最後の表にあります。'),
      ],
    },
    {
      id: 'steps',
      title: 'PvPパックの作り方',
      body: [steps(PVP_STEPS), figure(SHOTS.pvpStart), figure(SHOTS.pvpTweaks)],
    },
    {
      id: 'fire',
      title: '低い炎',
      body: [
        p(
          'Java版は、燃えているときの画面の炎をひとつのテクスチャで描きます。',
          code('textures/block/fire_1.png'),
          '（1.13より前は',
          code('textures/blocks/fire_layer_1.png'),
          '）です。32コマのアニメーションの帯で、「低い炎」は各コマの炎を16ピクセル中5、8、11ピクセル下げます（',
          strong('低い'),
          '、',
          strong('もっと低い'),
          '、',
          strong('いちばん低い'),
          '）。画面の上のほうが空き、アニメーションはそのまま動きます。',
        ),
        p(
          '炎のブロックも同じテクスチャを使うので、単純な低い炎パックでは、ワールドの炎も切れたように見えます。',
          strong('炎のブロックはそのままにする'),
          '（Java版1.8以降）を使うと、元のテクスチャのコピー',
          code('fire_1_world.png'),
          'がパックに入り、炎のブロックのモデルがそれを使うようになります。燃えているプレイヤーやモブの炎は低いままです。',
        ),
      ],
    },
    {
      id: 'glass',
      title: '透明なガラスとカボチャの視界なし',
      body: [
        p(
          '「透明なガラス」は外側のピクセルの輪（16×なら1ピクセル、32×なら2ピクセル）を残し、その内側を透明にします。対象は',
          code('glass.png'),
          'と16種類の色付きガラスのテクスチャ（',
          code('red_stained_glass.png'),
          'など。1.13より前は',
          code('glass_red.png'),
          'で、薄灰色は',
          code('glass_silver.png'),
          '）です。ガラス板も同じテクスチャを使うので、いっしょに透明になります。',
          strong('うすい色'),
          'を選ぶと、色付きガラスにうっすら色が残り、チームの色を見分けられます。',
        ),
        p('「カボチャの視界なし」は、くり抜かれたカボチャをかぶっている間に画面に重なる画像', code('textures/misc/pumpkinblur.png'), 'を、同じ大きさの完全に透明な画像に置き換えます。統合版でもファイルは', code('textures/misc/pumpkinblur.png'), 'です。'),
      ],
    },
    {
      id: 'crosshair',
      title: '照準を変える',
      body: [
        p('照準の場所はバージョンで変わります。'),
        ul([
          [strong('Java版1.20.1以前と統合版：'), code('textures/gui/icons.png'), 'の左上16 × 16の部分です。このシートにはハート、満腹度、防具のアイコンもあり、変わるのはその部分だけです。'],
          [strong('Java版1.20.2以降：'), '専用の15 × 15のファイル', code('textures/gui/sprites/hud/crosshair.png'), 'です。'],
        ]),
        p(
          'エディター用に描いた5種類の形から選ぶか、',
          strong('自分で描く'),
          'を押します。エディターが照準のテクスチャを開き、シートの場合は照準の部分を選択してくれます。Java版は照準を背景の色を反転して描くので、白か灰色で描いてください。ほかの色は変わって見えます。ゲームは真ん中のピクセル(7, 7)を画面の中心に置きます。',
        ),
        figure(SHOTS.pvpCrosshair),
      ],
    },
    {
      id: 'swords',
      title: '小さい剣と低い盾',
      body: [
        p(
          'アイテムが手の中でどう見えるかは、モデルファイルの',
          code('display'),
          'の部分で決まります。表示される場所ごとに、回転、位置、大きさがあります。「小さい剣」は一人称視点だけを、大きさの80、65、50 %にし、少し下げて、持ち手が手の近くに残るようにします。ほかのプレイヤー、三人称視点、インベントリではふつうの剣のままです。',
          strong('すべての武器'),
          'を選ぶと、斧、メイス、槍（バージョンにあるもの）も同じようにします。',
        ),
        p('Java版1.8では、それぞれの剣のファイルに', code('firstperson'), 'がひとつあります。', strong('もっと小さく'), 'にしたダイヤモンドの剣はこうなります。'),
        pre(PVP_SWORD_189.trimEnd()),
        p(
          '1.9からは',
          code('firstperson_righthand'),
          'と',
          code('firstperson_lefthand'),
          'のふたつがあり、剣はそれを',
          code('item/handheld'),
          'から受け継ぎます。ファイルは親モデルをそのまま使うので剣は平らなアイテムのままで、ふたつの項目が加わります。',
        ),
        pre(PVP_SWORD_LATEST.trimEnd()),
        p(
          '「低い盾」は',
          code('models/item/shield.json'),
          'と',
          code('shield_blocking.json'),
          'で盾を3または6ピクセル下げます（Java版1.9以降。1.21.4以降も、盾の持ち方はこれらのファイルから読まれます）。',
          link('/guides/make-3d-items-texture-pack', 'モデルエディター'),
          'で自分の剣や盾のモデルを作っていた場合は、一人称視点の項目だけが変わり、形はそのまま残ります。',
        ),
      ],
    },
    {
      id: 'fps',
      title: 'FPSを上げる：8×テクスチャとアニメーションなし',
      body: [
        p(
          strong('8×テクスチャ'),
          'は、書き出すときにブロック（お好みでアイテムも）のテクスチャを8 × 8ピクセルに縮めます。葉、ガラス、植物のふちはくっきりしたままです。',
          strong('アニメーションなし'),
          'は、アニメーションするテクスチャを最初のコマだけにし、',
          code('.mcmeta'),
          'ファイルからアニメーションを消すので、ゲームが毎ティック更新しなくなります（Java版。コンパスと時計はそのまま動きます）。どちらもエフェクトのレイヤーで、効果タブにも出てきます。自分のテクスチャは変わりません。',
        ),
        callout(
          'info',
          'どれくらい速くなる？',
          '小さく動かないテクスチャは、ビデオメモリも1フレームあたりの処理も少なくて済みます。古いPCや内蔵グラフィックスでいちばん効きます。FPSがいちばん大きく上がるのは描画距離、パーティクル、SodiumやOptiFineなどのMODで、これはテクスチャパックでは変えられません。',
        ),
      ],
    },
    {
      id: 'files',
      title: 'パックに入るファイル',
      body: [
        table(
          ['', ...PVP_EXAMPLE_FILES.map((e) => pvpLabel(e.label))],
          [
            ['低い炎', ...PVP_EXAMPLE_FILES.map((e) => (e.files.lowFire ? code(e.files.lowFire) : '—'))],
            ['透明なガラス', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.glass))],
            ['カボチャの視界なし', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.pumpkin))],
            ['照準', ...PVP_EXAMPLE_FILES.map((e) => code(e.files.crosshair))],
            ['小さい剣', ...PVP_EXAMPLE_FILES.map((e) => (e.files.sword ? code(e.files.sword) : '—'))],
            ['低い盾', ...PVP_EXAMPLE_FILES.map((e) => (e.files.shield ? code(e.files.shield) : '—'))],
          ],
        ),
        p('ガラスは隣にあるすべてのガラスのテクスチャを、剣はすべての剣を表しています。パスはエディターがパックのバージョンに合わせて決めるので、自分で調べる必要はありません。'),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版',
      body: [
        p('統合版のパックでも、透明なガラス、カボチャの視界なし、照準、8×テクスチャが使えます。ほかのものは理由を表示してオフになります。'),
        ul([
          [strong('低い炎：'), '統合版は画面の炎を独自の方法で描くため、テクスチャパックでは確実に下げられません。'],
          [strong('剣と盾：'), '統合版では手に持ったアイテムの位置をアタッチャブルのファイル（アドオンと同じ仕組み）が決めますが、このエディターでは作れません。'],
          [strong('アニメーションなし：'), '統合版は', code('flipbook_textures.json'), 'のコマのリストでアニメーションを再生し、パックではそれを取り除けません。'],
        ]),
        figure(SHOTS.pvpBedrock),
      ],
    },
    {
      id: 'install',
      title: '入れて試す',
      body: [
        steps([
          [strong('書き出す'), 'を押し、', code('.zip'), '（Java版）か', code('.mcpack'), '（統合版）をダウンロードします。'],
          ['Java版：', uiPath(OPTIONS, PACKS, OPEN_FOLDER), 'を開いてzipを入れ、パックを', strong('選択中'), 'のいちばん上へ移します。統合版：.mcpackを開き、', uiPath('設定', 'グローバル リソース'), 'でパックを有効にします。'],
          '自分に火をつけ、ガラス越しに見て、カボチャをかぶり、剣と盾を持って、それぞれの変更を確かめます。',
        ]),
        p(
          '思ったとおりにならないときは、上にあるほかのパックが同じファイルを置き換えているのかもしれません。詳しくは',
          link('/guides/install-resource-packs', 'リソースパックの入れ方'),
          'と',
          link('/guides/texture-pack-not-working', 'テクスチャパックが反映されないとき'),
          'を見てください。',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'allowed',
      q: 'PvPテクスチャパックはサーバーで使ってもいいですか？',
      a: [p('テクスチャパックはゲームの見た目を変えるだけで、ここでの変更（低い炎、透明なガラス、小さい剣）は多くのサーバーで認められている種類のものです。石の向こうの鉱石が見えるなど、ふつうは見えないものを見せるパックはたいてい禁止されています。サーバーごとにルールがあるので確認してください。')],
    },
    {
      id: 'fps',
      q: 'FPSパックで本当にFPSは上がりますか？',
      a: [p('少しは上がります。とくに性能の低いPCで効果があります。8×テクスチャはビデオメモリが少なくて済み、動かないテクスチャは毎ティックの処理を減らします。速いPCでは差は小さめです。描画距離、パーティクル、SodiumやOptiFineなどのMODのほうがずっと効きます。')],
    },
    {
      id: 'version',
      q: 'PvPパックはどのバージョン用に作ればいいですか？',
      a: [p('遊んでいるバージョン用です。多くのPvPサーバーは1.8.9で動いていて、1.8.9のパックは最近のパックとファイル名が違います。ひとつのパックを複数のバージョンで使うなら、', strong('パック'), 'タブで範囲を設定します。ゲームでは対応と表示されますが、ファイルが効くのは名前が合うバージョンだけです。')],
    },
    {
      id: 'short',
      q: '小さい剣ではなく、短い剣にできますか？',
      a: [p('できます。1.8.9の多くのパックのように、剣のテクスチャに短い刃を描きます。この場合はインベントリやほかのプレイヤーの手の中も含め、どこでも剣が変わります。「小さい剣」が変えるのは、自分の手の中での見た目の大きさだけです。両方使うこともできます。')],
    },
    {
      id: 'crosshair',
      q: '色付きの照準の色がおかしくなるのはなぜですか？',
      a: [p('Java版は照準を背景の色を反転して描きます。白い照準は明るい空の前では暗く、暗い地面の前では明るく見えます。色も同じように背景と混ざります。白か灰色を使ってください。')],
    },
    {
      id: 'mods',
      q: 'テクスチャパックでズームやFPS表示を追加したり、霧を消したりできますか？',
      a: [p('できません。ズーム、FPS表示やキー表示、常時ダッシュ、霧を消す、モーションブラーには、MOD（OptiFine、Sodiumなど）、PvPクライアント、またはゲームの設定が必要です。パックが変えられるのはテクスチャ、モデル、サウンドなどのファイルだけです。')],
    },
  ],
  ctaLabel: 'PvPパックを作る',
};

const PBR_STEPS: Child[] = [
  [link('/textures', 'Texture Pack Maker'), 'を開き、Java版か統合版のパックを作るか、手持ちのパックを開きます。'],
  'ダイヤモンド鉱石など、ブロックやアイテムのテクスチャを選び、「プレビュー」の隣の「質感」タブを開きます。',
  [strong('金属'), '、', strong('ガラス'), '、', strong('光る粒'), 'などのかんたん質感を選びます。光の当たる3Dブロックが、動く太陽の下で見せてくれます。'],
  ['テクスチャ全体の', strong('つや'), '、', strong('金属'), '、', strong('発光'), '、', strong('透過光'), 'を調整するか、パーツ（色の鮮やかなピクセル、明るいピクセル、暗いピクセル、特定の色、選択した範囲）を追加して別の値を付けます。'],
  [strong('色からでこぼこを作る'), 'をオンにして強さを決め、', strong('似たテクスチャにも使う'), 'で、すべての鉱石、板材、原木に同じ質感を付けます。'],
  [strong('エクスポート'), 'を押します。Java版では各テクスチャの隣に', code('_n.png'), 'と', code('_s.png'), '、統合版ではテクスチャセットと', code('pbr'), '機能が入ります。'],
];

const pbrPack: GuideText = {
  intro: [
    p(
      'PBRテクスチャパックは、ブロックに色以外の情報を与えます。どれくらいつやがあるか、どこが金属か、どこが光るか、光の中でどれくらいでこぼこに見えるかです。統合版Minecraftのバイブラントビジュアルズはこれらのマップをテクスチャセットから読み、Java版ではIrisやOptiFine用のPBRシェーダーがlabPBR形式で読みます。',
      link('/textures', 'Texture Pack Maker'),
      'は、金属、ガラス、鉱石の光る粒などのかんたん質感を使って、あなたのテクスチャから両方をブラウザで作ります。',
    ),
  ],
  quick: {
    title: 'かんたんに言うと',
    items: [
      ['テクスチャを開き、', strong('質感'), 'タブを開きます。'],
      ['かんたん質感を選び、光の当たる3Dブロックでつや、金属、発光、でこぼこを調整します。'],
      ['エクスポートすると、エディターがエディションに合ったファイルをテクスチャの隣に書き込みます。'],
    ],
  },
  howto: { name: 'Texture Pack MakerでPBRテクスチャパックを作る方法', steps: PBR_STEPS },
  sections: [
    {
      id: 'maps',
      title: '各マップの役割',
      body: [
        p('テクスチャの各ピクセルに、いくつかの数値が加わります。「質感」タブでは見た目の言葉で呼び、ファイルのどこに入るかは次の表のとおりです。'),
        table(
          ['エディターでの名前', '働き', 'Java版（labPBR）', '統合版（テクスチャセット）'],
          [
            ['つや', 'なめらかな面ははっきりした光や映り込みを見せ、ざらざらの面はつやがなく見えます。', [code('_s'), 'の赤：なめらかさ'], ['MERの青：粗さ']],
            ['金属', '鉄や金のように、金属は自分の色で空を映します。', [code('_s'), 'の緑：230〜255'], ['MERの赤：金属度']],
            ['発光', 'グロウストーンや鉱石の宝石のように、夜でも光を出します。', [code('_s'), 'のアルファ：0〜254'], ['MERの緑：発光']],
            ['透過光', '葉っぱのように、薄い部分から光が通ります。', [code('_s'), 'の青：65〜255'], ['MERSのアルファ（バイブラントビジュアルズのみ）']],
            ['でこぼこ', '平らな面でも、光と影ででこぼこが見えます。', [code('_n'), 'の赤と緑、高さはアルファ'], ['法線マップ']],
          ],
        ),
        p('質感がなければ、テクスチャはいつもどおりに見えます。Java版では色のテクスチャはそのままで、マップがその隣に置かれます。'),
      ],
    },
    {
      id: 'steps',
      title: '作り方の手順',
      body: [steps(PBR_STEPS)],
    },
    {
      id: 'parts',
      title: '鉱石の光る粒とそのほかのパーツ',
      body: [
        p(
          'パーツは、一部のピクセルに別の値を付けます。',
          strong('色の鮮やかなピクセル'),
          'は灰色の石の中から鉱石の宝石を、',
          strong('明るいピクセル'),
          'はランプの光を、',
          strong('特定の色のピクセル'),
          'はクリックした色だけを、',
          strong('選択した範囲'),
          'は選択ツールで囲んだ四角形を選びます。各パーツがどのピクセルを含むかは、小さな画像でわかります。',
        ),
        p(
          strong('似たテクスチャにも使う'),
          'は、同じブロックのほかの面と、名前が同じ言葉で終わる・始まるテクスチャに質感をコピーします。たとえば',
          code('*_ore'),
          'のテクスチャすべてや',
          code('oak_*'),
          'のテクスチャすべてです。それぞれ自分の色はそのままなので、パーツとでこぼこはそのテクスチャのピクセルに合わせて付きます。',
        ),
      ],
    },
    {
      id: 'java',
      title: 'Java版：シェーダー用のlabPBRマップ',
      body: [
        p(
          'Java版には独自のPBRはなく、IrisやOptiFineのシェーダーパックが描きます。エディターは2つのlabPBRマップを各テクスチャの隣に書き込みます。たとえば',
          code('assets/minecraft/textures/block/stone_n.png'),
          'と',
          code('stone_s.png'),
          '（1.13より前は',
          code('textures/blocks/'),
          '）で、大きさはエクスポートされるテクスチャと同じです。なめらかさは知覚的な値（1から粗さを引いたもの）で、金属でないものにはF0として約4%が入り、発光しないピクセルのアルファは255です。こうすると、アルファのない画像が光ることはありません。',
        ),
        p(
          'labPBRマップを読むシェーダーをオンにしてください。シェーダーの設定ではlabPBRやリソースパック対応と呼ばれることが多く、映り込みや発光の強さはシェーダーが決めます。このサイトの',
          link('/shaders', 'シェーダーメーカー'),
          'のシェーダーは、まだこれらのマップを使いません。',
        ),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版：バイブラントビジュアルズ用のテクスチャセット',
      body: [
        p('統合版は、色のテクスチャの隣にあるテクスチャセットを読みます。光る粒とでこぼこは画像になります。'),
        pre(PBR_TEXTURE_SET.trimEnd()),
        p('テクスチャ全体がひとつの値なら、画像はいりません。'),
        pre(PBR_UNIFORM_SET.trimEnd()),
        p(
          '透過光は',
          code('metalness_emissive_roughness_subsurface'),
          'の4番目のチャンネル（フォーマット1.21.30、バイブラントビジュアルズのみ）で、アルファがそのまま残るようTGAで書き込みます。テクスチャセットは同じパックの画像しか指定できないので、塗っていない場合でもエディターは色のテクスチャも入れます。パックは',
          code('pbr'),
          '機能を宣言します。これがないとバイブラントビジュアルズはオフのままです。',
        ),
        pre(PBR_MANIFEST.trimEnd()),
        p(
          'ゲームはほとんどのブロックに独自のテクスチャセットを持っています。バイブラントビジュアルズでは、ゲームのセットがあなたの色ではなくゲームの色のテクスチャを表示してしまうため、質感を付けずに変更したテクスチャには、ゲームのセットのコピーがパックに入ります。',
          link('/guides/bedrock-vibrant-visuals-settings', 'バイブラントビジュアルズの設定の解説'),
          '。',
        ),
      ],
    },
    {
      id: 'open',
      title: 'PBRマップのあるパックを開く',
      body: [p('labPBRマップのあるJava版パックや、テクスチャセットのある統合版パックを開くと、そのマップは各テクスチャの「質感」タブに表示されます。質感を変えるまでは、元のままエクスポートされます。')],
    },
  ],
  faq: [
    {
      id: 'rtx',
      q: 'RTXのグラフィックカードは必要ですか？',
      a: [p('いいえ。バイブラントビジュアルズは多くのPC、ゲーム機、新しめのスマホで動き、labPBRシェーダーはシェーダーが動くほとんどのグラフィックカードで動きます。統合版の以前のレイトレーシングモードも同じテクスチャセットを読みますが、光を通す質感は除きます。それはバイブラントビジュアルズだけが読むレイヤーを使うからです。')],
    },
    {
      id: 'same',
      q: 'ゲームでパックの見た目が変わらないのはなぜ？',
      a: [p('統合版：グラフィックモードをバイブラントビジュアルズにして、グローバルリソースでパックをいちばん上に置きます。Java版：labPBR対応のシェーダーをオンにして、質感やリソースパックの設定を確認します。どちらもなければ、Minecraftは色だけを表示します。')],
    },
    {
      id: 'items',
      q: '質感はアイテムやモブにも使えますか？',
      a: [p('はい。バイブラントビジュアルズと、ほとんどのlabPBRシェーダーで使えます。バイブラントビジュアルズはアイテムに高さマップを使えないので、エディターは高さマップではなく、いつも法線マップを書き込みます。')],
    },
    {
      id: 'metal',
      q: '金属は0か100にしたほうがいいのはなぜ？',
      a: [p('素材は金属か金属でないかのどちらかで、labPBRもバイブラントビジュアルズも各ピクセルをどちらかとして扱います。中間の値は灰色でくすんで見えます。つやのある石にしたいときは、つやを上げて金属は0のままにします。')],
    },
  ],
  ctaLabel: 'Texture Pack Makerを開く',
};

const NAMES_STEPS: Child[] = [
  [link('/textures', 'Texture Pack Maker'), 'を開き、Java版のパックを作るか、手持ちのパックを開きます。'],
  ['ダイヤモンドの剣など、アイテムのテクスチャを開き、メニュー（⋮）の', strong('名前で変わるテクスチャ'), '、または3Dプレビューの下の', strong('名前'), 'を選びます。'],
  [strong('Excalibur'), 'などの名前を入力します。同じテクスチャを使う名前がほかにもあれば追加します。'],
  [strong('作って描く'), 'を押します。新しいテクスチャはアイテムのテクスチャのコピーから始まるので、上から描きます。', strong('3Dの形'), 'で専用のモデルも付けられます。'],
  [strong('書き出す'), 'を押してパックを入れ、金床でアイテムにまったく同じ名前を付けて持ちます。'],
];

const renameItems: GuideText = {
  intro: [
    p(
      'Minecraftでは、どのアイテムも金床で名前を変えられます。リソースパックを使うと、名前を変えたアイテムに専用のテクスチャを付けられます。「Excalibur」という名前のダイヤモンドの剣だけが金色に輝き、ほかのダイヤモンドの剣はそのまま、ということができます。Java版1.21.5以降ではMODなしで、それより前のバージョンではOptiFineかCIT Resewn MODが必要です。',
      link('/textures', 'Texture Pack Maker'),
      'は、あなたのバージョンに合ったファイルを書き出します。',
    ),
  ],
  quick: {
    title: '短く言うと',
    items: [
      ['アイテムのテクスチャを開いて', strong('名前で変わるテクスチャ'), 'を選びます。'],
      ['名前を入力して、新しいテクスチャを描きます。'],
      ['書き出して、金床でアイテムにまったく同じ名前を付けます。'],
    ],
  },
  howto: { name: 'Texture Pack Makerで名前を変えたアイテムに専用のテクスチャを付ける方法', steps: NAMES_STEPS },
  sections: [
    {
      id: 'steps',
      title: '手順',
      body: [steps(NAMES_STEPS)],
    },
    {
      id: 'names',
      title: '名前が一致する条件',
      body: [
        ul([
          ['名前は大文字と小文字まで完全に同じでなければなりません。', strong('Excalibur'), 'と', strong('excalibur'), 'は別の名前です。両方で使いたいときは両方追加します。'],
          'いくつかの名前で1つのテクスチャを使えます。1つのアイテムに、名前で変わるテクスチャをいくつも付けられます。',
          '金床で付けられる名前は50文字までで、色コードは使えません。コマンドで色や太字を付けた名前は、普通の名前とは一致しません。',
          '変わるのは、手に持ったとき、インベントリ、地面、額縁の中のアイテムです。名前を変えたアイテムから置いたブロックは、いつもどおりの見た目です。',
        ]),
      ],
    },
    {
      id: 'compare',
      title: 'バニラとOptiFineのCIT：どちらが使えるか',
      body: [
        p('どちらも名前を変えたアイテムに専用のテクスチャを付けます。どちらが使えるかは、プレイヤーのゲームのバージョンとMODによります。'),
        table(
          ['', 'バニラのアイテム定義', 'OptiFineのCIT'],
          [
            ['Java版のバージョン', `1.21.5以降（${LATEST}も）`, 'OptiFineかCIT Resewnが動くバージョン'],
            ['プレイヤーに必要なもの', 'パックだけ', 'パックとOptiFineかCIT Resewn'],
            ['パック内のファイル', code('items/<item>.json'), code('optifine/cit/…/<name>.properties')],
            ['名前の一致', '大文字と小文字まで完全一致', '完全一致、またはパターンや正規表現'],
            ['統合版', '不可', '不可'],
          ],
        ),
        p('どこでも動くパックにしたいなら、対応バージョンの範囲を1.21.5より前から最新版までにしてください。エディターは両方のファイルを書き出し、ゲームはそれぞれ読めるほうを使います。'),
      ],
    },
    {
      id: 'vanilla',
      title: 'Java版1.21.5以降：MOD不要',
      body: [
        p(
          '1.21.5からは、アイテム定義（',
          code('assets/minecraft/items/<アイテム>.json'),
          '）が、',
          code('minecraft:component'),
          'プロパティと',
          code('minecraft:custom_name'),
          'コンポーネントの',
          code('minecraft:select'),
          'で、アイテムの名前によってモデルを選べます。それ以外の名前では、アイテムの普通のモデルになります。',
        ),
        pre(NAMES_DEFINITION.trimEnd()),
        p('名前用のモデルは、アイテム自身のモデルに新しい絵を付けたものなので、剣は剣として持たれます。'),
        pre(NAMES_MODEL.trimEnd()),
        p(
          'パックがすでにそのアイテム定義を変えているとき（モデルエディターで作った3Dモデルなど）は、名前の判定がその前に入ります。Java版1.21.4にもアイテム定義はありますが、まだアイテムの名前を読めないので、下のOptiFine用ファイルが入ります。',
          link('/guides/make-3d-items-texture-pack', 'アイテム定義と3Dアイテムのしくみ'),
          '。',
        ),
      ],
    },
    {
      id: 'commands',
      title: 'コマンドやサーバーのアイテム：item_modelとcustom_model_data',
      body: [
        p(
          '金床で変えられるのは名前だけです。サーバーや配布マップ、データパックはコンポーネントでアイテムに専用の見た目を付けられ、モデルはリソースパックが用意します。Java版1.21.4からは、',
          code('minecraft:item_model'),
          'コンポーネントが使うアイテム定義を指定します。名前空間は自由です。',
        ),
        pre(NAMES_ITEM_MODEL_GIVE),
        p(
          'この剣は名前に関係なく、ダイヤモンドの剣の定義ではなく',
          code('assets/mypack/items/excalibur.json'),
          'を読み、ほかのダイヤモンドの剣はそのままです。モデルは',
          code('assets/mypack/models/item/excalibur.json'),
          '、画像は',
          code('assets/mypack/textures/item/excalibur.png'),
          'に置きます。',
        ),
        pre(NAMES_ITEM_MODEL.trimEnd()),
        p(
          'もうひとつのコンポーネントは',
          code('minecraft:custom_model_data'),
          'です。1.21.4からは数値・フラグ・文字列・色のリストを持ち、アイテム定義は',
          code('minecraft:select'),
          '（文字列）、',
          code('minecraft:condition'),
          '（フラグ）、',
          code('minecraft:range_dispatch'),
          '（数値）でモデルを選びます。1.21.4より前はひとつの数値で、アイテムのモデルファイルの',
          code('overrides'),
          'が読んでいました。',
        ),
        p(
          '名前に関係なく、名前を変えたアイテムすべてを変えるには、',
          code('minecraft:condition'),
          'で',
          code('minecraft:has_component'),
          'に',
          code('minecraft:custom_name'),
          'を指定します（1.21.4以降）。金床は名前を',
          code('custom_name'),
          'に保存します。コマンドの',
          code('minecraft:item_name'),
          'で名前を付けたアイテムにはカスタム名がないので、そのコンポーネントで選んでください。エディターが書き出すのは金床の名前だけです。これらのファイルはサーバーや配布マップ向けのパック用です。',
        ),
      ],
    },
    {
      id: 'optifine',
      title: '1.21.5より前：OptiFineかCIT Resewn',
      body: [
        p(
          '古いバージョンは、それだけでは名前でテクスチャを選べません。OptiFineのカスタムアイテムテクスチャ（CIT）や、Fabric用のCIT Resewn MODならできます。エディターは、名前で変わるテクスチャごとに',
          code('.properties'),
          'ファイルを',
          code('assets/minecraft/optifine/cit/'),
          'に書き出します。',
        ),
        pre(NAMES_CIT.trimEnd()),
        p(
          '名前が1つならそのまま書き、複数なら',
          code('regex:'),
          'のルールにします。1.20.5からは',
          code('nbt.display.Name'),
          'の代わりに',
          code('components.custom_name'),
          'を書きます。どちらのMODも両方読めます。3Dの形があるテクスチャは',
          code('texture='),
          'の代わりに',
          code('model='),
          'を使います。パックの対応範囲が1.21.5より前から後まであるときは、両方の種類のファイルが入ります。',
        ),
        callout('warn', 'プレイヤーにはMODが必要です', 'OptiFineもCIT Resewnもないと、1.21.5より前のMinecraftでは、アイテムの名前に関係なく普通のテクスチャになります。'),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版',
      body: [
        p('統合版のリソースパックでは、名前でアイテムの見た目を変えられません。Molangのアイテム名（', code('query.is_item_name_any'), 'など）は', code('minecraft:diamond_sword'), 'のようなIDで、プレイヤーが金床で付ける名前ではありません。そのため、エディターは統合版のパックには名前で変わるテクスチャを用意していません。'),
      ],
    },
    {
      id: 'open',
      title: 'すでに入っているパックを開く',
      body: [
        p(
          'Java版のパックを開くと、名前で変わるテクスチャがアイテムのテクスチャの下とウィンドウに表示されます。対象は、1つのアイテムに名前とテクスチャかモデルを付けるOptiFineのCITルールと、名前でモデルを選ぶ1.21.5以降のアイテム定義です。名前以外も調べるルール（耐久値、エンチャント、複数のアイテム）は、パックにそのまま残ります。',
          code('ipattern:*sword*'),
          'のようなOptiFineのパターンを使うルールはそのまま残り、OptiFineとCIT Resewnでだけ動きます。',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'not-working',
      q: '名前を変えたのに、アイテムが普通のままです。なぜですか？',
      a: [p('名前が大文字・小文字や空白まで同じか、パックがオンでほかのパックより上にあるか、1.21.5以降で遊んでいるか（古いバージョンならOptiFineかCIT Resewnを入れているか）を確かめてください。パックを入れる前に名前を変えたアイテムでも大丈夫です。名前はアイテムを描くたびに調べられます。')],
    },
    {
      id: 'case',
      q: '大文字と小文字を区別しないようにできますか？',
      a: [p('MODなしのMinecraftではできません。名前は完全に一致する必要があります。使いたい書き方をそれぞれ別の名前として追加してください。OptiFineのパックは大文字と小文字を区別しないパターンを使えます。開いたパックのパターンはそのまま残ります。')],
    },
    {
      id: 'shape',
      q: '名前を変えたアイテムを3Dにできますか？',
      a: [p('はい。名前で変わるテクスチャの「3Dの形」を押すとモデルエディターで開けるので、新しい絵から作る3Dアイテムで始められます。')],
    },
    {
      id: 'servers',
      q: 'ほかのプレイヤーにも見えますか？',
      a: [p('あなたのパックを使っている人には、サーバーでも見えます。名前はアイテムの一部なので全員に見えますが、テクスチャを見るにはパックが必要です。')],
    },
    {
      id: 'command',
      q: '名前を変えずにアイテムに専用のテクスチャを付けられますか？',
      a: [p('はい。Java版1.21.4以降で、コマンド、データパック、サーバーがitem_modelかcustom_model_dataコンポーネントを付け、パックにその指すアイテム定義があれば表示されます。これらは金床では付けられないので、ふつうのサバイバルのワールドでは名前を変える方法を使います。')],
    },
  ],
  ctaLabel: 'Texture Pack Makerを開く',
};

const ANIM_STEPS: Child[] = [
  [link('/textures', 'Texture Pack Maker'), 'を開いてパックを作るか、手持ちのパックを開きます。'],
  ['ブロックやアイテムのテクスチャを開き、メニュー（⋮）から', strong('アニメーションにする'), 'を選びます。2つのフレームができ、キャンバスの下にフレームの列が出ます。'],
  ['フレームを1枚ずつ描きます。', strong('＋'), 'で選んだフレームのコピーを追加でき、⋯メニューでフレームの複製、コピー、貼り付け、移動、削除ができます。オニオンスキンをオンにすると、描いている間ひとつ前のフレームがうっすら見えます。'],
  ['時計のボタンで', strong('タイミング'), 'を開き、各フレームを何tick表示するか（20tickで1秒）、フレームごとの時間、', strong('フレームをなめらかにつなぐ'), 'を決めます。再生ボタンでゲームと同じ速さで確認できます。'],
  [strong('書き出す'), 'を押します。Java版のパックにはフレームの列の画像と', code('.png.mcmeta'), '、統合版のパックには', code('flipbook_textures.json'), 'の項目が入ります。'],
];

const animatedTextures: GuideText = {
  intro: [
    p(
      'アニメーションテクスチャは、フレームを縦に並べた縦長の画像で、ゲームがそれを順番に表示します。水、溶岩、炎、ポータルはこの仕組みで動いていて、パックでほかのブロックやアイテムを動かすこともできます。',
      link('/textures', 'Texture Pack Maker'),
      'なら、どのブロックやアイテムもアニメーションにでき、描きながらゲームと同じ速さで再生し、GIFを読み込み、エディションごとに必要なファイル（Java版は',
      code('.png.mcmeta'),
      'ファイル、統合版はフリップブックの項目）を書き出します。',
    ),
  ],
  quick: {
    title: '短く言うと',
    items: [
      ['テクスチャを開き、メニューから', strong('アニメーションにする'), 'を選びます。'],
      ['フレームを描いて', strong('＋'), 'で増やし、速さをtickで決めます。'],
      ['書き出すと、エディションに合ったアニメーションのファイルが入ります。'],
    ],
  },
  howto: { name: 'Texture Pack Makerでアニメーションテクスチャを作る方法', steps: ANIM_STEPS },
  sections: [
    {
      id: 'steps',
      title: '手順',
      body: [steps(ANIM_STEPS)],
    },
    {
      id: 'frames',
      title: 'フレーム、オニオンスキン、フレームの列',
      body: [
        ul([
          ['フレームはマウスでドラッグして並べ替えられます。スマホやタブレットでは⋯メニューの', strong('前へ移動'), 'と', strong('後ろへ移動'), 'を使います。'],
          ['フレームをクリックしたあと、Alt＋矢印キーで移動、Deleteで削除、Ctrl+CとCtrl+Vでコピーして新しいフレームとして貼り付けられます（パック内のどのアニメーションにも貼り付けられます）。描いている間は、カンマとピリオドのキーでフレームを切り替えられます。'],
          'オニオンスキンは、描いているフレームの上にひとつ前のフレームをうっすら表示し、動きを合わせやすくします。⋯メニューから次のフレームも表示できます。',
          ['フレームを1つになるまで削除するか、', strong('アニメーションをやめる'), 'を選ぶと、テクスチャは止まった状態に戻ります。どちらも元に戻せます。'],
        ]),
      ],
    },
    {
      id: 'ticks',
      title: 'tickで決めるタイミング',
      body: [
        p('Minecraftは時間をtickで数えます。20tickで1秒なので、1tickは0.05秒です。各フレームは整数のtickだけ表示されます。'),
        table(
          ['1フレームのtick', '秒', '1秒あたりのフレーム'],
          [
            ['1', '0.05秒', '20'],
            ['2', '0.1秒', '10'],
            ['4', '0.2秒', '5'],
            ['10', '0.5秒', '2'],
            ['20', '1秒', '1'],
          ],
        ),
        ul([
          [strong('各フレームを表示する時間'), 'で、すべてのフレームの速さを決めます。新しいアニメーションは4tickから始まります。'],
          [strong('フレームごとの時間'), 'で、一部のフレームだけに時間をつけられます。間を取ったり、一瞬光らせたりするのに使えます。'],
          [strong('フレームをなめらかにつなぐ'), 'と、流れる水のように、各フレームが1tickずつ次のフレームへ溶け込みます。ゆっくりしたフレームに向いています。'],
          [strong('再生順'), 'では、フレームを好きな順番で何度でも再生できます。', code('1, 2, 3, 2'), 'で行って戻り、', code('1-8'), 'で範囲を再生し、', code('3:40'), 'でフレーム3を40tick表示します。'],
        ]),
      ],
    },
    {
      id: 'java',
      title: 'Java版：.png.mcmetaファイル',
      body: [
        p(
          'Java版は、テクスチャと同じ名前に',
          code('.mcmeta'),
          'を付けた、すぐ隣のファイルからアニメーションを読みます。',
          code('stone.png'),
          'なら',
          code('stone.png.mcmeta'),
          'です。フレームは上から下へ並び、',
          code('frametime'),
          'はtick単位の速さ（省略すると1）、',
          code('frames'),
          'は再生順で、長く表示するフレームには',
          code('time'),
          'を付けます。',
        ),
        pre(ANIM_MCMETA.trimEnd()),
        p('正方形ではないフレームは、1.13以降でサイズを書きます。ゲームはそのフレームを、左から右へ行ごとに読みます。'),
        pre(ANIM_MCMETA_WIDE.trimEnd()),
        table(
          ['バージョン', 'アニメーションでできること'],
          [
            ['1.6.1 – 1.7.10', ['速さ（', code('frametime'), '）と、時間付きの再生順（', code('frames'), '）。フレームは画像と同じ幅の正方形です。']],
            ['1.8 – 1.12.2', ['なめらかなつなぎ（', code('interpolate'), '）も使えます。']],
            ['1.13以降', ['どんなサイズのフレームも使えます（', code('width'), '、', code('height'), '）。']],
            ['1.21.2以降', 'なめらかなつなぎで透明なピクセルも溶け込みます。それより前は色だけが溶け込み、各フレームは自分の透明度のままです。'],
          ],
        ),
        p(
          'エディターはパックのいちばん古いバージョンが読める形で書き出し、範囲内のバージョンで一部を再生できないときは書き出し時に知らせます。Java版がアニメーションするのは、テクスチャアトラスにまとめるテクスチャです。ブロックとアイテムは全バージョン、パーティクル、絵画、効果のアイコンは1.14から、チェスト、ベッド、看板、旗、盾、シュルカーボックスは1.15から、GUIスプライトは1.20.2からです。モブのスキン、防具、フォント、カラーマップ、パックアイコンは単独で描かれて止まったままなので、エディターはアニメーションにせずにそのことを伝えます。',
        ),
      ],
    },
    {
      id: 'bedrock',
      title: '統合版：フリップブックテクスチャ',
      body: [
        p(
          '統合版はアニメーションを',
          code('textures/flipbook_textures.json'),
          'にまとめています。各項目には、テクスチャと、それを表示する',
          code('terrain_texture.json'),
          'のブロックのタイルを書きます。',
        ),
        pre(ANIM_FLIPBOOK.trimEnd()),
        table(
          ['項目', '役割'],
          [
            [code('flipbook_texture'), 'テクスチャのパス（拡張子なし）。'],
            [code('atlas_tile'), ['アニメーションにする', code('terrain_texture.json'), 'のブロックのタイル。']],
            [[code('atlas_index'), '、', code('atlas_tile_variant')], '複数のテクスチャを持つタイルのどれか（0から）。'],
            [code('ticks_per_frame'), '各フレームのtick（20tick＝1秒）。すべてのフレームで同じ速さです。'],
            [code('frames'), '再生順。長く表示するフレームは何度も書きます。'],
            [code('blend_frames'), ['フレームをなめらかにつなぎます（省略するとオン）。「フレームをなめらかにつなぐ」をオンにしない限り、エディターは', code('false'), 'を書きます。']],
            [code('replicate'), 'ゲームが流れる水と溶岩に使っています。そのまま残します。'],
          ],
        ),
        p('フレームは画像と同じ幅の正方形で、上から下へ並びます。エディターはゲームの項目もあなたの項目と一緒に書き出すので、水、溶岩、炎などのアニメーションするブロックは動き続けます。'),
        callout(
          'info',
          '統合版で動かせるのはブロックだけ',
          '統合版のリソースパックには、アイテムのアニメーションがありません。',
          code('item_texture.json'),
          'にはフリップブックのような仕組みがないためです。統合版のパックでアイテムをアニメーションにしようとすると、エディターがそう知らせます。Java版のパックならアイテムもアニメーションにできます。',
        ),
      ],
    },
    {
      id: 'gif',
      title: 'GIFの読み込みとGIFでの保存',
      body: [
        ul([
          ['テクスチャのメニューか⋯メニューの', strong('GIFや画像を読み込む…'), 'では、アニメーションGIF、スプライトシート（テクスチャと同じサイズのフレームを横に並べたもの、または正方形の列）、複数の画像（名前の順）を読み込めます。GIFをキャンバスにドロップしても読み込めます。'],
          'どのフレームもぼかさずにテクスチャのサイズに変えるので、ドット絵はくっきりしたままです。',
          'GIFの時間は100分の1秒単位です。100分の5秒が1tickなので、GIFのタイミングは丸めてtickに変わります。今の速さのままにすることもできます。',
          [strong('GIFとして保存…'), 'で、アニメーションを最大16倍の大きさで保存して共有できます。なめらかにつないだフレームは、ゲームでの見え方どおり1tickずつ保存されます。GIFには半透明のピクセルがないため、不透明か透明のどちらかになります。'],
        ]),
      ],
    },
    {
      id: 'open',
      title: 'アニメーションのあるパックを開く',
      body: [
        p(
          'Java版の',
          code('.zip'),
          'や統合版の',
          code('.mcpack'),
          'を開くと、アニメーションがエディターで再生され、そのまま変更できます。フレーム、速さ、フレームごとの時間、なめらかなつなぎは、パックの',
          code('.png.mcmeta'),
          'ファイルやフリップブックのリストから読み込みます。アニメーションはプロジェクトと一緒に保存されるので、プロジェクトファイルやバックアップにも残ります。',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'not-moving',
      q: 'ゲームでアニメーションが動きません。なぜですか？',
      a: [
        p(
          'Java版では、',
          code('.png.mcmeta'),
          'が画像の隣にあり、名前が画像の名前に',
          code('.mcmeta'),
          'を付けたものと完全に同じで、テクスチャがゲームのアニメーションする種類（ブロック、アイテム、ほかのアトラスのテクスチャ）である必要があります。統合版では、フリップブックの項目があるブロックのテクスチャだけが動きます。パックがオンになっていて、同じテクスチャを変えるほかのパックより上にあるかも確認してください。',
        ),
      ],
    },
    {
      id: 'bedrock-items',
      q: '統合版でアイテムをアニメーションにできますか？',
      a: [p('できません。統合版のリソースパックがアニメーションにできるのは、flipbook_textures.jsonを使ったブロックのテクスチャだけです。Java版のパックならアイテムもアニメーションにできます。')],
    },
    {
      id: 'speed',
      q: 'アニメーションはどこまで速くできますか？',
      a: [p('いちばん速いのは1tickに1フレーム、つまり1秒に20フレームです。エディターでは1フレームに最大12,000tick（10分）まで設定できます。')],
    },
    {
      id: 'sizes',
      q: 'フレームはすべて同じサイズですか？',
      a: [p('はい。フレームは1枚の画像から切り出すので、幅も高さも同じです。読み込んだ画像はフレームのサイズに合わせて変わります。')],
    },
  ],
  ctaLabel: 'Texture Pack Makerを開く',
};

// ---------------------------------------------------------------- custom totem

const TOTEM_STEPS: Child[] = [
  [link('/totem-maker', 'トーテム作成'), 'を開き、スキンを選びます。Java版のユーザー名を入力する、64×64か旧形式の64×32のPNGを読み込む、保存したスキンやスティーブ、アレックスなどのデフォルトキャラクターを選ぶ、のどれかです。'],
  ['スタイルを', strong('Classic'), '、', strong('Big head'), '、', strong('Full body'), 'から選びます。', strong('外側のレイヤー'), '、', strong('金色のふち'), '、', strong('金色の翼'), 'はそれぞれオンとオフを切り替えられます。'],
  ['プレビューを確認します。16×16のテクスチャ、トーテムに助けられたときのアニメーション、ホットバーで見られます。1ピクセルずつ直すときは', strong('ピクセルを編集'), 'を押します。'],
  [strong('Java版'), 'と遊んでいるバージョン、または', strong('統合版'), 'を選び、', strong('.zipをダウンロード'), 'か', strong('.mcpackをダウンロード'), 'を押します。'],
  ['パックを入れて、パック一覧のいちばん上に移します。', link('/guides/install-resource-packs', '入れ方'), '。'],
];

const customTotem: GuideText = {
  image: SHOTS.totemMaker,
  intro: [
    p(
      '不死のトーテムは、手に持っている間は死なずにすむアイテムで、発動すると金色の像が画面に飛び出します。リソースパックを使えばこの16×16の画像を好きな絵に変えられ、特に人気なのが自分や友だちの見た目のオリジナルのトーテムです。無料の',
      link('/totem-maker', 'トーテム作成'),
      'なら、どのMinecraftのスキンからでもトーテムを作り、Java版（1.11以降）か統合版のパックにまとめられます。すべてブラウザの中で行います。',
    ),
  ],
  quick: {
    title: '短く言うと',
    items: [
      [link('/totem-maker', 'トーテム作成'), 'を開いてスキンを選びます。'],
      'スタイルを選んでプレビューを確認し、.zip（Java版）か.mcpack（統合版）をダウンロードします。',
      'パックを入れて、パック一覧のいちばん上に移します。',
    ],
  },
  howto: { name: 'トーテム作成でオリジナルの不死のトーテムを作る方法', steps: TOTEM_STEPS },
  sections: [
    {
      id: 'steps',
      title: '手順',
      body: [steps(TOTEM_STEPS), figure(SHOTS.totemMaker)],
    },
    {
      id: 'styles',
      title: 'スタイル、外側のレイヤー、金色',
      body: [
        ul([
          [strong('Classic'), 'は顔全体を上に置き、腕をトーテムの翼のように広げ、その下に体と脚を描きます。', strong('Big head'), 'は小さな体に大きな頭を描きます。', strong('Full body'), 'は腕を下ろして立つプレイヤーの全身を描くので、服がよく見えます。'],
          [strong('外側のレイヤー'), 'は、帽子、上着、袖、ズボンをスキンの上に重ねます。大きな帽子で顔が隠れるならオフにします。'],
          [strong('金色のふち'), 'はバニラのトーテムのふちを残し、像をその形に切り抜きます。', strong('金色の翼'), 'は、翼の先など像がすき間を残したところにバニラのトーテムを見せます。どちらも、ダウンロード用に選んだバージョンのバニラのトーテムから取ります。'],
          [strong('ピクセルを編集'), 'では、鉛筆、消しゴム、塗りつぶし、スポイト、左右対称に描く機能が使えます。あとでスタイルを変えると手直しが置き換わるので、先にスタイルを決めておきます。'],
        ]),
        p('友だちのJava版のユーザー名も、自分のと同じように使えます。その人の今のスキンを読み込みます。統合版のゲーマータグは調べられないので、統合版の友だちのスキンはPNGで読み込みます。128×128のHDスキンは、トーテムが16×16しかないため64×64として読み込みます。'),
      ],
    },
    {
      id: 'files',
      title: 'パックが変えるファイル',
      body: [
        p('トーテムのパックが置き換えるテクスチャは1枚だけです。そのパスはエディションによって、Java版ではさらにバージョンによって変わります。1.13でアイテムのテクスチャの名前が変わったためです。'),
        table(
          ['エディションとバージョン', 'トーテムのテクスチャ'],
          [
            ['Java版 1.11〜1.12.2', code('assets/minecraft/textures/items/totem.png')],
            ['Java版 1.13以降', code('assets/minecraft/textures/item/totem_of_undying.png')],
            ['統合版', code('textures/items/totem.png')],
          ],
        ),
        p('トーテムに助けられたときのアニメーションも同じテクスチャを使うので、そちらも変わります。トーテム作成は、選んだバージョンに合ったパスで書き出します。変わるのはトーテムだけなので、ほかのどのパックとも一緒に使えます。ほかのパックより上に置いてください。'),
      ],
    },
    {
      id: 'names',
      title: '名前ごとに違うトーテム',
      body: [
        p(
          'Java版1.21.5以降では、金床で名前を変えたトーテムに専用のテクスチャをMODなしで付けられます。「Steve」という名前のトーテムと「Alex」という名前のトーテムに、それぞれの顔を付けるといったことができます。それより前のJava版ではOptiFineかCIT Resewn MODが必要です。統合版のパックは名前でテクスチャを選べないので、統合版ではどのトーテムも同じ見た目です。',
        ),
        steps([
          ['トーテム作成でJava版とバージョンを選び、', strong('Texture Pack Makerで開く'), 'を押します。'],
          ['トーテムのテクスチャを開き、メニュー（⋮）の', strong('名前で変わるテクスチャ'), 'を選びます。名前を入力して', strong('作って描く'), 'を押します。'],
          ['新しいテクスチャを描きます。または、トーテム作成で2つ目のトーテムを作って', strong('PNGをダウンロード'), 'を押し、', strong('アップロード'), 'で入れます。'],
          'パックを書き出し、金床でトーテムにまったく同じ名前を付けて手に持ちます。',
        ]),
        p('名前は大文字と小文字まで完全に一致する必要があります。', link('/guides/rename-items-texture-pack', '名前を変えてアイテムのテクスチャを変えるしくみ'), '。'),
      ],
    },
    {
      id: 'by-hand',
      title: 'パックを手作業で作る',
      body: [
        p('トーテムのパックは、どの画像編集ソフトでも作れます。背景が透明な16×16のPNGを描いてから、次のようにします。'),
        h3('Java版'),
        steps([
          ['フォルダーを作り、PNGを', code('assets/minecraft/textures/item/totem_of_undying.png'), 'に、', code('pack.mcmeta'), 'を', code('assets'), 'と同じ場所に置きます。アイコンの', code('pack.png'), 'はなくてもかまいません。'],
          ['フォルダーそのものではなく、フォルダーの', strong('中身'), 'をzipにします。', code('pack.mcmeta'), 'がzipのいちばん上に来るようにするためです。'],
        ]),
        pre(TOTEM_JAVA_TREE),
        p(`Java版${LATEST}（リソースパックのフォーマット${F(LATEST)}）用のパックのpack.mcmetaは次のとおりです。`),
        pre(mcmetaFor(LATEST, 'オリジナルの不死のトーテム')),
        p(
          'Java版1.11〜1.12.2では、テクスチャは',
          code('assets/minecraft/textures/items/totem.png'),
          'に置き、pack.mcmetaには',
          code('pack_format'),
          'を1つだけ書きます。',
          link('/guides/minecraft-pack-format-versions', '全バージョンのパックフォーマット'),
          '。',
        ),
        pre(mcmetaLegacy('1.12.2', 'オリジナルの不死のトーテム')),
        h3('統合版'),
        steps([
          ['PNGを', code('textures/items/totem.png'), 'に置き、自分で作った新しいUUIDを2つ入れた', code('manifest.json'), 'を書きます（UUIDはどのUUID生成ツールでも作れます）。', code('pack_icon.png'), 'はなくてもかまいません。'],
          ['フォルダーの中身をzipにし、ファイルの拡張子を', code('.zip'), 'から', code('.mcpack'), 'に変えます。'],
        ]),
        pre(TOTEM_BEDROCK_TREE),
        pre(totemManifest('オリジナルの不死のトーテム')),
        callout('tip', '新しいパックには新しいUUID', '統合版はUUIDでパックを見分けます。ほかのパックのIDを使い回すと2つが混ざり、片方がもう片方を置き換えたり、新しいほうが読み込めなかったりします。'),
      ],
    },
    {
      id: 'install',
      title: '入れ方と困ったとき',
      body: [
        ul([
          ['Java版：', uiPath(OPTIONS, PACKS, OPEN_FOLDER), 'を開いて', code('.zip'), 'を解凍せずに入れ、パックを', strong('選択中'), 'のいちばん上に移して', strong('完了'), 'をクリックします。'],
          ['統合版：', code('.mcpack'), 'を開くとMinecraftが読み込みます。そのあと', uiPath('設定', 'グローバル リソース', 'マイ パック'), 'で有効にして、いちばん上に移します。ページを開いたままトーテム作成からもう一度ダウンロードすると、パックが2つに増えずに同じパックが更新されます。'],
        ]),
        p('それでも普通のトーテムのままなら：'),
        ul([
          '自分のパックより上にある別のパックもトーテムを変えています。自分のパックをいちばん上に移します。',
          'パックが別のJava版のバージョン用です。1.13より前はファイル名が違います。遊んでいるバージョン用に作り直します。',
          ['zipの中にファイルではなくフォルダーが入っています。', code('pack.mcmeta'), 'か', code('manifest.json'), 'がzipのいちばん上にある必要があります。'],
        ]),
        p(link('/guides/install-resource-packs', 'リソースパックの入れ方'), '・', link('/guides/texture-pack-not-working', 'テクスチャパックが反映されないときの直し方')),
      ],
    },
  ],
  faq: [
    {
      id: 'others',
      q: 'ほかのプレイヤーにもオリジナルのトーテムが見えますか？',
      a: [p('いいえ。リソースパックが変えるのは自分の画面だけなので、同じパックを使っていない人には普通のトーテムに見えます。サーバーがサーバーリソースパック（Java版）や必須パック（統合版）として全員にパックを配れば、全員に見えます。')],
    },
    {
      id: 'bedrock',
      q: '統合版やゲーム機でも使えますか？',
      a: [p('統合版では使えます。Windows、Android、iPhone、iPadは、.mcpackを開くと読み込みます。Xbox、PlayStation、Switchはパックのファイルを読み込めませんが、パックが入ったワールド、Realm、サーバーに入ればそのパックで表示されます。')],
    },
    {
      id: 'versions',
      q: 'どのバージョンでオリジナルのトーテムを使えますか？',
      a: [p('不死のトーテムが追加されたJava版1.11以降と、現在のすべての統合版です。トーテム作成でJava版のバージョンを選ぶと、パックに正しいファイル名とpack.mcmetaが入ります。')],
    },
    {
      id: 'normal',
      q: 'トーテムが普通のままなのはなぜですか？',
      a: [
        p(
          'たいていは、自分のパックより上にある別のパックもトーテムを変えているか、パックが別のJava版のバージョン用です（1.13でファイル名が変わりました）。名前を付けたトーテムは、名前が完全に一致したときだけ変わります。Java版1.21.5以降か、それより前のバージョンならOptiFineかCIT Resewnが必要です。',
          link('/guides/texture-pack-not-working', 'ほかの直し方'),
          '。',
        ),
      ],
    },
    {
      id: 'animated',
      q: 'トーテムをアニメーションにできますか？',
      a: [
        p(
          'Java版ならできます。アイテムのテクスチャは.png.mcmetaファイルでアニメーションにできます。Texture Pack Makerでトーテムを開き、テクスチャのメニューから「アニメーションにする」を選びます。統合版のリソースパックはアイテムのテクスチャをアニメーションにできず、できるのはブロックだけです。',
          link('/guides/make-animated-textures', 'アニメーションテクスチャの作り方'),
          '。',
        ),
      ],
    },
  ],
  ctaLabel: 'トーテム作成を開く',
};

const changes264: GuideText = {
  intro: [
    p(
      'Minecraft Java Edition 26.4は2026年12月8日に公開されました。テクスチャパックにとっては、リソースパックのフォーマット',
      strong(F('26.4')),
      '、氷と方解石の新しいブロック、フロストバイトという新しいモブ、そして26.3向けのパックを壊すことがある、名前が変わったファイルや消えたファイルがいくつかあります。このページでは、26.3と26.4のあいだでゲームの',
      code('assets'),
      'フォルダーに起きた変更を1つずつ取り上げ、それぞれどうすればいいか、どの無料ツールで作業を済ませられるかを説明します。',
    ),
  ],
  quick: {
    title: '26.4に向けて変えること',
    items: [
      ['パックフォーマットを上げます。', code('pack.mcmeta'), 'に', code(`"max_format": ${maxFormat('26.4')}`), 'と書きます（26.3は', F('26.3'), 'でした）。'],
      ['名前が変わったGUIのスプライト4つを移します。たとえば', code('friends/button.png'), 'は', code('friends/tab.png'), 'になりました。'],
      [code('block/cube_top'), 'を親にしているモデルは、別の親に変えます。26.4でこのモデルが削除されたためです。'],
      '新しいブロックやアイテム、フロストバイトもパック全体と雰囲気をそろえたいなら、新しいテクスチャを描きます。',
    ],
  },
  howto: { name: 'テクスチャパックをMinecraft 26.4向けに更新する方法', steps: UPDATE_264_STEPS },
  sections: [
    {
      id: 'pack-format',
      title: 'パックフォーマット104',
      body: [
        p(
          'Minecraft 26.4のリソースパックのフォーマットは',
          strong(F('26.4')),
          'です。26.3は',
          F('26.3'),
          'でした。',
          code('max_format'),
          `が${maxFormat('26.3')}のパックは、26.4では「旧バージョン向けに制作」と表示されます。それでも有効にはできますが、ゲームが警告を出すので、数字を上げておきましょう。それ以外の`,
          code('pack.mcmeta'),
          'の決まりは26.3と同じで、項目も確認のしかたも変わっていません。',
        ),
        h3('26.4専用のパック'),
        pre(mcmetaFor('26.4', 'Minecraft 26.4用のパック')),
        h3('26.3と26.4に対応するパック'),
        pre(mcmetaSpan('26.3', '26.4', 'Minecraft 26.3 - 26.4用のパック')),
        p('もっと古いバージョンにも対応させたいときは、', link('/guides/minecraft-pack-format-versions', 'pack.mcmeta作成ツール'), 'でいちばん古いバージョンを選んでください。そのバージョンが読む項目が追加されます。'),
      ],
    },
    {
      id: 'new-textures',
      title: '新しいブロック、アイテム、テクスチャ',
      body: [
        p('26.4では25個のブロックと28個のアイテム（ブロックに加えて、氷玉、フロストバイトのスポーンエッグ、レコード「Flurry」）が加わり、新しいPNGのテクスチャが54枚、新しいモデルが76個あります。どれも新しいファイルなので、古いパックはそのまま動きます。新しいものは、描くまではバニラの見た目のままです。'),
        table(
          ['対象', '新しいテクスチャ（textures/内）'],
          [
            ['つらら', [code('block/icicle_base'), '、', code('icicle_frustum'), '、', code('icicle_middle'), '、', code('icicle_side'), '、', code('icicle_tip'), '、', code('icicle_tip_merge'), '、', code('icicle_top')]],
            ['氷晶', [code('block/ice_crystal')]],
            ['脆い氷', [code('block/brittle_ice_0'), '〜', code('brittle_ice_3'), '（段階ごとに1枚）']],
            ['氷と雪のレンガ', [code('block/chiseled_packed_ice'), '、', code('packed_ice_bricks'), '、', code('snow_bricks')]],
            ['方解石', [code('block/calcite_pillar_side'), '、', code('calcite_pillar_top'), '、', code('polished_calcite'), '、', code('polished_calcite_bricks'), '、', code('polished_calcite_slab_side')]],
            ['模様入りのソウルシェール', [code('block/chiseled_soulshale')]],
            ['ジュークボックス', [code('block/jukebox_bottom')]],
            ['アイテム', [code('item/ice_ball'), '、', code('icicle'), '、', code('ice_crystal'), '、', code('frostbite_spawn_egg'), '、', code('music_disc_flurry')]],
            ['フロストバイト', [code('entity/zombie/frostbite'), '、', code('frostbite_baby'), '、', code('frostbite_outer_layer'), '（どれもゾンビと同じ64×64）']],
            ['凍結の効果', [code('mob_effect/freezing'), '（18×18）と、パーティクルの', code('particle/freezing_0'), '〜', code('freezing_5'), '（8×8）']],
            ['GUIのスプライト', [code('gui/sprites/friends/'), 'に「フレンド」画面用が12枚。ほかに', code('pause_menu/feedback'), '、', code('pause_menu/other_players'), '、', code('widget/loading'), '、', code('recipe_book/slot_highlight_back'), '、', code('slot_highlight_front')]],
          ],
        ),
        p('新しいブロックのいくつかは、ブロックの状態によってモデルが決まります。'),
        ul([
          ['つらら：', code('thickness'), '（base、frustum、middle、tip、tip_merge）、', code('vertical_direction'), '（upかdown）、', code('attached'), '（trueかfalse）。10個のモデル', code('icicle_*'), 'と', code('icicle_base_*'), 'は、新しいテンプレート', code('template_icicle'), 'と', code('template_icicle_base'), 'をもとにしています。'],
          ['脆い氷：', code('age'), 'が0〜3で、段階ごとにモデルとテクスチャが1つずつあります。'],
          ['氷晶：', code('facing'), 'で6方向のどれか。方解石の柱：原木と同じように', code('axis'), 'で向きが決まります。'],
          '方解石、磨かれた方解石、磨かれた方解石レンガ、氷塊レンガ、雪レンガには、ハーフブロック、階段、塀があり、いつものモデルを使います。',
        ]),
        callout('tip', '3Dで確認する', [link('/textures', 'Texture Pack Maker'), 'でJava版26.4を選ぶと、新しいテクスチャがカテゴリーごとに一覧に並びます。プレビューでは、描いている新しいブロックを3Dモデルの上で確認できます。']),
      ],
    },
    {
      id: 'breaks',
      title: '26.3向けのパックで動かなくなるもの',
      body: [
        h3('名前が変わったGUIのスプライト'),
        p(code('textures/gui/sprites/'), 'にある次のスプライトは名前が変わりました。古い名前のファイルはゲームに無視され、バニラのスプライトが表示されます。'),
        table(
          ['26.3での名前', '26.4での名前'],
          [
            [code('friends/button.png'), code('friends/tab.png')],
            [code('friends/button_highlighted.png'), code('friends/tab_highlighted.png')],
            [code('friends/loading.png'), code('widget/loading.png')],
            [code('pause_menu/social_interactions.png'), code('pause_menu/feedback.png')],
          ],
        ),
        p('次の4つは削除され、もう読み込まれません：', code('friends/button_disabled'), '、', code('friends/remove'), '、', code('pause_menu/player_reporting'), '、', code('toast/social_interactions'), '。'),
        h3('block/cube_topのモデルがなくなった'),
        p(
          '26.4で',
          code('models/block/cube_top.json'),
          'が削除されました。26.3でこれを使っていたのはジュークボックスだけです。パックの中に',
          code('parent'),
          'が',
          code('block/cube_top'),
          'のモデルがあると、存在しないモデルを指すことになり、そのブロックは紫と黒の立方体になります。親を',
          code('block/cube_bottom_top'),
          'に変えて、',
          code('bottom'),
          'のテクスチャを追加してください。見た目を変えたくないなら、下の面にも側面のテクスチャを使います。ジュークボックスのモデルなら次のとおりです。',
        ),
        pre(CUBE_TOP_FIX),
        h3('ジュークボックス'),
        p(
          'ジュークボックスに下の面専用のテクスチャ',
          code('block/jukebox_bottom'),
          'ができ、モデルは',
          code('block/cube_bottom_top'),
          'を使うようになりました。',
          code('jukebox_side'),
          'と',
          code('jukebox_top'),
          'は描き直されています。パックでジュークボックスを変えているなら、',
          code('jukebox_bottom.png'),
          'も追加しましょう。追加しないと、下の面には新しいバニラのテクスチャが表示されます。',
        ),
        h3('ほかに変わったファイル'),
        p(
          '次のテクスチャは名前はそのままで、26.4では絵が新しくなっています。自分で描いたものはそのまま読み込まれますが、新しいものと見比べてもいいでしょう：',
          code('item/desert_pyramid_map'),
          '、',
          code('gui/realms/minigames'),
          '、GUIのスプライト',
          code('friends/friends'),
          '、',
          code('friends/background'),
          '、',
          code('spectator/close'),
          '、',
          code('spectator/teleport_to_player'),
          '、',
          code('spectator/teleport_to_team'),
          '。また、高さ2ピクセルの雪のモデル',
          code('block/snow_height2'),
          'から、下の面を描く2つ目の要素がなくなりました。',
        ),
      ],
    },
    {
      id: 'sounds',
      title: 'サウンド',
      body: [
        p(code('sounds.json'), 'に58個のサウンドイベントが加わり、新しいサウンドファイルは270個あります。フロストバイト、氷玉、つらら、氷晶、脆い氷、模様入りのソウルシェール、凍結の効果、レコード「Flurry」の音です。'),
        p(
          '氷、氷塊、青氷、薄氷は、専用の音を持つようになりました：',
          code('block.ice.*'),
          '、',
          code('block.packed_ice.*'),
          '、',
          code('block.blue_ice.*'),
          '、',
          code('block.frosted_ice.*'),
          '。26.3まではガラスの音を使っていたので、ガラスの音を差し替えるパックは氷の音も変えていました。26.4ではそうならないので、新しいイベントも差し替える必要があります。',
        ),
        p('「Flurry」の長さは2:34です。自分の曲を入れるなら', link('/music-disc-maker', 'レコード作成'), 'を使いましょう。'),
      ],
    },
    {
      id: 'shaders',
      title: 'コアシェーダーとポストエフェクト',
      body: [
        p('ここは、', code('shaders/'), 'や', code('post_effect/'), 'にあるMinecraft自身のシェーダーファイルを変えるパックだけに関係します。'),
        ul([
          ['削除：', code('core/screenquad.vsh'), 'と', code('core/blit_depth.fsh'), '。'],
          ['追加：', code('core/screentriangle.vsh'), '、', code('include/fullscreen_triangle.glsl'), '、', code('core/blit_clouds.fsh'), '、', code('core/blit_depth_bounds.fsh'), '、', code('core/sky_occluder.vsh'), 'と', code('core/sky_occluder.fsh'), '。'],
          '変更：コアシェーダー21個とインクルードファイル7個。地形、エンティティ、アイテム、パーティクル、GUI、文字、雲のシェーダーも含まれます。',
        ]),
        p(
          'ゲームのポストエフェクトは',
          code('minecraft:core/screentriangle'),
          'で描くようになりました。パックのポストエフェクトがまだ',
          code('minecraft:core/screenquad'),
          'を指していると、もうないシェーダーを指すことになり、26.4では読み込まれません。26.3のファイルを使い続けずに、26.4のファイルに変更を移してください。',
        ),
        p(link('/shaders', 'シェーダー作成ツール'), 'のバニラシェーダーは、選んだバージョンに合った頂点シェーダーで書き出されます。26.4も同じです。'),
      ],
    },
    {
      id: 'update',
      title: 'パックを26.4向けに更新する',
      body: [
        steps(UPDATE_264_STEPS),
        p(
          link('/texture-pack-converter', 'テクスチャパック変換ツール'),
          'と',
          link('/merge-texture-packs', 'テクスチャパックを結合'),
          'でも、バージョンに26.4を選べば、移ったスプライトの名前が変わります。それでもゲームで何かおかしく見えるときは、',
          link('/guides/texture-pack-not-working', 'テクスチャパックが反映されないとき'),
          'を見てください。',
        ),
      ],
    },
  ],
  faq: [
    {
      id: 'works',
      q: '26.3向けのテクスチャパックは26.4で使えますか？',
      a: [p(`ほとんどそのまま使えます。パックフォーマットが${F('26.4')}より低いので、Minecraftは旧バージョン向けのパックだと表示しますが、有効にはできます。動かなくなるのは、名前が変わったGUIのスプライト、block/cube_topをもとにしたモデル、core/screenquadを使うポストエフェクトだけです。`)],
    },
    {
      id: 'format',
      q: 'Minecraft 26.4のパックフォーマットは？',
      a: [p(`${F('26.4')}です。26.4専用のパックなら、pack.mcmetaに"min_format": ${minFormat('26.4')}と"max_format": ${maxFormat('26.4')}を書きます。26.3は${F('26.3')}でした。`)],
    },
    {
      id: 'new',
      q: '26.4で増えたテクスチャは？',
      a: [p('つらら、氷晶、脆い氷、模様入りの氷塊、氷塊レンガ、雪レンガ、方解石の柱、磨かれた方解石とそのレンガ、模様入りのソウルシェール、ジュークボックスの下の面のテクスチャです。ほかに、氷玉、フロストバイト、凍結の効果とそのパーティクル、レコード「Flurry」のテクスチャと、「フレンド」画面のGUIのスプライトも増えました。')],
    },
    {
      id: 'ice-sounds',
      q: 'サウンドパックで氷の音が変わらなくなったのはなぜ？',
      a: [p('26.3までは、氷はガラスの音を使っていました。26.4では氷、氷塊、青氷、薄氷にblock.ice.breakのような専用のサウンドイベントがあるので、ガラスの音だけを差し替えるパックでは変わりません。')],
    },
  ],
  ctaLabel: '26.4向けにパックをチェック',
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
