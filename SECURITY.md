# Security Policy

## Supported Versions

Security updates and patches are applied to the latest release line on `main`:

| Component | Version | Supported |
| :--- | :--- | :--- |
| OmniDesk Web App (`main`) | `0.1.x` | Yes |
| `omnidesk-voice` (npm SDK) | `0.1.17+` | Yes |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities, credential leaks, or webhook bypasses.

Instead, report vulnerabilities privately via:
- **GitHub Security Advisories:** [Report a vulnerability](https://github.com/toufiqfarhan0/omni-desk/security/advisories/new)

Please include:
1. Affected component (`src/app/api/...`, `packages/widget`, tool webhooks, or auth/session handling).
2. Steps to reproduce or a minimal proof of concept.
3. Expected vs. actual security impact.

We aim to acknowledge reports within **72 hours** and coordinate a fix and disclosure timeline once reproduced.

## Security Practices in OmniDesk

- **API Keys & Secrets:** `NEXT_ASSEMBLYAI_API_KEY`, `SUPABASE_ANON_KEY`, and `SMTP_PASS` remain server-side; the browser widget only receives short-lived session tokens minted by `/api/token`.
- **Environment Configuration:** Copy `.env.example` to `.env` for local development and never commit `.env` or production credentials.
- **Email & Booking Validation:** Spoken email inputs pass normalization and DNS/MX verification before confirmation invites are dispatched.
