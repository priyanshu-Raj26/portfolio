# 🚦 Priyanshu Raj — Portfolio

### A content-driven portfolio of my development work, experience, and projects.

🌐 **Live portfolio:** [www.priyanshuraj.dev](https://www.priyanshuraj.dev)

![Portfolio preview](docs/preview.png)

---

## ✨ Features

- 🧑‍💻 Server-rendered profile, skills, experience, education, DSA, and project content.
- 🎠 Project showcase with a horizontally scrollable marquee and playback controls.
- 🎬 Scroll reveals and small interactions, with reduced-motion support and a MOTION toggle.
- 📝 Markdown profile endpoints at `/about.md`, `/llms.txt`, and `/llms-full.txt`.
- 🔎 Search metadata, sitemap, robots rules, and structured data.

## 🛠️ Tech stack

- ⚛️ Next.js App Router, React, and TypeScript
- 🎨 SCSS Modules
- 🎞️ GSAP and ScrollTrigger, with Lenis smooth scrolling
- 🖼️ Sharp for photo processing

## 🏗️ Architecture notes

- 📚 The typed content layer in `src/content/` is the shared source for the UI, JSON-LD, `/llms.txt`, `/llms-full.txt`, and `/about.md`.
- 🧰 `scripts/process-photos.mjs` uses Sharp to generate responsive AVIF/WebP images and update the image manifest in `src/content/images.ts`.
- 🎠 The project marquee uses a CSS keyframe animation; hover and focus pause it, and controls let visitors pause or navigate the cards.
- 🌀 GSAP and ScrollTrigger drive scroll reveals. Lenis provides smooth scrolling while motion is enabled.
- ♿ The site respects `prefers-reduced-motion` and provides a persistent MOTION toggle.
- 📄 The Next.js proxy negotiates Markdown for `/` when the request accepts `text/markdown`.
- 🔎 Metadata, `robots.txt`, `sitemap.xml`, and JSON-LD provide the site's SEO foundations.

## 🚀 Getting started

### 📦 Install dependencies

```sh
npm install
```

### 🔧 Configure the site URL

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the origin you want to use. For local development:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 💻 Start the development server

```sh
npm run dev
```

### 📜 Available npm scripts

| Script               | Description                                                            |
| -------------------- | ---------------------------------------------------------------------- |
| `npm run dev`        | 💻 Start the Next.js development server.                               |
| `npm run build`      | 🏗️ Create a production build.                                          |
| `npm run start`      | 🚀 Serve the production build.                                         |
| `npm run lint`       | 🧹 Run ESLint.                                                         |
| `npm run type-check` | ✅ Run the TypeScript compiler without emitting files.                 |
| `npm run photos`     | 🖼️ Process source photos with Sharp and regenerate the image manifest. |

## 🗂️ Project structure

```text
content/                  📝 Source profile notes and design documentation
public/                   🖼️ Static assets and processed images
scripts/                  🧰 Photo processing pipeline
source-photos/            📷 Original photos and portfolio preview
src/app/                  🧭 App Router pages, metadata, and generated content routes
src/components/           🧩 Portfolio sections and interactive components
src/content/              📚 Typed content used by the site and generated outputs
src/lib/                  🔗 Shared site URL and Markdown helpers
src/styles/               🎨 Global styles and design tokens
```

## ☁️ Deployment

Deploy the repository with Vercel using the standard Next.js build.

- 🌐 The portfolio's custom domain, [www.priyanshuraj.dev](https://www.priyanshuraj.dev), is its public address and canonical site origin.
- ⚙️ Add the domain to the Vercel project and follow Vercel's domain and DNS setup instructions.
- 🔗 Set `NEXT_PUBLIC_SITE_URL` to `https://www.priyanshuraj.dev` in the Vercel production environment. The app uses it for canonical URLs, metadata, structured data, and generated Markdown links.
- 🔄 Set the environment variable before building or redeploying so generated URLs use the intended domain.

## 📬 Contact

- ✉️ Email: [praj.work26@gmail.com](mailto:praj.work26@gmail.com)
- 🐙 [GitHub](https://github.com/priyanshu-Raj26)
- 💼 [LinkedIn](https://www.linkedin.com/in/priyanshu~raj/)
- 🧩 [LeetCode](https://leetcode.com/u/Priyanshu_Raj26/)
- ☕ [DSA repository](https://github.com/priyanshu-Raj26/DSA-using-java)
