# Hidden no Tare

考えてきた原則や skill をまとめた読み物です。

## Principles

### 開発

- [人が見る前提を捨てる](principles/drop-the-review-assumption.md)
- [ハーネス原則](principles/harness.md)
  - [ADR を docs で管理しない](principles/harness/no-adr.md)
  - [bot に任せる。あなたはアーキテクト。](principles/you-are-the-architect.md)

### ビジネス

- [システムから入る](principles/start-from-a-system.md)

## Guides

- [pstack の導入](guides/pstack.md)

## Plugins

プロジェクトに埋め込んで使う部品。

- [コメントを禁止する](plugins/no-comments/README.md)  
  JavaScript・TypeScript・CSS・HTML のコメントを ESLint で落とし、回避策を言い訳のコメントで残せないようにする。
- [コメントを禁止する（Swift）](plugins/no-comments-swift/README.md)  
  Swift のコメントを、SwiftLint で同じように落とす。
- [PR の Why](plugins/pr-why/README.md)  
  以前の判断を変える PR を `git blame` で見つけ、変える理由を `## Why` に書かせる。
- [PR に画面を載せる](plugins/pr-media/README.md)  
  画面を変えた PR に、変更後の画像とカーソル付きの操作の動画を貼らせる。リポジトリに合わせた `pr-media` スキルを作り、手入れする。
- [コミットと PR の形](plugins/pr-format/README.md)  
  コミットの1行目、PR のタイトル、本文の見出しの形を、スクリプトで判定する。
