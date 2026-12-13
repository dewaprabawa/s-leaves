import type { TourCategoryId } from "@/data/tours"
import type { ActivityId } from "@/lib/pricing"

/** Card / browse Japanese copy — display only; does not change locked SEO fields. */
export type TourJaCopy = {
  title: string
  /** One-line card subtitle (area · vibe). */
  short?: string
  duration?: string
}

export const TOUR_CATEGORY_LABELS_JA: Record<TourCategoryId, string> = {
  adventure: "アドベンチャー",
  food: "料理・ワークショップ",
  culture: "文化・ヘリテージ",
  village: "村・自然",
  "day-tour": "日帰りツアー",
}

/** Common card chrome for Japanese locale. */
export const CARD_UI_JA = {
  from: "〜",
  perGuest: "/名",
  viewDetails: "詳細を見る",
  bookWhatsApp: "WhatsAppで予約",
  askAbout: "この体験について聞く",
  promo: "プロモ",
  private: "貸切",
  mostPicked: "人気",
  seeAll: "すべて見る",
  experiences: "体験一覧",
  topPicks: "おすすめ",
  searchPlaceholder: "アクティビティを検索…",
  noResults: "該当するツアーがありません。",
  languageJa: "日本語",
  languageEn: "English",
} as const

export const TOUR_JA: Record<string, TourJaCopy> = {
  "bali-atv-adventure": {
    title: "ウブド近郊 ATV（All New Bali Adventure）",
    short: "ジャングル・泥道・川渡り",
    duration: "約1.5時間（走行）",
  },
  "atv-premium-package-bali": {
    title: "ATVプレミアムパッケージ（車／ハイエース）",
    short: "ATVまたはATV＋ラフティング",
    duration: "約1.5時間＋送迎",
  },
  "atv-rafting-combo": {
    title: "ATV＋アユン川ラフティングコンボ",
    short: "ウブド近郊・同日セット",
    duration: "約5〜7時間",
  },
  "batur-sunrise-jeep-tour": {
    title: "バトゥール山プライベートジープ（登山なし）",
    short: "日の出／日没・貸切",
    duration: "日の出6〜7時間 · 日没4〜5時間",
  },
  "whitewater-rafting": {
    title: "アユン川ホワイトウォーターラフティング",
    short: "クラスII〜III · ランチ付き",
    duration: "約3時間",
  },
  "canyon-tubing": {
    title: "ウォス川キャニオンチュービング",
    short: "隠れ峡谷を浮かぶ",
    duration: "約2.5時間",
  },
  "swing-heaven-bali": {
    title: "スイングヘブン・バリ（ジャングルスイング）",
    short: "ボンカサ · アユン渓谷",
    duration: "約1.5〜2.5時間",
  },
  "aloha-ubud-swing": {
    title: "アロハ・ウブドスイング（テガララン）",
    short: "アクティブパッケージから",
    duration: "約1.5〜2.5時間",
  },
  "ubud-ricefield-cycling-tour": {
    title: "ウブド棚田・村サイクリング",
    short: "ペジェン · ランチ・送迎込み",
    duration: "約2時間",
  },
  "luwak-coffee-plantation": {
    title: "ルワクコーヒー農園体験（ウマ・クノ）",
    short: "倫理的カフェインテイスティング",
    duration: "約1.5時間",
  },
  "balinese-cooking-class": {
    title: "トゥマン・バリ料理教室（ウブド近郊）",
    short: "市場・調理・試食",
    duration: "約3〜4時間",
  },
  "full-day-ubud-tour": {
    title: "ウブド1日ツアー（王宮・市場・棚田）",
    short: "プライベート車＋英語ドライバー",
    duration: "約10時間",
  },
  "licensed-tour-guide-bali": {
    title: "バリ島公認ガイド（英・日・仏）",
    short: "KTPP · ガイドのみ／車付き可",
    duration: "8時間（延長可）",
  },
  "japanese-tour-guide-bali": {
    title: "バリ島日本語ガイド｜公認・カスタム可",
    short: "政府公認KTPP · カスタムツアー",
    duration: "8時間（延長可）",
  },
  "half-day-ubud-tanah-lot-tour": {
    title: "半日：ウブド文化＋タナロット夕日",
    short: "プライベートシャトル",
    duration: "約6時間",
  },
  "tirta-empu-purification": {
    title: "ティルタ・エンプル浄化（メルカット）",
    short: "聖水・チケット・ガイド込み",
    duration: "約2.5時間",
  },
  "group-tirta-empul-purification": {
    title: "グループ・ティルタ・エンプル浄化",
    short: "4名以上向けプロモ",
    duration: "約2.5時間",
  },
  "griya-beji-waterfall": {
    title: "グリヤ・ベジ滝の浄化（ウブド近郊）",
    short: "滝のメルカット",
    duration: "約1〜2.5時間",
  },
  "bali-private-itinerary": {
    title: "プライベート旅程（家族・女子旅・長時間ドライバー）",
    short: "相談のみ・カスタム",
    duration: "1日〜数日",
  },
  "bali-motorbike-traveling-trip": {
    title: "バリバイクツアー（スクーター日帰り）",
    short: "ウブド発 · プロモ料金",
    duration: "約8〜10時間",
  },
  "utv-buggy-bali-adventure": {
    title: "UTVバギー（Bali Buggy Adventures）",
    short: "約7kmコース",
    duration: "約1時間",
  },
  "ubud-kecak-dance": {
    title: "ケチャックダンス（クタ・カジャ寺院）",
    short: "ウブド · 日曜・火曜19時",
    duration: "約1時間",
  },
  canyoning: {
    title: "バリ・キャニオニング",
    short: "半日または1日",
    duration: "半日〜1日",
  },
  "dirt-bike-kintamani-black-lava": {
    title: "ダートバイク — キンタマーニ黒溶岩",
    short: "終日ライド",
    duration: "約8時間",
  },
  "dirt-bike-kintamani-forest": {
    title: "ダートバイク — キンタマーニ森林1日",
    short: "終日ライド",
    duration: "約8時間",
  },
  "dirt-bike-agung-red-river": {
    title: "ダートバイク — アグン山森＆レッドリバー",
    short: "終日ライド",
    duration: "約8時間",
  },
  "dirt-bike-savana-beach": {
    title: "ダートバイク — サバンナ＆ビーチ",
    short: "終日ライド",
    duration: "約8時間",
  },
  "dirt-bike-batur-sunrise": {
    title: "ダートバイク — バトゥール日の出",
    short: "終日ライド",
    duration: "約8時間",
  },
  "dirt-bike-bali-2-days": {
    title: "ダートバイク — バリ2日間",
    short: "連泊ライド",
    duration: "2日間",
  },
  "dirt-bike-bali-3-days": {
    title: "ダートバイク — バリ3日間",
    short: "連泊ライド",
    duration: "3日間",
  },
  "dirt-bike-riding-course": {
    title: "ダートバイク・ライディングコース",
    short: "3時間または5時間",
    duration: "3〜5時間＋移動",
  },
  "silver-making-class": {
    title: "シルバーアクセサリー制作クラス",
    short: "ワークショップ3時間",
    duration: "3時間",
  },
  "batik-class": {
    title: "バティック（ろうけつ染め）クラス",
    short: "ワークショップ3時間",
    duration: "3時間",
  },
  "nusa-penida-day-trip": {
    title: "ヌサペニダ日帰り（サヌール発）",
    short: "南海岸ホテル送迎込み",
    duration: "終日",
  },
}

