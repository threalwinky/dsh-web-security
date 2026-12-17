# dsh-web-security

Authorized general web security research skills for DeepSeek Harness (DSH). This source-distributed skill bundle contributes methodology through the DSH skill service and does not include scanners, exploit payloads, network tools, or automatic scanning.

## Installation

Requirements: DSH `0.3.0-rc.3` or a later `0.3.x`, and Node.js 22.19 or newer.

Install from GitHub:

```sh
dsh plugin --profile web add github:threalwinky/dsh-web-security
```

Or clone the repository and add the checkout directory from **Plugins → Add plugin**. Restart DSH if the host reports that a restart is required. The DSH bundle row id is `web-security-skills`.

This package is marked private and is distributed from GitHub rather than npm.

## Skills

| Skill | Purpose |
|---|---|
| `websec-router` | Scope/authorization gate, routing, WSTG map, safe workflow, evidence contract |
| `websec-tooling` | Browser/proxy lab, scoped CLI tools, OAST, rate limits, evidence capture |
| `websec-recon` | Passive and active surface discovery, JavaScript/API inventory, prioritization |
| `websec-cloud-web` | Object storage, CDN/edge, serverless/API gateways, metadata/IMDS, IAM, secrets |
| `websec-authz` | Authentication, session, MFA, roles, IDOR/BOLA/BFLA, access boundaries |
| `websec-oauth-saml` | OAuth/OIDC/SAML/JWT protocol testing, redirect URI, token audience, SSO |
| `websec-injection` | SQL/NoSQL, command, SSTI, LDAP/XPath, XXE, CRLF, parser differentials |
| `websec-client-ssrf` | SSRF, redirects, CSRF, CORS, XSS/DOM/CSP, postMessage, browser trust |
| `websec-modern-client` | SPA/JS bundles, source maps, browser auth/storage, CSP/Trusted Types, service workers, third-party supply chain |
| `websec-advanced-http` | Request smuggling/desync, cache poisoning, Host/forwarded headers, HTTP/2 |
| `websec-upload-api` | Upload validation, parser chains, REST/WebSocket/SOAP APIs |
| `websec-graphql` | GraphQL endpoint/schema, field authorization, aliases/batching, subscriptions, federation |
| `websec-business-logic` | Workflow/state-machine flaws, limits, approvals, race conditions |
| `websec-config-crypto` | Security headers, TLS, exposed files, errors, crypto and token hygiene |
| `websec-report` | Validation, redacted evidence, coverage ledger, severity, remediation |

## Usage

Load the router first:

```text
Load websec-router and plan an authorized web assessment of the scoped target.
```

Then let the router select a specialist, or load a specialist directly. In DSH, skills can be loaded by the model when relevant or through the skill command surface. The skills are instructions; they do not create test accounts, send requests, or install tools.

For .NET-specific web or assembly work, use the separate `dsh-dotnet-skills` bundle.

## Safety and limitations

- Use only on assets you own or are explicitly authorized to test.
- Respect rate limits, scope exclusions, data-handling rules, and stop conditions.
- The skills deliberately avoid destructive payloads, credential dumping, persistence, and denial-of-service instructions.
- Product details, endpoints, and deprecation timelines change. Verify current OWASP, protocol, and vendor documentation before relying on them.
- These are methodology notes, not legal advice or a guarantee that a test will be safe.

## Coverage and references

- [OWASP WSTG coverage map](skills/websec-router/references/wstg-coverage.md)
- [Community skill collections and other sources](skills/websec-router/references/community-sources.md)

## Sources

The content is an original synthesis of public guidance, including:

- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/) and [latest WSTG](https://wstg.owasp.org/latest/)
- [OWASP Top 10](https://owasp.org/Top10/)
- [OWASP ASVS 5.0](https://asvs.dev/v5.0.0/)
- [OWASP API Security Top 10 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [GraphQL security](https://graphql.org/learn/security/)
- [OWASP GraphQL Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html)
- [OWASP Cloud-Native Application Security Top 10](https://owasp.org/www-project-cloud-native-application-security-top-10/)
- [OWASP DOM-based XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
- [RFC 9700: OAuth 2.0 Security Best Current Practice](https://www.rfc-editor.org/rfc/rfc9700.html)
- [RFC 10017: OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017.html)
- [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html)
- [WSTG business logic testing](https://wstg.owasp.org/latest/14-Business_Logic/)
- [PortSwigger: race conditions](https://portswigger.net/web-security/race-conditions)
- [PortSwigger: request smuggling](https://portswigger.net/web-security/request-smuggling)
- [PortSwigger: web cache poisoning](https://portswigger.net/web-security/web-cache-poisoning)

## License

MIT. See `LICENSE`.
