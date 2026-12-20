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
    "Gemini 4世代のモデルと自動おまかせ（Orchestrator）、アプリ内の内蔵ブラウザが揃い、非エンジニアでも『日本語で頼んで、その場で動きを見ながら直す』体験がぐっと身近になりました。",

  /**
   * 迷わないモデル選び（3つに厳選）
   * tone: "teal" | "blue" | "slate"
   */
  models: [
    {
      badge: "無料プランOK・普段使い",
      tone: "teal",
      name: "Gemini 4 Hydrogen",
      tagline: "速くて軽い、毎日の基本モデル",
      description:
        "無料プランを含むすべてのプランで使えます。簡単なWebアプリや紹介ページの作成、文章整理・CSV集計など、普段の作業はまずこれで十分です。"
    },
    {
      badge: "有料プランの定番・迷ったらこれ",
      tone: "blue",
      name: "Orchestrator（自動おまかせ）",
      tagline: "「考える役」と「作る役」を自動で使い分け",
      description:
        "設計や難しい判断は上位モデル（Gemini 4 Neonなど）、細かい作業は高速なGemini 4 Hydrogenに自動で割り振ってくれます。自分でモデルを切り替えずに済む一番ラクな選択です。"
    },
    {
      badge: "有料プラン・じっくり難問向け",
      tone: "slate",
      name: "Gemini 4 Neon / Carbon",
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
      date: "2026年11〜12月",
      tag: "モデル",
      title: "Gemini 4 Neon・Hydrogen と Orchestrator が本格展開",
      summary:
        "「どのモデルを選べばいいか分からない」という悩みが激減しました。有料プランなら Orchestrator を選んでおけば、賢さとスピードのバランスをAI側で自動調整してくれます。無料プランでも Gemini 4 Hydrogen が使えます。"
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
        "PCにインストールせずブラウザから使える Antigravity Web（クラウド実行は有料プラン向け・ローカル連携は広く対応）や、日本語の公式ドキュメントが整備され、細かい仕様は公式でそのまま確認できるようになりました。"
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
      description: "Gemini 4シリーズやOrchestratorの最新対応状況。"
    },
    {
      title: "公式：料金プランと利用枠（Plans）",
      url: "https://antigravity.google/docs/plans/?hl=ja",
      description: "無料プラン・Google AI Pro / Ultra の最新条件はこちら。"
    },
    {
      title: "公式：Antigravity Web を開く",
      url: "https://antigravity.google.com/",
      description: "ブラウザから直接アクセスする公式Webアプリ。"
    },
    {
      title: "公式ブログ（新機能・発表）",
      url: "https://antigravity.google/blog/?hl=ja",
      description: "新モデル登場や大きなアップデートの公式アナウンス。"
    }
  ]
};
