<p align="center">
  <a href="https://motionforge.site">
    <img src="./app-icon.svg" width="104" height="104" alt="motionforgeUml Logo" />
  </a>
</p>

<div align="center">

# motionforgeUml

<p>
  <strong>Local-first diagramming, architecture modeling &amp; animated UML studio.</strong><br />
  Draw, auto-layout, animate, and export technical diagrams on the web or native desktop—with a 20-provider BYOK AI assistant and zero backend lock-in.<br />
  <sub>Crafted by <a href="https://motionforge.site"><strong>MOTIONFORGE</strong></a> | Production-Grade Project | Complete Student Kit Included</sub>
</p>

<p>
  <a href="https://motionforge.site"><img src="https://img.shields.io/badge/MOTIONFORGE-motionforge.site-1B4332?style=for-the-badge" alt="MotionForge Website" /></a>
  <a href="https://app.motionforge.site"><img src="https://img.shields.io/badge/Live%20Demo-Open%20App-0f766e?style=for-the-badge" alt="Hosted Project" /></a>
  <a href="./KITS/04-Demo-and-Assets/Sample-Prompts-and-Scenarios.md"><img src="https://img.shields.io/badge/Demo%20Pack-Sample%20Prompts-dc2626?style=for-the-badge" alt="Demo Scenarios" /></a>
  <a href="./KITS"><img src="https://img.shields.io/badge/Student%20Kits-Open%20KITS%2F-141923?style=for-the-badge" alt="Student Kits Folder" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Version-1.0.0-1B4332?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/Frontend-React%2019%20%C2%B7%20TS%205.9-0ea5e9?style=flat-square" alt="Frontend" />
  <img src="https://img.shields.io/badge/Desktop-Tauri%20v2%20%C2%B7%20Rust-141923?style=flat-square" alt="Desktop" />
  <img src="https://img.shields.io/badge/Storage-IndexedDB%20%C2%B7%20Local%20JSON-0f766e?style=flat-square" alt="Storage" />
  <img src="https://img.shields.io/badge/Edition-Student%20Kit-4b5563?style=flat-square" alt="Edition" />
</p>

</div>

---

> [!TIP]
> **Welcome, Student!** You have full read-only access to this **MOTIONFORGE** repository.
> Start by opening [`KITS/00-START-HERE.pdf`](./KITS/00-START-HERE.pdf) for your 5-step setup roadmap, customization recipes, and Viva prep kit.

---

## Student Resource Hub (`KITS/`)

All documentation, academic templates, troubleshooting guides, and demo assets live inside the [`KITS/`](./KITS) folder:

| Kit Folder / File | What's Inside | When to Open |
| --- | --- | --- |
| [`KITS/00-START-HERE.pdf`](./KITS/00-START-HERE.pdf) | 1-page onboarding checklist & reading order | **First** (Right after cloning) |
| [`KITS/01-Setup-and-Troubleshooting/`](./KITS/01-Setup-and-Troubleshooting) | A–Z Setup PDF, BYOK/Offline guide & 14 Troubleshooting FAQs | During installation or errors |
| [`KITS/02-Architecture-and-Customization/`](./KITS/02-Architecture-and-Customization) | Codebase map, render flow & 8 Customization Recipes | Before editing or rebranding |
| [`KITS/03-Academic-and-Viva-Kit/`](./KITS/03-Academic-and-Viva-Kit) | 8-chapter report template (`.docx`), 12-slide outline, 30 Viva Q&As & Test guide | Before submission or viva |
| [`KITS/04-Demo-and-Assets/`](./KITS/04-Demo-and-Assets) | 8 demo prompts, sample `.mmd` output & high-res UI screenshots | During live demos & slides |
| [`KITS/05-Deployment-and-License/`](./KITS/05-Deployment-and-License) | Hosting playbook, 10-item security checklist & student usage rights | Before deploying live |

---

## Project Overview

**motionforgeUml** is an open-source, local-first diagramming and architecture modeling studio built for engineers, students, and technical teams. Unlike cloud-locked tools, it stores diagrams as plain, git-diffable JSON (`.motionforgeuml` / `.motionforge`), runs offline as an installable PWA or native Tauri v2 desktop app, and shares one pure-SVG rendering pipeline across the live canvas, timeline animations, and 11 export formats.

