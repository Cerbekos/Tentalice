# 日本語配列対応

## 1. 概要
日本で使用するPCのOSの設定は日本語配列キーボードに対応していますが、これはキーボードから送信されるキーコードをOS側で日本語配列のコードと理解し対応する文字に変換しているため[^1]です。例えば、日本語配列の **"**（ダブルクォーテーション）は **0x1F** ですが、英語配列の **0x1F** は **@**（アットマーク）です。

多くのキーマップ変更ツールは英語配列を前提に作成されているため、ダブルクォーテーションを入力したい場合はアットマーク（`&kp AT`）を設定する必要があります。  
そこで **Tentalice** では、英語配列のコードを日本語配列の記号名で分かりやすく扱えるようにマクロ化しています。

```dts tentalice.keymap
        jp_dquote: jp_dquote {
            compatible = "zmk,behavior-macro";
            #binding-cells = <0>;
            label = "JP_DQUOTE";
            bindings = <&kp AT>;
        };
```

### Tentalice Keymap Editor（TKE）での設定方法
V2ファームウェアでは、[Tentalice Keymap Editor（TKE）](?page=tke) の **「キー候補」→ 分類プルダウンで「Tentaliceキー候補」** を選ぶと、日本語配列用の記号（`JP_` マクロ）を一覧からそのまま選んでキーへ割り当てられます。

> 📷 **画像準備中（TKEでの日本語配列マクロ選択）**: TKE の「Tentaliceキー候補」から日本語マクロを選択しているスクリーンショットを準備後、ここへ差し替えてください。
<!-- TODO: TKE の「Tentaliceキー候補」から JP_ マクロを選ぶスクリーンショットを挿入 -->

:::details ZMK Keymap Editor / ZMK Studio で選択する場合
キーマップ変更ツールの `Behavior` 一覧から `JP_`（または `jp_`）で始まるマクロを選択します。

~ |             |             |
~ | :---:       | :---:       |
~ | [~g1]       | [~g2]       |
:::warp g1
![zmkkeymapeditor2](../images/zmkkeymapeditor2_20260419.jpg)

ZMK Keymap Editor
:::

:::warp g2
![zmkkeymapeditor3](../images/zmkkeymapeditor3_20260419.jpg)

ZMK Keymap Editor
:::
:::

## 2. 一覧
Tentalice でマクロ化している日本語配列の一覧[^2]は以下の通りです。

| マクロ名 | ラベル | バインディング | 出力 |
| :--- | :--- | :--- | :---: |
| `jp_dquote` | `JP_DQUOTE` | `&kp AT` | `"` |
| `jp_amp` | `JP_AMP` | `&kp CARET` | `&` |
| `jp_quote` | `JP_QUOTE` | `&kp AMPERSAND` | `'` |
| `jp_equal` | `JP_EQUAL` | `&kp UNDER` | `=` |
| `jp_caret` | `JP_CARET` | `&kp EQUAL` | `^` |
| `jp_yen` | `JP_YEN` | `&kp 0x89` | `\`（￥） |
| `jp_plus` | `JP_PLUS` | `&kp COLON` | `+` |
| `jp_tilde` | `JP_TILDE` | `&kp PLUS` | `~` |
| `jp_pipe` | `JP_PIPE` | `&kp LS(0x89)` | `\|` |
| `jp_at` | `JP_AT` | `&kp LEFT_BRACKET` | `@` |
| `jp_colon` | `JP_COLON` | `&kp SINGLE_QUOTE` | `:` |
| `jp_aster` | `JP_ASTER` | `&kp DOUBLE_QUOTES` | `*` |
| `jp_baqt` | `JP_BAQT` | `&kp LEFT_BRACE` | `` ` `` |
| `jp_under` | `JP_UNDER` | `&kp LS(0x87)` | `_` |
| `jp_lbrkt` | `JP_LBRACKET` | `&kp RIGHT_BRACKET` | `[` |
| `jp_rbrkt` | `JP_RBRACKET` | `&kp BACKSLASH` | `]` |
| `jp_lpar` | `JP_LPAREN` | `&kp ASTERISK` | `(` |
| `jp_rpar` | `JP_RPAREN` | `&kp LEFT_PARENTHESIS` | `)` |
| `jp_lbrace` | `JP_LBRACE` | `&kp RIGHT_BRACE` | `{` |
| `jp_rbrace` | `JP_RBRACE` | `&kp PIPE` | `}` |
| `jp_kana` | `JP_KANA` | `&kp LANGUAGE_1` | かな |
| `jp_eisu` | `JP_EISU` | `&kp LANGUAGE_2` | 英数 |
| `jp_hanzen` | `JP_HANZEN` | `&kp GRAVE` | 半角/全角 |

[^1]:**日本語配列**などは、[キー配列について（株式会社アーキサイト）](https://archisite.co.jp/pick-up/key-layout/) がイラスト付きで解説してありわかりやすいです。
[^2]:**日本語配列の一覧**作成は、[【ZMK】OS設定を日本語キーボードのまま使う](https://note.com/kloir_z/n/n314e739f03a1) を参考にさせていただきました。
