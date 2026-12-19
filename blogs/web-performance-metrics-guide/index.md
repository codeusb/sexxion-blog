---
title: "前端性能指标：FCP、LCP、CLS、TBT、TTFB、FPS 实测指南"
date: "2026-12-19"
tags: "performance"
---

## 前言

前端性能指标是衡量页面加载、响应与稳定性的量化标尺。本文梳理最常用的六个指标：TTFB、FCP、LCP、CLS、TBT、FPS，讲清各自的含义、阈值与计算方式，并演示如何用 Chrome 控制台（DevTools）一步步测出来。

六个指标在加载时间轴上的位置：

```
请求发出
  │
  ├─ TTFB   首字节到达（DNS + TCP + TLS + 服务端）
  │
  ├─ FCP    首次画出内容（白屏结束）
  │
  ├─ LCP    首屏最大元素绘制完成（主要内容就绪）
  │
  ├─ TBT    FCP 之后主线程被长任务阻塞的累计时长
  │
  └─ 全程：CLS 视觉是否跳动    FPS 每帧是否流畅
```

## 指标总览

| 指标 | 衡量什么 | 良好 | 需改进 | 差 | 数据来源 |
|---|---|---|---|---|---|
| TTFB | 首字节时间，服务器响应速度 | ≤0.8s | 0.8–1.8s | >1.8s | Lighthouse / Performance |
| FCP | 首次内容绘制，白屏结束 | ≤1.8s | 1.8–3.0s | >3.0s | Lighthouse / Performance |
| LCP | 最大内容绘制，首屏主要内容就绪 | ≤2.5s | 2.5–4.0s | >4.0s | Lighthouse / Performance / 真实用户 |
| CLS | 累积布局偏移，视觉稳定性 | ≤0.1 | 0.1–0.25 | >0.25 | Lighthouse / Performance / 真实用户 |
| TBT | 总阻塞时间，FCP 后长任务超出 50ms 的部分累加 | ≤200ms | 200–600ms | >600ms | 仅 Lighthouse |
| FPS | 每秒帧数，60Hz 每帧预算 16.7ms | ≥60 | 30–60 | <30 | 仅 Performance |

三点补充：

- TBT 是 INP（交互响应）在实验室里的代理指标，并非 INP 本身；真实用户口径看 INP
- TTI 已废弃，Lighthouse 10 起不再评分
- Lighthouse 性能分数权重：FCP 10% + SI 10% + LCP 25% + TBT 30% + CLS 25%；桌面与移动端打分曲线不同，分数不能跨端比较

## 逐个指标

### TTFB 首字节时间

从发起请求到收到响应第一个字节的时间，包含 DNS 查询、TCP 连接、TLS 握手、服务端处理、重定向。

- 阈值：≤800ms 良好，800–1800ms 需改进，>1800ms 差
- 它是 LCP 四段拆解的第一段，TTFB 高则后面整体被拖慢
- 取数：Navigation Timing 的 `responseStart - requestStart`；Performance 面板 Network 轨道的 Waiting 即首字节
- 优化：CDN、HTML 缓存（强缓存 / s-maxage）、压缩服务端处理耗时、减少重定向、HTTP/2 或 HTTP/3

### FCP 首次内容绘制

页面第一次绘制文本、图片、SVG 或 canvas 的时刻，即白屏结束。

- 阈值：≤1.8s 良好，1.8–3.0s 需改进，>3.0s 差
- 常见拖慢原因：渲染阻塞的 CSS / JS（`<script>` 放头部且未加 defer / async）、阻塞渲染的字体、服务端响应慢
- 注意：FCP 只代表“开始有内容”，不代表“主要内容已就绪”

### LCP 最大内容绘制

视口内最大内容元素（图片、视频封面、CSS 背景图、块级文本）渲染完成的时刻，代表主要内容就绪，是六个指标中最值得关注的一个。

LCP 可拆成四段用于定位：

| 阶段 | 含义 | 优化方向 |
|---|---|---|
| 1. TTFB | 服务器返回首字节耗时 | CDN、缓存、服务端 |
| 2. 资源加载延迟 | 浏览器发现 LCP 资源的时机 | preload、`fetchpriority="high"`、避免 CSS 背景图 |
| 3. 资源加载时长 | 资源本身体积 | 压缩、WebP / AVIF、响应式 srcset |
| 4. 元素渲染延迟 | 资源到达到绘制之间 | 关键 CSS 内联、字体优化、避免长任务 |

