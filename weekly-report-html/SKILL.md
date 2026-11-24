---
name: weekly-report-html
description: Build editable, self-contained HTML weekly reports and reusable weekly report masters from notes, status updates, and local images or videos. Use when someone wants a single-page progress report with an overview, expandable work details, and browser editing.
---

# Weekly Report HTML

Use the report period, work items, assets, and branding supplied by the user. Keep existing item order when updating a report. Separate completed work, current progress, blockers or next steps, and remarks. Leave unknowns blank and identify any missing evidence that affects a status. Never turn a plan into a result or infer metrics from appearance alone.

For a new report, use `examples/report.json` as the input shape. Put the outcome and current status in each overview card, with detail under `done`, `progress`, `open`, and `remark`. Use `openLabel` when the source calls that column “下周计划” or a similar label. Give images and videos descriptive titles and a short note that explains what they show. The first item is the featured overview card.

For a reusable blank master, start with `assets/blank-report.json`. Keep the template flag enabled and leave weekly content, attachments, and links empty. For a weekly edition, omit the template flag.

Run `node <skill-dir>/scripts/build.mjs --input <report.json> --output <new-report.html>`. Media paths are resolved relative to the input JSON. Use a new output filename for each week. If a user wants to add browser-saved changes to a report, take that saved version as the source, or use its editor to save in place.

Verify that the output opens in a browser, displays every work item, and expands details and media. Check editing and export when those paths are part of the request. Direct save requires a supported desktop browser and write permission for the selected file. Download remains available as a separate save path.

Use the user's own materials locally. Ask for explicit approval before publishing a report, asset, or internal link.
