# pstack の導入

[pstack](https://github.com/cursor/plugins/tree/main/pstack) は、エージェントにエンジニアの手順を踏ませるスキル集。入口は `/poteto-mode` で、作業に合う手順を選び、ほかのスキルを必要なときに呼ぶ。0.15.51 時点。最終更新: 2026-12-17。

足すのは必要になってから（[ハーネス原則](../principles/harness.md) 1）。最初は `/setup-pstack` と `/create-verification-skill` だけでよい。

## 入れる

- Cursor: `/add-plugin pstack`
- Claude Code: `/plugin marketplace add cursor/plugins` のあと `/plugin install pstack@cursor-plugins`

Claude Code では名前の頭に `pstack:` が付く（`/pstack:poteto-mode`）。自動更新は切れているので、入れた版のまま固定される。上げるときは `claude plugin update pstack@cursor-plugins`。

## 最初に1回

| スキル | いつ | 効果 |
|---|---|---|
| `/setup-pstack` | 入れた直後に、ユーザー単位で1回 | 役割ごとのモデルと考える深さ（budget）が決まる。新しいチャットから効く |
| `/create-verification-skill` | プロジェクトごとに1回 | エージェントがアプリを自分で動かし、変更が動くかを確かめられる。`.cursor/skills/verify-<app>/` に作られる |
| `/create-formal-verification-skill` | 並行処理、リトライ、状態遷移、パーサーがあるとき | テストが届きにくい性質（「同じジョブが同時に2回動かない」など）を、決めた範囲の全部のケースで確かめられる |

## ふだん

| スキル | いつ | 効果 |
|---|---|---|
| `/poteto-mode` | 丁寧さが要る作業（バグ修正、機能、リファクタリング、調査）の頭に付ける | 作業に合う手順を選び、確かめるところまで進める。小さくて明らかな変更には付けない |
| `/poteto-help` | どのスキルを使えばいいか迷ったとき | 使うスキルと、送るプロンプトを返す。自分では作業を始めない |

プロンプトにスキルを並べない（「/architect してから /arena して」）。手順は `/poteto-mode` が決める。伝えるのはゴールと、終わったと言える条件。

## 定期的に、または必要になったら

| スキル | いつ | 効果 |
|---|---|---|
| `/maintain-verification-skill` | 毎日。前回からアプリに変更がなければ飛ばす | アプリが変わっても、検証スキルが古くならない |
| `/correct` | エージェントが同じ間違いを2回したとき | その間違いを、仕組み、型、lint、テストで起きないようにする。読むのはコミット、取り消し、レビューコメントで、Issue や会話は読まない |
| `/no-prose` | AGENTS.md やスキルの文章が増えてきたとき | 仕組みにできる文章は仕組みにし、効いていない文章は消す |
| `/reflect` | 何かを学んだ作業の直後 | その会話の教訓のうち、次に効くものだけが、スキルの改善案になる |

`/no-prose` は4つの手順に分かれる。重いのは3つ目の比較実験（9〜18回の実行）だけなので、ふだんは手順1と2で止め、比較実験はたまに回す。

## token を使いすぎない

pstack は、サブエージェントと複数モデルのレビューで丁寧さを買う。その分 token を使う。

- `/arena`、`/swarm`、`/interrogate` は、いくつものモデルやワーカーを並べる。頼んだときだけ使う
- `/poteto-mode` のサブエージェントは、起動のたびに長い指示を読み直す。毎回の入口にすると、1週間の上限をすぐに使い切る
- 足りなくなったら `/setup-pstack` をやり直し、budget を下げるか、コードを書く役割に安いモデルを選ぶ

## Grok Bot で使うなら

### [Dr Eggbot v2](https://x.ai/bot/marketplace/bots/dr-eggbot-v2)

- いつ: Grok Bot で pstack を使い始めるとき。Marketplace から自分の bot 一覧に加え、エンジニア役の bot を作ってもらう
- 効果: 作られた bot が、コードを書くときに pstack を使う。入れた直後に `/setup-pstack` も回す
- 定期の見張りが2つ付いてくる。平日の朝に bot の会話を読み、同じ指示の繰り返しから新しいスキルや routine を提案する。月曜の朝に routine の token の無駄を見て、直し方を報告する。どちらも、言うことがなければ黙っている
- 作った bot に `/create-verification-skill` を実行させ、`/maintain-verification-skill` を毎日回す routine も設定させる
- bot の指示に「どの作業でも `/poteto-mode` から始める」と書かない。上の理由で、上限をすぐに使い切る
