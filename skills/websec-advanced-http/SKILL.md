---
name: websec-advanced-http
description: "Authorized advanced HTTP request-integrity testing. Use for request smuggling and desync, cache poisoning or deception, Host/forwarded-header trust, HTTP/2 downgrade, proxy behavior, and carefully scoped shared-cache tests."
---

# Advanced HTTP request integrity

## Objective

Test whether intermediaries in the request path parse, route, cache, or forward a request differently from the application. Findings in this class can affect other users or shared cache state, so authorization and safe stop conditions are essential.

## Preconditions

- Explicit authorization for the target, its front-end proxies, CDN/load balancers, and any shared cache involved.
- A lab or staging replica where possible. A production test is only acceptable when the engagement explicitly permits it and the user accepts the risk of cross-user impact.
- A controlled test backend or an approved unique marker; never use another user's request as the signal.
- A low request budget and a written stop plan.

If you cannot identify the front-end/back-end chain or the cache behavior, do not run cache or timing probes. Verify the architecture first.

## Request smuggling and desync

Look for differences between two HTTP processing layers:

- conflicting `Content-Length` and `Transfer-Encoding` handling;
- chunked parsing, line endings, whitespace, or header-name normalization;
- HTTP/2 to HTTP/1.1 downgrade and connection-specific headers;
- request tunnelling and response-queue effects;
- front-end filtering that the backend does not apply (or vice versa).

Use only timing, status, or controlled-response signals in an authorized lab. Avoid payloads that poison a shared connection, target other users, or exhaust a component. If responses start including data you did not request, stop immediately and preserve the evidence.

Tool classes include an intercepting proxy's manual Repeater, proxy history comparison, and a controlled HTTP/2 client. Record the exact byte/header difference that changes the outcome.

## Web cache poisoning and deception

- Identify cache keys, cacheable routes, `Vary` behavior, and the CDN's normalization rules.
- Look for unkeyed inputs that affect the response: headers, cookies, path encodings, query order, fragments, locale parameters.
- Check whether a cached response can be served to a different path, user class, host, or language.
- Test one cache key at a time and prefer a controlled cache or lab. Do not flood a production cache or poison pages other users rely on.
- For cache deception, verify that the origin actually caches a sensitive response under a misleading extension/path; do not retrieve real user data.

## Host and forwarded headers

- Absolute URL generation in password-reset, invitation, OAuth callback, or webhook links.
- Routing and tenant selection based on `Host`, `X-Forwarded-Host`, `X-Original-URL`, `X-Rewrite-URL`, or `Forwarded`.
- Allowlist and proxy trust boundaries: does the application trust a client-supplied forwarded header?
- Cache behavior when Host or forwarded headers vary.

Do not use these techniques to reach internal systems or unrelated tenants unless that destination is explicitly in scope.

## HTTP/2 and protocol edges

- h2c upgrade behavior, pseudo-header validation, forbidden headers, and connection coalescing.
- WebSocket upgrade and origin checks; message-level authorization is covered by `websec-upload-api`.
- gRPC/HTTP2 streaming and proxy translation only when the service is authorized and the test preserves integrity.

## Method

1. Baseline the request/response chain and confirm caching/proxy behavior with a harmless unique value.
2. State one parser or cache hypothesis.
3. Send the minimal differential probe; compare with a control.
4. Stop before any cross-user effect. Confirm in a lab if possible.
5. Record the exact intermediary behavior and its security consequence.

## Stop conditions

Stop immediately if:

- a response contains another user's or another tenant's data;
- a cache serves an unintended response to subsequent requests;
- a connection or component becomes unstable;
- a probe affects shared infrastructure or production users.

Report the observation without continuing to weaponize it.

## Evidence

- Front-end/back-end hypothesis and the evidence for it.
- Baseline and probe requests, including exact headers and connection behavior.
- The observed response difference, timing, or cache state.
- Why it crosses a trust boundary and who could be affected.
- Test environment, request count, and cleanup/stop confirmations.

For CDN/edge and cloud-hosted origin configuration, load `websec-cloud-web`.

## References

- PortSwigger request smuggling: https://portswigger.net/web-security/request-smuggling
- PortSwigger web cache poisoning: https://portswigger.net/web-security/web-cache-poisoning
- PortSwigger host header attacks: https://portswigger.net/web-security/host-header
- HTTP/1.1: https://www.rfc-editor.org/rfc/rfc9112.html
- HTTP/2: https://www.rfc-editor.org/rfc/rfc9113.html
- OWASP WSTG: https://wstg.owasp.org/latest/
