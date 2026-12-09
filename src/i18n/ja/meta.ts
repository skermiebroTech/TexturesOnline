// Japanese page titles, descriptions and short names (see MetaTranslation in src/app/seo/meta.ts).
// Bedrock Edition is "統合版" in Japan; titles name both so searches for either find the page.

import type { MetaTranslation } from '../../app/seo/meta';
import { F, LATEST } from '../../app/content/facts';

export const META_JA: MetaTranslation = {
  pages: {
    '/': {
      title: 'マイクラ テクスチャパック作成ツール｜無料・Java版/統合版',
      description: `Minecraftのテクスチャパックを数分で作成。ブロックを3Dモデルの上で描き、ワンクリックで雰囲気を変え、.zip/.mcpackで書き出し。無料・登録不要、Java版${LATEST}対応。`,
      label: 'ホーム',
    },
    '/textures': {
      title: 'マイクラ リソースパック作成｜テクスチャパックエディター',
      description: 'Minecraftのリソースパックを無料で作成。ブロック・アイテム・モブを3Dモデル上で塗り、PNGを読み込み、ワンクリックで全体の見た目を変えて.zip/.mcpackで書き出せます。',
      label: 'テクスチャパック',
    },
    '/painting-maker': {
      title: 'Minecraft 絵画メーカー：自分の画像を絵画に',
      description: 'どんな画像もMinecraftの絵画にできます。絵画を選び、画像をアップロード（サイズは自動調整）するか描いて、Java版の.zipか統合版の.mcpackをダウンロード。',
      label: '絵画作成',
    },
    '/gui-maker': {
      title: 'Minecraft GUI・HUDメーカー：ホットバーやハート',
      description: 'MinecraftのGUIパックを作成：ホットバー、ハート、満腹度、照準、インベントリ、ボタンを、ゲーム内のようなライブプレビューで描き直せます。',
      label: 'GUI作成',
    },
    '/music-disc-maker': {
      title: 'Minecraft レコードメーカー：自分の曲をレコードに',
      description: 'Minecraftのレコードを自分の曲に：MP3・WAV・OGGをアップロードか録音して、トリミングし、レコードも描き直して、Java版・統合版のパックに。',
      label: 'レコード作成',
    },
    '/enchantment-glint-maker': {
      title: 'エンチャントの輝きメーカー：Java版・統合版',
      description: 'Minecraftのエンチャントの輝きの色を変えられます。アイテムや防具の輝きを、動くプレビューを見ながら塗り替えたり描き直したりして、パックに。',
      label: 'エンチャントの輝き',
    },
    '/texture-pack-converter': {
      title: 'マイクラ テクスチャパック変換｜Java版⇔統合版を無料で',
      description: 'MinecraftのテクスチャパックをJava版から統合版へ、統合版からJava版へ、Java版のバージョン間で変換。PNGを.mcpackにもできます。ブラウザで無料。',
      label: 'テクスチャパック変換',
    },
    '/merge-texture-packs': {
      title: 'テクスチャパックを結合｜マイクラ Java版・統合版対応',
      description: '複数のMinecraftテクスチャパックを1つの.zip/.mcpackにまとめます。ゲームと同じく、並べた順で上のパックが優先。ブラウザで無料で使えます。',
      label: 'テクスチャパックを結合',
    },
    '/pack-doctor': {
      title: '動かないマイクラのテクスチャパックを修復｜パックドクター',
      description: 'テクスチャパックが動かない？パックドクターがJava版・統合版のパックをチェックし、問題をひとつずつ説明してワンクリックで修復します。無料です。',
      label: 'パックドクター',
    },
    '/totem-maker': {
      title: 'マイクラ 不死のトーテム作成｜Java版・統合版',
      description: '好きなスキンからオリジナルの不死のトーテムを作成。PNGを読み込むかユーザー名を入力し、スタイルを選んでJava版の.zipか統合版の.mcpackをダウンロード。無料。',
      label: 'トーテム作成',
    },
    '/font-maker': {
      title: 'マイクラ フォント作成｜オリジナル文字のリソースパック',
      description: 'Minecraftのフォントを自作。ピクセルで文字を描くかTTF/OTFを変換し、チャット・看板・本で確認して、Java版の.zipか統合版の.mcpackをダウンロード。無料。',
      label: 'フォント作成',
    },
    '/skins': {
      title: 'マイクラ スキン作成｜無料のスキンエディター（2D・3D）',
      description: 'Minecraftのオリジナルスキンをブラウザで作成。64×64やHDのテンプレートを2Dや3Dモデル上で塗り、クラシックかスリムを選んで、Java版・統合版用のPNGを保存。無料。',
      label: 'スキン',
    },
    '/skin-pack-maker': {
      title: 'マイクラ スキンパック作成ツール｜統合版.mcpackを無料で',
      description: 'オリジナルのスキンパックを無料で作成。好きなだけスキンを描くか読み込み、クラシックとスリムを混ぜて、統合版で開ける1つの.mcpackにまとめてダウンロード。',
      label: 'スキンパック作成',
    },
    '/cape-maker': {
      title: 'Minecraft マント作成ツール – マントとエリトラを自作',
      description: '64×32のテンプレートにMinecraftのマントとエリトラを描いて3Dで確認。PNGか、エリトラのテクスチャパックとしてダウンロードできます。無料です。',
      label: 'マント作成',
    },
    '/shaders': {
      title: 'マイクラ シェーダー作成｜Iris・OptiFine・MODなし',
      description: 'Iris/OptiFine用シェーダーパック、MODなしで動くJava版バニラシェーダー、統合版のバイブラントビジュアルズ用パックを、プリセットと3Dプレビューで作成。',
      label: 'シェーダー',
    },
    '/help': {
      title: 'マイクラ テクスチャパック・スキン・シェーダーの入れ方',
      description: 'Java版と統合版の入れ方を、Windows・Mac・Android・iPhone・ゲーム機ごとに手順で解説。resourcepacksフォルダーの場所、パックの有効化、よくあるトラブルの直し方も。',
      label: 'ヘルプ',
    },
    '/about': {
      title: 'Texture Pack Makerについて｜無料・オープンソース',
      description: 'Texture Pack Makerの作者、ほかとの違い（1.6.1以降の全Java版、統合版、変換ツール、オープンソース）と、作品を外に送らない仕組みを紹介します。',
      label: 'このサイトについて',
    },
    '/privacy': {
      title: 'プライバシーポリシー｜Texture Pack Maker',
      description: 'Texture Pack Makerにはアカウントも広告もトラッキングもありません。パック、スキン、シェーダーは端末に残り、作ったものは一切アップロードされません。',
      label: 'プライバシー',
    },
    '/all': {
      title: 'マイクラのパック・スキン・シェーダー作成ツール一覧',
      description: 'Texture Pack Makerの無料ツール、機能、ガイドをまとめて紹介。テクスチャパック、3Dモデル、サウンド、スキン、スキンパック、シェーダーまで。',
      label: 'すべての機能',
    },
    '/guides': {
      title: 'マイクラ テクスチャパック・スキン・シェーダーのガイド',
      description: `Minecraftのテクスチャパック、スキン、シェーダーの作り方と入れ方を手順つきで解説。1.6.1から${LATEST}までの全Java版のパックフォーマットも掲載。`,
      label: 'ガイド',
    },
  },
  guides: {
    'make-a-texture-pack': {
      title: 'マイクラ テクスチャパックの作り方（Java版・統合版）',
      h1: 'Minecraftのテクスチャパックの作り方',
      description: '自作テクスチャパックを無料で作る手順。バージョンを選び、テクスチャを描き、pack.mcmeta入りの.zip（Java版）か.mcpack（統合版）で書き出して導入します。',
      label: 'テクスチャパックを作る',
      blurb: 'バージョンを選び、テクスチャを描き、Minecraftで読み込めるパックを書き出す。',
    },
    'install-resource-packs': {
      title: 'マイクラ リソースパックの入れ方（Java版・統合版）',
      h1: 'Minecraftにテクスチャパック・シェーダー・.mcpackを入れる方法',
      description: 'Java版でのリソースパックの導入、PCやスマホでの統合版.mcpackのインポート、IrisやOptiFineでのシェーダー導入、表示されないパックの直し方。',
      label: 'パックとシェーダーの入れ方',
      blurb: 'Java版のリソースパック、統合版の.mcpack、シェーダーパックの入れ方と対処法。',
    },
    'texture-pack-not-working': {
      title: 'マイクラ テクスチャパックが反映されない？エラー別の直し方',
      h1: 'Minecraftのテクスチャパックが反映されない？エラー別の直し方',
      // Quotes the game's most searched message and promises the meaning, the fix and Pack Doctor.
      description: '「旧バージョン向けに制作」と出る、ブロックが紫と黒になる。エラーごとの意味と数分でできる直し方、パックを修復するツールも紹介します。',
      label: 'パックが反映されない時',
      blurb: '一覧に出ない、バージョン警告、紫と黒のブロックなどの直し方。',
    },
    'minecraft-pack-format-versions': {
      title: `マイクラ${LATEST}のパックフォーマット｜pack.mcmeta作成`,
      h1: `Java版全バージョンのパックフォーマット（${LATEST}は${F(LATEST)}）`,
      description: `バージョンか範囲を選ぶだけで、「旧バージョン向け」の警告が出ないpack.mcmetaをコピーできます。1.6.1〜${LATEST}の全パックフォーマット一覧付き。`,
      label: 'バージョン別パックフォーマット',
      blurb: `${LATEST}までのJava版全バージョンのパックフォーマットと、pack.mcmeta作成ツール。`,
    },
    'minecraft-26-4-texture-pack-changes': {
      title: 'Minecraft 26.4でテクスチャパックはどう変わる？',
      h1: 'Minecraft 26.4でテクスチャパックに関わる変更点',
      description: 'Minecraft 26.4はパックフォーマット104で、テクスチャが54枚増えました。描くもの、動かなくなるGUIのスプライトやモデル、無料でパックを更新する方法。',
      label: '26.4のテクスチャパック',
      blurb: 'パックフォーマット104、新しいテクスチャ、26.3向けのパックで動かなくなるもの。',
    },
    'make-a-skin': {
      title: 'マイクラ スキンの作り方（Java版・統合版）',
      h1: 'Minecraftのオリジナルスキンの作り方',
      description: '無料のオンラインスキンエディターで手順どおりに。クラシックかスリムを選び、64×64やHDのテンプレートを3Dで塗り、外側のレイヤーを足して、Java版や統合版で使います。',
      label: 'スキンを作る',
      blurb: '64×64かHD 128×128のテンプレートを塗り、Java版や統合版のスキンパックで使う。',
    },
    'make-shaders-without-mods': {
      title: 'MODなしのマイクラシェーダー｜OptiFineなしで自作',
      h1: 'MODなしでMinecraftにシェーダーは入れられる？',
      description: 'MODなしのシェーダーがJava版1.17以降と統合版でできること・できないこと、対応バージョン、プリセットから数分で自作できる無料ツールを紹介します。',
      label: 'MODなしのシェーダー',
      blurb: 'Java版のバニラシェーダーと統合版のバイブラントビジュアルズでできること。',
    },
    'java-vs-bedrock-packs': {
      title: 'Java版のテクスチャパックを統合版で使うには？無料ですぐ変換',
      h1: 'Java版と統合版（Bedrock）のテクスチャパックの違いと変換方法',
      description: 'そのままでは使えません。Java版は.zip＋pack.mcmeta、統合版は.mcpackが必要です。ブラウザで無料で変換でき、何が変わるかもファイルごとに確認できます。',
      label: 'Java版と統合版のパック',
      blurb: 'ファイル、フォルダー、形式、シェーダー、スキンを並べて比較。',
    },
    'bedrock-vibrant-visuals-settings': {
      title: 'バイブラントビジュアルズをオンにする方法（灰色で選べない時も）',
      h1: 'バイブラントビジュアルズをオンにする方法と設定の変え方',
      description: 'オンにする設定の場所、灰色で選べない・表示されない原因と直し方、対応端末、太陽・霧・水の調整方法まで。Minecraft統合版向けに解説します。',
      label: 'バイブラントビジュアルズの設定',
      blurb: '太陽、空、霧、水、色の設定と、対応している端末。',
    },
    'convert-java-to-bedrock-texture-pack': {
      title: 'Java版のテクスチャパックを統合版に変換する方法',
      h1: 'Java版のテクスチャパックを統合版に変換する方法',
      description: 'Java版のテクスチャパックを統合版の.mcpackに無料で変換（統合版からJava版も）。変換できるもの・できないものと、変換後の入れ方。',
      label: 'Java版から統合版へ変換',
      blurb: 'Java版のパックを数クリックで統合版の.mcpackに。逆もできます。',
    },
    'merge-texture-packs': {
      title: 'マイクラ テクスチャパックの結合方法（Java版・統合版）',
      h1: 'Minecraftのテクスチャパックを結合する方法',
      description: 'サーバーやRealm、配布のために複数のテクスチャパックを1つにまとめる方法。どのパックが優先されるか、何が合わさるか、オンラインと手作業の手順。',
      label: 'テクスチャパックを結合',
      blurb: '複数のパックを、好きな順番で1つにまとめる。',
    },
    'make-a-bedrock-skin-pack': {
      title: 'マイクラ統合版 スキンパックの作り方（無料）',
      h1: 'Minecraft統合版のスキンパックの作り方',
      description: '統合版のスキンパックを自作する方法。スキンを描くか読み込み、.mcpackで書き出し、PCやスマホでインポート。更新のしかたと手作業での作り方も解説。',
      label: '統合版スキンパックを作る',
      blurb: 'スキンを1つの.mcpackにまとめ、着せ替えで着る。',
    },
    'make-3d-items-texture-pack': {
      title: 'マイクラ テクスチャパックで3Dアイテムを作る方法（Java版）',
      h1: 'Minecraftのテクスチャパックで3Dアイテムと独自モデルを作る方法',
      description: '平らなアイテムを3Dモデルにし、ブロックの形を変えるJava版リソースパックの作り方。モデルのJSON、1.21.4以降のアイテム定義、持ったときの見え方、よくある問題を解説。',
      label: '3Dアイテムを作る',
      blurb: '平らなアイテムを3Dモデルにし、ブロックの形を変える。ファイルの中身も解説。',
    },
    'make-a-pvp-texture-pack': {
      title: 'PvPテクスチャパックの作り方（Java版・統合版）',
      h1: 'Minecraft PvPテクスチャパックの作り方',
      description: `MinecraftのPvPテクスチャパックを無料で作る方法。低い炎、透明なガラス、小さい剣、好きな照準、FPS向けの8×テクスチャ。1.8.9〜${LATEST}のファイルに対応。`,
      label: 'PvPパックを作る',
      blurb: '低い炎、透明なガラス、小さい剣、照準、FPS向けテクスチャ。',
    },
    'make-a-pbr-texture-pack': {
      title: 'PBRテクスチャパックの作り方（バイブラントビジュアルズ）',
      h1: 'バイブラントビジュアルズとシェーダー向けPBRテクスチャパックの作り方',
      description: 'MinecraftのPBRテクスチャパックを無料で作れます。つや、金属、発光、でこぼこを、バイブラントビジュアルズ用テクスチャセットとlabPBRマップに。',
      label: 'PBRパックを作る',
      blurb: 'バイブラントビジュアルズとlabPBRシェーダー向けの、つや、金属、発光、でこぼこ。',
    },
    'rename-items-texture-pack': {
      title: 'Minecraftでアイテムの名前を変えてテクスチャを変える方法',
      h1: '名前を変えてアイテムのテクスチャを変える',
      description: '名前を変えたアイテムの見た目が変わるMinecraftのパックを無料で作れます。Java版1.21.5以降はアイテム定義、それより前はOptiFineのCITを書き出します。',
      label: '名前でテクスチャを変える',
      blurb: '「Excalibur」という名前の剣など、名前を変えたアイテムに専用のテクスチャを付けます。',
    },
    'make-animated-textures': {
      title: 'マイクラ アニメーションテクスチャの作り方（Java版・統合版）',
      h1: 'アニメーションテクスチャを作る',
      description: 'ブラウザで無料で、Minecraftのブロックやアイテムをアニメーションに。フレーム、tick単位のタイミング、GIFの読み込み、Java版の.png.mcmetaと統合版のフリップブックに対応。',
      label: 'アニメーションテクスチャ',
      blurb: 'ブロックやアイテムをアニメーションに：フレーム、tick、GIF、.mcmeta、フリップブック。',
    },
    'make-a-custom-totem': {
      title: 'マイクラ オリジナル不死のトーテムの作り方（Java版・統合版）',
      h1: 'オリジナルの不死のトーテムの作り方',
      description: '好きなスキンからオリジナルの不死のトーテムを作る方法。置き換わるファイル、名前ごとに違うトーテム、Java版と統合版での入れ方と直し方を解説します。',
      label: 'オリジナルのトーテム',
      blurb: '好きなスキンをトーテムに。名前ごとに違う見た目のトーテムも作れます。',
    },
  },
};
