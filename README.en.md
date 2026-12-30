[中文](README.md) | English

# 宇苹果 · Yu Apple

**Turn your ideas into a presentation with rhythm.**

An AI agent skill for creating presentations with Apple-inspired visual design, clear storytelling, and a consistent visual language.

Created by **廷宇 (Tingyu)** · v0.3.0 · [MIT License](LICENSE)

![Yu Apple presentation examples](assets/visual-reference.jpg)

## 中文简介

**让你的判断，成为一套有节奏的演示。**

宇苹果是一套面向 AI Agent 的演示稿制作技能。它把内容提炼、叙事、Apple 式克制视觉与可重复执行的制作流程放在一起，用于客户提案、观点演讲和业务介绍。

它适合这样的需求：有材料、有判断，但还没有形成适合当面讲述的页序与页面；希望每页有变化，同时保持整套的字体、颜色、密度与语气一致。

## What is Yu Apple?

Yu Apple helps AI agents turn existing materials into well-designed, 16:9 presentations for client pitches, talks, and business presentations.

At its heart is a simple design question.

**Where should the audience look first, and where should their eyes go next?**

Each slide is designed around that question. Typography, imagery, whitespace, and composition guide the viewer through the material. Individual slides can take different forms while the entire deck maintains a consistent visual identity.

The skill combines design principles, narrative guidance, an HTML starter template, and tools for rendering, checking, and exporting presentations.

## Features

- **Apple-inspired visual design** — Restrained colors, generous whitespace, expressive typography, and carefully composed layouts.
- **Flexible composition** — Choose layouts based on the material, from bold statements and image-led slides to comparisons, timelines, and data visualizations.
- **Image selection and cropping** — Guidance for sourcing photographs, generating visual assets, framing screenshots, and incorporating brand logos and platform icons.
- **Presentation storytelling** — Identify the key point of each slide, preserve supporting evidence, and build a coherent narrative.
- **Visual quality checks** — Detect missing images, text clipping, layout overflow, and potential visual issues.
- **Speaker notes** — Optional guidance for preparing talking points, timed scripts, and Q&A.
- **Multiple output formats** — Editable HTML, individual 4K PNG slides, high-resolution overview images, and 16:9 PDF files.

## Quick start

Download and extract the complete project folder, then give it to your AI coding assistant.

You can start with the following prompt.

> Read README.md and SKILL.md, then install Yu Apple. Keep all reference files, visual examples, templates, and scripts together.

Once installed, try it with your own material.

> Use $yu-apple to turn the attached document into a client presentation. Review the included visual references and use the HTML template to design the most challenging slide first. Show me the rendered preview before completing the full deck. Deliver a high-resolution overview and a PDF.

You can also open [the HTML template](assets/template.html) directly in your browser to explore the included layouts.

## Installation

### Codex

Requires Node.js 20.9 or later.

Run the following command from the extracted project folder.

```bash
node scripts/install.mjs
```

The installer places the skill in `$CODEX_HOME/skills/yu-apple`, or `~/.codex/skills/yu-apple` by default.

To update an existing installation and back up the previous version, run the following command from the newly downloaded folder.

```bash
node scripts/install.mjs --replace
```

Start a new conversation and invoke `$yu-apple`.

### Other AI agents

AI agents that support `SKILL.md` may also use the included instructions and resources. Installation paths, skill discovery, and tool permissions vary by environment.

### Rendering and export

To enable the bundled rendering, validation, and export tools, run these commands from the installed skill directory.

```bash
npm ci
npx playwright install chromium
```

Linux environments may require additional Playwright system dependencies.

## Examples

The repository includes a fictional six-slide proposal for a neighborhood tool library, along with its original brief and supporting materials.

![Neighborhood Tool Library presentation](examples/preview.png)

[Original brief](examples/brief.md) · [HTML source](examples/nearby-library.html) · [PDF example](examples/nearby-library.pdf) · [Slide outline](examples/page-map.md)

To try the example yourself, ask your agent:

> Use $yu-apple to create the presentation described in examples/brief.md. Treat all figures as fictional exercise data. Complete the deck, check the rendered slides, and export the final files.

## Command-line tools

The included tools work with HTML presentations built using the Yu Apple template structure.

**Check the presentation**

```bash
node scripts/deck.mjs check --input examples/nearby-library.html --out out/check
```

**Render 4K slides and an overview**

```bash
node scripts/deck.mjs render --input examples/nearby-library.html --out out/4k --scale 2
```

**Export a PDF**

```bash
node scripts/deck.mjs pdf --input examples/nearby-library.html --out out/final
```

See the [tooling guide](references/tooling.md) for additional options.

## What's new in v0.3.0

This version focuses on making the visual style more consistent across projects and working environments.

- Visual references and design defaults are easier for agents to find.
- Reusable image frames and card styles are built into the HTML template.
- Screenshot cropping and visual hierarchy receive more explicit guidance.
- The quality checker flags potential issues with image framing, nested cards, and repetitive list layouts.
- The installer checks for missing template and reference files before installation.
- Exported files and reports reflect the installed package version.

[Validation notes](docs/validation.md)

## Limitations

- The current workflow supports **HTML, PNG, and PDF**. Native editable PowerPoint (`.pptx`) export is not included.
- Image sourcing and generation depend on the tools available to your AI agent.
- Fonts are not bundled. Font availability can affect text wrapping and layout across devices.
- Automated checks cover technical issues and selected visual patterns. Final visual review is still necessary.
- Results may vary depending on the AI model, working environment, source material, and design feedback.

## Feedback

Yu Apple is an ongoing project shaped by real presentations and design feedback.

If you try it, I'd love to hear what worked, what felt off, and what you had to adjust manually. Before-and-after examples are especially helpful.

The goal is to improve the quality and consistency of the first draft while preserving the creative freedom to design each presentation around its content.

## License

Released under the [MIT License](LICENSE).

Created by 廷宇 (Tingyu), with AI assistance in documenting the design principles, implementing the tools, and testing the workflow.

Yu Apple is an independent project inspired by Apple's design aesthetic and is not affiliated with Apple Inc.
