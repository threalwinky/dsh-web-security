---
name: websec-modern-client
description: "Authorized modern client-side and SPA security testing. Use for JavaScript bundles and source maps, framework routing and state, browser storage and auth, CSP/Trusted Types, postMessage, service workers, third-party scripts, and client-side supply chain."
---

# Modern client-side and SPA security

## Objective

Test the browser-side architecture of a modern application: how code and data reach the client, how it is rendered, how identity is stored and refreshed, and how much trust the server places in the client. Use `websec-client-ssrf` for server-side SSRF/request-integrity work and this skill for JavaScript-heavy client analysis.

## Scope and safety

- Use test accounts and test data. Do not leave stored XSS or malicious service workers where real users can load them.
- Do not upload target bundles, source maps, cookies, or private code to third-party scanners without permission.
- Do not disable or bypass browser security controls in a way that affects other users or the production environment.
- Keep a proof minimal: a harmless marker or controlled console output is usually sufficient.

## Architecture map

- Framework and rendering model: React/Vue/Angular/Svelte, SSR/SSG/CSR, hydration, islands, microfrontends, module federation.
- Routes, client-side guards, API clients, base URLs, feature flags, environment configuration, and build metadata.
- Scripts, chunks, source maps, public build files, service workers, workers, iframes, and third-party integrations.
- Token/cookie storage, refresh flow, logout, session synchronization across tabs, and client-side authorization decisions.

## Checklist

### JavaScript and source exposure

- Public source maps and original source, build manifests, chunk maps, comments, configuration, secrets, and hidden endpoints.
- Feature flags, admin routes, debug modes, and client-side permission checks that can be seen or changed.
- Whether sensitive data is embedded in the bundle or fetched before authorization.

### DOM and rendering

- Sources and sinks for DOM XSS: URL/location, storage, `postMessage`, server responses, and third-party data.
- Framework raw-HTML APIs, client-side templating, `innerHTML`, `eval`-like APIs, and URL/browser APIs.
- Sanitizer context, DOM clobbering, and markup that changes after sanitization.

### Browser controls

- Content Security Policy: enforcement vs report-only, nonces/hashes, third-party origins, and whether the policy actually constrains the relevant execution.
- Trusted Types and other browser isolation features where deployed.
- `postMessage`: sender/receiver origin checks, target origin, `event.source`, iframe sandboxing, and `window.opener`.
- Service workers: scope, cache strategy, update lifecycle, offline data, and whether cached content can be poisoned or retained past logout.

### Client-side identity and state

- Token storage in localStorage/sessionStorage/IndexedDB vs cookies; cookie flags; XSS-to-session impact.
- CSRF, clickjacking, refresh-token rotation, logout, and stale client state after account/role change.
- Client-side authorization guards vs server-side enforcement; route guards, hidden UI, and tampered state.

### Third-party and supply chain

- Subresource integrity, CDN origin trust, third-party scripts, tag managers, and embedded frames.
- npm dependency/lockfile risks, outdated libraries, build-time scripts, and client-side package exposure.
- WebViews/hybrid bridges, deep links, and native callbacks where applicable.

## Workflow

1. Baseline the app in an isolated browser profile and identify the framework/rendering model.
2. Map routes, API clients, bundles, source maps, and storage using developer tools and a proxy.
3. Review authentication and sensitive state before testing injection sinks.
4. Test a benign marker in the relevant rendering context; capture source/sink and CSP evidence.
5. Test storage, service-worker, and cross-window behavior with test accounts.
6. Confirm whether the server independently enforces authorization and validation.
7. Clean up test content, service workers, and local storage.

## Evidence

- Origin, route, browser, framework, and build asset/version.
- Test account and state before/after.
- Source-to-sink path, script or DOM excerpt, and the exact browser behavior.
- CSP/Trusted Types/service-worker evidence and whether the issue bypasses a real control.
- Impact, prerequisites, and remediation.

## References

- OWASP WSTG client-side testing: https://wstg.owasp.org/latest/
- OWASP DOM-based XSS prevention: https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html
- OWASP Content Security Policy Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- OWASP CSRF Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- PortSwigger cross-site scripting: https://portswigger.net/web-security/cross-site-scripting
- MDN `postMessage`: https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage
- MDN Service Worker API: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
