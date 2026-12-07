# xiong12306.github.io

我的个人主页：<https://xiong12306.github.io>

用 [Astro](https://astro.build) 写的静态站，推到 `main` 后由 GitHub Actions 发布到 GitHub Pages。

```bash
pnpm install
pnpm dev
```

需要 Node 24（见 `.nvmrc`）。

## 发一篇文章

在 `src/content/posts/` 下新建一个 Markdown 文件，文件名就是文章的网址（`my-take.md` 对应 `/posts/my-take/`）：

```markdown
---
title: 标题
date: 2026-12-08
summary: 一句话摘要，显示在列表和 RSS 里。
section: opinions
---

正文，用 Markdown 写。
```

`section` 决定文章进哪个板块：`opinions`（观点）、`shares`（分享）、`notes`（笔记）。板块的名字和说明在 `src/sections.ts` 里，要加板块就在那里加一行。

提交并推到 `main`，一分钟左右上线。最新的两篇会作为黄色便签出现在首页画布上。
