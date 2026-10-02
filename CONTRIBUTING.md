# Contributing

## コミットとPR

- コミットメッセージとPRタイトルは Conventional Commits に従う（`feat:`、`fix:`、`docs:`、`test:`、`refactor:`、`chore:`、`ci:`）。PRタイトルはCIで検査する。
- PRでは `package.json` の version を上げない。リリース時にメンテナーが上げる。
- PRはテンプレートの項目を埋める。

## コード

- コード整形は StandardJS に従う。`npm run lint` が通ること。
- すべての `.js` ファイルの先頭に `'use strict'` を書く。
- 依存パッケージ（dependencies）は追加しない。Node.js の標準モジュールだけで書く。

## テスト

- テストは `node:test` と `node:assert/strict` で書く。外部のテストフレームワークは使わない。
- `lib/` を変更したら、同じPRで `test/` も更新する。
- カバレッジは行・分岐・関数とも100%を保つ（CIの `npm run test:coverage` で検査）。

## エラーコード

- エラーコードは `lib/errors.js` にだけ追加する。
- 追加したら `test/errors.test.js` の `expectedErrors` を更新し、`docs/api.md` のエラー一覧にも書く。
