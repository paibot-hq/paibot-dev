---
title: "agyを別のエージェントから呼んでいいのか:禁止だと思ってやめ、規約が変わって戻すまで"
description: "Antigravity の CLI(agy)を、Claude Code やスクリプトから呼んで、問題を書かせたり画像を作らせたりしていた。11月、個人プランの規約に触れるおそれがあると知って全部やめた。12月に規約の第6条が書き換わり、サブエージェントとして呼ぶことがはっきり許された。何が許され、何が今も禁止で、どこに線を引いたかの記録。"
category: "ai"
tags: ["Antigravity","agy","Claude Code","規約","AIエージェント"]
minutes: 8
type: "判断の記録"
level: "AIのCLIを、別のエージェントやスクリプトから呼んでいる人向け"
takeaway: "今の Antigravity の規約は、改造していない agy をヘッドレス(agy -p)で動かすこと、別のハーネスからツールやサブエージェントとして呼ぶこと、ACP で別の画面に包むことを、はっきり許しています。禁止なのは、agy を素のモデルの代理にすること、agy の認証情報を他のツールで使うこと、権利を人のあいだで共有することです。"
order: 24
sources:
  - { title: "Google Antigravity — Additional Terms", url: "https://antigravity.google/terms" }
  - { title: "Google Antigravity — Plans", url: "https://antigravity.google/docs/plans?app=cli" }
  - { title: "InfoWorld — Google limits Antigravity bans to the coding tool, spells out banned agent setups(2026-12-02)", url: "https://infoworld.com/article/4255695/google-limits-antigravity-bans-to-the-coding-tool-spells-out-banned-agent-setups.html" }
---

## 先に結果

