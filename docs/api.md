# API

| メソッド | パス | 説明 |
|---|---|---|
| GET | /tasks | タスクの一覧 |
| POST | /tasks | タスクを作る（`title` は1〜100文字） |
| GET | /tasks/:id | タスクを1件取得 |
| PATCH | /tasks/:id | `title` と `done` を更新 |
| DELETE | /tasks/:id | タスクを削除 |

## 一覧の絞り込み

- `done=true|false`：完了状態で絞り込む
- `tag=<名前>`：タグで絞り込む
- `limit=<1〜100>`：件数の上限（既定は20）

## エラー

| コード | ステータス |
|---|---|
| INVALID_JSON | 400 |
| INVALID_TITLE | 400 |
| TASK_NOT_FOUND | 404 |
| INVALID_TAGS | 400 |
| INVALID_LIMIT | 400 |
