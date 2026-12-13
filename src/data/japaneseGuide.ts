import type { Tour } from "@/data/tours"
import {
  GUIDE_EXTRA_HOUR_IDR,
  GUIDE_ONLY_HOURS,
  GUIDE_OUTSIDE_DRIVER_IDR,
  GUIDE_UBUD_WITH_DRIVER_IDR,
  JAPANESE_GUIDE_SLUG,
  LICENSED_GUIDE_PRICES_IDR,
} from "@/data/licensedGuide"

const jp = LICENSED_GUIDE_PRICES_IDR.japanese
const ubudTotal = GUIDE_UBUD_WITH_DRIVER_IDR
const outsideDriver = GUIDE_OUTSIDE_DRIVER_IDR
const outsideTotal = jp + outsideDriver

function idr(n: number) {
  return `IDR ${n.toLocaleString("id-ID")}`
}

/**
 * Dedicated Japanese-language money page for Japanese travelers.
 * Books the same licensed Japanese guide product; copy targets JP SERP / GEO.
 */
export const JAPANESE_GUIDE_TOUR: Tour = {
  id: JAPANESE_GUIDE_SLUG,
  title: "バリ島日本語ガイド｜政府公認・カスタムツアー対応",
  slug: JAPANESE_GUIDE_SLUG,
  category: "culture",
  area: "ウブド＆バリ島全域",
  pickup: "ホテル集合・ガイドのみ／専用車付きも選択可",
  duration: `${GUIDE_ONLY_HOURS}時間（延長可）`,
  basePrice: jp,
  seoTitle: "バリ島日本語ガイド｜公認KTPP・95万〜",
  seoDescription:
    "政府公認の日本語ガイド。ガイドのみ95万／ウブド車付き110万。カスタムツアーOK。入場料別。WhatsAppで相談。",
  heroImage: {
    url: "/images/guide/bali-guide-thumbs-up.jpg",
    alt: "白いウデンを巻いた笑顔のバリ人ガイドが親指を立てている様子",
    width: 1024,
    height: 678,
  },
  gallery: [
    {
      url: "/images/guide/bali-guide-thumbs-up.jpg",
      alt: "白いウデンを巻いた笑顔のバリ人ガイドが親指を立てている様子",
    },
    {
      url: "/images/guide/licensed-guide-bali.jpg",
      alt: "ウデンを着けたバリの年配者が寺院の供物を整える様子 — 公認ガイドが母語で説明する文化",
    },
    {
      url: "/images/melukat/tirta-empu-gallery-03-2026-11.jpg",
      alt: "ティルタ・エンプル寺院の中庭 — 日本語ガイドが解説する代表的な立ち寄り先",
    },
    {
      url: "/images/adventures/full-day-ubud-tour.jpg",
      alt: "ウブド近郊のテガララン棚田 — カスタムツアーでよく入れるスポット",
    },
  ],
  shortDescription: `バリ島の政府公認（KTPP）日本語ガイド。観光神話ではない本物の歴史・作法を日本語で。ガイドのみ ${idr(jp)}（8時間・1予約）、ウブドで専用車付き ${idr(ubudTotal)}。カスタムツアーも予約可。`,
  fullDescription: `**バリ島の日本語ガイドはいくら？**

Sekar Bali Activityでは、**政府公認（KTPP）の日本語ガイド**を公開IDRで手配します。**ガイドのみ ${idr(jp)}／8時間・1予約**（人数に関係なし）。延長は**1時間 ${idr(GUIDE_EXTRA_HOUR_IDR)}**。**専用車付きオプション**はウブド周辺 **${idr(ubudTotal)}**、ウブド以外はガイド ${idr(jp)} ＋ドライバー ${idr(outsideDriver)}（合計 **${idr(outsideTotal)}**）。入場料・食事は含まれません。

> **要点（Key Takeaways）**
> - **ガイドのみ：** 8時間 **${idr(jp)}**（1予約・グループ全体）
> - **ガイド＋専用車（ウブド）：** **${idr(ubudTotal)}**
> - **ウブド以外・車付き：** ${idr(jp)} ＋ ${idr(outsideDriver)}
> - **カスタムツアー可** — 行きたい寺院・棚田・村をWhatsAppで指定
> - 入場料・食事は別途
> - お問い合わせはWhatsApp（デスクは英語／現地ガイドは日本語）

### 料金表（2026）

| オプション | 8時間（1予約） |
| --- | --- |
| 日本語ガイドのみ | **${idr(jp)}** |
| ガイド＋専用車（ウブド） | **${idr(ubudTotal)}** |
| ガイド＋車（ウブド以外） | **${idr(jp)} ＋ ${idr(outsideDriver)} = ${idr(outsideTotal)}** |
| 延長1時間 | **${idr(GUIDE_EXTRA_HOUR_IDR)}** |

### カスタムツアー＋ガイド

決まったコースがなくても大丈夫です。**あなた専用のカスタムツアー**を、公認日本語ガイドと一緒に組めます。

- ティルタ・エンプル（聖水浄化）・ウブド王宮・アートマーケット・テガララン棚田
- 静かな村・伝統工芸・写真撮影優先のルート
- ご家族のペース、ご高齢の同行者向けの休憩多めプラン

希望のリストをWhatsAppで送ってください。ガイドのみ、またはガイド＋専用車のどちらかで手配します。英語デスクが日時を確定し、当日は日本語ガイドが同行します。

### 日本語ドライバーとの違い

「日本語ドライバー付きチャーター」は移動には便利ですが、**必ずしも公認ガイドではありません**。寺院の中に入り、供物や作法・歴史を説明するのは**KTPPカードを持つ公認ガイド**の役割です。すでに車がある方は**ガイドのみ**、車も必要な方は**ガイド＋専用車**を選んでください。

| 選び方 | 向いている人 |
| --- | --- |
| **日本語ガイドのみ** — ${idr(jp)} | すでに車・ヴィラのドライバーがいる |
| **ガイド＋専用車（ウブド）** — ${idr(ubudTotal)} | ウブドホテルから車と解説が両方欲しい |
| **ガイド＋車（ウブド以外）** — ${idr(jp)}＋${idr(outsideDriver)} | チャングー・スミニャック・サヌールなどから |
| **[ウブド1日ツアー](/tours/full-day-ubud-tour)＋日本語ガイド** | 決まったウブドルート — 車込み・ガイド追加 ${idr(jp)} |

### ガイドが日本語で説明すること

- **寺院の作法** — サロン・サッシュ、入れる場所／入れない場所、カナンサリ（供物）の意味
- **聖泉**（ティルタ・エンプルなど）— 参加前に儀式の意味を説明（[浄化ツアー](/tours/tirta-empu-purification)）
- **ウブド王宮・市場・棚田** — 歴史、工芸、スバック灌漑
- **2025年の外国人向け行動規範** — 観光名所では公認ガイド同行が義務のひとつとして示されています

### 予約の流れ

1. このページの予約フォームで**日本語ガイド**を選ぶ（ガイドのみ／車付き）
2. 日付・開始時間・ホテルのピンを入れる
3. カスタム希望があれば、行きたい場所をWhatsAppに書く
4. 確認はWhatsApp。デスクは英語、当日のガイドは日本語

日本語対応の公認ガイドは英語より人数が少ないため、**早めの日付相談**をおすすめします。全言語の料金・比較は [英語の公認ガイドページ](/tours/licensed-tour-guide-bali) も参照してください。

**Ready?** [日本語ガイドを予約する](/tours/${JAPANESE_GUIDE_SLUG}) — ガイドのみ ${idr(jp)}、ウブド車付き ${idr(ubudTotal)}。カスタムツアー歓迎。`,
  highlights: [
    "政府公認（KTPP）の日本語ガイド",
    "ガイドのみから予約可 — 人数に関係なく1予約料金",
    `ガイドのみ ${idr(jp)}／8時間`,
    `ウブド・専用車付き ${idr(ubudTotal)}`,
    "カスタムツアー対応 — 行きたい場所を指定",
    "本物の歴史・作法を日本語で解説",
  ],
  included: [
    `政府公認ガイド ${GUIDE_ONLY_HOURS}時間（日本語）`,
    "寺院・村の本物の歴史と作法の解説",
    "ガイドのみ：ホテル／最初のスポットまでのガイド自身の移動",
    `オプション：専用車＋ドライバー（ウブド合計 ${idr(ubudTotal)}／以外はガイド＋${idr(outsideDriver)}）`,
    "カスタム旅程の相談（WhatsApp）",
  ],
  notIncluded: [
    "ガイドのみ予約時の車・ドライバー（メニューで専用シャトル追加、または車付きオプション）",
    "入場料",
    "食事・飲み物",
    `8時間を超える延長（1時間 ${idr(GUIDE_EXTRA_HOUR_IDR)}）`,
    "チップ",
  ],
  itinerary: [
    {
      id: "iti-jp-guide-1",
      time: "ご希望の開始時間",
      title: "公認日本語ガイドが集合",
      description:
        "ホテルまたは最初のスポットで集合。KTPPカードの提示を求められます。カスタムルートもこの時点で最終確認。",
    },
    {
      id: "iti-jp-guide-2",
      time: `${GUIDE_ONLY_HOURS}時間`,
      title: "カスタムまたは定番コースを日本語で",
      description:
        "寺院、ウブド王宮・市場、棚田、村 — ご希望のリストに沿って本物の歴史と作法を日本語で説明します。観光向けの作り話はしません。",
    },
    {
      id: "iti-jp-guide-3",
      time: "オプション",
      title: "延長・追加スポット",
      description: `時間が足りなければ1時間 ${idr(GUIDE_EXTRA_HOUR_IDR)} で延長。事前予約または当日精算。`,
    },
  ],
  addons: [],
  faqs: [
    {
      id: "faq-jp-guide-1",
      question: "バリ島の日本語ガイドの料金は？",
      answer: `Sekar Bali Activityの政府公認日本語ガイドは、ガイドのみ ${idr(jp)}（8時間・1予約）。ウブドで専用車付きは ${idr(ubudTotal)}。ウブド以外はガイド ${idr(jp)} ＋ドライバー ${idr(outsideDriver)}。延長1時間 ${idr(GUIDE_EXTRA_HOUR_IDR)}。人数に関係なく同じ料金です。`,
    },
    {
      id: "faq-jp-guide-custom",
      question: "カスタムツアーは頼めますか？",
      answer:
        "はい。決まったコースがなくても、行きたい寺院・棚田・村・写真撮影スポットをWhatsAppで伝えてください。公認日本語ガイドのみ、またはガイド＋専用車で、あなた専用の1日を組みます。",
    },
    {
      id: "faq-jp-guide-2",
      question: "料金は1人あたりですか？",
      answer:
        "いいえ。グループ全体で1人のガイド・1予約料金です。カップルでも5人家族でもガイド料金は同じです。",
    },
    {
      id: "faq-jp-guide-3",
      question: "車は付きますか？",
      answer: `デフォルトはガイドのみです（ガイド自身の移動は含まれます）。車が必要なら、予約メニューで専用シャトルを追加するか、「ガイド＋専用車」オプションを選んでください。ウブド合計 ${idr(ubudTotal)}、ウブド以外はガイド＋${idr(outsideDriver)}。`,
    },
    {
      id: "faq-jp-guide-4",
      question: "公認ガイドとは何ですか？",
      answer:
        "バリ州規則2016年第5号に基づくKTPPガイドIDを持つプラームウィサタ（公認ガイド）です。集合時にカードの提示を求めてください。2025年の外国人向け行動規範でも、観光名所での公認ガイド同行が義務のひとつとして示されています。",
    },
    {
      id: "faq-jp-guide-5",
      question: "英語の公認ガイドページとの違いは？",
      answer: `このページは日本語検索・日本語案内向けの専用ページです。料金・商品は同じ日本語ガイド（ガイドのみ ${idr(jp)}／ウブド車付き ${idr(ubudTotal)}）。全言語の比較は /tours/licensed-tour-guide-bali を参照してください。`,
    },
  ],
  reviews: [],
}
