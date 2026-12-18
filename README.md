# porto-me

Personal portfolio website of **Rafi Mahendra (Komodomo)** — Informatics Engineering student at Telkom University Surabaya.

Live site: [rafimh-porto.vercel.app](https://rafimh-porto.vercel.app)

![Portfolio Preview](./public/images/projects/porto-me.png)

## Features

- **Home (`/`)** — Hero introduction, Featured Projects (with completion status, tech stack tags, and repository/demo links), and Tools & Technologies.
- **Gallery (`/gallery`)** — Certificates with category filters (*All / Achievements / Training*), Memories, and full-size image lightbox previews.
- **About (`/about`)** — Personal background, Education & Experience timeline, resume download, and social links.
- **Dark / Light Mode** — System-aware theme switching powered by `next-themes`.
- **Responsive Design** — Clean monochrome UI built with Tailwind CSS and shadcn/ui.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org) (App Router) & [React 19](https://react.dev)
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Styling & UI:** [Tailwind CSS](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) (Radix UI), [Lucide Icons](https://lucide.dev), [Heroicons](https://heroicons.com)
- **Deployment:** [Vercel](https://vercel.com)

## Project Structure

```text
├── public/
│   ├── fonts/            # Local Golos Text fonts
│   └── images/           # Profile banners, certificates, and memories
└── src/
    ├── app/
    │   ├── page.tsx      # Home (Hero, Projects, Tech Stack)
    │   ├── gallery/      # Certificates & Memories
    │   ├── about/        # Bio, Education & Experience, Contact
    │   └── layout.tsx    # Root layout, ThemeProvider, WIP disclaimer
    ├── components/       # Navbar, Footer, TechCard, WipDisclaimer, shadcn/ui
    └── lib/              # Utility helpers
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/Komodomo/porto-me.git
cd porto-me
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3001](http://localhost:3001) in your browser.

## Scripts

- `npm run dev` — Start development server on port `3001`
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint checks

## Author

**Rafi Mahendra**

- GitHub: [@Komodomo](https://github.com/Komodomo)
- LinkedIn: [rafimahendrakomo](https://www.linkedin.com/in/rafimahendrakomo/)
- Instagram: [@ramhendra_](https://www.instagram.com/ramhendra_)
