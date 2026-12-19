# Personal Portfolio (Next.js + Prisma + Postgres)
Features: sticky/responsive nav, typing hero, resume (print/PDF), expandable timeline, DB-driven searchable multi-tag projects with detail modal, Markdown blog (syntax highlight, reading time, view counter), JWT admin dashboard (CRUD projects/posts/skills/timeline, inbox, analytics), dark/light theme (OS detect), GitHub API repos.
## Setup
1. `npm install`
2. Create a free Postgres DB (Neon / Vercel Postgres / Supabase). `cp .env.example .env` and fill values.
3. Admin password hash: `node -e "console.log(require('bcryptjs').hashSync('YourPassword',10))"`
4. `npx prisma db push && npm run dev` -> http://localhost:3000 ; admin at `/admin`
## Deploy (Vercel)
Push to GitHub -> import in Vercel -> add the same env vars -> Deploy. (Build runs `prisma db push`.)
## Notes
Images: paste cloud URLs (Cloudinary/Vercel Blob). Add content via /admin. Replace "Your Name" in app/page.tsx and app/resume/page.tsx.
