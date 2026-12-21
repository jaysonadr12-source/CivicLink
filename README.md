# CivicLink — Your Barangay, Linked.

CivicLink is a Next.js application for barangay public information and resident services. The participating barangay is intentionally configurable and has not yet been selected.

## Stack

- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4
- Supabase Auth and PostgreSQL
- Vercel hosting

## Local setup

1. Install Node.js 20 or later.
2. Install dependencies: `npm ci`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase anon/publishable key to `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Run `npm run dev`.

Do not commit `.env.local`, service-role keys, database passwords, or other secrets.

## Supabase setup

1. Open the Supabase SQL Editor for the CivicLink project.
2. Review and apply migrations in `supabase/migrations/` in timestamp order.
3. Configure Authentication URL settings with the local URL and the deployed Vercel URL.
4. Configure email confirmation and any SMTP provider before inviting real residents.
5. Review RLS policies before storing real resident records.

## Vercel deployment

1. Push this project to the private GitHub repository.
2. Import the repository in Vercel as a Next.js project.
3. Set `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel Environment Variables.
4. Deploy, then add the resulting Vercel URL to Supabase Authentication URL Configuration (Site URL and Redirect URLs).
5. Test registration, email confirmation, login, logout, resident access, and admin authorization before public launch.

## Current implementation status

This repository is a development foundation, not yet a production-ready barangay management system. The public landing page and initial authentication/document workflow are present. Announcements, hotlines, full resident/staff dashboards, document issuance and QR verification, payment handling, appointment/queue management, complaints, reporting, and complete authorization policies still require implementation and testing. Do not enter real resident data until security policies and workflows have been reviewed.
