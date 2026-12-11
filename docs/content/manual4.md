# その他のカスタマイズ（ZMK Studio / GitHubビルド）

通常のキーマップ変更・トラックボール設定・LEDインジケータ配色の調整は、ビルド不要で使える **[Tentalice Keymap Editor（TKE）](?page=tke)** のご利用を推奨しています。

本ページでは、TKE 以外のツールを併用したい場合や、タップダンス定義・ファームウェア設定（`tentalice.conf`）など**ソースコードレベルのカスタマイズ**を行いたい場合の手順を説明します。

---

## 1. ZMK Studio を併用する場合
V2ファームウェアも ZMK Studio プロトコル（`CONFIG_ZMK_STUDIO=y` / `CONFIG_ZMK_STUDIO_LOCKING=n`）を有効にしているため、公式の [ZMK Studio](https://zmk.studio/)（Webアプリ／ネイティブアプリ）からも接続できます。  
Bluetooth経由でキーマップだけを簡易編集したい場合などに利用できます。

> ⚠️ **【重要】V2ファームウェアで ZMK Studio を開く際の注意点**
> V2では、トラックボール各種設定・LEDインジケータ配色・追加マウスジェスチャーを **`Layer 6`・`Layer 7`（内部設定レイヤー）** の `&tentalice_setting` バインディング等に保存しています。
> ZMK Studio 上ではこれらの Layer 6・Layer 7 が表示されますが、直接編集・削除しないでください。トラックボール設定やLED配色を変更したい場合は、必ず [Tentalice Keymap Editor（TKE）](?page=tke) を使用してください。

接続手順の詳細は [V1 ZMK Studio](?page=v1-manual3) の接続手順と同様です（Webアプリは USB接続＋`&out OUT_USB` が必要、ネイティブアプリは Bluetooth / USB 両対応）。

---

## 2. GitHub 連携・独自ファームウェアビルド
以下のような TKE からは変更できない詳細設定をカスタマイズしたい場合は、[zmk-config-tentalice](https://github.com/Cerbekos/zmk-config-tentalice) リポジトリをフォークして GitHub Actions でファームウェアをビルドします。

- タップダンス（`td_CS` / `td_DC` / `td_CME`）の判定時間や割り当て変更
- 充電・Bluetooth・バッテリーLEDの挙動カスタマイズ（`src/tentalice_led.*`, `src/behavior_*_led.c`）
- デバウンス時間・スリープ時間・Bluetooth設定などの変更（`boards/shields/tentalice/tentalice.conf`）
- 工場出荷時のデフォルトキーマップ自体の変更

### 2-1. リポジトリをフォークしてビルドを有効化する
> ⚠️ GitHub のアカウントが必要です。アカウント登録手順は本書の対象外です。
1. [zmk-config-tentalice](https://github.com/Cerbekos/zmk-config-tentalice) へアクセスします
2. 右上の `Fork` をクリックし、`Create fork` で自分のアカウントへフォークします
3. フォークしたリポジトリの **Actions** タブを開き、`I understand my workflows, go ahead and enable them` をクリックします

### 2-2. ファイルを編集してビルドする
1. フォークしたリポジトリ内の `config/tentalice.keymap` や `boards/shields/tentalice/tentalice.conf` 等を編集してコミットします
   - GUI でキーマップを編集したい場合は、[ZMK Keymap Editor](https://nickcoutsos.github.io/keymap-editor) と連携して編集することも可能です（※ZMK Keymap Editor 上でも `layer_6`・`layer_7` は編集しないでください）
2. コミットすると自動的に **GitHub Actions** が実行されます。数分待ち、完了（✓）になることを確認します
   ![alt text](../images/manual-img4.png)

### 2-3. ファームウェアをダウンロードする
1. 完了したワークフローを開き、下部の **Artifacts** から `firmware` をダウンロードします
   ![alt text](../images/manual-img5.png)
   ![alt text](../images/manual-img6.png)
2. ダウンロードした `firmware.zip` を解凍します
   - 中に `tentalice-xiao_ble__zmk-zmk.uf2` が含まれています

### 2-4. ファームウェアを Tentalice へ書き込む
> ℹ️ `&bootloader` キーを使用すると、ケースを開けて XIAO BLE のリセットボタンを2度押しせずにブートモードへ入れます。
1. `Tentalice` を PC と USB ケーブルで接続します
2. `Tentalice` で `&bootloader` キーを押下します（デフォルトキーマップでは Layer 5 にあります）
   ![alt text](../images/manual-img7.png)
3. PC にマウントされた `XIAO-SENSE` ドライブへ `tentalice-xiao_ble__zmk-zmk.uf2` をコピーします
4. 自動的に再起動され、新しいファームウェアが反映されます

> ℹ️ ZMK Studio / TKE で本体に保存された設定が残っている場合、書き込んだ新しいデフォルトキーマップより本体保存設定が優先されることがあります。
> 新しいデフォルト設定を反映したい場合は、TKE の **「初期設定に戻す」→「キーボードに保存」** を実行してください。
