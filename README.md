# Kalkidan Digafe — Information Science Portfolio

Personal portfolio website for **Kalkidan Digafe**, Information Science undergraduate at **Haramaya University, Ethiopia**. Built with React, TypeScript, Vite, Tailwind CSS, and D3.

## Features

- **Home & Multi-Page Hash Navigation**: Home, Projects, GitHub, Academic & Skills, Contact, and a printable CV modal.
- **Projects Showcase**: Searchable, filterable project directory with category/tag filtering and detail modals.
- **Live GitHub Integration**: Fetches public profile data, repositories, language breakdown (D3 donut chart), and recent activity from the GitHub REST API (no API token required in the browser), with fallback snapshot data when offline or rate-limited.
- **Local Admin CMS (`#admin`)**: Browser-based editor for profile info, projects, skills, timeline, GitHub username, and JSON backup/restore.

> **Note:** Both the Admin CMS and the Contact form inbox store data locally in the browser (`localStorage`). For production email delivery or multi-user editing, connect a backend API or form service (e.g., Formspree, Web3Forms, or EmailJS).

## Run Locally

**Prerequisites:** Node.js (v20+ recommended) or Bun.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Typecheck:
   ```bash
   npm run lint
   ```

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- D3.js & Lucide React
