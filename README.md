# Shkolla 28 Nëntori — TESTET

Next.js + Supabase starter for the school test-calendar workflow.

## Supabase project

Project ref: `lxjrcizgtknwykrepdzd`
URL: `https://lxjrcizgtknwykrepdzd.supabase.co`

The database schema, RLS policies, and DB-level cap of two approved tests per class/day have been applied.

## Run locally

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. `npm install`
4. `npm run dev`
5. Open http://localhost:3000

## Important before school-wide rollout

- In Supabase Auth settings, configure email confirmation, SMTP delivery, password policy, and mandatory MFA/AAL2. The UI currently contains a sign-in / OTP flow scaffold; verify the MFA enforcement policy and user enrollment flow before production use. Supabase email OTP is not equivalent to password + a separately enforced MFA factor.
- The designated Super Admin email `ropodcast1@gmail.com` gets the `admin` role only when that user signs up after the trigger change. The profile query currently returned no matching user; create/confirm that auth account, then verify its role in `public.profiles`.
- The teacher creation button is currently a placeholder. Secure teacher account creation should use a Supabase Edge Function with service-role secret stored as a function secret, never in the browser. Admin-created teacher/student accounts and assignments should be completed before real school use.
- The current UI is a functional starter, not production-complete: tables do not yet include all relational display joins; student class/homeroom onboarding, admin assignment CRUD, notification delivery, rescheduling/edit flows, audit-event writes, and class-scoped teacher calendar filtering need completion.
- Apply RLS and use non-sensitive test accounts to verify every role. Do not import real students until the school approves its privacy and account-management process.

## Database invariants

- Pending requests do not count against daily test cap.
- Only approved tests count.
- The DB trigger serializes approval/reschedule checks with a transaction advisory lock.
- The database blocks an approval/reschedule when a class already has two approved tests for that date.
