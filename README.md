<div align="center">

<img src="docs/images/banner.jpg" alt="CCF-A Deadlines Banner" width="100%" />

<h1>CCF-A 顶刊顶会投刊倒计时与投稿指南</h1>

<p>面向计算机学科科研人员的 CCF-A 类顶级国际期刊与学术会议实时截稿追踪与投稿流程仪表盘</p>

<p>
  <a href="https://ff-maker046.github.io/ccf-deadlines/">
    <img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0ea5e9?style=flat-square&logo=githubpages&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/FF-maker046/ccf-deadlines/actions/workflows/deploy.yml">
    <img src="https://github.com/FF-maker046/ccf-deadlines/actions/workflows/deploy.yml/badge.svg" alt="Deploy to GitHub Pages" />
  </a>
  <img src="https://img.shields.io/badge/CCF--A-79%20Venues%20(10%20Domains)-6366f1?style=flat-square" alt="CCF-A 79 Venues" />
  <br />
  <img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
</p>

<p>
  <a href="https://ff-maker046.github.io/ccf-deadlines/">在线体验</a> ·
  <a href="#-界面预览">界面预览</a> ·
  <a href="#-核心功能">核心功能</a> ·
  <a href="#-ccf-a-10-大领域收录概览">收录概览</a> ·
  <a href="#-快速开始">快速开始</a> ·
  <a href="#-数据维护指南">数据维护</a> ·
  <a href="#-github-pages-自动部署">自动部署</a>
</p>

</div>

---

## ✨ 界面预览

<table>
  <tr>
    <td width="50%" align="center">
      <strong>☀️ 桌面端 · 浅色模式</strong><br /><br />
      <img src="docs/images/preview-light.png" alt="桌面端浅色模式预览" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>🌙 桌面端 · 深色模式</strong><br /><br />
      <img src="docs/images/preview-dark.png" alt="桌面端深色模式预览" width="100%" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="68%" align="center" valign="top">
      <strong>📋 投稿指南详情弹窗（双时区 + 分步流程 + .ics 导出）</strong><br /><br />
      <img src="docs/images/preview-modal.png" alt="投稿指南详情弹窗预览" width="100%" />
    </td>
    <td width="32%" align="center" valign="top">
      <strong>📱 移动端响应式视图</strong><br /><br />
      <img src="docs/images/preview-mobile.png" alt="移动端响应式视图预览" width="100%" />
    </td>
  </tr>
</table>

---

## 🚀 核心功能

