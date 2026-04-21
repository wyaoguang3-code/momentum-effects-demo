# Momentum Effects — Scroll animation recipes

一個示範頁面，收六種 [Momentum](https://uninspired.app/momentum/) 風格的捲動特效，附完整註解。**可以複製任一段落到你自己的頁面**。

## Live demo

GitHub Pages: https://wyaoguang3-code.github.io/momentum-effects-demo/

## 內容

| # | 效果 | 核心技術 |
|---|---|---|
| 01 | **Stairs Overlap** — 階梯式疊入 | GSAP stagger + y offset |
| 02 | **Curved Four Row** — 四排沿曲線滑動 | `ScrollTrigger scrub` + per-row speed |
| 03 | **Clean Snap** — 吸附式切換 | 純 CSS `scroll-snap` — 無 JS |
| 04 | **Slide Right** — 右向滑入 | `toggleActions: play none none reverse` |
| 05 | **Zoom Drift** — 縮放漂移 | Sticky 容器 + scrubbed `scale` |
| 06 | **Reveal Overlap** — 遮罩揭示 | `clip-path` 隨 scroll 進度變化 |

## 技術棧

- **純 HTML + CSS + JS** — 沒有 build tool
- **[GSAP 3.12](https://greensock.com/gsap/)** — 動畫引擎，CDN 載入
- **[ScrollTrigger](https://greensock.com/scrolltrigger/)** — 綁滾動事件，CDN 載入
- **Inter** 字體（Google Fonts）

## 如何在你自己的頁面使用

### 最小整合（3 步）

1. 引入 GSAP + ScrollTrigger（放在 `</body>` 前）：

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
```

2. 從 [`effects.js`](effects.js) 複製你要的那一段（每個效果都有獨立註解的區塊）

3. 把對應的 HTML 結構 + CSS 初始狀態 (`opacity:0, transform:...`) 照抄

### 每個效果使用的關鍵概念

**ScrollTrigger 的三種觸發模式：**

```js
// 模式 A — 進入視窗時一次性播放（Slide Right、Stairs Overlap）
scrollTrigger: {
  trigger: el,
  start: 'top 80%',               // 元素頂部到視窗 80% 位置時開始
  toggleActions: 'play none none reverse',  // 進 play / 出 reverse
}

// 模式 B — 滾動綁定（Curved Four Row、Zoom Drift、Reveal Overlap）
scrollTrigger: {
  trigger: el,
  start: 'top bottom',
  end: 'bottom top',
  scrub: 1,                       // scrub 讓動畫進度 = 滾動進度
}

// 模式 C — Sticky 釘住（Zoom Drift 配 .zoom--sticky 容器）
// 在 CSS 用 position: sticky 即可，ScrollTrigger 配合 scrub 算進度
```

## 調整動畫特性

| 想改什麼 | 去哪裡 |
|---|---|
| 時長 | `effects.js` 每個 `duration` |
| 延遲階梯 | Stairs 的 `stagger: 0.08`（秒） |
| 滾動速度 | Curved 的 `data-speed` 屬性（HTML） |
| Easing 曲線 | `ease: 'power2.out'` 改成 `power1/2/3/4.in/out/inOut`、`expo.out`、`back.out(1.7)`... [GSAP ease visualizer](https://greensock.com/ease-visualizer/) |
| 觸發位置 | `start: 'top 80%'` 改第二個值（越小越晚觸發） |
| 反向行為 | `toggleActions` 4 段字串：`onEnter onLeave onEnterBack onLeaveBack` |

## 學習進階方向

學會這 6 種後可以往這些方向：

1. **Lenis 順滑捲動** — 把原生 scroll 改用 Lenis wraps，動畫回彈更細膩
2. **Horizontal scroll sections** — 用 `pin: true` + `scrub` 做水平滾動段
3. **Text splitting** — 配 [SplitText](https://greensock.com/splittext/) 或 [splitting.js](https://splitting.js.org/) 做字元逐個入場
4. **Pin + parallax** — 結合 sticky + 多層 y transform，做電影感
5. **3D tilt / magnetic cursor** — 加 hover 互動，[Vanilla-tilt.js](https://micku7zu.github.io/vanilla-tilt.js/)

## 檔案結構

```
.
├── index.html        # 六個 section 的 HTML 結構
├── style.css         # 極簡 Momentum 風 + 每個 section 的初始狀態
├── effects.js        # GSAP + ScrollTrigger 邏輯（重注解）
└── README.md
```

## 無障礙考量

`style.css` 尾端已加 `prefers-reduced-motion` 支援 — 使用者若在系統關閉「動畫」，所有 scrolly 效果會靜態顯示終態，不會影響可讀性。

## License

MIT — 隨便拿去用。
