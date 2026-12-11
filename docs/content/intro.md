# Tentalice

> ℹ️ このドキュメントは **V2 ファームウェア** に対応しています。
> 旧バージョン（V1）をお使いの方は [V1 概要・機能](?page=v1-intro) または [V1からのアップデート](?page=upgrade-v2) をご覧ください。

**Tentalice**はAlice配列とトラックボールが特徴のキーボードです。

![20260411_084534](../images/20260411_084534.jpg)

## 1. 特徴
- Alice配列[^1]
- 約8度のテンティング
- 34mmトラックボール
- ZMK firmware[^2]による無線接続（BLE / USB切替対応）
- 専用Webツール **Tentalice Keymap Editor（TKE）**[^3] に対応
  - ビルド不要で、ブラウザからキーマップ・トラックボール各種設定・LEDインジケータ配色をリアルタイム変更＆保存可能
- 独自統合トラックボール制御（角度補正・ポインター加速・スクロールスナップ・最大12個のマウスジェスチャー・個別キー選択対応オートマウスレイヤー）
- 多機能LEDインジケータ（ネイティブ制御レイヤー／モッド表示・充電状態表示・Bluetooth操作フィードバック・バッテリー残量確認）
- 日本語配列に対応したキーマップ変更が可能

[^1]:**Alice配列**は、中央が逆ハの字（左右にわずかに傾いた）になったコンパクトなキーボードレイアウトで、分割スペースバーを持つ点が特徴です。エルゴノミクス寄りの設計で、標準的なフルサイズ配列からの移行が比較的容易です。
[^2]:**ZMK firmware**はZephyrベースのモダンなオープンソースキーボードファームウェアで、ワイヤレス優先設計・幅広いアーキテクチャ対応・MITライセンスが特徴です。
[^3]:**Tentalice Keymap Editor（TKE）**は、ZMK Studio プロトコルを利用してブラウザ（Chrome / Edge）からUSB経由で Tentalice のキーマップ・トラックボール設定・LEDインジケータ配色をリアルタイムに変更・保存できる専用Webツールです。

## 2. デザイン
### 2-1. コンセプト
分割キーボードの形状と中央のトラックボールを一つに融合させた入力デバイスです。
左右に広がるキー列が肩を自然に開き、指の可動域に沿って緩やかにカーブを描くことで、無理なく疲れにくい入力体験となるように設計されています。

中央に配置されたトラックボールは指が行き交う動線の中心点。従来必要だったマウスへの移動を省略し、文字入力とポインタ操作がひとつの連続した動作としてつながります。

打鍵とカーソル移動の境界をなくし、思考の流れを止めないことを目的とした構造です。

![20260411_084534](../images/compressed_20260411_084529.jpg)

### 2-2. キーレイアウト
Alice配列をベースに放射状に傾斜をつけた独自レイアウトで、わずかに外側のキーにアクセスしやすくなっています。中央の手前にはトラックボール用のスペースがあります。
![keylayout](../images/keylayout.png)

### 2-3. PCB
左右とメイン基板、マウスセンサのブレイクアウトボードの4つで構成しています。
左右とメイン基板は小型のフレキシブルケーブル（FFC）で接続し、マウスセンサは90度傾けて取り付けるためL字ピンヘッダを採用しました。

![pcb](../images/pcb_20260419094231.jpg)

