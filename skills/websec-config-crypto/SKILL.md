---
name: websec-config-crypto
description: "Authorized web configuration, deployment, error-handling, and cryptography review. Use for security headers, TLS, exposed files and debug surfaces, cookie and token hygiene, key management, and information disclosure."
---

# Configuration, deployment, and cryptography

## Objective

Find issues in how the application is deployed and configured: missing protections, exposed build or debug surfaces, weak transport settings, unsafe secrets handling, and cryptography that does not match the threat model.

## Configuration and deployment

### HTTP surface

- Allowed methods, method override behavior, automatic handlers, WebDAV, extensionless URLs, and alternate path normalization.
- Directory browsing, default documents, backup files, source maps, `.git`, `.env`, editor files, and deployment artifacts.
- Administrative interfaces, health checks, metrics, prototypes, GraphQL/Swagger consoles, and environments that should not be public.
- Caching behavior and CDN/WAF presence; do not try to defeat the user's own defensive controls outside scope.

### Security headers

Review, but do not treat presence alone as a finding:

- Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options, frame protections, Referrer-Policy, Permissions-Policy.
- Cross-Origin-Opener-Policy, Cross-Origin-Embedder-Policy, Cross-Origin-Resource-Policy where the application uses them.
- Cache-Control for sensitive responses; CORS is covered separately in `websec-client-ssrf`.

Evaluate whether a header is enforced on the relevant route and whether a missing header has a realistic impact. A CSP that exists but permits the relevant execution is different from a CSP that blocks it.

### TLS and transport

- Certificate chain, hostname, expiry, and protocol/cipher support.
- HTTP-to-HTTPS redirects and HSTS scope; check cookies and responses for mixed content.
- Internal hostnames, version banners, server headers, and detailed error pages that leak deployment details.

Use read-only inspection such as `openssl s_client` or an authorized TLS scanner. Do not run downgrade or resource-exhaustion tests against production.

### Secrets and environment separation

- Secrets in JavaScript bundles, source maps, configuration endpoints, logs, or error responses.
- Development/test settings in production (debug pages, verbose errors, test credentials, feature switches).
- Build metadata, source paths, stack traces, health and diagnostics endpoints.

## Error handling

- Stack traces and exception details in HTTP responses, GraphQL errors, SOAP faults, or async job results.
- Differential 401/403/404/500 behavior that reveals object existence or internal state.
- Detail leakage in validation errors, redirects, headers, or timing.
- Logs and monitoring: are failures recorded, and do they include secrets?

## Cryptography and secrets hygiene

Review the use, not just presence, of:

| Area | Checks |
|---|---|
| Password and token storage | Slow adaptive password hashing where used; no reversible password storage; adequate token entropy |
| Sessions/cookies | Secure, HttpOnly, SameSite where appropriate; rotation and revocation |
| Key management | Key source, scope, rotation, separation between environments, least privilege |
| TLS termination | TLS version, ciphers, certificate validation, pinning where designed |
| JWT/JOSE | Algorithm and key validation, issuer/audience/expiry, key rotation, signature verification |
| Encryption | Approved algorithms, unique IV/nonce, authenticated encryption where needed, no custom crypto |
| Randomness | Cryptographically secure generators for tokens, reset links, and identifiers |

Do not attempt to crack real credentials or brute-force production secrets. Use synthetic data and a lab to validate a specific strength claim.

## Workflow

1. Identify the environment, technology stack, and intended security properties.
2. Baseline headers, TLS, cookies, error pages, and exposed files.
3. Select one configuration difference or disclosure path per hypothesis.
4. Verify it with a minimal read-only request and a known-positive/control comparison.
5. Distinguish a security weakness from a compliance/style preference.
6. Record the exact setting, response, and impact.

## Evidence

- URL, method, role, and timestamp.
- The exact header, TLS handshake, file, error page, or configuration setting observed.
- The expected property and why the observed state violates it.
- Impact and prerequisites; avoid overstating a missing header as a standalone vulnerability.
- Remediation and coverage limitations.

## References

- OWASP WSTG configuration, cryptography, and error handling: https://wstg.owasp.org/latest/
- OWASP Secure Headers Project: https://owasp.org/www-project-secure-headers/
- OWASP ASVS: https://asvs.dev/v5.0.0/
- OWASP Top 10: https://owasp.org/Top10/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