export type AdventureJaCopy = {
  name: string
  tagline: string
  paxLabel: string
  description: string
  highlights: string[]
  duration: string
}

export const ADVENTURE_JA: Partial<Record<ActivityId, AdventureJaCopy>> = {
  cycling: {
    name: "ウブド棚田・村サイクリング",
    tagline: "棚田と村の暮らし",
    paxLabel: "1名あたり",
    description:
      "ペジェンの田んぼ道を走る本格サイクリング。稲刈り体験、バリの家訪問、木彫り工房、ランチ付き。プロモ IDR 550,000（通常650,000）。ウブドホテル送迎無料。午後のトゥマン料理教室と組み合わせも人気です。",
    highlights: [
      "ペジェンの棚田サイクリング",
      "ランチ込み",
      "バリの家・木彫り工房",
      "ウブド送迎無料・保険（6〜65歳）",
    ],
    duration: "2時間",
  },
  "single-atv": {
    name: "シングルATV",
    tagline: "一人でジャングルスリル",
    paxLabel: "ライダー1名",
    description:
      "All New Bali AdventureでのプライベートATV。ジャングル、泥道、川渡り。初心者歓迎。オプションでウォス川チュービングとのコンボも。",
    highlights: ["ソロ走行", "ブーツ＆ヘルメット", "シンプルランチ込み", "保険（6〜65歳）"],
    duration: "2時間",
  },
  "tandem-atv": {
    name: "タンデムATV",
    tagline: "二人でシェア",
    paxLabel: "タンデム1台",
    description:
      "パートナーと同乗のプライベートATV。ランチ・安全装備込み。チュービングコンボも選択可。",
    highlights: ["二人乗り", "ブーツ＆ヘルメット", "シンプルランチ込み", "保険（6〜65歳）"],
    duration: "2時間",
  },
  rafting: {
    name: "ホワイトウォーターラフティング",
    tagline: "急流を下る",
    paxLabel: "1名あたり",
    description:
      "クラスII〜IIIの急流を、ジャングルの崖・滝・石彫に囲まれた渓谷で下ります。",
    highlights: ["クラスII〜III", "渓谷の景色", "ランチ込み", "プロクルー"],
    duration: "3時間",
  },
  "canyon-tubing": {
    name: "キャニオンチュービング",
    tagline: "楽園を浮かぶ",
    paxLabel: "1名あたり",
    description:
      "透明な水の峡谷をチューブで漂う体験。ATVとのコンボもおすすめです。",
    highlights: ["隠れ峡谷", "澄んだ水", "ライフジャケット", "ネイチャーガイド"],
    duration: "2.5時間",
  },
  "swing-heaven": {
    name: "スイングヘブン・バリ",
    tagline: "アユン渓谷のジャングルスイング",
    paxLabel: "1名あたり",
    description:
      "ボンカサのスイングヘブン。14のスイング・巣・フォトスポット。パッケージはIDR 530,000から（ランチ付き630,000）。必須シャトルあり。",
    highlights: ["14のスイング・巣", "アユン渓谷の眺望", "保険込み", "必須シャトル"],
    duration: "1.5〜2.5時間",
  },
  "aloha-ubud-swing": {
    name: "アロハ・ウブドスイング",
    tagline: "テガララン · アクティブ450K",
    paxLabel: "1名あたり",
    description:
      "テガラランのアロハ・ウブドスイング。アクティブパッケージ IDR 450,000（公園入場料込み）。必須シャトルあり。",
    highlights: ["テガララン立地", "アクティブパッケージ", "公園入場料込み", "必須シャトル"],
    duration: "1.5〜2.5時間",
  },
  "jeep-sunrise": {
    name: "バトゥール山プライベートジープ",
    tagline: "貸切 · トラッキング · 日の出／日没",
    paxLabel: "グループ料金",
    description:
      "登山なしで火口縁の展望へ。プライベート4×4、朝食、島内ホテル送迎込み。",
    highlights: ["登山なし可", "日の出または日没", "朝食込み", "島内送迎"],
    duration: "日の出6〜7時間",
  },
  "kintamani-day": {
    name: "キンタマーニ貸切1日",
    tagline: "ジープ／トレック · 温泉 · コーヒー · 棚田",
    paxLabel: "グループ料金",
    description:
      "バトゥール周辺をプライベートで巡る1日。展望・溶岩原・オプションで温泉やウマ・クノ。",
    highlights: ["プライベート車", "朝食", "温泉オプション", "柔軟な行程"],
    duration: "終日",
  },
}

