# はじめての Google Antigravity 実践ガイド

> **非エンジニアでも30分で「最初の1個」を作れる、実践フロー重視の日本語ガイド（広告なし）**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub Stars](https://img.shields.io/github/stars/TsugawaTV/google-antigravity-guide?style=social)](https://github.com/TsugawaTV/google-antigravity-guide)

---

## このリポジトリの役割（v2 リニューアル方針）

公式ドキュメント（`antigravity.google/docs/?hl=ja`）に日本語が整備された現在、機能一覧や仕様リファレンスを個人で追い続けるのではなく、**「非エンジニアが最初の壁を越えて、自分でアプリやページを作る体験を得る」**ことに特化しています。

- **辞書ではなく、一本道の実践フロー**：専門用語や黒い画面を使わず、「日本語で頼む → 計画を見る → 画面で触る → 言葉で直す」の4ステップに集中。
- **ライトモード基本 ＋ ダークモード切替対応**：落ち着いた読みやすいデザイン、広告ゼロ、外部ビルド不要。
- **サブディレクトリにそのまま置ける静的構成**：HTML / CSS / JS のみ（すべて相対パス）。サーバーのサブディレクトリ（例：`https://tsugawa.tv/antigravity/`）へそのままアップロードでき、ローカルで `index.html` を直接開いても動作します。
- **月1回更新で無理なく維持**：新モデルや大きな変更は [`monthly-data.js`](monthly-data.js) の1ファイルだけに分離しています。

---

## ファイル構成

```text
.
├── index.html              # ガイド本編（変わりにくい実践フロー・レシピ・困ったときの返し言葉）
├── styles.css              # デザイン定義（ライトモード基本＋ダークモード対応）
├── app.js                  # 1分診断・進捗チェック・コピーボタン・検索・月次データ描画
├── monthly-data.js         # ★ 月1回更新するファイル（最新モデル早見表・今月の注目・公式リンク）
├── logo.png / ogp.jpg      # ロゴ・OGP画像
├── .htaccess               # サブディレクトリ公開時のセキュリティ設定
├── archive/
│   └── v1-manual.html      # 旧版アーカイブ（2026年9月時点のエンジニア向け詳細マニュアル）
└── .agent/
    └── monthly-update.md   # 月1回の更新を Antigravity 自身に手伝ってもらう手順書
```

---

## 公開・閲覧方法

### ローカルで確認する
リポジトリをクローン後、`index.html` をブラウザで開くだけで確認できます（ビルド不要）。

```bash
git clone https://github.com/TsugawaTV/google-antigravity-guide.git
cd google-antigravity-guide
```

### 自分のサイト（サブディレクトリ）へアップする
以下のファイル一式をそのままサブディレクトリ（例：`/antigravity/`）にアップロードしてください。

- `index.html`
- `styles.css`
- `app.js`
- `monthly-data.js`
- `logo.png` / `ogp.jpg`
- `.htaccess`
- `archive/v1-manual.html`（旧版リンクを維持したい場合）

※ `.htaccess` により `.git`・`.agent`・`.md` ファイルへの外部アクセスは自動的にブロックされます。

---

## 月1回のメンテナンス方法

AIの新モデル登場や大きなアップデートがあったときは、基本的に **`monthly-data.js` を1ファイル更新するだけ** です。
Antigravity 自身に公式情報を確認させて更新案を作る手順を [`.agent/monthly-update.md`](.agent/monthly-update.md) にまとめています。

---

## コミュニティへの貢献

「ここが非エンジニアには分かりにくかった」「こういうコピペレシピがあると助かる」といった Issue・PR を歓迎します。詳しくは [CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。

## ライセンス

[MIT License](LICENSE)
