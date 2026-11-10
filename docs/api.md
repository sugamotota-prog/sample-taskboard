# API

| メソッド | パス | 説明 |
|---|---|---|
| GET | /tasks | タスクの一覧 |
| POST | /tasks | タスクを作る（`title` は1〜100文字） |
| GET | /tasks/:id | タスクを1件取得 |
| PATCH | /tasks/:id | `title` と `done` を更新 |
| DELETE | /tasks/:id | タスクを削除 |

## エラー

| コード | ステータス |
|---|---|
| INVALID_JSON | 400 |
| INVALID_TITLE | 400 |
| TASK_NOT_FOUND | 404 |
| INVALID_TAGS | 400 |
| INVALID_LIMIT | 400 |
