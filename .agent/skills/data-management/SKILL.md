---
name: data-management
description: 作品・活動データ（entries.json / details / awards.json / profile.json）の管理ガイド
---

# データ管理スキル

データはすべて `src/data/` にあり、型は `src/types/dataModels.ts` で定義している。

| ファイル                         | 内容                                                      |
| -------------------------------- | --------------------------------------------------------- |
| `entries.json`                   | 作品・活動の一覧と分野の定義（`EntrySummary`）            |
| `details/{id}.json`              | 詳細ページ（`DetailData`）。`entries.json` の `id` と同名 |
| `awards.json`                    | 受賞・発表・選出（`AwardItem`）                           |
| `profile.json`                   | プロフィール、学業、資格、技術、考え方                    |
| `gallery.json` / `writings.json` | Manim動画 / 執筆記事                                      |

## 書くときの決まり

- 本人の担当（`myRole`）と、ほかのメンバー・担当者の担当（`othersRole`）を分ける
- 受賞はチームの成果として書き、本人の単独の成果のように書かない
- 設定値・概数・本人の記憶による数値・時点のある数値は、`notes` に条件を書く
- 予定（大学院進学、開催前のイベント、未発表の結果）を実績として書かない
- 掲載しない情報（`ARCHITECTURE.md` の「掲載しない情報」）は追加しない
- 画像には `alt` を付ける。大きな写真は縮小版（WebP）を使う
