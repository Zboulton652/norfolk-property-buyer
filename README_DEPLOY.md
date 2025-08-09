# Norfolk Property Buyer — Deploy Guide (Free/Cheap)

## 1) Clone & install
```bash
npm i
npm run dev
```

## 2) Create accounts
- **Vercel** (free Hobby)
- **Resend** (free tier) — add a verified domain or use on-domain sender

## 3) Set environment variables (in Vercel project settings)
- RESEND_API_KEY
- EMAIL_FROM (e.g. "Norfolk Property Buyer <no-reply@yourdomain.com>")
- BLOB_READ_WRITE_TOKEN (Vercel -> Storage -> Blob -> Tokens)
- NEXTAUTH_SECRET (generate any strong string)
- NEXTAUTH_URL (your prod URL; for local, http://localhost:3000)
- ADMIN_EMAILS (comma-separated, your admin login email)
- PUBLIC_PHONE, PUBLIC_EMAIL (optional)

## 4) Deploy to Vercel
- Push to GitHub/GitLab/Bitbucket, import in Vercel
- Set env vars in Vercel
- Deploy

## 5) Test
- Home form -> emails arrive (Resend)
- Empty homes form -> email + optional webhook
- Admin: go to /admin/login, sign in with ADMIN_EMAILS and any password (>=6 chars by default in this simple credentials demo). Create a post in /admin/write and publish.
- Blog: /blog shows the post; /blog/[slug] opens it.

## Notes
- You can later harden auth (switch to email magic links or OAuth providers).
- Blob free tier is fine for low-volume blogs. Resend free tier also sufficient initially.
