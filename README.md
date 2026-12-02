# CCF-A 顶刊顶会投刊倒计时与投稿指南

面向计算机学科科研人员的 **CCF-A 类顶级国际期刊与学术会议** 实时截稿倒计时与投稿指南仪表盘，覆盖 CCF 目录 10 大领域，支持多时区对照、摘要前置提醒、`.ics` 日历导出与详细分步投稿流程查阅。

## 核心功能特性

- **实时秒级倒计时**：基于精确时区时间戳计算剩余天/时/分/秒，自动区分 `7 天内紧急`、`30 天内即将截稿` 与常规倒计时状态。
- **双时区即时切换**：支持在 **本地时间** 与学术界通用的 **AoE（Anywhere on Earth, UTC-12）** 之间一键切换，详情弹窗同时提供双时区对照。
- **摘要截稿前置提醒**：对设有强制摘要注册/提交截止的顶会，提前高亮提示摘要截稿倒计时与具体时刻，避免错过全文投稿资格。
- **4 种截稿模式全覆盖**：完整支持固定截稿（`confirmed`）、按月/按季周期自动滚动推算下一轮截稿（`periodic`）、常年滚动投稿期刊（`rolling`）以及待官方公布（`tbd`）。
- **多维高密度检索与筛选**：支持按名称/中文名/出版社/地点/领域关键词实时检索，按顶会/顶刊、截稿状态、CCF 10 大领域胶囊筛选，以及按截稿临近或简称 A-Z 排序。
- **结构化投稿指南弹窗**：一键查看投稿系统、双盲/单盲审稿机制、官方模板、页数限制、审稿周期、分步投稿流程与避坑注意事项，直达投稿入口与官方作者指南。
- **一键导出 `.ics` 日历提醒**：为即将截稿的顶会/周期刊物生成标准 iCalendar 文件，内置提前 **7 天** 与提前 **1 天** 双闹钟提醒。
- **本地偏好持久化**：收藏夹、浅色/深色主题（`html.dark`）与时区偏好均自动保存在浏览器 `localStorage`。

## 技术栈与目录结构

- **前端框架**：React 19 + TypeScript（严格模式）+ Vite 6
- **样式与图标**：Tailwind CSS v4 + Lucide React
- **数据校验与部署**：Node.js 原生 ESM 校验脚本 + GitHub Actions 自动部署 GitHub Pages

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages 自动校验、构建与部署工作流
├── scripts/
│   └── validate-data.mjs       # venues.json 完整性与 10 大领域覆盖校验脚本
├── src/
│   ├── components/
│   │   ├── CountdownBadge.tsx  # 实时倒计时与摘要前置提醒组件
│   │   ├── FilterBar.tsx       # 搜索、类型、状态、排序与 10 大领域筛选栏
│   │   ├── Footer.tsx          # 底部声明与返回顶部按钮
│   │   ├── Header.tsx          # 粘性毛玻璃顶栏（时间、时区、收藏、主题切换）
│   │   ├── StatsBar.tsx        # 4 格核心统计仪表盘卡片
│   │   ├── SubmissionModal.tsx # 详细投稿指南与双时区时间线弹窗
│   │   └── VenueCard.tsx       # 单个顶刊/顶会信息与操作卡片
│   ├── data/
│   │   ├── categories.ts       # CCF 10 大领域元数据与标签配色
│   │   ├── venues.json         # CCF-A 期刊与会议核心数据源
│   │   └── venues.ts           # 类型化数据导出入口
│   ├── types/
│   │   └── venue.ts            # 核心 TypeScript 类型定义
│   ├── utils/
│   │   ├── deadline.ts         # 截稿推算、倒计时拆分与时区格式化
│   │   ├── ics.ts              # .ics 日历文件生成与下载
│   │   └── storage.ts          # localStorage 收藏/主题/时区读写封装
│   ├── App.tsx                 # 主页面状态管理、筛选排序与布局编排
│   ├── index.css               # Tailwind CSS v4 入口与深色模式变体
│   └── main.tsx                # React 19 挂载入口
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 本地开发与常用命令

