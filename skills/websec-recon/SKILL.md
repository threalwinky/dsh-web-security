---
name: websec-recon
description: "Authorized web reconnaissance and attack-surface mapping. Use to discover hosts, endpoints, JavaScript and API references, technology fingerprints, and an evidence-tagged inventory without destructive scanning."
---

# Web reconnaissance and surface mapping

## Objective

Build a defensible inventory of the authorized web surface before testing vulnerabilities. The output is an inventory with provenance, not a pile of scanner output.

## Preconditions

- Scope allowlist with hosts, ports, protocols, and paths.
- Permission for active methods, concurrency limits, and scan windows.
- A browser profile, proxy configuration, and test accounts.
- A rule for third-party services: do not scan SaaS, CDNs, or unrelated domains discovered during enumeration unless the authorization covers them.

## Recon workflow

### 1. Normalize the target

Record the primary domains, alternative hostnames, IP ranges, cloud tenants, and application names. Resolve hostnames in an authorized environment and note wildcard or shared-hosting risks so that one hostname is not assumed to mean one application.

### 2. Passive discovery

- TLS certificate transparency and certificate metadata.
- Public DNS, subdomain, ASN, and passive infrastructure records where permitted.
- Search-engine, archive, code-search, and public documentation references.
- `robots.txt`, `sitemap.xml`, security.txt, well-known files, and client downloads.
- Public source repositories, build artifacts, mobile clients, and API documentation.

Passive results are leads, not scope. Confirm ownership and authorization before making active requests.

### 3. Active application mapping

- Baseline unauthenticated and authenticated HTTP responses (status, headers, body, cookies).
- Enumerate routes from the UI, HTML forms, links, JavaScript bundles, source maps, OpenAPI/Swagger, GraphQL schema or introspection output, WSDL, and `.well-known` OAuth/OIDC metadata.
- Inspect client-side API clients, feature flags, storage keys, hidden routes, and error handlers.
- Compare behavior across roles, tenants, and API versions.
- Note where an endpoint is a proxy to another system, a webhook receiver, an import URL, a file processor, or a background job trigger.

### 4. Inventory and prioritize

For each asset or endpoint capture:

| Field | Examples |
|---|---|
| Asset | Hostname, URL, API base, file, mobile backend |
| Discovery source | UI, JavaScript, OpenAPI, header, verified certificate |
| Auth state | anonymous, user, admin, service account |
| Inputs | Path parameter, query, header, cookie, JSON field, XML element, upload |
| Data and side effects | Read/write, money, message delivery, file storage, admin action |
| Confidence | Confirmed, probable, unverified lead |
| Notes | Rate limit observed, WAF behavior, SPA route, version |

Prioritize endpoints that cross a trust boundary, handle authentication or authorization, accept structured input, invoke another service, or mutate state.

## Tooling guardrails

- Prefer a browser plus an intercepting proxy so that every request is attributable to a human decision.
- Use small, explicitly authorized wordlists and low request rates. Pause before any scan that creates load, and never run denial-of-service or password-spraying tools.
- Keep scanner traffic distinguishable and retain the command, target, time, and result.
- Do not upload client JavaScript, credentials, cookies, or user data to third-party services without explicit permission.

Useful tool classes: browser developer tools, an intercepting proxy (Burp Suite or ZAP), `curl`/`httpx` for baselines, and scoped content-discovery tools with a measured rate limit. Only use a tool after checking that its license and the engagement permit it.

## Microsoft surfaces

For SharePoint, Exchange, and Microsoft 365, enumerate only the authorized tenant or on-premises role. Record build/version evidence, endpoint families, and authentication schemes, then pass those observations to `websec-microsoft`. Product endpoints and support lifecycles change; verify current Microsoft documentation instead of relying on a fixed list.

## Safety and evidence

- Avoid destructive methods until authorization explicitly covers them.
- Capture baseline responses, raw requests, and the identity used.
- Record time, source, confidence, and any test object or file created.
- Stop at the first sign of shared infrastructure or data belonging to another customer.

## References

- OWASP WSTG information gathering: https://wstg.owasp.org/latest/
- OWASP WSTG v4.2: https://owasp.org/www-project-web-security-testing-guide/
- OWASP ASVS: https://asvs.dev/v5.0.0/
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- Microsoft SharePoint REST endpoints: https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/complete-basic-operations-using-sharepoint-rest-endpoints
- Microsoft Exchange Web Services: https://learn.microsoft.com/en-us/exchange/client-developer/exchange-web-services/explore-the-ews-managed-api-ews-and-web-services-in-exchange