- **Hosted Live Preview:** [https://app.motionforge.site](https://app.motionforge.site)
- **Built & Maintained by:** [MOTIONFORGE](https://motionforge.site)

---

## Interface Showcase

| Light Workspace & Shapes Studio | Brownish-Grey Dark Theme |
| :---: | :---: |
| ![Light Workspace & Shapes Studio](./KITS/04-Demo-and-Assets/Media/01-light-workspace-shapes.png) | ![Brownish-Grey Dark Theme](./KITS/04-Demo-and-Assets/Media/02-dark-workspace.png) |

| Right Studio Design Inspector | BYOK AI Diagram Assistant |
| :---: | :---: |
| ![Right Studio Design Inspector](./KITS/04-Demo-and-Assets/Media/03-right-studio-design.png) | ![BYOK AI Diagram Assistant](./KITS/04-Demo-and-Assets/Media/04-right-studio-ai.png) |

---

## Core Features

- **Unified Workbench & Right Studio:** Single `48px` top workbench bar (`TitleBar` + `Toolbar`), unobstructed canvas, bottom `PageTabs` + zoom bar, and a `48px` right vertical tab rail (`Shapes`, `Design`, `Layers`, `AI`).
- **40+ Shape Libraries & 12 Offline Icon Packs:** Built-in Flowchart, UML 2.5, ERD, C4, BPMN, ArchiMate, Network, Cisco, SysML, Mockups, and Mindmap libraries plus offline AWS, Azure, GCP, OCI, Alibaba, IBM, Kubernetes, and technology logos.
- **Smart Connectors & 11 Auto-Layouts:** A\* orthogonal obstacle-avoiding router, 7 routing modes, 28 arrowheads, 11 built-in layout algorithms (`dagre`, trees, mindmap, org-chart, circle, grid, organic), and `elkjs` AI global routing.
- **Timeline Animation, Sketch & MathJax:** Deterministic time-based animation engine (`Alt+P`) for step-by-step reveals and flow loops, `roughjs` Sketch mode, Markdown/HTML labels, and `mathjax-full` SVG math (`$$...$$`).
- **20-Provider BYOK AI & 11-Format Export:** Connect Anthropic, OpenAI, Gemini, DeepSeek, Groq, or offline Ollama (keys encrypted in IndexedDB WebCrypto `AES-GCM` or OS Keychain), and export to PNG, JPEG, WebP, SVG, PDF, interactive HTML, GIF, MP4, Draw.io, VSDX, or shareable URLs.

---

## Tech Stack & Architecture

| Layer / Module | Technologies & Responsibility |
| --- | --- |
| **Frontend** | React 19 (`19.3.1`), TypeScript (`~5.9.3`), Tailwind CSS v4 (`4.3.3`), Zustand (`5.0.16`), Lucide React |
| **Rendering & Layout** | Pure SVG, `@dagrejs/dagre`, `elkjs` (`0.12.0`), `roughjs`, `mathjax-full` (`3.2.2`), `jspdf`, `gifenc`, `mediabunny` |
| **Desktop & CLI** | Tauri v2 (`src-tauri/`), Rust (`edition = "2021"`), `keyring` (OS keychain), `reqwest` (`rustls-tls`), headless `--export` CLI |
| **Storage & Offline** | Local `.motionforge` JSON, IndexedDB (`motionforge-storage` & `motionforge-ai`), `vite-plugin-pwa` (Workbox) |
| **Testing & Quality** | Vitest (`4.1.12`) + `happy-dom`, `tsc --noEmit`, `cargo clippy -- -D warnings` |

---

## Quick Start & Basic Installation

For full OS-specific setup notes, optional variables, and fixes, open [`KITS/01-Setup-and-Troubleshooting/`](./KITS/01-Setup-and-Troubleshooting).

### 1. Prerequisites
- **Node.js `20+`** (and `npm`)
- **Rust `1.77.2+`** + OS WebView2/WebKitGTK tools (only required if building the Tauri desktop app)

### 2. Clone, Install & Run
```bash
git clone https://github.com/MotionForgeSite/UML-Creator.git
cd UML-Creator
npm install
npm run icons:fetch
npm run dev
```

- **Web Editor:** `http://localhost:1420` (no `.env` file or backend database required)

---

## Run This Project with Any AI (Copy-Paste Prompt)

Want an AI coding assistant (**Antigravity, Cursor, GitHub Copilot, Windsurf, or Claude Code**) to set up and run this project for you? Open this folder in your AI editor and paste the custom prompt below:

```text
You are helping me set up and run "motionforgeUml" (a MOTIONFORGE project) on my local machine.
1. Inspect the repository root, package.json, .npmrc, and KITS/01-Setup-and-Troubleshooting/.
2. Check my installed versions of Node.js (20+ required) and Rust (1.77.2+ if running Tauri desktop) and tell me if anything is missing or outdated.
3. Confirm whether optional vendor icon packs should be fetched via `npm run icons:fetch` (no .env file is needed to run the app).
4. Run the exact install command (`npm install`) cleanly using `.npmrc` (`legacy-peer-deps=true`).
5. Start the app with `npm run dev` (or `npm run tauri dev` for desktop) and verify that http://localhost:1420 is reachable.
6. If any error occurs, diagnose it using KITS/01-Setup-and-Troubleshooting/Troubleshooting-FAQ.pdf and fix it step by step.
```

---

## Common Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite dev server (`http://localhost:1420`) |
| `npm run tauri dev` | Launch Tauri v2 desktop window with live reload |
| `npm run build` | Run `tsc --noEmit` and create production build in `dist/` |
| `npm test` | Run Vitest automated test suite (`test/**/*.test.ts`) |
| `npm run typecheck` | Run strict TypeScript typecheck (`tsc --noEmit`) |

---

## License & Student Usage Rights

The **motionforgeUml** source code is licensed under the **MIT License** ([`LICENSE`](./LICENSE)). The curated [`KITS/`](./KITS) Student Delivery Kit is distributed by **MOTIONFORGE** ([motionforge.site](https://motionforge.site)) for enrolled students:
- **Permitted:** Learning, modifying, presenting for academic coursework/capstone, and showcasing in your personal portfolio.
- **Not Permitted:** Reselling, redistributing, or publishing the paid `KITS/` bundle commercially.

See [`LICENSE`](./LICENSE) and [`KITS/05-Deployment-and-License/STUDENT-USAGE-AND-SUPPORT.txt`](./KITS/05-Deployment-and-License/STUDENT-USAGE-AND-SUPPORT.txt) for full terms and support boundaries.

---

<div align="center">
  <br />
  <strong>Built with precision by <a href="https://motionforge.site">MOTIONFORGE</a></strong><br />
  <sub>
    <a href="https://motionforge.site">Website</a> |
    <a href="https://app.motionforge.site">Live Demo</a> |
    <a href="./KITS/04-Demo-and-Assets/Sample-Prompts-and-Scenarios.md">Demo Prompts</a> |
    <a href="./KITS">Student Kits</a>
  </sub><br />
  <sub>© 2026 MOTIONFORGE. All rights reserved.</sub>
</div>