- 阈值：≤2.5s 良好，2.5–4.0s 需改进，>4.0s 差
- 常见问题：首屏大图加了 `loading="lazy"`；大图用 CSS 背景图实现导致发现晚；首屏字体加载慢
- 定位 LCP 元素：Lighthouse 报告里点 LCP 数值会高亮；Performance 面板录完后看 Timings 的 LCP 标记与 Insights 的 LCP breakdown

### CLS 累积布局偏移

衡量页面元素在加载过程中意外移动的程度（图片加载后挤压文字、广告或弹窗插入顶部内容等）。

- 计算：单次偏移得分 = 影响面积比例 × 移动距离比例；按会话窗口累加（间隔 <1s 且窗口总长 ≤5s 的偏移归为一组，取最大组得分）
- 阈值：≤0.1 良好，0.1–0.25 需改进，>0.25 差
- 常见原因：图片 / 视频 / iframe 未写宽高；广告、推荐位、弹窗无占位插入；字体切换导致重排；用 top / left / width / height 做动画
- 修复：声明宽高或 `aspect-ratio`、预留占位、动画仅用 `transform` / `opacity`、字体加载策略配合 `size-adjust`
- 用户交互造成的偏移（500ms 内）不计入 CLS

### TBT 总阻塞时间

测量 FCP 之后到可交互之前，主线程被长任务（>50ms）阻塞的时长。每个长任务只累加超过 50ms 的部分，例如 120ms 的任务贡献 70ms。

- 阈值（实验室移动端）：≤200ms 良好，200–600ms 需改进，>600ms 差
- 与 INP 的关系：TBT 只覆盖加载阶段，INP 覆盖整个访问过程的真实交互；两者通常正相关，但 TBT 低不代表 INP 一定低
- 优化：拆长任务（超过 50ms 让出主线程，如 `scheduler.yield()` 或 `setTimeout` 分片）、路由级代码分割、第三方脚本延迟加载、重计算移至 Worker

### FPS 帧率

每秒渲染帧数。60Hz 屏幕每帧预算 16.7ms，120Hz 为 8.3ms，单帧超预算即为掉帧。

- 无官方阈值，业界惯例：60 流畅，30–60 一般，<30 明显卡顿
- 测量：Performance 面板勾选 Screenshots 后，Frames 轨道标出掉帧，左侧 Frames 视图可逐帧查看；代码侧用 `requestAnimationFrame` 采样帧间隔
- 常见原因：动画修改会触发重排的属性、长任务占用主线程、滚动时大量请求或计算、DOM 过大

## 测量方法

### Lighthouse 面板

1. 打开被测网址
2. 右键「检查」或按 F12 / ⌘+⌥+I 打开控制台
3. 顶部标签切到 **Lighthouse**（未显示则点 » 展开）
4. **Device 选 Desktop**（默认是 Mobile，需手动改），Mode 选 Navigation，Categories 至少勾选 Performance
5. 点击 Analyze page load
6. 看三处：Performance 分数；Metrics 卡片的 FCP / LCP / TBT / CLS / SI；TTFB 在下方审计项 Initial server response time 中
7. 重复 3~5 次取中位数（单次分数波动较大）

![控制台停靠底部，Lighthouse 标签选中，Device 为 Desktop、Mode 为 Navigation](01-devtools-lighthouse.png)

![Lighthouse 报告（本次单次实跑 98 分）](02-devtools-report.png)

> 注：两张截图是在本机 Chrome 无痕窗口里跑的 1 次（98 分），无扩展、无缓存；下面「实测案例」的表格是在干净无头的 Chrome 里每站连续跑 5 次取的中位数（本站 98 分）。单次结果仍会波动，日常手测请按第 7 步重复 3~5 次取中位数。

### Performance 面板

Lighthouse 给出问题清单，Performance 面板用于定位具体原因。

