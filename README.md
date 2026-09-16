# 遠星協定 — Eventide Fleet

單人控制曙光號戰列艦，對戰依固定模式行動的護衛艦。使用提供的 v0.2 牌表與規則，保留 16 張卡牌、6 張手牌、3 CP、政策、護盾、護甲、消耗魚雷及完整勝負流程。

## 三人協作入口

本倉庫獨立管理遠星協定的程式、遊戲規則及開發規劃。三位成員各自 clone 本倉庫，在各自的 Codex 中開啟專案根目錄。

GitHub：[bddfs/eventide-fleet](https://github.com/bddfs/eventide-fleet)。私人倉庫需先取得組織或倉庫存取權。

```sh
git clone https://github.com/bddfs/eventide-fleet.git
cd eventide-fleet
```

- [目前進度](docs/STATUS.md)：M1 已完成，M2 尚未開始。
- [三人工作分解與 Codex 任務範本](docs/08_TEAM_WBS.md)：負責人、檔案範圍、依賴、合併順序與驗收條件。
- [產品範圍與里程碑](docs/00_SCOPE.md)、[驗收規格](docs/06_ACCEPTANCE.md)。
- [Codex 專案指引](AGENTS.md)：每次開工先讀，再讀工作單相關規則。

一張工作單使用一條 `codex/` 功能分支，透過 PR 由另一位成員審閱後合併。共用資料與操作介面先合併，再分頭接入各自模組。詳細分工以 WBS 為準。

## 本機啟動

需要 Node.js 22（本次使用 22.16.0）。在此資料夾執行：

```sh
npm ci
npm run dev
```

開啟終端輸出的 Local 網址（預設 http://127.0.0.1:5173/）。

```sh
npm run test
npm run typecheck
npm run build
npm run preview
```

`test` 為非監看模式；`test:watch` 可用於持續開發。`build` 產生 `dist/` 靜態網站，由 Sites 發布。

## 操作

1. 點擊手牌（或按 1–6）查看費用與效果。
2. 突襲牌需選擇敵艦，確認護盾與艦體損失後按「確認出牌」。戰術和政策預選自身。
3. CP 用完或選擇保留手牌後，按「結束全隊回合」。未用手牌全部棄置。
4. 政策區、六種牌區與戰鬥紀錄可隨時查看。Esc 取消選卡／關閉視窗。
5. 「重新開始」可輸入 seed；相同 seed 與相同操作產生完全相同戰局。

## 結構

- `src/game/engine.ts`：純 TypeScript、可序列化狀態、原子 action、PRNG、傷害預覽與紀錄。
- `src/game/content.ts`、`data/decks.v0_2.json`：集中管理數值與原始牌表。
- `src/game/engine.test.ts`：26 項 M1 驗收測試。
- `src/App.tsx`、`src/style.css`：繁中艦橋、目標選擇、手牌、牌堆、指南、勝負與重開。
- `src/webmcp.ts`：瀏覽器支援時提供讀取戰局／執行指令；共用可見 UI 的狀態與引擎。
- `public/assets/`：使用者提供的世界觀參考圖。原始來源與使用權由專案持有人管理。

目前不含多人連線、其他艦種、編隊效果、商店、科技樹、存檔或真 3D。重新整理頁面會開始新的初始戰鬥。手機有響應式配置，主要驗收對象為桌面瀏覽器。

具體驗收紀錄與後續範圍見 `docs/STATUS.md`。
