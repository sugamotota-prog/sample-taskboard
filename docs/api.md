# API

| メソッド | パス | 説明 |
|---|---|---|
| GET | /tasks | タスクの一覧 |
| POST | /tasks | タスクを作る（`title` は1〜100文字） |

## エラー

| コード | ステータス |
|---|---|
| INVALID_JSON | 400 |
| INVALID_TITLE | 400 |