| 功能特性 | 核心能力说明 |
| :--- | :--- |
| ⏱️ **实时秒级倒计时** | 采用等宽数字 `tabular-nums` 实时刷新剩余天/时/分/秒，自动区分 **7 天内紧急截稿**（脉冲高亮）、**30 天内即将截稿**与常规倒计时。 |
| 🌍 **本地 / AoE 双时区切换** | 顶栏一键在浏览器 **本地时间** 与学术界通行的 **AoE（UTC-12）** 之间切换；详情弹窗同步提供双时区对照，杜绝换算失误。 |
| 🔔 **摘要截稿前置提醒** | 针对设有强制摘要注册/提交截止的顶会，在全文倒计时下方醒目展示摘要剩余时间与精确时刻，防止错过全文投稿资格。 |
| 🔄 **4 种截稿模式 + 每日自动同步** | 原生支持固定截稿（`confirmed`）、周期自动推算（`periodic`）、常年滚动期刊（`rolling`）与待公布（`tbd`），每日由 GitHub Actions 自动同步 [`ccfddl/ccf-deadlines`](https://github.com/ccfddl/ccf-deadlines) 最新 CFP 日期。 |
| 🔍 **多维检索与 10 大领域筛选** | 支持按简称、英文全称、中文名、出版社、地点与领域即时搜索，支持顶会/顶刊、截稿状态、CCF 10 大领域动态计数胶囊筛选及按截稿临近/简称 A-Z 排序。 |
| 📑 **结构化投稿指南弹窗** | 汇集投稿系统、单/双盲审稿机制、官方模板、页数限制、审稿周期、编号分步流程与避坑注意事项，并直达投稿入口与官方作者指南。 |
| 📅 **一键导出 `.ics` 日历提醒** | 为即将截稿的顶会或周期刊物生成标准 iCalendar 日历文件，自动内置 **提前 7 天** 与 **提前 1 天** 双闹钟提醒。 |
| ⭐ **本地偏好持久化与双主题** | 收藏夹筛选、浅色 / 深色双主题（`html.dark`）及默认时区偏好均自动写入浏览器 `localStorage`，跨会话记忆且支持移动端自适应浏览。 |

---

## 📚 CCF-A 10 大领域收录概览

严格参照中国计算机学会《CCF 推荐国际学术会议和期刊目录》（A 类）整理，覆盖全部 10 个计算机学科领域，且每个领域均同时收录顶级期刊与国际顶会：

| 代码 | CCF 学科领域 | 顶刊数 | 顶会数 | 收录代表刊会 |
| :---: | :--- | :---: | :---: | :--- |
| `AI` | 人工智能 | 4 | 7 | TPAMI、IJCV、JMLR、AIJ · CVPR、ICCV、ICML、NeurIPS、ACL、IJCAI、AAAI |
| `SC` | 计算机体系结构 / 并行与分布计算 / 存储系统 | 4 | 6 | TOCS、TOS、TCAD、TPDS · ASPLOS、ISCA、MICRO、HPCA、SC、FAST |
| `NW` | 计算机网络 | 3 | 4 | IEEE JSAC、IEEE TMC、IEEE/ACM ToN · SIGCOMM、NSDI、INFOCOM、MobiCom |
| `DS` | 网络与信息安全 | 3 | 5 | IEEE TDSC、IEEE TIFS、Journal of Cryptology · IEEE S&P、USENIX Security、ACM CCS、CRYPTO、EUROCRYPT |
| `SE` | 软件工程 / 系统软件 / 程序设计语言 | 3 | 6 | TSE、TOSEM、TOPLAS · ICSE、FSE、ASE、PLDI、OOPSLA、SOSP |
| `DB` | 数据库 / 数据挖掘 / 内容检索 | 4 | 5 | TKDE、TODS、TOIS、VLDBJ · PVLDB、SIGMOD、SIGKDD、SIGIR、ICDE |
| `CT` | 计算机科学理论 | 3 | 4 | IEEE TIT、SICOMP、I&C · STOC、FOCS、SODA、CAV |
| `CG` | 计算机图形学与多媒体 | 3 | 4 | ACM TOG、IEEE TIP、IEEE TVCG · SIGGRAPH、ACM MM、IEEE VR、IEEE VIS |
| `HI` | 人机交互与普适计算 | 2 | 3 | ACM TOCHI、IJHCS · ACM CHI、UbiComp / IMWUT、ACM CSCW |
| `MX` | 交叉 / 综合 / 新兴 | 3 | 3 | JACM、Proc. IEEE、SCIS · WWW、RTSS、WINE |
| **合计** | **CCF-A 10 大领域全覆盖** | **32** | **47** | **共收录 79 条（32 本顶刊 + 47 个顶会）** |

---

## ⚡ 快速开始

环境要求：**Node.js 20+** 与 **npm**。

```bash
# 1. 克隆仓库并安装依赖
git clone https://github.com/FF-maker046/ccf-deadlines.git
cd ccf-deadlines
npm install

# 2. 启动本地开发服务器
npm run dev
```

常用工程脚本：

| 命令 | 说明 |
| :--- | :--- |
| `npm run dev` | 启动 Vite 本地开发热更新服务 |
| `npm run sync:data` | 从 `ccfddl/ccf-deadlines` 拉取并幂等同步 47 个 CCF-A 会议最新截稿日期 |
| `npm run validate:data` | 校验 `src/data/venues.json` 字段完整性、HTTPS 链接与 10 大类覆盖 |
| `npm run check:links` | 并发巡检全部 79 条刊会的官方主页、投稿系统与作者指南外链存活性 |
| `npm run typecheck` | 执行 TypeScript 严格模式类型检查（`tsc --noEmit`） |
| `npm run build` | 先执行严格类型检查，再构建生产静态产物至 `dist/` |
| `npm run preview` | 本地预览 `dist/` 生产构建结果 |

---

## 🗂️ 项目结构

<details>
<summary>点击展开完整目录树</summary>

```text
.
├── .github/
│   └── workflows/
│       ├── deploy.yml          # GitHub Pages 自动校验、构建与部署工作流
│       └── sync-deadlines.yml  # 每日定时同步 ccfddl 会议截稿并联动部署工作流
├── docs/
│   └── images/                 # README 定制头图与多场景高清界面预览图
├── scripts/
│   ├── check-links.mjs         # 外链存活并发巡检脚本（区分正常、反爬保护与死链）
│   ├── sync-deadlines.mjs      # 从 ccfddl/ccf-deadlines 幂等同步最新截稿日期脚本
│   └── validate-data.mjs       # venues.json 结构完整性与 10 大领域覆盖校验脚本
├── src/
│   ├── components/
│   │   ├── CountdownBadge.tsx  # 实时倒计时块与摘要截稿前置提醒条
│   │   ├── FilterBar.tsx       # 检索、类型、状态、排序与 10 大领域胶囊筛选栏
│   │   ├── Footer.tsx          # 底部声明与平滑返回顶部按钮
│   │   ├── Header.tsx          # 粘性毛玻璃顶栏（时间、本地/AoE、收藏、主题切换）
│   │   ├── StatsBar.tsx        # 4 格核心统计仪表盘卡片
│   │   ├── SubmissionModal.tsx # 详细投稿指南、双时区时间线与 .ics 导出弹窗
│   │   └── VenueCard.tsx       # 顶刊/顶会信息、速览与操作卡片
│   ├── data/
│   │   ├── categories.ts       # CCF 10 大领域元数据与标签配色
│   │   ├── sync-meta.json      # 最近一次 ccfddl 自动同步元数据（时间与命中统计）
│   │   ├── venues.json         # CCF-A 期刊与会议核心数据源（79 条）
│   │   └── venues.ts           # 类型化数据导出入口
│   ├── types/
│   │   └── venue.ts            # 核心 TypeScript 接口与联合类型定义
│   ├── utils/
│   │   ├── deadline.ts         # 截稿推算、倒计时拆分与时区格式化
│   │   ├── ics.ts              # .ics 日历文件生成与浏览器下载
│   │   └── storage.ts          # localStorage 收藏 / 主题 / 时区读写封装
│   ├── App.tsx                 # 主应用状态管理、统计计算、筛选排序与布局编排
│   ├── index.css               # Tailwind CSS v4 入口与 html.dark 深色变体
│   └── main.tsx                # React 19 挂载入口
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

</details>

---

## 🛠️ 数据维护指南

所有顶刊与顶会条目均维护在 `src/data/venues.json`，每条记录严格对应 `src/types/venue.ts` 中的 `Venue` 类型，修改后运行 `npm run validate:data` 即可自动验证。

<details>
<summary>点击展开核心字段说明与 4 种 <code>deadlineMode</code> 详解</summary>

### 核心字段说明

| 字段 | 必填 | 说明 |
| :--- | :---: | :--- |
| `id` | 是 | 全局唯一标识（建议小写字母与连字符，如 `cvpr`、`tpami`） |
| `shortName` / `fullName` | 是 | 简称与英文全称；可选 `zhName` 补充中文译名 |
| `type` | 是 | `'conference'`（顶会）或 `'journal'`（顶刊） |
| `category` | 是 | CCF 10 大类代码：`AI` / `SC` / `NW` / `DS` / `SE` / `DB` / `CT` / `CG` / `HI` / `MX` |
| `ccfRank` | 是 | 固定为 `'A'` |
| `publisher` / `homepage` | 是 | 出版/主办方与 `https://` 官方主页 |
| `deadlineMode` | 是 | 截稿计算模式（见下方 4 种模式） |
| `submission` | 是 | 投稿指南对象，含 `portalName`、`portalUrl`、`guidelinesUrl`、`reviewModel`、`template`、`pageLimit`、`turnaround`、`steps`（至少 3 步）与 `notes` |

### 4 种 `deadlineMode` 计算模式

1. **`confirmed`（官方已公布固定截稿）**
   - 必填 `paperDeadline`（带时区偏移的 ISO 8601 字符串，例如 `2026-11-14T23:59:59-12:00`）。
   - 可选 `abstractDeadline`（摘要截稿，未截止时自动触发前置提醒）、`deadlineTzLabel`、`edition`、`cycleNote`、`venueDate`、`location`。
   - 超过 `paperDeadline` 后自动切为「本轮已截稿」状态。
2. **`periodic`（周期滚动截稿）**
   - 必填 `periodicRule`，支持按月（`kind: 'monthly'`，指定 `day`、`time`、`tzOffset`、`label`）或按季/固定月份（`kind: 'quarterly'`，额外指定 `months` 数组）。
   - 前端将基于当前时刻自动推算下一个未截稿周期，无需频繁手动更新。
3. **`rolling`（常年滚动投稿）**
   - 适用于无固定截稿日的 CCF-A 顶级期刊（如 IEEE / ACM Transactions），全年随时可提交。
4. **`tbd`（待官方公布）**
   - 当下届 CFP 尚未发布时使用，建议填写 `typicalMonth` 注明往年常规截稿月份供规划参考。

</details>

---

## 🌐 GitHub Pages 自动部署

仓库内置两套协同工作流：

- **[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)**：每次推送至 `main`、手动触发或被同步流调用时，自动执行 **数据校验 → 严格类型检查 → 注入 `VITE_BASE_PATH` 构建 → 发布 GitHub Pages**。
- **[`.github/workflows/sync-deadlines.yml`](.github/workflows/sync-deadlines.yml)**：每天 UTC 00:00（北京时间 **08:00**）定时运行 `npm run sync:data`，自动拉取 [`ccfddl/ccf-deadlines`](https://github.com/ccfddl/ccf-deadlines) 最新 CCF-A 会议截稿日期；仅当数据存在实际变化时自动提交推送并联动触发 `deploy.yml` 重新部署线上站点（亦可在 Actions 页手动触发）。

首次启用步骤：
1. 打开 GitHub 仓库页面，进入 **Settings → Pages → Build and deployment**。
2. 将 **Source** 切换为 **GitHub Actions**。
3. 推送代码至 `main` 或手动触发工作流，构建完成后即可访问：
   👉 **[https://ff-maker046.github.io/ccf-deadlines/](https://ff-maker046.github.io/ccf-deadlines/)**

---

## 📌 数据口径说明

- 本项目收录目录参照中国计算机学会《CCF 推荐国际学术会议和期刊目录》（A 类），旨在为科研工作者提供高效直观的截稿追踪与投稿速查参考。
- 各会议与期刊的截稿时刻、摘要要求、匿名政策及页数规范均可能随各届程序委员会临时调整，**最终投稿请务必以对应会议/期刊官方最新 CFP 与作者指南为准**。
- 欢迎通过 Issue 或 Pull Request 协助更新最新一届 CFP 日期与投稿避坑经验！

<div align="center">
  <br />
  <sub>Made for CS Researchers · 愿每一篇凝结心血的稿件都能如期提交、顺利录用 ✨</sub>
</div>
