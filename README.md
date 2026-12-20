# 怪奇碎晶（Weird Shards）本地全量镜像 + 简体中文汉化

原站：`https://chriskingwebdev.gitlab.io/shard-game/`（GitLab Pages 静态站点）

**在线版（GitHub Pages）：<https://linlei0102.github.io/shard-game/>**  
残局存档导入页：<https://linlei0102.github.io/shard-game/save/> ｜ GitHub 仓库：<https://github.com/LinLei0102/shard-game>（`main` 为完整项目，`gh-pages` 为发布站点）

已完成：

- **全量提取**：5 个页面、22 个 JS/CSS、二维码图片，共 27 个线上文件（约 1.10 MB）镜像到 `backup/original/shard-game/`；`prototype.html` 线上本身 404，已记录在 `backup/mirror-manifest.json`。
- **离线依赖本地化**：`Science Gothic` / `Space Mono` 字体（21 个 woff2 + CSS）、`three.module.js`、`cannon-es.js` 放入 `vendor/`，页面不再请求 Google Fonts / unpkg / jsdelivr。
- **简体中文汉化**：采用**运行时覆盖层（路线 O）**，不改任何原始 JS 逻辑；`zh-site/shard-game/` 可直接运行，默认中文，可在游戏内切回 English（可逆还原）。
- **验收**：48 项自动断言全部通过；25 个界面状态扫描残留英文 0 条；无页面异常、无控制台错误、无外部请求。详见 [`docs/验收报告.md`](docs/验收报告.md)。

## 快速开始

在项目根目录执行：

```bash
python -m http.server 8124 --bind 127.0.0.1 --directory zh-site
```

然后打开：<http://127.0.0.1:8124/shard-game/>

> 必须通过本地 HTTP 服务访问（游戏使用 ES Module 与绝对路径 `/shard-game/...`，直接双击 HTML 无法运行）。端口被占用时换成其他端口即可。

导入残局测试存档（满货币 + 全升级 + 已有通关记录）：<http://127.0.0.1:8124/save/>，点击「导入存档并进入模拟器」。

## 在线部署（GitHub Pages）

- 仓库：<https://github.com/LinLei0102/shard-game>
- 线上地址：<https://linlei0102.github.io/shard-game/>（`gh-pages` 分支根目录发布，配置了 `.nojekyll`）
- 发布结构：`gh-pages` 根目录 = `zh-site/shard-game/` 的全部内容，另含 `save/` 目录（残局存档导入页）。
- 仓库名取 `shard-game`，使 Pages 子路径 `/shard-game/` 与站点内原有的绝对路径（如 `/shard-game/assets/...`、`/shard-game/simulator/`）完全一致，因此发布时**不需要改写任何 JS/HTML 逻辑**。
- 重新发布（需已登录 GitHub，支持 HTTPS 或 SSH）：

```bash
bash tools/deploy-pages.sh
# 可选：指定远程仓库
# bash tools/deploy-pages.sh https://github.com/<user>/shard-game.git
```

脚本会在 `.deploy-gh-pages/` 组装发布内容并强制推送到 `gh-pages` 分支；推送后 GitHub Pages 通常 1 分钟内自动构建完成。

## 切换语言

默认中文。入口**只放在游戏设置面板内**：

> 模拟器页面 → 底部「数据」（`Ðata`）→ 滚动到底部找到「界面语言 / Language」→ 点击「简体中文」或「English」。
>
> 本地 localhost 下该行位于原版 Dev 用的「设置」区块之后；线上版（非 localhost）原版会隐藏 `Settings / Currency / Debug` 区块，覆盖层会把语言行自动放到数据弹窗内容底部，仍是同一个游戏弹窗内。

- 选择写入 `localStorage["shard_ui_language"]`，首页、模拟器、两个沙盒、组件库全部跟随。
- 切回 English 会逐节点还原英文原文，不刷新页面、不丢失当前游戏状态。
- 该键不在游戏「清除全部数据」的清理列表里，清除存档不会重置语言；切换语言也不会改动任何游戏存档键。
- 首页/沙盒/组件库没有设置面板，因此不另设入口，也不添加悬浮按钮。

## 目录结构

```
Weird Shards 汉化/
├─ zh-site/
│  ├─ shard-game/                  # 可直接运行的汉化版（默认中文）
│  │  ├─ zh-overlay.js             # 覆盖层：词典 + 规则 + 语言切换 + 标题
│  │  ├─ index.html / simulator/ / shape-sandbox/ / moon-sandbox/ / storybook/
│  │  ├─ assets/                   # 原 JS/CSS（JS 零改动；字体 CSS 改为本地 @import）
│  │  └─ vendor/                   # 本地字体、three.module.js、cannon-es.js
│  └─ save/index.html              # 残局存档导入页（内嵌存档数据）
├─ save/endgame-simulator.json     # 残局存档（localStorage 键值快照，可读 JSON）
├─ backup/
│  ├─ original/shard-game/         # 原始全量镜像（只读，未改动）
│  └─ mirror-manifest.json         # 镜像清单（URL / 大小 / MD5 / 本地路径）
├─ docs/
│  ├─ glossary.md                  # 术语表（游戏名、绝对不译清单、统一译名、标点规范）
│  ├─ 汉化方案.md                  # 路线判定、覆盖层设计、注入点、回滚
│  └─ 验收报告.md                  # 自动验收结果与截图对照
├─ tools/
│  ├─ build-zh.py                  # 从原始镜像重建 zh-site（保留覆盖层）
│  ├─ deploy-pages.sh              # 组装并推送 gh-pages 分支（GitHub Pages 发布）
│  ├─ verify-zh.mjs                # Playwright 自动验收（需 8124 端口服务）
│  ├─ make-save.mjs                # 重新生成残局存档 JSON 与导入页
│  ├─ state.mjs                    # 测试用残局状态
│  ├─ verify/                      # 验收截图（01-29）与 report.json
│  └─ …                            # 镜像、侦察、DOM 转储脚本
└─ README.md
```

