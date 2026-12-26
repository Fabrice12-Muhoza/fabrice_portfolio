# Fabrice MUHOZA: portfolio

Next.js 16, TypeScript, Tailwind CSS 4, Motion, Lucide.

## Run locally
Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local    # then fill in the values
    npm run dev                   # http://localhost:3000

Before publishing: `npm run typecheck && npm run build`.

## Structure
    src/content/      all text and data (edit here)
    src/app/          pages, contact API, sitemap, robots, social image, icon
    src/components/   navigation, lab, GitHub feed, form, cards
    src/lib/          GitHub client, page metadata
    public/           CV and screenshots
    next.config.ts    security headers

## Updating content
| To add | Edit |
|---|---|
| Project | `content/projects.ts` |
| Certification or verification link | `content/certifications.ts` |
| Skill | `content/skills.ts` |
| Article | `content/articles.ts` |
| Experience | `content/experience.ts` |
| Biography | `content/profile.ts` |
| CV | put the PDF in `public/`, set `cvFile` in `content/site.ts` |
| Screenshots | put files in `public/projects/`, list them in the project's `screenshots` |

## Environment variables
See `.env.example`. Variables starting with `NEXT_PUBLIC_` are visible to visitors and are
applied at build time, so redeploy after changing them. Never prefix a secret with it.

## Contact form (Resend)
1. Create an account at resend.com and an API key.
2. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
3. The default test sender only delivers to your own Resend account email.
   To use another sender or recipient, verify a domain and set `CONTACT_FROM_EMAIL`.
Without these values the form says it is not configured.

## Publish to GitHub
Create an empty repository named `portfolio` on GitHub, then in this folder:

    git init && git add . && git commit -m "Portfolio website"
    git branch -M main
    git remote add origin https://github.com/Fabrice12-Muhoza/portfolio.git
    git push -u origin main

Check that no `.env` file is included.

## Deploy to Vercel
1. Sign in at vercel.com with GitHub.
2. Add New, Project, import `portfolio`. Keep the detected Next.js settings.
3. Add the environment variables, then Deploy.
4. Set `NEXT_PUBLIC_SITE_URL` to the address Vercel gives you and redeploy.
5. Send yourself a test message from /contact.
6. Recommended: in the project's Firewall settings, add a rate-limit rule for `/api/contact`.

## Custom domain
In the Vercel project: Settings, Domains, add your domain. Create the DNS records Vercel
shows at your registrar. When verified, update `NEXT_PUBLIC_SITE_URL` and redeploy.

## Security notes
- CSP allows inline scripts, which static Next.js pages need. A nonce-based policy is
  stricter but renders every page per request.
- The built-in rate limit is per server instance, so it is best effort. Use the firewall rule.
- GitHub data refreshes hourly and falls back to a profile link if unavailable.
