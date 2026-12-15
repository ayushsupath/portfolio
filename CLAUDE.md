# Portfolio — Ayush Supath

## Stack
- React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + React Router 7
- lucide-react for icons
- Deployed on Vercel. Every PR gets a preview deployment.

## Structure
- src/pages/ → route pages (Home, About, Experience, Skills, Projects, Education, Certifications, Contact)
- src/components/ → Layout, CinematicNavbar, Hero3D, GitHubStats, LeetCodeStats, ContactModal, footers
- Design direction: dark bg (#050505) + lime-neon (#00FF41), as on Home. Other pages still use old colorful gradients and need migrating.

## Workflow rules (STRICT)
- Work happens on feature branches, one branch per task. I create branches, commit, push and open PRs myself.
- NEVER run git add, git commit, git push, git checkout, or gh pr commands. Only edit files.
- Before editing, explain the plan and wait for my OK on bigger changes.
- After changes, run `npm run build` and `npm run lint` and fix errors.
- Keep changes scoped to the current task. Don't refactor unrelated files.
- Ask before installing any new dependency.

## Code rules
- Mobile-first Tailwind: base classes = mobile, then md:/lg: for larger screens. Don't use sm: to mean "mobile".
- Typed components, no `any`, no inline styles unless dynamic.
- Never invent content (skills, metrics, dates, project features, links). If info is missing, ask me.

## Known issues (to fix in separate branches)
1. Responsive classes inverted across src/pages (sm: used as mobile)
2. Wrong links: Contact.tsx GitHub (InsaanAyu), LeetCode link format
3. No vercel.json SPA rewrite, so direct /about gives 404
4. Undefined classes: animate-spin-slow, animate-spin-reverse, animate-fade-in-scale, shadow-3xl
5. Unused: BentoGrid.tsx, PricingCalculator.tsx
6. Missing favicon (no public/ folder), no meta/OG tags

## Correct links
- GitHub: https://github.com/ayushsupath
- LinkedIn: https://www.linkedin.com/in/ayushsupath/
- LeetCode: https://leetcode.com/u/AyushSupath/