## 汉化实现要点

- **方案**：运行时覆盖层，见 [`docs/汉化方案.md`](docs/汉化方案.md)。每个原始文件先有 `backup/` 备份；`zh-site/` 与备份逐字节比对：43 个文件相同，6 个文件仅做注入/本地化改动（5 个 HTML + 1 个字体 CSS），新增 `zh-overlay.js`。原始 `assets/*.js` 哈希全部未变。
- **词典 + 规则**：`zh-overlay.js` 内置 283 条词条与动态规则，覆盖首页、路线图、模拟器 HUD、升级弹窗 4 个页签（碎晶/飞船/前哨站/自动化）、数据弹窗、实体详情面板、完成弹窗、新手提示、形态沙盒、月球沙盒、组件库，以及 `aria-label` / `title` / `alt` 可访问性文本。
- **动态文本**：React 拆分文本节点（如 `Shard` + 空格 + `1`、`Hide` + ` Reset Button`、`Continue ` + `§5,000` + ` Simulator`、日期 + ` in ` + 时长）已做专项处理；其中首页「继续」按钮重组为「继续模拟器 §5,000」。
- **React 同步**：`MutationObserver` 监听新增节点、`characterData` 与属性变化并补译；切语言时断连观察、全量扫描，避免循环。自动踢击激活后动态出现的 `AUTO-KICK / ENABLED` 已验证能即时译为「自动踢击 / 已启用」。
- **3D 标注**：`Status / Calibration / Instance` 是 DOM 层 `.gp-light-label`，已随文本覆盖层译出；Canvas 本身没有 `fillText` 文案。
- **中文排版**：中文回退字体为 PingFang SC → Microsoft YaHei → Noto Sans SC，拉丁字形仍用本地 Science Gothic / Space Mono；单位 `m/s`、`m/s²`、`%`、货币符号 `§ ¤ ß`、快捷键、邮箱、数值格式均保持原样。
- **游戏名**：`Weird Shards / Shards` 定名《怪奇碎晶》；`Shard` 作普通名词时统一译「碎晶」，`Sparkle` = 星芒，`Bonk` = 爆鸣，`Prevailing` = 盛行之力。完整表见 [`docs/glossary.md`](docs/glossary.md)。

## 验证与重建

```bash
# 1. 启动汉化版（8124 端口，验收脚本按此端口编写）
python -m http.server 8124 --bind 127.0.0.1 --directory zh-site

# 2. 另开终端跑自动验收（25 个状态、48 项断言、残留英文扫描、中英切换可逆性）
cd tools && node verify-zh.mjs

# 3. 从原始镜像重建 zh-site（会覆盖 5 个 HTML 与 ConfirmButton CSS，不改动 zh-overlay.js）
python tools/build-zh.py

# 4. 重新生成残局存档与导入页
node tools/make-save.mjs
```

`tools/verify/report.json` 保存最近一次验收的完整结果；截图见 `tools/verify/01-*.png` ~ `29-*.png`。

## 残局存档

- `save/endgame-simulator.json`（格式 `weird-shards-save-v1`）：`localStorage` 键值表，内容为全升级满级、货币 `§9,876,543.21 / ¤4,321 / ß876`、已完成 §5,000 与 §50,000 两次模拟器、当前模拟器进行中、新手引导完成。
- 网页导入页：`zh-site/save/index.html`（本地 `http://127.0.0.1:8124/save/`，线上 `https://linlei0102.github.io/shard-game/save/`）。导入时会把当前模拟器的 `startedAt` 调整为导入时刻前 20 秒、会话时间戳调整为当前时间，避免计时显示异常；不会覆盖 `shard_ui_language`。
- 存档页与 JSON 由 `tools/make-save.mjs` 生成，JSON 同时复制到 `zh-site/save/` 供站点下载/查阅。

## 已知说明与回滚

- 原始文件在 `backup/original/shard-game/` 完整保留；`zh-site/` 仅包含静态文件，无构建依赖。删除 `zh-site/shard-game/zh-overlay.js` 并移除各 HTML 中的 `<script src="…zh-overlay.js" defer>` 即可得到接近原版的镜像（字体仍为本地版）。
- 游戏内暂未在运行时强制触发的提示（`Impurity!`、`Contaminated!`、`Fully Calibrated!`、`Purchase Shard 2`、调试弹窗 `§hards`、升级描述等）已收入词典并做静态核对，但未逐一在游戏里打出对应状态。
- 中文比英文短，重置按钮区等少数位置换行位置与英文不同，属正常重排；`tools/verify/` 截图中可见实际效果。
- 原站 `prototype.html` 线上为 404，本地镜像不含该页；首页 Dev Stuff 的 Prototype 按钮仍指向该 404 地址（未改动游戏逻辑）。
- 本项目为非官方爱好者汉化，游戏原作及素材版权归原作者 Chris King（`chriskingwebdev@gmail.com`）所有；GitHub 仓库与 Pages 仅用于学习交流与中文体验，如原作者有异议可随时下架。
