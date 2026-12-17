# OWASP WSTG coverage map

This map uses the WSTG category names and routes each category to the primary skill and useful secondary skills in this bundle. It is a routing aid, not a certification or a claim that every WSTG test case has been performed. Confirm the current WSTG and ASVS versions for the engagement.

| WSTG category | Primary skill(s) | Secondary skill(s) |
|---|---|---|
| Information Gathering (INFO) | `websec-recon`, `websec-tooling` | `websec-config-crypto`, `websec-cloud-web`, `websec-modern-client` |
| Configuration and Deployment Management (CONF) | `websec-config-crypto`, `websec-recon` | `websec-advanced-http`, `websec-cloud-web` |
| Identity Management (IDNT) | `websec-authz`, `websec-oauth-saml` | `websec-business-logic` |
| Authentication (ATHN) | `websec-authz`, `websec-oauth-saml` | `websec-business-logic` |
| Authorization (ATHZ) | `websec-authz`, `websec-business-logic` | `websec-upload-api` |
| Session Management (SESS) | `websec-authz`, `websec-oauth-saml` | `websec-client-ssrf` |
| Input Validation (INPV) | `websec-injection`, `websec-upload-api` | `websec-advanced-http`, `websec-config-crypto`, `websec-graphql` |
| Error Handling (ERRH) | `websec-config-crypto` | `websec-report` |
| Cryptography (CRYP) | `websec-config-crypto`, `websec-oauth-saml` | `websec-authz` |
| Business Logic (BUSL) | `websec-business-logic` | `websec-upload-api`, `websec-authz` |
| Client-side Testing (CLNT) | `websec-modern-client`, `websec-client-ssrf` | `websec-oauth-saml`, `websec-upload-api` |
| API Testing (APIT) | `websec-upload-api`, `websec-graphql`, `websec-authz` | `websec-oauth-saml`, `websec-business-logic`, `websec-cloud-web` |

## Beyond WSTG

- `websec-cloud-web` covers cloud-hosted storage, CDN/edge behavior, serverless/API gateways, metadata/IMDS, IAM, and build artifacts.
- `websec-graphql` covers GraphQL endpoint/schema discovery, field-level authorization, batching, complexity, subscriptions, and federation.
- `websec-modern-client` covers SPA/JavaScript architecture, source maps, browser storage and auth, CSP/Trusted Types, service workers, and third-party supply chain.

## Typical engagement flow

1. Confirm authorization and scope with `websec-router`.
2. Prepare the browser, proxy, tools, and evidence handling with `websec-tooling`.
3. Inventory the surface with `websec-recon`; add `websec-cloud-web` for cloud-hosted assets and `websec-modern-client` for SPA/JavaScript architecture when relevant.
4. Establish the authentication and authorization matrix with `websec-authz` and `websec-oauth-saml` when protocols are involved.
5. Test each vulnerability class with the narrowest specialist.
6. Track coverage as proved, ruled out, blocked, skipped, or not tested.
7. Validate and report with `websec-report`.

## References

- OWASP WSTG: https://wstg.owasp.org/latest/ and https://owasp.org/www-project-web-security-testing-guide/
- OWASP ASVS: https://asvs.dev/v5.0.0/
- OWASP API Security Top 10 2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
