# 月1回メンテナンス手順（Antigravity 自身に更新を任せる用）

このリポジトリは「月に1回程度（新モデル登場や大きなアプリ更新時）」のペースで無理なく維持できるように設計されています。
普段の更新は原則として **`monthly-data.js` の1ファイルだけ** を更新すれば完了します。

---

## かんたん更新プロンプト（Antigravity にそのまま貼る）

月に1回、このリポジトリを Antigravity で開いて、次のメッセージをそのまま送ってください。

```text
今月分の定期メンテナンスをお願いします。
Google Antigravity の公式情報（https://antigravity.google/api/releases.json、https://antigravity.google/docs/models.md、https://antigravity.google/docs/plans.md、https://antigravity.google/docs/overview/?hl=ja など）を確認して、次のルールで monthly-data.js を最新化してください。

【ルール】
1. 対象読者は「プログラミング未経験・非エンジニア」です。専門用語はかみ砕いてください。
2. updatedLabel と updatedIso を今月に更新してください。
3. models は最大3つに絞ってください（無料プラン向け／迷ったらおまかせ／じっくり難問向け）。
4. highlights は非エンジニアに関係する大きな変化だけ2〜4件に絞ってください（細かいCLIフラグやSDK内部仕様は省く）。
5. officialLinks のURL切れがないか確認してください。
6. `monthly-data.js` を更新したら、`index.html` 内の `monthly-data.js?v=...` のバージョン番号を今月の日付（例：`?v=202701`）に更新し、`#monthlyModels` / `#monthlyHighlights` / `#officialLinksGrid` のフォールバックHTMLも同じ内容に揃えてください（ブラウザキャッシュ対策とSEO対策のため）。
7. `styles.css` や `app.js` は明確な変更が必要な場合以外は触らないでください。
8. 変更が終わったら、どこをどう変えたか3行で要約してください。
```

---

## 更新後のチェックリスト（3分）

- [ ] ブラウザで `index.html` を開き、ヒーロー・サイドバー・セクション6の「最終確認」年月が今月に変わっている
- [ ] モデル3枚カードと「今月の注目トピック」が崩れず表示されている（ライト・ダーク両方）
- [ ] 問題なければサーバーのサブディレクトリに `monthly-data.js` と `index.html` を上書きアップロード（＋GitHubへプッシュ）