[paibot.app](https://paibot.app/) の数学の問題集では、AI に問題や解説を書かせ、別の AI に検算とレビューをさせています。書き手の1つに、Google の Antigravity の CLI(`agy`)を使っていました。Claude Code やスクリプトから `agy -p` で呼び、結果を受け取る形です。

<figure class="diagram"><svg viewBox="0 0 400 356" role="img" aria-labelledby="at-t"><title id="at-t">agyの呼び出しをやめて、戻すまで</title><defs><filter id="at-sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000" flood-opacity=".10"/></filter><linearGradient id="at-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.09"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient><marker id="at-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" class="d-arrowhead"/></marker></defs><g class="k-w"><rect x="24" y="8" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="34" r="14" class="d-badge"/></g><g class="k-w"><g transform="translate(39,25) scale(.75)" class="d-ico"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></g></g><text x="70" y="32" class="d-ntitle">11/13 自動で呼ぶのをやめる</text><text x="70" y="47" class="d-nsub">旧第6条が禁止と読め、止まると被害が大きい</text><path d="M200 62 V78" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1.5s" repeatCount="indefinite" path="M200 62 V78"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1.5s" repeatCount="indefinite"/></circle><g class="k-n"><rect x="24" y="80" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="106" r="14" class="d-badge"/></g><g class="k-n"><g transform="translate(39,97) scale(.75)" class="d-ico"><path d="M4 12h11M11 8l4 4-4 4M19 5v14"/></g></g><text x="70" y="104" class="d-ntitle">書き手は Claude Code、レビューは Codex</text><text x="70" y="119" class="d-nsub">その日のうちにスクリプトを替える</text><path d="M200 134 V150" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0s" repeatCount="indefinite" path="M200 134 V150"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0s" repeatCount="indefinite"/></circle><g class="k-n"><rect x="24" y="152" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="178" r="14" class="d-badge"/></g><g class="k-n"><g transform="translate(39,169) scale(.75)" class="d-ico"><path d="M4 5h16v11H9l-5 4z"/></g></g><text x="70" y="176" class="d-ntitle">11/28 アカウント停止の投稿が広まる</text><text x="70" y="191" class="d-nsub">Google は「Antigravity が原因ではない」と説明</text><path d="M200 206 V222" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0.5s" repeatCount="indefinite" path="M200 206 V222"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0.5s" repeatCount="indefinite"/></circle><g class="k-ok"><rect x="24" y="224" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="250" r="14" class="d-badge"/></g><g class="k-ok"><g transform="translate(39,241) scale(.75)" class="d-ico"><path d="M7 3h7l4 4v14H7zM14 3v4h4M9.5 12h6M9.5 16h6"/></g></g><text x="70" y="248" class="d-ntitle">12月はじめ 第6条が書き換わる</text><text x="70" y="263" class="d-nsub">サブエージェント・ヘッドレス・ACP を許可</text><path d="M200 278 V294" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1s" repeatCount="indefinite" path="M200 278 V294"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1s" repeatCount="indefinite"/></circle><g class="k-ok"><rect x="24" y="296" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="322" r="14" class="d-badge"/></g><g class="k-ok"><g transform="translate(39,313) scale(.75)" class="d-ico"><path d="M5 12.5l4.5 4.5L19 7"/></g></g><text x="70" y="320" class="d-ntitle">12/8 自分たちの決まりも緩める</text><text x="70" y="335" class="d-nsub">1つの仕事を渡す形なら呼んでよい</text></svg><figcaption>図1 規約に触れるおそれに気づいた日に止め、別のモデルに替えた。規約が書き換わり、サブエージェントとして呼ぶことがはっきり許されてから、決まりを緩めた。</figcaption></figure>

2026年11月13日、これを全部やめました。Antigravity の個人プランの追加規約(第6条)が、ほかのプログラムから agy を動かすことを禁じていると読め、違反すると Google アカウントまで止まるおそれがあったからです。書き手は Claude Code に、レビューは Codex に替えました。

12月はじめ、その第6条が書き換わりました。今の規約は、改造していない agy を**別のハーネスからツールやサブエージェントとして呼ぶ**ことを、はっきり許しています。違反したときに止まるのも Antigravity だけになりました。そこで12月8日、自分たちの決まりも緩めました。

| | 11月まで(旧第6条) | 12月から(新第6条) |
| --- | --- | --- |
| 別のエージェントから `agy -p` で呼ぶ | 禁止と読めた | 許可(サブエージェントとして) |
| ACP で別の画面に包む | 書かれていない | 許可 |
| agy の OAuth トークンを他のツールで使う | 禁止 | 禁止 |
| agy を素のモデルの代理にする | 書かれていない | 禁止 |
| 違反したとき | Antigravity や Gemini CLI のアカウントの停止・解約 | Antigravity だけ停止。Google アカウントには影響なし。異議申し立てができる |

## agyをどう使っていたか

使い方は2つでした。

- **問題と解説を書かせる**:数学の単元ごとに、スクリプトが `agy -p "<依頼>"` を呼び、書いた問題を受け取る。答えは SymPy で検算し、Codex が答えを見ずに解き直してレビューする
- **記事の見出し画像を作らせる**:Claude Code から agy に頼み、agy の画像生成のサブエージェントに描かせる

画像のほうは、`-p` だと画像生成が終わる前に agy が終わってしまうので、入力と出力を stream-json にして、終わるまで待っていました。

```bash 画像を頼んでいた呼び方
jq -cn --arg t "$PROMPT" '{event:"user",message:{content:$t}}' \
  | agy --input-format stream-json --output-format stream-json --mode accept-edits --print ""
```

どちらも、agy に1つの仕事を渡して、結果を受け取るだけです。agy の中身を書き換えたり、agy のログインを別のツールで使ったりはしていません。

## 11月:やめた理由

11月13日、「agy をエージェント経由で呼ぶのは、だめらしい」と気づきました。

当時の第6条は、Google のもの以外のソフトやツールを通して Antigravity を使うことを禁じていると読めました。違反は「Antigravity や Gemini CLI のアカウント」の停止・解約の理由になる、という書き方です。フォーラムには、`agy -p` を別のエージェントから包んで使っていたら、アカウントが止まったという報告もありました。

自分たちの使い方は、まさに「別のエージェントから包んで使う」でした。止まったときに失うものが大きく、規約の読み方を確かめる手段もありません。そこで、その日のうちに替えました。

- 数学の問題・手順・要点・説明文の書き手:agy → Claude Code(`claude -p`、ツールなし)
- 解説のレビュー:agy → Codex(`codex exec`)
- 見出し画像:agy → Codex の画像生成(`codex exec --sandbox read-only`)

Codex にはもともと答えを見ずに解き直すレビューを任せていたので、書き手とレビュー役が同じモデルにならないことだけ気をつけました。

## 12月:規約が変わった

11月28日、ある開発者が「Antigravity を使っていたら Google アカウントが止まった」と投稿し、広まりました。Google は翌日、その停止は Antigravity や Gemini の使い方が原因ではない、と説明しています。それでも、その数日後に第6条が書き換わりました。報道(InfoWorld、12月2日)は、11月28日時点の旧規約と比べて、変わった点をまとめています。

今の第6条は、3つの禁止と、許される使い方の一覧でできています。

- **禁止**:Antigravity が発行した権利や認証情報(OAuth トークンなど)を、公式の実行環境の外で、他のソフトやツールで直接使うこと
- **禁止**:Antigravity の実行環境を改造したり迂回したりすること。また、Antigravity のハーネスを、外部のエージェントのループや推論の裏側で動く「素のモデルの代理」にすること
- **禁止**:個人の権利を、複数の人で共有・融通・転売すること
- **許可**:改造していないハーネスを、用意された口で動かすこと。例として、ACP(Agent Client Protocol)で別の画面に包む、**別のハーネスからツールやサブエージェントとして呼ぶ**、CLI をヘッドレスで使う、カスタムエージェント・MCP サーバー・スキル・フックなどで広げる、が挙がっている

違反したときは「Antigravity へのアクセスが止まり、再開のための異議申し立てができる。より広い Google アカウントには影響しない」とあります。

自分たちの使い方(`agy -p` で1つの仕事を頼み、結果を受け取る)は、「別のハーネスからサブエージェントとして呼ぶ」と「CLI をヘッドレスで使う」に当たります。

## どこに線を引いたか

規約は「サブエージェントとして呼ぶ」を許し、「素のモデルの代理にする」を禁じています。ただ、その境目の定義はありません。そこで、自分たちは次のように決めました。

<figure class="diagram"><svg viewBox="0 0 400 412" role="img" aria-labelledby="al-t"><title id="al-t">サブエージェントとして呼ぶ・代理にする</title><defs><filter id="al-sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000" flood-opacity=".10"/></filter><linearGradient id="al-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.09"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient><marker id="al-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" class="d-arrowhead"/></marker></defs><g class="k-ok"><rect x="40" y="8" width="140" height="22" rx="11" class="d-pill"/></g><text x="110" y="23" class="d-tagtext" text-anchor="middle">許可</text><g class="k-d"><rect x="220" y="8" width="140" height="22" rx="11" class="d-pill"/></g><text x="290" y="23" class="d-tagtext" text-anchor="middle">禁止</text><g class="k-n"><rect x="30" y="40" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="110" cy="61" r="13" class="d-badge"/></g><g class="k-n"><g transform="translate(101,52) scale(.75)" class="d-ico"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></g></g><text x="110" y="88" class="d-ntitle" text-anchor="middle">別のエージェント</text><text x="110" y="102" class="d-nsub" text-anchor="middle">Claude Code など</text><g class="k-n"><rect x="210" y="40" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="290" cy="61" r="13" class="d-badge"/></g><g class="k-n"><g transform="translate(281,52) scale(.75)" class="d-ico"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></g></g><text x="290" y="88" class="d-ntitle" text-anchor="middle">別のループ</text><text x="290" y="102" class="d-nsub" text-anchor="middle">自作のエージェント</text><path d="M110 112 V150" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1.5s" repeatCount="indefinite" path="M110 112 V150"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1.5s" repeatCount="indefinite"/></circle><text x="118" y="135" class="d-nsub">仕事を1つ</text><path d="M290 112 V150" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0s" repeatCount="indefinite" path="M290 112 V150"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0s" repeatCount="indefinite"/></circle><text x="298" y="135" class="d-nsub">毎回の推論</text><g class="k-ok"><rect x="30" y="152" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="110" cy="173" r="13" class="d-badge"/></g><g class="k-ok"><g transform="translate(101,164) scale(.75)" class="d-ico"><path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></g></g><text x="110" y="200" class="d-ntitle" text-anchor="middle">agy</text><text x="110" y="214" class="d-nsub" text-anchor="middle">自分で考えて終える</text><g class="k-d"><rect x="210" y="152" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="290" cy="173" r="13" class="d-badge"/></g><g class="k-d"><g transform="translate(281,164) scale(.75)" class="d-ico"><path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></g></g><text x="290" y="200" class="d-ntitle" text-anchor="middle">agy</text><text x="290" y="214" class="d-nsub" text-anchor="middle">中継するだけ</text><path d="M110 224 V262" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0.5s" repeatCount="indefinite" path="M110 224 V262"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0.5s" repeatCount="indefinite"/></circle><text x="118" y="247" class="d-nsub">結果</text><path d="M290 224 V262" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1s" repeatCount="indefinite" path="M290 224 V262"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1s" repeatCount="indefinite"/></circle><text x="298" y="247" class="d-nsub">1回分の出力</text><g class="k-ok"><rect x="30" y="264" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="110" cy="285" r="13" class="d-badge"/></g><g class="k-ok"><g transform="translate(101,276) scale(.75)" class="d-ico"><path d="M5 12.5l4.5 4.5L19 7"/></g></g><text x="110" y="312" class="d-ntitle" text-anchor="middle">結果を受け取る</text><text x="110" y="326" class="d-nsub" text-anchor="middle">問題・レビュー・画像</text><g class="k-d"><rect x="210" y="264" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="290" cy="285" r="13" class="d-badge"/></g><g class="k-d"><g transform="translate(281,276) scale(.75)" class="d-ico"><path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></g></g><text x="290" y="312" class="d-ntitle" text-anchor="middle">ループに戻す</text><text x="290" y="326" class="d-nsub" text-anchor="middle">素のモデルの代理</text><g class="k-d"><rect x="24" y="352" width="352" height="50" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="48" cy="377" r="14" class="d-badge"/></g><g class="k-d"><g transform="translate(39,368) scale(.75)" class="d-ico"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></g></g><text x="70" y="375" class="d-ntitle">OAuthトークンを抜いて使う</text><text x="70" y="390" class="d-nsub">他のツールや自作スクリプトから直接</text></svg><figcaption>図2 改造していない agy に1つの仕事を渡し、終えた結果を受け取るのは許可。別のループの毎回の推論を agy に流す「代理」と、agy の認証情報を他で使うのは禁止。</figcaption></figure>

- **してよい**:改造していない agy に、1つの仕事(問題を書く、レビューする、画像を作る)を渡し、agy が自分で考えて終えた結果を受け取る
- **しない**:別のエージェントのループが、毎回の推論を agy に投げる。agy を、OpenAI 互換の API のように「モデルの入口」として使う
- **しない**:agy のログインで得た OAuth トークンを読み出して、他のツールや自作のスクリプトから API を直接叩く
- **しない**:1つの契約を、複数の人で使い回す

迷ったら、「agy が agy として仕事をしているか、ただの推論の窓口になっているか」で考えます。後者なら、Gemini の API キー(従量課金)を使います。

11月に Claude Code と Codex に替えたスクリプトは、そのまま使っています。戻す理由が「規約で許されたから」だけなら、急ぐ必要はないからです。

## 気をつけること

- **規約は変わる**。今回は禁止から許可に変わりましたが、逆もありえます。規約のページには改定日が書かれていないので、大きく使う前には、本文を読み直す
- **異議申し立ては1回だけ**、と Google の担当者がフォーラムで書いています(報道による)。同じ違反を繰り返すと、止まったままになる
- **エージェントがしたことの責任は、使う人にある**(第4条)。サブエージェントとして呼ぶのが許されても、agy が何をしたかは、呼んだ側が見る
- **やり取りは、Google の製品の改善に使われる**(第5条)。テレメトリーを切っても、サービスの提供には使われる。秘密の鍵や、出してはいけないコードを、自動で流し込まない

## 学んだこと

- AI の CLI を自動で呼ぶ前に、その個人プランの規約で「ほかのプログラムからの利用」を確かめる。API(従量課金)と個人プランでは、決まりが違う
- 規約に触れるおそれに気づいたら、まず止める。替えの手段(別のモデル、API キー)を用意しておくと、止めるのが早い
- 規約が緩んでも、境目が曖昧なところは、自分たちで線を引いて書いておく
