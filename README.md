# OUTR CSA Department Website

Official web portal for the **Department of Computer Science & Applications (CSA — MCA, B.Tech CSE, M.Tech & Ph.D.)**, **Odisha University of Technology and Research (OUTR), Bhubaneswar**.

A **pure frontend** (HTML + CSS + vanilla JavaScript). There is no server code in this repo — the student portal talks directly to **Supabase** (Auth + Postgres) from the browser.

## Features

- Department website: programs, research labs, events & notices, gallery, achievements, live CLI terminal, eligibility checker, FAQ, contact form, light/dark theme.
- Student portal: register (with email verification), sign in with **Registration Number or Email**, resend verification, forgot / reset password, protected student dashboard, logout.

## Project structure

```
.
├── index.html               Department website
├── login.html               Student sign in / register / forgot password
├── verify-email.html        Landing page of the "confirm email" link
├── reset-password.html      Landing page of the "reset password" link
├── dashboard.html           Protected student dashboard
├── assets/
│   ├── css/
│   │   ├── style.css            Main website styles
│   │   ├── login.css            login.html
│   │   ├── verify-email.css     verify-email.html
│   │   ├── reset-password.css   reset-password.html
│   │   └── dashboard.css        dashboard.html
│   ├── js/
│   │   ├── main.js              Main website behaviour
│   │   ├── config.js            ← your Supabase URL + anon key go here
│   │   ├── api.js               Supabase service layer (all backend calls)
│   │   ├── pages/               One small script per portal page
│   │   └── vendor/supabase.js   supabase-js v2.49.4 (vendored, no CDN needed)
│   └── images/                  logo.png, outr-bg.png
├── supabase/
│   ├── schema.sql               Tables, trigger, RLS policies, helper functions
│   └── email-templates/         Branded verification + reset emails
├── robots.txt
└── sitemap.xml
```

## Setup

### 1. Create the Supabase project and database
1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor → New query**, paste [`supabase/schema.sql`](supabase/schema.sql), **Run**.

### 2. Configure Authentication
In **Authentication**:

| Where | Setting |
|---|---|
| Sign In / Providers → Email | Enable **Email**, keep **Confirm email = ON**, minimum password length **6** |
| URL Configuration → Site URL | Your deployed site, e.g. `https://your-domain.com` |
| URL Configuration → Redirect URLs | Add `https://your-domain.com/verify-email.html` and `https://your-domain.com/reset-password.html` (plus `http://localhost:5500/...` equivalents for local testing) |
| Emails → Templates | Paste [`confirm-signup.html`](supabase/email-templates/confirm-signup.html) into **Confirm sign up** and [`reset-password.html`](supabase/email-templates/reset-password.html) into **Reset password** (subjects are written at the top of each file) |
| Emails → SMTP Settings | **Set up a custom SMTP server** (see below) |

> **Custom SMTP is required for real students.** Supabase's built-in mailer only delivers to your own team members and is heavily rate-limited. Use Gmail (`smtp.gmail.com`, port `465`, a 16-character App Password), Resend, Brevo, etc. This replaces the old Nodemailer setup.

Email links are valid for the **Email OTP expiration** you set (default 1 hour); the email templates say "1 hour" — edit them if you change it.

### 3. Connect the frontend
Open [`assets/js/config.js`](assets/js/config.js) and paste **Project URL** and the **anon / publishable key** from **Project Settings → API**. These are public by design; security comes from the Row Level Security in `schema.sql`. **Never** put the `service_role` key in frontend code.

### 4. Run locally
Any static server works (opening the files via `file://` will not work):

```bash
python3 -m http.server 5500      # or: npx serve .   or VS Code "Live Server"
```
Open <http://localhost:5500>.

### 5. Deploy
Supabase is the backend; the static files can live on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Render Static Site, …). No build step — publish the repository root.

After choosing the final domain, update the absolute URLs used for SEO (canonical / Open Graph / JSON-LD / sitemap / robots):

```bash
grep -rl "outr-mca-department-website.onrender.com" . --include=*.html --include=*.xml --include=*.txt \
  | xargs sed -i 's#outr-mca-department-website.onrender.com#your-domain.com#g'
```

## How the portal maps to Supabase

| Feature | Implementation |
|---|---|
| Register | `auth.signUp` (+ metadata) → trigger `handle_new_user` creates the `profiles` row |
| Email verification | Supabase confirmation email → `verify-email.html` |
| Sign in by Reg. No. or Email | RPC `resolve_login_email` → `auth.signInWithPassword` |
| Unverified / suspended / pending accounts | `email_not_confirmed` error and `profiles.status` check |
| Forgot / reset password | `auth.resetPasswordForEmail` → `reset-password.html` → `auth.updateUser` (all sessions revoked) |
| Dashboard data | `profiles` select, limited to the signed-in user by RLS |
| Rate limiting, password hashing, sessions | Handled by Supabase Auth |

### Managing students
- Suspend / reactivate: edit `profiles.status` in the **Table Editor** (`active`, `pending`, `suspended`).
- Students can never edit their own profile from the browser (RLS has no write policies).

### Known trade-off
`resolve_login_email` and `check_registration_available` are callable without signing in so that "sign in with Registration Number" and friendly "already registered" messages work. This lets someone test whether a Registration Number / email is registered. Passwords are never exposed. If that is unacceptable, remove those two functions and require email-only sign-in.
