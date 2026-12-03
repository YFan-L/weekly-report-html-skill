# Weekly Report HTML Skill

**[Live Demo](https://yfan-l.github.io/weekly-report-html-skill/)** | [中文说明](#weekly-report-html-skill) | [English](#english)

把工作记录和素材整理成单页 HTML 周报。页面含总览、可展开的四栏详情、图片和视频预览。生成的文件可以在浏览器里继续编辑并保存。界面为简体中文。

![虚构示例周报预览](weekly-report-html/examples/preview.png)

## 用作 Codex Skill

将 [weekly-report-html](weekly-report-html/) 文件夹放入你的 Codex skills 目录。在 Codex 中输入：

> 用 $weekly-report-html 根据我提供的工作记录和图片生成这周的 HTML 周报。请区分已完成、待确认和下周计划。

## 直接生成 HTML

需要 Node.js 20 或以上，无需安装 npm 依赖。从仓库根目录运行：

```sh
node weekly-report-html/scripts/build.mjs --input weekly-report-html/examples/report.json --output demo.html
node weekly-report-html/scripts/build.mjs --input weekly-report-html/assets/blank-report.json --output weekly-template.html
```

打开 `demo.html` 可以查看虚构制造企业的经营运营周报，包含采购与供应保障、生产交付与质量、财务对账与内控三个事项。打开 `weekly-template.html` 后点「新建周报」，选择日期并保存为当周文件。生成器会在输出名称已存在时停止。

## 换成自己的内容和品牌

复制 [示例 JSON](weekly-report-html/examples/report.json)，修改日期、事项和进度。每项的四栏分别是 `done`、`progress`、`open` 和 `remark`。也可以通过 `openLabel` 等字段调整小标题。

- 用 `brandName`、`reportName` 设置页眉。
- 用 `logoPath` 引用本地 Logo。图片和视频使用 `items[].media[].path`。这些路径可以相对 JSON 文件填写，素材会内嵌到生成的 HTML。
- 用 `brandColor`、`accentColor` 设置六位十六进制品牌色。主色宜选能在白底上清楚阅读的深色。
- 附件支持 PNG、JPEG、WebP、GIF、MP4 和 WebM。外部资料用 `items[].resources`，填写 `title` 与 HTTP 或 HTTPS 的 `url`。

## 浏览器编辑和保存

点「编辑」直接修改总览和详情，选中文字字段可调整字号、颜色和粗体。桌面 Chrome 或 Edge 支持在用户授予写入权限后点「保存到原文件」。也可下载可编辑 HTML 副本。报告可离线打开，外部资料链接依赖网络。生成或分享文件前，请自行确认其中的内嵌素材适合分享。

本项目采用 [MIT 许可证](LICENSE)。

---

## English

Turn work notes, status updates, local images, and videos into a self-contained, offline-first single-page HTML weekly report with an overview, expandable four-column details, and in-browser editing.

**[Live Demo](https://yfan-l.github.io/weekly-report-html-skill/)**

### Use as an AI Agent Skill

Copy the `weekly-report-html/` folder into your Codex / AI Agent skills directory (compatible with `SKILL.md`-based tools such as Codex, Claude, and Gemini) and prompt:

> Use `$weekly-report-html` to generate this week's HTML weekly report from my notes and images, separating completed work, blockers, and next-week plans.

### Build HTML Directly

Requires Node.js 20 or above, with zero npm dependencies. Run from the repository root:

    node weekly-report-html/scripts/build.mjs --input weekly-report-html/examples/report.json --output demo.html
    node weekly-report-html/scripts/build.mjs --input weekly-report-html/assets/blank-report.json --output weekly-template.html

- `demo.html`: Generated from the sample weekly report so you can preview the layout and interactions.
- `weekly-template.html`: A reusable blank master template. Click **新建周报** (New Weekly Report), pick the date range, and save it as this week's report file.

### Customize Content & Branding

- Copy `weekly-report-html/examples/report.json` to update the dates, items, and status. The four detail columns are `done`, `progress`, `open`, and `remark` (customizable via fields like `openLabel`).
- Set `brandName`, `reportName`, `logoPath`, `brandColor`, and `accentColor` (6-digit hex colors, using a dark primary color for readability on light backgrounds).
- Attach local media via `items[].media[].path` (supports PNG, JPEG, WebP, GIF, MP4, and WebM; embedded into the generated HTML) and external links via `items[].resources` (`title` + HTTP/HTTPS `url`).

### Edit & Save in Browser

Click **编辑** (Edit) to update overview cards and details, or style selected text (size, color, bold). Desktop Chrome and Edge support saving directly back to the original file after granting write permission, or you can download an editable HTML copy.

### License

MIT License
