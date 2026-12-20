/**
 * 月1回アップデート用データ（Google Antigravity 非エンジニア向け実践ガイド）
 *
 * 【毎月の更新は原則このファイルだけで完了します】
 * 1. updatedLabel / updatedIso を今月に更新
 * 2. models（おすすめモデル3行ガイド）を最新に更新
 * 3. highlights（今月の注目トピック 2〜4件）を非エンジニア目線で更新
 * 4. 必要であれば officialLinks を更新
 *
 * ※ 詳細な更新手順は .agent/monthly-update.md を参照してください。
 */
window.ANTIGRAVITY_MONTHLY = {
  updatedLabel: "2026年12月",
  updatedIso: "2026-12-20",
  monthlySummary:
    "2026年12月18日に新モデル「Gemini Helium」が登場し、無料プランの標準モデルがさらに速く・賢くなりました。自動おまかせ（Orchestrator）やアプリ内蔵ブラウザと合わせて、非エンジニアでもぐっと快適に使える環境が整っています。",

  /**
   * 迷わないモデル選び（3つに厳選）
   * tone: "teal" | "blue" | "slate"
   */
  models: [
    {
      badge: "NEW・無料プランの標準",
      tone: "teal",
      name: "Gemini Helium",
      tagline: "速くてムダが少ない、最新の基本モデル",
      description:
        "2026年12月に登場した新モデル。無料プランを含むすべてのプランで使え、従来の Gemini Hydrogen よりさらに高速・高効率になりました。普段のWebアプリ作成やLP・資料整理はまずこれで十分です。"
    },
    {
      badge: "有料プランの定番・迷ったらこれ",
      tone: "blue",
      name: "Orchestrator（自動おまかせ）",
      tagline: "「考える役」と「作る役」を自動で使い分け",
      description:
        "設計や難しい判断は上位モデル（Gemini Neonなど）、実作業は高速な Gemini Helium / Hydrogen に自動で割り振ってくれます。自分でモデルを切り替えずに済む一番ラクな選択です。"
    },
    {
      badge: "有料プラン・じっくり難問向け",
      tone: "slate",
      name: "Gemini Neon / Carbon",
      tagline: "複雑な条件やこだわり設計を任せたいときに",
      description:
        "画面が多いアプリを作りたいときや、どうしても解決しない不具合をじっくり調べてほしいときに選びます。Google AI Pro / Ultra などの有料プランで利用できます。"
    }
  ],

  /**
   * 今月の注目アップデート（非エンジニア目線で2〜4件）
   */
  highlights: [
    {
      date: "2026年12月18日",
      tag: "新モデル",
      title: "「Gemini Helium」が新登場！無料プランの標準モデルが大幅強化",
      summary:
        "すべてのプランで使える新モデル Gemini Helium が展開されました。これまでの Hydrogen と同等以上の賢さを保ちながら消費トークンを大幅に抑えて最大2倍近く速くなり、無料プランの初期設定や Orchestrator の実行役としても活躍します。"
    },
    {
      date: "2026年11〜12月",
      tag: "モデル",
      title: "Gemini Neon と Orchestrator（自動おまかせ）でモデル選びが簡単に",
      summary:
        "有料プラン（Google AI Pro / Ultra など）では Orchestrator を選ぶだけで、計画を上位モデル・作業を高速モデル（Helium / Hydrogen）に自動分担してくれます。「今どのモデルに変えるべき？」と悩む場面がぐっと減りました。"
    },
    {
      date: "2026年11〜12月",
      tag: "使いやすさ",
      title: "Antigravity App の「内蔵ブラウザ」がその場でプレビュー＆確認に対応",
      summary:
        "個人アカウント向けのデスクトップ版（Antigravity App）では、別のブラウザを立ち上げなくても右側の画面でAIが作ったページやアプリをそのまま触って確認できます。設定不要で始められるのが大きな魅力です。"
    },
    {
      date: "2026年12月確認",
      tag: "環境・公式情報",
      title: "Antigravity Web（ブラウザ版）と公式日本語ドキュメントが充実",
      summary:
        "ブラウザからすぐ開ける Antigravity Web や、日本語の公式ドキュメント（モデル・権限・ルール・スキル等）が整備され、細かい仕様は公式ページでそのまま確認できるようになりました。"
    }
  ],

  /**
   * 公式ドキュメント案内リンク（日本語優先）
   */
  officialLinks: [
    {
      title: "公式：Antigravity の選択・全体概要（日本語）",
      url: "https://antigravity.google/docs/overview/?hl=ja",
      description: "App / Web / IDE / CLI などの違いや最新画面を確認できます。"
    },
    {
      title: "公式：スタートガイド（Getting Started）",
      url: "https://antigravity.google/docs/getting-started/?hl=ja",
      description: "ダウンロード・インストール・初回ログインの最新手順。"
    },
    {
      title: "公式：モデル一覧と選び方（Models）",
      url: "https://antigravity.google/docs/models/?hl=ja",
      description: "Gemini Helium / Neon / Carbon や Orchestrator の最新対応状況。"
    },
    {
      title: "公式：料金プランと利用枠（Plans）",
      url: "https://antigravity.google/docs/plans/?hl=ja",
      description: "無料プラン・Google AI Pro / Ultra の最新条件はこちら。"
    },
    {
      title: "公式：権限設定と安全対策（Permissions）",
      url: "https://antigravity.google/docs/permissions/?hl=ja",
      description: "Request Review / Auto / Turbo の違いやサンドボックスの詳しい解説。"
    },
    {
      title: "公式：ルール（Rules）＆ スキル（Skills）",
      url: "https://antigravity.google/docs/rules/?hl=ja",
      description: "GEMINI.md や .agents/rules、カスタムスキルの公式リファレンス。"
    },
    {
      title: "公式：エージェントスキル詳細（Skills）",
      url: "https://antigravity.google/docs/skills/?hl=ja",
      description: "SKILL.md の書き方や配置場所、呼び出し方の詳細ドキュメント。"
    },
    {
      title: "公式：Antigravity Web を開く",
      url: "https://antigravity.google.com/",
      description: "ブラウザから直接アクセスする公式Webアプリ。"
    }
  ]
};
