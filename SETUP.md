# 🛠️ React Masterclass — Development Environment Setup Guide

Welcome to the **Comprehensive React Masterclass**! This guide details everything you need to set up a professional, industry-standard modern React development environment across **Windows**, **macOS**, and **Linux**.

---

## 1. Prerequisites and Node.js Installation

Modern React tooling (Vite, Next.js, Vitest, ESLint) requires a modern Node.js Long-Term Support (LTS) runtime.

### Recommended Node.js Version
- **Node.js 20.x LTS** or **Node.js 22.x LTS** (Active LTS)
- **npm v10+** (bundled with Node.js) or **pnpm v9+**

### Installing Node.js via Version Manager (Recommended)

Using a version manager allows you to switch between Node versions easily without permission errors.

#### Windows (via nvm-windows)
1. Download `nvm-setup.exe` from [nvm-windows releases](https://github.com/coreybutler/nvm-windows/releases).
2. Install and open PowerShell:
   ```powershell
   nvm install 20
   nvm use 20
   node -v   # Should output: v20.x.x
   npm -v    # Should output: 10.x.x
   ```

#### macOS / Linux (via nvm or fnm)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc # or source ~/.zshrc
nvm install 20
nvm use 20
node -v
```

---

## 2. Package Managers (npm, pnpm, yarn)

While `npm` is included with Node.js, **`pnpm`** is highly recommended for modern web development due to its fast, disk-efficient content-addressable storage.

```bash
# Optional: Install pnpm globally
npm install -g pnpm

# Verify installation
pnpm -v
```

---

## 3. Creating Modern React Applications with Vite

In modern web development, `create-react-app` is deprecated. **Vite** is the official community standard for building fast Single Page Applications (SPAs).

### Creating a React 18 / 19 Project with Vite

```bash
# Using npm
npm create vite@latest my-react-app -- --template react

# Using pnpm
pnpm create vite my-react-app --template react

# Navigate into project directory
cd my-react-app

# Install dependencies
npm install  # or: pnpm install

# Start local development server
npm run dev  # or: pnpm dev
```

Open your browser at `http://localhost:5173`. You should see the live Vite + React welcome page with instant Hot Module Replacement (HMR).

---

## 4. Visual Studio Code Configuration

Visual Studio Code is the industry standard editor for modern React development.

### Recommended Extensions

Search and install the following extensions from the VS Code Marketplace:
1. **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`): Quick component scaffolding (`rfce`, `rafce`).
2. **ESLint** (`dbaeumer.vscode-eslint`): Real-time bug detection and code analysis.
3. **Prettier - Code Formatter** (`esbenp.prettier-vscode`): Automated, consistent code formatting.
4. **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`): Autocomplete for Tailwind CSS utility classes.
5. **Auto Rename Tag** (`formulahendry.auto-rename-tag`): Automatically rename paired HTML/JSX tags.

### Workspace Settings (`.vscode/settings.json`)

Create `.vscode/settings.json` in your project root to auto-format on save:

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "javascript.suggest.autoImports": true,
  "typescript.suggest.autoImports": true,
  "emmet.includeLanguages": {
    "javascript": "javascriptreact",
    "typescript": "typescriptreact"
  }
}
```

---

## 5. React Developer Tools Extension

The **React Developer Tools** browser extension allows you to inspect the live React component hierarchy, inspect props and state, view hook values, and analyze re-render performance using the Profiler.

- **Google Chrome**: Install from the [Chrome Web Store](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi).
- **Mozilla Firefox**: Install from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/).
- **Microsoft Edge**: Install from [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/react-developer-tools/gpphkfbcpidddadnkolkpfckpihlkkil).

Once installed, open DevTools (`F12`) to access the **Components** and **Profiler** tabs.

---

## 6. React Version Reference Matrix

This masterclass teaches modern React with explicit milestones from React 16 through modern React 19:

| Version | Year | Landmark Innovations |
|---|:---:|---|
| **React 16.8** | 2019 | **Hooks Revolution**: Introduced `useState`, `useEffect`, `useContext`, `useReducer`, `useRef`, `useMemo`, `useCallback`, and custom hooks. |
| **React 17** | 2020 | **No New Features release**: New JSX transform (no need to `import React from 'react'`), delegated event attachment to root. |
| **React 18** | 2022 | **Concurrent React**: Automatic batching, `useTransition`, `useDeferredValue`, `Suspense` for streaming SSR, `createRoot` API. |
| **React 19** | 2024+ | **Actions & Compiler**: Server Actions, `useActionState`, `useFormStatus`, `useOptimistic`, native `use` hook, direct ref prop. |

---

## 7. Verifying Your Setup

Run this simple verification test in your terminal to ensure everything is operational:

```bash
node -e "console.log('✓ Node Version:', process.version)"
npm -v
git --version
```

If all three commands print their respective versions without error, your environment is 100% ready.

---

## 8. Running Repository Examples & Capstone (V2.0 Roadmap)

- **Fresh Playground App:** Use the Vite commands in Section 3 above to test snippets from `DAY-01` through `DAY-30`.
- **Runnable Examples (`examples/`):** 13 focused Vite + React apps are ready in [examples/README.md](examples/README.md). Inside any example folder, run `npm install` followed by `npm run dev` (or `npm run build` / `npm test`).
- **Capstone (`capstone/DevPulse-Pro/`):** Implemented, linted, Vitest-tested (4/4 passing), and TypeScript/Vite build-verified locally using an isolated `localStorage` mock API (not yet deployed to a live URL); see [capstone/DevPulse-Pro/README.md](capstone/DevPulse-Pro/README.md).

**Proceed to [DAY-01 Introduction to React and Modern Ecosystem](DAY-01%20Introduction%20to%20React%20and%20Modern%20Ecosystem/1.%20What%20is%20React%20and%20Evolution%20%28React%200.3%20to%20React%2018%20and%20React%2019%29.md) to begin Day 1, or review [JavaScript Prerequisites](docs/JAVASCRIPT_PREREQUISITES.md) first! 🚀**
