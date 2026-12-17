# dsh-web-security

Authorized web security research skills for DeepSeek Harness (DSH). This source-distributed skill bundle contributes methodology through the DSH skill service and does not include scanners, exploit payloads, network tools, or automatic scanning.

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
| `websec-router` | Scope/authorization gate, routing, safe workflow, evidence contract |
| `websec-recon` | Passive and active surface discovery, JavaScript/API inventory, prioritization |
| `websec-authz` | Authentication, session, JWT/OAuth/OIDC/SAML, role and object authorization |
| `websec-injection` | SQL/NoSQL, command, SSTI, LDAP/XPath, XXE, CRLF, parser differentials |
| `websec-client-ssrf` | SSRF, redirects, CSRF, CORS, Host/cache/request smuggling, XSS/DOM/CSP |
| `websec-upload-api` | Upload validation, parser chains, REST/GraphQL/WebSocket/SOAP APIs |
| `websec-microsoft` | SharePoint, Exchange/OWA/EWS/ECP, Microsoft 365 and Entra identity surfaces |
| `websec-report` | Validation, redacted evidence, severity, remediation, report structure |

## Usage

Load the router first:

```text
Load websec-router and plan an authorized web assessment of the scoped target.
```

Then let the router select a specialist, or load a specialist directly. In DSH, skills can be loaded by the model when relevant or through the skill command surface. The skills are instructions; they do not create test accounts, send requests, or install tools.

For SharePoint or Exchange web work, start with `websec-microsoft`. For assembly or patch research behind those products, use the separate `dsh-dotnet-skills` bundle and its `dotnetsec-exchange-sharepoint` skill.

## Safety and limitations

- Use only on assets you own or are explicitly authorized to test.
- Respect rate limits, scope exclusions, data-handling rules, and stop conditions.
- The skills deliberately avoid destructive payloads, credential dumping, persistence, and denial-of-service instructions.
- Product details, endpoints, update baselines, and deprecation timelines change. Verify current Microsoft, OWASP, and vendor documentation before relying on them.
- These are methodology notes, not legal advice or a guarantee that a test will be safe.

## Sources

The content is an original synthesis of public guidance, including:

- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/) and [latest WSTG](https://wstg.owasp.org/latest/)
- [OWASP Top 10](https://owasp.org/Top10/)
- [OWASP ASVS 5.0](https://asvs.dev/v5.0.0/)
- [OWASP API Security Top 10 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [Microsoft Learn: SharePoint REST](https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/complete-basic-operations-using-sharepoint-rest-endpoints)
- [Microsoft Learn: Exchange Web Services](https://learn.microsoft.com/en-us/exchange/client-developer/exchange-web-services/explore-the-ews-managed-api-ews-and-web-services-in-exchange)
- [Microsoft Security Update Guide](https://msrc.microsoft.com/update-guide/)
- [Microsoft Learn: Exchange build numbers and release dates](https://learn.microsoft.com/en-us/exchange/new-features/build-numbers-and-release-dates)
- [Microsoft Learn: SharePoint updates](https://learn.microsoft.com/en-us/officeupdates/sharepoint-updates)

## License

MIT. See `LICENSE`.
