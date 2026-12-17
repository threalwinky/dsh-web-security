---
name: websec-report
description: "Convert authorized web-security observations into reproducible findings: validate safely, capture redacted evidence, maintain a coverage ledger, assign severity defensibly, and write an actionable report."
---

# Validation, evidence, and reporting

## Objective

Turn a promising observation into a finding that another person can reproduce and fix. Keep the distinction between a confirmed issue, a suspected issue, and a hardening observation explicit.

## Validation

- Reproduce with the least-privilege test account and the smallest request that demonstrates the difference.
- Confirm expected versus observed behavior twice where practical, and include a control request.
- Establish preconditions: role, ownership, tenant, feature flag, version, enabled protocol, or required integration.
- Prove impact with synthetic data. If real data is accidentally encountered, stop, minimize, and notify the user.
- Delete test objects, uploads, tokens, and temporary users after capturing evidence.

Do not upgrade an issue to critical solely because a payload was accepted. Impact must follow from what the application actually did.

## Evidence record

Store for every finding:

- Target and scope reference, endpoint, method, protocol.
- Date/time, tester, and account/role used.
- Test object identifier, owner, and tenant.
- The exact request and response, or a minimal reproduction with equivalent evidence.
- Relevant headers, cookies, token claims, logs, or screenshots.
- Reproduction steps and the preconditions.
- Expected behavior, observed behavior, and root cause.
- Confidentiality, integrity, and availability impact.
- Remediation advice and references.
- Coverage limitations and anything left unverified.

Redact passwords, tokens, secrets, and personal data. Store evidence in the agreed location with access controls, and delete it according to the engagement terms.

## Report structure

1. **Summary:** scope, dates, methodology, and the highest-impact findings.
2. **Scope and authorization:** targets, excluded systems, constraints, and limitations.
3. **Findings:** one section per finding with severity, affected endpoint, prerequisites, reproduction, evidence, impact, root cause, remediation, references.
4. **Coverage ledger:** each tested class or hypothesis marked proved, ruled out, blocked, skipped, or not tested, with a reason.
5. **Hardening observations:** non-vulnerability improvements kept separate from findings.
6. **Cleanup and retest:** test data removed, open questions, retest instructions.

## Coverage ledger

Keep a ledger while you work, not after. A usable row records the area, status, evidence, and reason:

| Area | Status | Evidence | Reason or next step |
|---|---|---|---|
| Object authorization | proved | `findings/idor-orders.md` | Two-account reproduction |
| Request smuggling | skipped | — | Out of scope; shared front-end |
| CSP bypass | ruled out | `notes/csp.md` | Tested three contexts; no execution |

Status values: `proved`, `ruled out`, `blocked`, `skipped`, `not tested`. A ruled-out result is valuable coverage; a skipped item must say whether it was a scope, time, access, or safety decision. The WSTG coverage map exposed by `websec-router` is a starting checklist, not a requirement to test everything.

## Severity

Use a consistent method such as CVSS or the engagement's rubric. Explain the factors: prerequisites, authentication, user interaction, scope change, and impact. Do not inflate severity for a theoretical chain that you did not validate.

## Remediation

Prefer concrete, maintainable fixes:

- parameterization and output encoding;
- server-side authorization checks on every object and function;
- allowlists and strict parsers;
- signed or encrypted state;
- safe defaults and removed legacy protocols;
- least-privilege identities and scoped tokens;
- rate limiting, monitoring, and audit logging where appropriate.

## References

- OWASP WSTG reporting: https://owasp.org/www-project-web-security-testing-guide/
- OWASP ASVS 5.0: https://asvs.dev/v5.0.0/
- OWASP Top 10: https://owasp.org/Top10/
- PortSwigger Web Security Academy: https://portswigger.net/web-security
