# 📥 Admin Night - 快速收集箱 (Quick Inbox)

> 此文件用於隨時記錄需要修正的 Bug 或新功能的想法。
> **原則：記錄要快，不要中斷目前的思路。**

---

## 🛠 目前待辦 (Planned)

### 🔴 P0 — 定位對齊後的必要項（2026-09-12 新增）

- [ ] [FEAT][P0] **錨點場機制**：少量固定時段的 session，確保從內容進來的新用戶不會撞進空房間。時間為可調參數，不寫死。(PRD §6.2)
- [ ] [FEAT][P0] **Relief Signal**：session 結束單擊「輕了／一樣／更重了」，可跳過、無後續追問，Guest 也要能用。串接 Relief Rate 指標。(PRD §6.6.1, §9.4)

### 🟡 P1

- [ ] [FEAT][P1] **成就 humor pool 擴寫**：目前僅 4 個成就 × 3 句 = 12 則，屬 demo 量級。每個成就最少 8 則替代句，並用 `UserAchievement.humorSnapshot` 做同月不重複。(voice-and-tone §5)
- [ ] [FEAT][P1] **Intent Wall 聚合輸出契約**：定義可安全對外發布的資料形狀，低於門檻的 count 需抑制或合併，free text 永不外流。(SHADOW_COMMUNITY_PRD §2 A.1)
- [ ] [FEAT][P1] **週進度條目標動態化**：移除寫死的 10,000 門檻，改為依活躍人口推導或降級為單場 session 範圍。(SHADOW_COMMUNITY_PRD §2 B.2)
- [ ] [FEAT][P1] **快閃場邀請流程**：在沒有帳號、檔案、社交圖譜的前提下把朋友拉進同一間房。唯一符合隱私立場的成長迴圈。(PRD §12)

- [ ] [FEAT][P1] **分層 presence**：`presence_visibility` 目前有 `public/anonymous/private` 但沒有定義語意。依 PRD §6.7 實作——僅作用於公開房，預設 `anonymous`；`private` 不計入人數。私人邀請房一律顯示暱稱並忽略此設定。
- [ ] [FEAT][P1] **私人快閃房暱稱**：房間層級暱稱，不跨房持久、不產生 profile、不外流至任何聚合或匯出。Guest 的暱稱來源待定（PRD §12）。

### 🟠 P1 — History §8.1 合規改寫（決策：改寫不移除）

> 判準見 PRD §8.1「四項測試」與 §11.1.1。反對的是壓力，不是回顧。

- [x] [UX/UI][P1] `four-week-activity-section.tsx` — 已改為二元呈現，移除 opacity 深淺與 tooltip 次數，標題改為 "Nights You Showed Up"
- [x] [UX/UI][P1] `rapid-triple-release-section.tsx` → `cleared-night-section.tsx` — 選取邏輯由「最快」改為「最近」，三任務門檻降為 >1，`durationMinutes` 自 contract 移除，全鏈重新命名
- [x] `focus-ledger-section.tsx` — 通過 §8.1 四項測試，維持原狀

### 🟢 P2

- [ ] [REFACTOR][P2] **Copy 收斂**：voice 相關文案散落 14 個檔案且無單一來源。依 `docs/design/voice-and-tone.md` §7 對照表收斂。
- [ ] [REFACTOR][P2] **`lib/ai/summary-generator.ts` 語氣修正**：內嵌的 tone spec 與 few-shot 範例違反第二人稱稱讚紅線（如 `"You have conquered the night, and also your taxes."`），改為引用 voice guide，fallback 字串同步檢查。
- [ ] [REFACTOR][P2] **`AchievementDef.rarity` 去強調**：`common → legendary` 階梯本身是收集機制，與反競爭性遊戲化立場衝突。成就保留為語氣載體，淡化稀有度視覺。(PRD §11.1)
- [ ] [FEAT][P2] Ritual Reminders web push 投遞（偏好設定於 MVP 捕捉，投遞緊接其後）。(PRD §8.3)

### 既有項目