マウスセンサーのブレイクアウトボードは[siderakb氏のpmw3610-pcb](https://github.com/siderakb/pmw3610-pcb)をベースにしつつ、テンティングしたケースに収まるよう小型化しました。

~ |             |             |
~ | :---:       | :---:       |
~ | [~g1]       | [~g2]       |
:::warp g1
![pcb](../images/pcb5_20260419094231.jpg =313x)
siderakb氏 pmw3610-pcb
:::

:::warp g2
![pcb](../images/pcb4_20260419094231.jpg =300x)
小型化したpmw3610-pcb
:::

メイン基板、左右基板、pmw3610-pcbを合体させてPCBA。

![pcb](../images/compressed_20260412_120320.jpg)
![pcb](../images/compressed_20260412_120334.jpg)

:::details 心の声
> もし何かの間違いでv2を制作するかもしれない未来の私に向けて。
> フレキシブルケーブルの端子のNetの並びは逆の方が良い。
> そしてコネクタの位置は左右の基板の逆側にすることで無理のない取り付けになる。
:::

### 2-4. ケース
Alice配列とトラックボールが美しく調和するよう中央に向けてテンティングした立体的なフォルムにしました。
トラックボールの曲線に合わせたフィレット中心の試作もしましたが、メカニカルなイメージが個人的には好みだったので面取り加工で仕立てました。
![case](../images/Tentalice-case-v7%20v412-4.jpg)
![case](../images/Tentalice-case-v7%20v412-5.jpg)
![case](../images/Tentalice-case-v7%20v412-6.jpg)
![case](../images/Tentalice-case-v7%20v412-7.jpg)
![case](../images/Tentalice-case-v7%20v412-8.jpg)
![case](../images/Tentalice-case-v7%20v412-9.jpg)

3Dプリントによる実物。
![case](../images/compressed_20260425_103516.jpg)
![case](../images/compressed_20260425_103530.jpg)

背面には**Tentalice**のロゴがあります。
![case](../images/compressed_20260425_103614.jpg)

## 3. 機能（V2ハイライト）
V2ファームウェアでは、トラックボール関連機能をTentalice独自モジュールへ統合し、専用ツールからのリアルタイム設定変更とLEDインジケータ機能の強化を行いました。

| 機能 | 概要 | 詳細ページ |
| :--- | :--- | :--- |
| **基本機能・キーマップ** | 6レイヤー構成のデフォルトキーマップ、タップダンス、トラックボール各種機能（クリック・スクロール・ジェスチャー・AML・加速） | [基本機能・キーマップ](?page=manual1) |
| **Tentalice Keymap Editor（TKE）** | ビルド不要でキーマップ・トラックボール各種設定（角度・加速・スクロール・ジェスチャー・AML）・LEDインジケータ配色をブラウザから即時変更・保存 | [Tentalice Keymap Editor](?page=tke) / [ツールを開く](https://cerbekos.github.io/Tentalice/ke/TKE.html) |
| **LEDインジケータ** | レイヤー／モッド自動点灯（TKEで配色・明るさ変更可）に加え、充電状態表示・Bluetooth操作フィードバック・バッテリー残量確認に対応 | [LEDインジケータ](?page=led) |
| **日本語配列対応** | OS側が日本語配列のままでも迷わず設定できる専用マクロ群を標準搭載 | [日本語配列対応](?page=manual2) |
| **その他のカスタマイズ** | ZMK Studio の併用や、GitHub Actions を用いた独自ビルド手順 | [その他のカスタマイズ](?page=manual4) |

<!-- TODO: V2のTKE全体画面やLEDインジケータのハイライト画像を必要に応じてここに追加 -->

:::details V1ファームウェアからの主な変更点
- 外部4モジュール依存を廃止し、Tentalice独自モジュールへ統合
- 専用Webエディタ **Tentalice Keymap Editor（TKE）** により、キーマップだけでなくトラックボール設定（角度・加速・スクロール・最大12個のジェスチャー・個別キー選択対応オートマウスレイヤー）と**LEDインジケータの配色・明るさ**を**再ビルド不要**で変更可能に
- レイヤー／モッドLEDインジケータをマクロ方式からファームウェアのネイティブ制御へ刷新し、標準の `&lt` / `&mt` キーで自動点灯（オートマウス起動時も自動点灯）
- 充電インジケータ・Bluetooth操作点滅フィードバック・バッテリー残量表示のLED機能を追加
- デフォルトキーマップをブラッシュアップ（RGBエフェクト切替の Layer 3 移動、Layer 5 へのバッテリー残量キー追加・ブートローダー配置調整 等）

移行手順の詳細は [V1からのアップデート](?page=upgrade-v2) をご覧ください。
:::

## 4. 参考文献
本キーボードの制作およびV1・V2ファームウェアの開発にあたり、数多くの自作キーボードに関する記事・ドキュメント・拡張モジュールを参考にさせていただきました。先人の知見と情熱に深く感謝いたします。
- [ZMK firmware](https://zmk.dev/)
- [ZMK Studio](https://zmk.studio/)
- [ZMK Keymap Editor](https://nickcoutsos.github.io/keymap-editor/)
- [zmk-scroll-snap](https://github.com/kot149/zmk-scroll-snap)
- [zmk-mouse-gesture](https://github.com/kot149/zmk-mouse-gesture)
- [zmk-feature-sensor_rotation](https://github.com/hsgw/zmk-feature-sensor_rotation)
- [zmk-pointing-acceleration](https://github.com/oleksandrmaslov/zmk-pointing-acceleration)
- [ZMK + XIAO-nRF52840 を限界まで使った一体型キーボードを作るときのあれこれ](https://qiita.com/BParound30/items/e5d6a0797ef892684880)
- [ZMKのオートマウスレイヤーを極める](https://zenn.dev/kot149/articles/zmk-auto-mouse-layer)
- [ZMK Input Processorチートシート](https://zenn.dev/kot149/articles/zmk-input-processor-cheat-sheet)
- [【ZMK】OS設定を日本語キーボードのまま使う](https://note.com/kloir_z/n/n314e739f03a1)
