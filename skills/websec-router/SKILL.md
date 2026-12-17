---
name: websec-router
description: "Entry point for authorized web security research. Use to confirm scope, choose the right websec specialist, and keep testing safe and evidence-backed."
---

# Web security research router

This is the entry point for an authorized general web application or API assessment. Load one specialist skill at a time; each specialist contains a concrete test matrix and its own evidence requirements.

This pack provides methodology only. It does not include scanners, exploit payloads, or network access. Any tooling you use must be permitted by the engagement and by the local policy.

## Authorization gate

Do not send a request until you can name:

- Target hostnames, URLs, APIs, sites, tenants, and environments.
- The written authorization or the exact bug-bounty scope that covers them.
- Allowed methods, rate limits, time window, excluded systems, and the emergency contact.
- Test accounts and roles, including which records belong to those accounts.
- How evidence and any incidentally observed data will be stored, redacted, and deleted.

If any item is missing, pause and ask the user. A public endpoint is not automatically an authorized target. A staging environment is not automatically safe to exhaust or damage.

## Routing

| Task | Load |
|---|---|
| Lab setup, browser/proxy configuration, scoped CLI tools, OAST, evidence capture | `websec-tooling` |
| Assets, endpoints, JavaScript, APIs, technology fingerprinting | `websec-recon` |
| Cloud-hosted assets, object storage, CDN/edge, serverless/API gateways, metadata/IMDS, IAM, build artifacts | `websec-cloud-web` |
| Login, sessions, MFA, roles, IDOR/BOLA, BFLA | `websec-authz` |
| OAuth/OIDC/SAML/JWT at the protocol level | `websec-oauth-saml` |
| SQL/NoSQL, command, template, LDAP/XPath, XXE, CRLF, deserialization, parser differentials | `websec-injection` |
| SSRF, redirects, CSRF, CORS, classic XSS/DOM, browser-side trust | `websec-client-ssrf` |
| SPA/JavaScript bundles, source maps, browser storage/auth, CSP/Trusted Types, postMessage, service workers, third-party scripts | `websec-modern-client` |
| Request smuggling/desync, cache poisoning/deception, Host/forwarded headers, HTTP/2 | `websec-advanced-http` |
| File uploads, archive/document parsers, REST/WebSocket/SOAP APIs | `websec-upload-api` |
| GraphQL endpoint, schema, operations, subscriptions, federation | `websec-graphql` |
| Workflow, state-machine, business-logic, and race-condition testing | `websec-business-logic` |
| Security headers, TLS, exposed files, error handling, crypto and token hygiene | `websec-config-crypto` |
| Validation, evidence, coverage ledger, severity, remediation, final report | `websec-report` |

Route to the narrowest skill that covers the next question. Load a second skill when the evidence creates a branch, not by default.

## Default workflow

1. **Normalize scope.** Turn the authorization into an allowlist and record it in the working notes. Set up the browser, proxy, and evidence location with `websec-tooling`.
2. **Inventory without noise.** Use `websec-recon`; establish baselines for unauthenticated and authenticated states. Add `websec-cloud-web` for cloud-hosted assets and `websec-modern-client` for SPA/JavaScript architecture.
3. **Map identity and access.** Use `websec-authz` to build the role/object matrix before testing exotic bugs. Use `websec-oauth-saml` when the identity path involves OAuth, OIDC, SAML, or JWT.
4. **Test hypotheses one at a time.** Use the specialist for the suspected class, with minimal probes and an explicit expected-vs-observed signal.
5. **Confirm impact safely.** Use test accounts and owned records. Do not read, change, or exfiltrate data beyond the minimum needed to prove the claim.
6. **Preserve evidence.** Capture the complete request and response, role, object owner, timestamps, and the exact steps. Redact secrets and personal data.
7. **Report and clean up.** Use `websec-report`; include the coverage ledger, remove uploaded files, test objects, and tokens you created, and record what was removed.

## Evidence contract

Every finding should be reproducible from a record containing:

- Target, endpoint, method, and scope reference.
- Account, role, and ownership of the test object.
- Preconditions and the exact sequence of requests.
- The raw request and response (or a safe reproduction with equivalent evidence).
- What was expected, what happened, and why the difference matters.
- Confidentiality, integrity, and availability impact; any prerequisites.
- Remediation advice and any coverage limitations.

## Stop conditions

Stop and contact the user immediately if a test:

- reaches a system or tenant outside the agreed scope;
- accesses real user data, credentials, or secrets beyond a safe proof;
- causes data loss, service instability, account lockout, or message delivery side effects;
- turns out to be a destructive or persistence-changing action; or
- produces a suspected critical vulnerability that may be actively exploited.

## Coverage and source notes

- `references/wstg-coverage.md` maps the OWASP WSTG categories to the specialist skills.
- `references/community-sources.md` lists public skill collections and other references consulted.

## References

- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/ and https://wstg.owasp.org/latest/
- OWASP Top 10: https://owasp.org/Top10/
- OWASP ASVS 5.0: https://asvs.dev/v5.0.0/
- OWASP API Security Top 10 2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- PortSwigger Web Security Academy: https://portswigger.net/web-security