环境要求：Node.js 20+ 与 npm。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 校验 src/data/venues.json 数据结构与领域覆盖
npm run validate:data

# 4. TypeScript 严格类型检查
npm run typecheck

# 5. 执行类型检查并打包生产产物（输出至 dist/）
npm run build

# 6. 本地预览生产构建结果
npm run preview
```

## 数据维护指南（`src/data/venues.json`）

所有顶刊与顶会条目统一维护在 `src/data/venues.json`，每条记录需符合 `src/types/venue.ts` 中的 `Venue` 接口定义，并能通过 `npm run validate:data` 检查。

### 核心字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 全局唯一标识（建议小写字母与连字符，如 `cvpr`、`tpami`） |
| `shortName` / `fullName` | 是 | 简称与英文全称；可选 `zhName` 补充中文译名 |
| `type` | 是 | `'conference'`（顶会）或 `'journal'`（顶刊） |
| `category` | 是 | CCF 10 大类代码：`AI`、`SC`、`NW`、`DS`、`SE`、`DB`、`CT`、`CG`、`HI`、`MX` |
| `ccfRank` | 是 | 固定为 `'A'` |
| `publisher` / `homepage` | 是 | 出版/主办方与 `https://` 官方主页 |
| `deadlineMode` | 是 | 截稿计算模式（见下表） |
| `submission` | 是 | 投稿指南对象，含 `portalName`、`portalUrl`、`guidelinesUrl`、`reviewModel`、`template`、`pageLimit`、`turnaround`、`steps`（至少 3 步）与 `notes` |

### 4 种 `deadlineMode` 模式

1. **`confirmed`（官方已公布固定截稿）**
   - 必填 `paperDeadline`（带时区的 ISO 8601 字符串，例如 `2026-11-13T23:59:59-12:00`）。
   - 可选 `abstractDeadline`（摘要截稿）、`deadlineTzLabel`、`edition`、`cycleNote`、`venueDate`、`location`。
   - 过截稿时刻后自动转入「本轮已截稿」状态。
2. **`periodic`（周期滚动截稿）**
   - 必填 `periodicRule`，支持按月（`kind: 'monthly'`，指定 `day`、`time`、`tzOffset`、`label`）或按季/固定月份（`kind: 'quarterly'`，额外指定 `months` 数组）。
   - 前端将基于当前时间自动推算下一个未截稿周期，无需每月手动修改。
3. **`rolling`（常年滚动投稿）**
   - 适用于无固定截稿日的 CCF-A 顶级期刊（如 IEEE/ACM Transactions），全年随时可投。
4. **`tbd`（待官方公布）**
   - 当下届 CFP 尚未发布时使用，推荐填写 `typicalMonth` 说明往年常规截稿月份供参考。

修改 `src/data/venues.json` 后，请务必运行 `npm run validate:data` 确保所有链接为 `https://`、无重复 ID 且 10 大领域均覆盖 CCF-A 期刊与会议。

## GitHub Pages 自动部署指引

仓库已内置 `.github/workflows/deploy.yml` 工作流，推送至 `main` 分支或在 Actions 页面手动触发 `workflow_dispatch` 即可自动完成：

1. 校验数据完整性（`npm run validate:data`）
2. 执行 TypeScript 类型检查（`npm run typecheck`）
3. 注入 `VITE_BASE_PATH="/<仓库名>/"` 构建静态站点（`npm run build`）
4. 上传 `dist/` 产物并发布至 GitHub Pages

首次部署前，请在 GitHub 仓库中进入 **Settings → Pages → Build and deployment**，将 **Source** 设置为 **GitHub Actions**。部署完成后即可通过 `https://<你的用户名>.github.io/<你的仓库名>/` 访问。
