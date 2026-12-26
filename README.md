# Halcyon Desk — Support Desk & Customer Operations Workspace

**Halcyon Desk** is a modern customer support operations dashboard built with React 19, TypeScript, Vite, Tailwind CSS v4, Shadcn UI / Base UI, Recharts, TipTap, TanStack Table, and Mock Service Worker (MSW).

![Halcyon Desk Preview](./screenshots/preview.png)

![Halcyon Desk Ticket Queue](./screenshots/secondary.png)

> **Attribution:** Customized from the MIT-licensed [`shadcndashboard/shadcndashboard`](https://github.com/shadcndashboard/shadcndashboard) template. Original MIT copyright and [`LICENSE`](./LICENSE) are preserved intact.

## Highlights

- **Support Desk Overview (`/`):** Real-time ticket volume & resolution line chart (7/30/90-day selector), desk snapshot grid, SLA attainment banner, first-response/CSAT KPI cards, and active escalation accounts table.
- **Ticket Queue (`/apps/tickets`):** Client-side ticket management powered by MSW mocks with status filtering, search, creation, and deletion.
- **Agent Notes (`/apps/notes`):** Color-coded internal notes board with instant search and CRUD interactions.
- **Knowledge Base (`/apps/blog/*`):** Article listing, detail reader, management table, and TipTap rich-text editor.
- **Operations & Auth Views:** SLA data tables, intake form layouts, agent profile, Iconify icon explorer, and dark/light theme toggle.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **UI & Styling:** Tailwind CSS v4 + Shadcn UI (Base UI) + Lucide Icons
- **Data & Editors:** Recharts, TanStack Table, TipTap Rich Text Editor, MSW
- **Routing:** React Router v7

## Local Development

```bash
git clone https://github.com/hashim-work-svg/halcyon-desk.git
cd halcyon-desk
npm install --legacy-peer-deps
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## License

Licensed under the [MIT License](./LICENSE). Customized from the MIT-licensed `shadcndashboard/shadcndashboard` template.
