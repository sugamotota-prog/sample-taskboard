# sample-taskboard

タスクを登録・一覧・更新できる、小さなHTTP APIです。
ウェビナー「今よりチームでもっと上手くAIを使うには？」のハンズオンで、team-skills-builder を試すためのサンプルリポジトリとして用意しました。

実在のチームのコードではありません。チームの規約（CONTRIBUTING、lint、CI、PRテンプレート）と、それがどれくらい守られているかが git の履歴から読み取れるように作っています。

## 使い方

```bash
npm install
npm test
npm start   # http://localhost:3000/tasks
```

Node.js 22 以上で動きます。依存パッケージは開発用（eslint）だけです。

## API

[docs/api.md](docs/api.md) を参照してください。

## ハンズオンでの注意

- このリポジトリを自分のアカウントに clone して使ってください。元のリポジトリへの push や PR は不要です。
- 秘密情報や実在の個人情報は含みません。コミットの作者は架空の名前（dev-a〜dev-c）です。
