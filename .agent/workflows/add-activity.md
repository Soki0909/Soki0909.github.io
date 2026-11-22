---
description: 作品・活動を一覧に追加する
---

# 新規活動追加

手順とキーの定義は `ARCHITECTURE.md` の「データの書き方」と `GEMINI.md` の「8. データ管理規則」に従う。

1. 公式発表・リポジトリの README で、正式名称・結果・日付・担当範囲を確かめる
2. `src/data/entries.json` に追加する（`EntrySummary`）
3. 詳細ページが必要なら `src/data/details/{id}.json` を作る（`DetailData`）。`myRole` と `othersRole` を分ける
4. 受賞・発表は `src/data/awards.json` に追加する
5. `npm run format` → `npm run lint` → `npm run build`
