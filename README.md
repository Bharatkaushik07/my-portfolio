# Bharat Kaushik — Developer Portfolio

A modern, responsive, dark-theme developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Sections

- **Hero** — Name, role, bio, downloadable resume CTA, GitHub (`@Bharatkaushik07`), LinkedIn, and Email links.
- **About** — MCA background from MDU Rohtak, Faridabad base, and full-stack engineering focus.
- **Skills** — HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Git/GitHub, SQL, and MongoDB.
- **Projects** — Featured showcase for **MedCore** (Healthcare web application) and **Cyber Defense** (Cybersecurity project) with drop-in placeholder image frames.
- **Contact** — Direct email link (`Bharatkaushik57@gmail.com`) with one-click copy and a validated contact form UI.

## Quick Customization

Edit [`src/lib/data.ts`](./src/lib/data.ts) to update:

1. **LinkedIn URL** — Update `PROFILE.linkedinUrl`.
2. **Resume PDF** — Replace `public/resume.pdf` with your latest resume file.
3. **Project Screenshots** — Drop screenshots into:
   - `public/projects/medcore.png`
   - `public/projects/cyber-defense.png`
   Then uncomment the `image` property for each project in `src/lib/data.ts`.
4. **Live Demo / Repo Links** — Add `liveUrl` and specific repository URLs in `PROJECTS`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