export const DISCOVERY_CATEGORY_JA: Record<
  TourCategoryId,
  { label: string; blurb: string }
> = {
  village: {
    label: "村・自然",
    blurb:
      "ペジェン棚田サイクリング プロモ55万（通常65万）· バードパーク／サファリ／タロチケット · ウブド送迎無料＋ランチ",
  },
  food: {
    label: "料理・ワークショップ",
    blurb: "トゥマン料理教室 プロモ IDR 45万／名 · 市場ツアー · 最大8名",
  },
  adventure: {
    label: "アドベンチャー",
    blurb:
      "看板ATV＋アユンラフティング 125万〜 · Sedang ATV · UTV · チュービング · スイング · キャニオニング · ダートバイク · バトゥール貸切ジープ",
  },
  "day-tour": {
    label: "日帰りツアー",
    blurb: "ウブド＆寺院の貸切日 · バイクツアー スクーター1台 IDR 45万〜",
  },
  culture: {
    label: "文化・ヘリテージ",
    blurb:
      "ティルタ・エンプル 78万 · グリヤ・ベジ滝メルカット 30万〜 · 手相・ヒーリング · バティック／シルバークラス",
  },
}

export function getTourJa(slug: string): TourJaCopy | undefined {
  return TOUR_JA[slug]
}

export function getAdventureJa(id: ActivityId): AdventureJaCopy | undefined {
  return ADVENTURE_JA[id]
}