- [ ] [FEAT] AI 任務澄清功能：為模糊任務建議 3 個具體的第一步 (Post-MVP)
- [ ] [FEAT] Admin Inbox：在非 Session 期間也能快速擷取任務的入口 (Post-MVP)
- [ ] [FEAT] 完成美學：完成步驟時的粒子效果 (Progress Particles) — 保留，屬完成美學非遊戲化
- [x] ~~[FEAT] 統計卡片：每週洞察報告 (Weekly Insight Cards)~~ — **2026-09-12 移除**：個人化的儀式一致性量化等同連續紀錄，違反 PRD §8.1。社群層級的月報 Deadpan Facts 卡片保留
- [ ] [UX] 不同主題模式下的微文案連動 (如：深色模式配冷幽默文案)
- [ ] [REFACTOR] 解決 `next dev` 在執行 E2E 測試時的 lock contention 問題
- [ ] [PERF] 確保大併發情況下 Session 加入的延遲低於 2 秒

- [x] [BUG] History 和 Community 頁面標題字型怪怪的
- [x] [BUG] History 頁面有一個"session footprint"的分隔線要處理
- [x] [BUG] 在沒有 sign-in 的情況下不應該看到 history 內容
- [x] Unify Guest Placeholder UI (History & Settings)
- [x] Implement high-fidelity mockup for AuthForm (Brown buttons, white bg, light blue inputs)
- [x] Apply unified Auth UI to /login and /register pages (no-scroll layout)
- [x] [UX/UI] Community 與 History 頁面改為非 Bento 的 Workbench 版型（主工作區 + 側欄）

---

## 📝 快速紀錄區 (New Issues)
<!-- 靈感或 Bug 發現時，直接在下方新增一行 - [ ] 即可 -->

- [ ] [RELEASE][Auth] 部署前驗證真實 Supabase Auth 流程：在 `NEXT_PUBLIC_MOCK_AUTH=false` 下確認 `register` 與 email/password `sign in` 可用，並檢查 Email Confirmation 行為符合專案設定。
- [ ] [UX/UI][Mobile][Session] `/sessions/[sessionId]` 手機版進行中頁面排版擠壓：`Modify Tasks` 與底部浮動導覽重疊、`Exit Session Early` 首屏可見性不足，需重整 safe-area 與按鈕區塊位置。
- [ ] [FEAT][Session][PiP] Session 進行中使用者切到其他 tab 時提供子畫面模式：Chromium 採 Document Picture-in-Picture（先手動啟用、可評估 Chrome 134+ 自動 PiP），Safari/Firefox 維持浮球與回到 Session 的 fallback。
- [ ] [UX/UI][A11y] Session 頁面小字與輔助色對比不足（含 muted / success 在淺色背景），需調整 token 以符合 WCAG 2.2。
- [ ] [UX/UI][A11y] 缺少 `prefers-reduced-motion` 動畫降噪策略（hourglass / particle / pulse 等），需提供 motion-reduce 版本。
- [ ] [UX/UI][Mobile] Session 行動端 `+5m` / `+10m` 操作按鈕尺寸與字級偏小，需提升可點擊性與可讀性。
- [ ] [UX/UI][Session] Active view 桌機版視覺重心偏上、卡片留白過多，需再調整資訊密度與版面比例。
- [ ] [UX/UI][Session][Mobile] Active view 第一張卡曾出現 timer 資訊被裁切，需持續做不同尺寸裝置驗證（含 667/740/812 高度）。
- [ ] [BUG][Presence][Session] 關閉分頁/瀏覽器後 `online` 與 `focused` 可能殘留；需處理 disconnect 與 fallback TTL（30 秒）以避免幽靈在線，且同時涵蓋 guest 與登入使用者（`focused` 需以進行中/暫停中的 session union 計算）。

---

## 💡 如何使用此文件？

1. **快速記錄**：當您在寫程式時發現 Bug 或有新點子，按下 `Cmd + P` (Mac) 搜尋 `BACKLOG.md`，在「快速紀錄區」新增一行描述，然後立即關閉分頁回到程式碼。
2. **標籤分類**：
   - `[BUG]`：需要修正的錯誤。
   - `[FEAT]`：想新增的功能。
   - `[UX/UI]`：介面調整或美化。
   - `[REFACTOR]`：程式碼優化。
3. **定期整理**：每週或每個 Sprint 結束後，將「快速紀錄區」的項目移至「目前待辦」並安排優先級。
4. **釘選文件**：建議在左側檔案瀏覽器或分頁欄將此文件 **右鍵 -> Pin (釘選)**，方便隨時切換。
