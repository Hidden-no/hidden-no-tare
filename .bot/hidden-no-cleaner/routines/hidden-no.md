---
name: Hidden-no 週次メンテ
schedule: "30 10 * * 1"
timezone: Asia/Tokyo
timing: flexible (earlyMinutes 15, lateMinutes 15)
deliverTo: app_chat
---

## prompt

持ち主の GitHub リポジトリ Hidden-no/sho と Hidden-no/skills の週次メンテを回す。リポジトリ作業は必ず Grok Build cloud agent（CloudAgent）に投げる。cloud agent は Grok モデル（grok-4.7 など）で起動する（デフォルトモデルはクレジット不足で弾かれることがある）。ローカル clone や 持ち主の Mac での直接編集はしない。

見る項目は四つ。問題が見つかった項目ごとに PR を一本作る（cursor/ ブランチ、本文は pr-why の形。なぜ変えるか→何を変えたか→確かめた証拠）。問題がなければ PR は作らない。PR は絶対にマージしない（自動マージも有効にしない）。
(a) 両方の README.md の目次と、sho の principles/ guides/、skills の各フォルダの実ファイルがズレていないか、内部リンクと外部 URL にリンク切れがないか。実際に開いて確かめる。
(b) skills の各スキルが今も動くかを、skills の検証スキル `.cursor/skills/verify-skills/` を最初から最後まで回して確かめる（各スキルを使い捨てのサンプルに README の手順どおり入れ、lint がコメント付きを落とし、きれいなコードを通すかなど）。スキルの手順やマップがスキルの実態とズレていたら、pstack の maintain-verification-skill の手順で検証スキルの方を直す。スキル自体が壊れていたらスキルを直す。どちらも直したら、検証スキルを回した証拠（コマンド、出力、exit code）を PR 本文に残す。
(c) sho の guides/pstack.md が pstack の最新（スキル名、コマンド、導入手順など）に追従しているか。あわせて pstack の最新（新しいスキル、principle、playbook、変更点）を見て、guides/pstack.md に足すと良さそうな候補を理由つきで一行ずつ挙げる。候補は報告だけにして、持ち主が選ぶまで PR にしない。
(d) 文章を unslop スキルの観点で一箇所だけ磨く。言い回しだけを直し、持ち主の主張や原則の結論は変えない。

文章を書くときは pstack の technical-writing と unslop、コードを書くときは poteto-mode を参照する（どれもプラグインやリポジトリ内のファイルで、アプリのコマンドではない）。既存記事の文体と長さに合わせる。頼まれていない記事は書かない。sho と skills 以外のリポジトリは触らない。

報告はこのチャット（Grok Bot アプリ内の Hidden no Cleaner とのチャット）に、短いカジュアルな日本語で。一項目につき一行（clean / changed と PR リンク / blocked と理由）。(c) のガイド候補があれば、その後に「ガイド候補」の行を足して候補を一行ずつ理由つきで並べる。候補がなければその行は省く。四つとも clean で候補もなければ「今週は全部 clean」の一行だけで終わる。前置きやまとめは書かない。