1. 顶部标签切到 Performance → 录制（⌘E）→ 刷新页面 → 停止
2. Timings 看 FCP / LCP 时刻；Network 看哪个请求拖住了 LCP，请求的 Waiting 即 TTFB；Main 找红色长任务（>50ms）
3. Insights 看 LCP breakdown（TTFB → 资源加载延迟 → 资源加载时长 → 元素渲染延迟）与 Layout shifts（造成偏移的元素）
4. 测交互：录一段点击操作，Interactions 轨道展开可看 Input delay / Processing / Presentation delay 三段耗时
5. 看掉帧：Frames 轨道与左侧 Frames 视图（先勾选 Screenshots）
6. 复现低端设备：Performance 设置里 CPU 选 4x / 6x slowdown，Network 选 Slow 4G

### FPS 采样

```js
let last = performance.now()
let frames = []
requestAnimationFrame(function tick(now) {
  frames.push(now - last)
  last = now
  requestAnimationFrame(tick)
})
// 平均 FPS = 帧数 / 总时长；帧间隔 > 25ms（16.7ms 的 1.5 倍）记一次掉帧
```

### 真实用户数据

- **PageSpeed Insights**：输入网址，上半部分为 CrUX 最近 28 天的 p75 数据（移动 / 桌面分开），下半部分为 Lighthouse 实验室结果
- **Search Console → Core Web Vitals**：按 URL 组查看哪个指标未达标
- **自建上报**：使用官方 `web-vitals` 库，`onTTFB / onFCP / onLCP / onCLS / onINP`

## 三个桌面站点的实测案例

测试条件：Chrome 158 + Lighthouse 13.9.1，无头模式、干净配置（无扩展），Desktop 预设（1350×940 视口、40ms RTT / 10Mbps、CPU 1x），Navigation 模式，每站 5 次取中位数；FPS 以 Chrome 1440×900 视口、不降速，rAF 采样单次。

| 指标 | sexxion-blog | gitfeed | showtime-covers |
|---|---|---|---|
| Performance 分数 | 98 | 99 | 97 |
| TTFB | 0.22s | 0.38s | 0.25s |
| FCP | 0.93s | 0.53s | 0.51s |
| LCP | 0.93s | 0.65s | 1.17s |
| CLS | 0 | 0.006 | 0.056 |
| TBT | 0ms | 0ms | 0ms |
| FPS | 53.1 | 52.4 | 58.2 |

- 三站桌面端全部指标达到“良好”
- **sexxion-blog**：LCP 与 FCP 相等，因为 LCP 元素为文本；报告中的优化项为 Render-blocking requests（预估省 430ms）、Network dependency tree、Use efficient cache lifetimes（省 127KiB）
- **gitfeed**：FCP / LCP 最快，CLS 0.006 存在轻微偏移
- **showtime-covers**：LCP 1.17s 为三站最高，CLS 0.056 偏大，但仍在良好范围
- **FPS**：三站 52~58，掉帧率 0.3%~1.7%，掉帧集中在加载与滚动瞬间（最大单帧 217~450ms）

## 常见误区

- **Desktop / Mobile 选错**：默认是 Mobile，两种预设的数字不可比
- **单次结果当结论**：本轮实测中本站曾出现 LCP 4.07s 的冷启动异常值，应至少跑 3~5 次取中位数
- **测试环境不干净**：带扩展的浏览器会注入 content script、发额外请求、占用主线程；缓存、Service Worker、IndexedDB 残留（Lighthouse 会提示 There may be stored data affecting loading performance）以及大量打开的标签页都会拉低分数。要得到干净成绩，使用全新 Chrome 配置或临时禁用全部扩展；只做横向对比时保持同一环境即可
- **把 Lighthouse 分数当排名依据**：Google 排名依据是 CrUX 中真实用户的 LCP / INP / CLS
- **把模拟当真机**：手机模拟并非真机；FPS 随机器差异大，只在同机对比

## 参考

- [web.dev Core Web Vitals](https://web.dev/articles/vitals)
- [TTFB](https://web.dev/articles/ttfb) / [FCP](https://web.dev/articles/fcp) / [LCP](https://web.dev/articles/lcp) / [CLS](https://web.dev/articles/cls) / [TBT](https://web.dev/articles/tbt)
- [web-vitals 官方库](https://github.com/GoogleChrome/web-vitals)
