---
name: websec-client-ssrf
description: "Authorized SSRF, redirect, CSRF, CORS, Host-header, cache, request-smuggling, and client-side web testing. Use for server-side request forgery, browser trust boundaries, XSS/DOM/CSP, postMessage, and related request-integrity hypotheses."
---

# SSRF, request integrity, and client-side trust boundaries

## Objective

Test where a request or a browser decision crosses a trust boundary: a server fetching a user-supplied URL, a proxy interpreting a request differently from its backend, a browser sending credentials to the wrong origin, or untrusted content executing in a user's session.

All testing is limited to authorized hosts, approved collaborators, and test accounts. Do not use a target's infrastructure to reach production systems or other customers.

## Server-side request forgery

### Where to look

- URL parameters and JSON fields used for imports, previews, screenshots, PDFs, webhooks, link unfurling, translations, or remote configuration.
- Redirects followed by the server.
- File and image fetch logic that accepts a URL or a hostname.
- XML parsers that resolve external entities.
- DNS names that can be influenced by the tester.

### Safe workflow

1. Confirm the feature is authorized to make outbound requests.
2. Use an approved out-of-band collaborator to prove a blind request, or a controlled test service reachable from the target network.
3. Test only the allowed callback destination and protocol. Do not probe internal metadata, localhost, or unrelated networks unless the engagement explicitly authorizes that class and destination.
4. Check redirect handling, URL parser differences, allowlist implementation, and DNS resolution behavior.
5. Stop if the response exposes internal information or another tenant's data.

### Evidence

Record the original input, the callback identity, the time, the destination reached, and whether the request was direct, redirected, or resolved through a different parser. Distinguish a harmless fetch from an impact that crosses an authorization boundary.

## Redirects, CSRF, CORS, and Host header

| Area | Checks |
|---|---|
| Open redirect | Redirect parameters, relative URL handling, allowlist bypass, chained redirects in auth flows |
| CSRF | State-changing routes, token binding, `SameSite`, content-type handling, method override, login/logout CSRF |
| CORS | Origin reflection, `null` origin, credentialed cross-origin access, wildcard, subdomain trust |
| Host header | Absolute links in password resets, cache keys, routing, tenant selection, callback URLs |
| Web cache | Unkeyed headers, cache-key normalization, cache deception, poisoning of shared responses |
| Request smuggling | `Content-Length`/`Transfer-Encoding` ambiguity, HTTP/1.1 vs HTTP/2, front-end/back-end differences |

Request smuggling and cache poisoning can affect other users. Only test them where the authorization explicitly permits it and where you can stop safely. Do not use load, queue exhaustion, or cache flooding as a proof.

## Client-side testing

### XSS and DOM sinks

- Map input sources (URL, fragment, `postMessage`, storage, API response, third-party content) to sinks (HTML, attribute, URL, script, CSS, `eval`, `innerHTML`, template rendering).
- Test reflected, stored, and DOM-based contexts with a benign marker in your own account.
- Check sanitizer behavior, allowlists, mutation XSS classes, and browser parser differences.
- Do not leave a stored payload where another user will view it; delete test content after verification.

### Browser controls

- Content Security Policy: whether it is present, whether it restricts the relevant execution context, and whether reported weaknesses are actually exploitable in the app.
- Trusted Types, sandboxed iframes, `postMessage` origin validation, and cross-window communication.
- Client-side storage, service workers, cached responses, source maps, and build-time feature flags.
- Prototype pollution reachable through URL, JSON, or query-string parsers, and its effect on client libraries.

## Evidence and safety

- Use a test account; never execute code in another user's session.
- Prefer proof of reflection or controlled execution over damaging a UI.
- Capture baseline and modified requests, browser console output, the document origin, and any CSP/header evidence.
- Separate confirmed impact from a hardening observation.

For request smuggling, cache poisoning, Host/forwarded-header trust, and HTTP/2 desync, load `websec-advanced-http`. For SPA/JavaScript bundles, source maps, browser storage, service workers, and third-party scripts, load `websec-modern-client`.

## References

- OWASP SSRF Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- OWASP CSRF Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- OWASP XSS Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- OWASP WSTG: https://wstg.owasp.org/latest/
