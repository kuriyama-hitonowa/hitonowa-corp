/**
 * ============================================================================
 *  サイトの設定（SEO・構造化データ・会社概要）
 * ============================================================================
 *
 *  ページの「見た目・キャッチコピー・各セクションの本文」は AI Studio で編集し
 *  `scripts/sync-from-aistudio.sh` で取り込む。
 *
 *  一方この site.ts が「正」なのは:
 *   - <head> のメタ情報 / OGP（seo）
 *   - JSON-LD（org）
 *   - **会社概要セクションの表**（company）… CompanySection.tsx はこの値を描画するだけ
 *
 *  会社概要を直すときはここだけ触ればよい（AI Studio 同期でも上書きされない）。
 */

export const site = {
  /** 本番ドメイン（Squarespace 管理・Google Workspace 稼働中） */
  siteUrl: "https://hitono-wa.com",

  legalName: "合同会社ひとのわ",
  legalNameLatin: "hitonowa LLC",

  seo: {
    title: "合同会社ひとのわ | hitonowa - 食を通じて、人と人をつなぐ。",
    description:
      "ひとのわは、食を起点に人と人がつながる場をつくり、新しい価値と未来を生み出す会社です。ケータリング、商品開発・製造、事業開発・支援を展開。",
    ogImage: "/images/og.jpg",
    keywords: [
      "ひとのわ",
      "hitonowa",
      "法人ケータリング",
      "オードブル",
      "冷凍食品開発",
      "OEM",
      "食の事業開発",
    ],
  },

  /** JSON-LD（Organization）用 */
  org: {
    email: "info@hitono-wa.com",
    postalCode: "144-0045",
    addressRegion: "東京都",
    addressLocality: "大田区",
    streetAddress: "南六郷2丁目25番11号 出川ビル1F",
  },

  /**
   * 会社概要セクションの表。
   * 開業準備中なので確定した事実だけを載せる方針。
   *  - `businessLines`: 事業内容の箇条書き（確定・正確）
   *  - 主要取引先などは実績が出るまで載せない
   *  - 所在地の行は「セントラルキッチン」（南六郷の製造拠点）。本店の登記住所（千鳥）は載せない
   */
  company: {
    legalLine: "合同会社ひとのわ（hitonowa LLC）",
    businessLines: [
      "法人向けケータリング及びオードブルの企画・調理・提供",
      "オリジナル食品・加工品・冷凍商品の企画開発・製造",
      "飲食及び食品関連の新規事業開発・業務設計・運営支援",
    ],
    corporateNumber: "2010803005952",
    locationLabel: "セントラルキッチン",
    location: "〒144-0045 東京都大田区南六郷2丁目25番11号 出川ビル1F",
    email: "info@hitono-wa.com",
  },

  /**
   * 展開ブランド（src/sections/BrandsSection.tsx が描画）。増えたらここに足す。
   * ロゴは src/assets/brands/ に置き、BrandsSection.tsx 側で import して id に対応づける。
   */
  brands: [
    {
      id: "anello",
      nameJa: "西麻布 寿司とイタリアン",
      nameLatin: "Anello",
      category: "ケータリング・オードブル",
      description:
        "本鮪の握り寿司は盛り合わせで、アツアツのマルゲリータや彩りのイタリアンは、ひとり分ずつ小分けにして。オフィスや集まりの席へお届けする、寿司とイタリアンのブランドです。",
      /** ブランドサイト公開後に URL を入れると「公式サイトを見る」リンクが出る */
      url: "https://nishiazabu-anello.com/",
    },
  ],

  /**
   * お客様の声（src/sections/Premium.tsx の Voice が描画）。増えたらここに足す。
   *  - 実際にいただいた文面をそのまま抜粋する（言い換え・創作はしない）
   *  - 会社名・お名前は載せない。このリポジトリは公開なので、コメントやコミットにも書かない
   */
  voices: [
    {
      body: "当日のお料理ですが大変評判が良く、ご参加いただいた方々が喜んでおりました。次回同じようなイベントごとがある際には、是非またご連絡させていただきます。",
      from: "法人のお客様　人事ご担当者様",
      scene: "Anello のオードブル　60名様でご利用（2026年12月）",
    },
  ],
} as const;
