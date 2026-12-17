---
name: websec-authz
description: "Authorized authentication, session, and authorization assessment for web apps and APIs. Use for login, MFA, password recovery, JWT/OAuth/OIDC/SAML, session handling, role matrices, IDOR/BOLA, BFLA, tenant isolation, and privilege boundaries."
---

# Authentication, session, and authorization

## Objective

Determine whether the application correctly establishes identity, keeps the session bound to that identity, and enforces access for every object, function, field, and tenant.

Use test accounts and data you own. Do not attempt credential stuffing, password spraying, real-user account takeover, or broad brute force. Test account lockout only if the engagement explicitly permits it and a recovery path is available.

## Build the access matrix first

Collect at least two roles (for example user and admin) and, where relevant, two tenants. For each endpoint record:

- Object type and identifier form (numeric, UUID, slug, composite).
- Owner and tenant of the test object.
- Which roles should read, create, update, delete, or administer it.
- Whether the response differs by role, ownership, or tenant.

## Authentication and session checklist

### Account lifecycle

- Registration: invitation or open signup, duplicate identities, email/phone ownership verification, race conditions.
- Login: error messages, timing, rate limiting, lockout, alternative identifiers, case or Unicode normalization, null-byte and encoding edge cases.
- Password recovery: token entropy and lifetime, single use, binding to the account, host-header influence on the link, response enumeration, reset flow authorization.
- Email and phone change: re-verification, old-address notification, session or token rotation.
- MFA/OTP: enrollment, replay, rate limit, device binding, backup codes, recovery, fallback channels, bypass through alternate login paths.
- Deletion, deactivation, and role changes: stale sessions, API tokens, service accounts, cached pages.

### Session and token handling

- Cookie attributes (`Secure`, `HttpOnly`, `SameSite`), scope, path, and lifetime.
- Rotation at login, privilege change, and logout; server-side invalidation.
- Concurrent-session controls and remember-me tokens.
- Token storage and exposure through URLs, logs, Referer, browser history, or error pages.
- CSRF defenses for cookie-authenticated state changes.

### JWT and OAuth/OIDC

- Signature verification, accepted algorithms, key selection and rotation, issuer, audience, type, expiry, not-before, and required claims.
- Token replay, revocation, refresh-token rotation, and binding to client or sender where designed.
- OAuth/OIDC: exact redirect matching, `state`, PKCE, mix-up, consent, scope, code replay, token leakage, and client authentication.
- Do not treat a decoded or unsigned token as a finding until the server's actual enforcement is tested.

### SAML

- Signature coverage, trust store, audience, recipient, `InResponseTo`, expiry, replay, and attribute mapping.
- Reject unsigned assertions unless the SP explicitly requires otherwise, and verify that the signed element is the element consumed.

## Authorization checklist

### Object and function authorization

- Horizontal access: change an object identifier while keeping the same user.
- Vertical access: call administrative functions as a lower-privileged user.
- Forced browsing to hidden routes, admin pages, API versions, HTTP methods, and static or backup files.
- Property-level access: fields hidden by the UI but returned or writable through the API.
- Batch endpoints, JSON Patch, GraphQL aliases or nested objects, and bulk operations that may skip per-object checks.
- Tenant boundaries, delegated access, shared links, invitation acceptance, and app-only tokens.

### Common failure points

- Checks that use a client-supplied identifier, role, or tenant instead of the server-side session.
- Authorization only in the UI or in one API version.
- Trusting a token claim that a user can influence.
- Missing ownership checks on nested resources or asynchronous jobs.
- File, export, and report endpoints that reuse a shared storage path.

## Evidence and validation

- Use two test accounts and an owned record; show the exact request that changes the outcome.
- Compare expected and observed responses without exfiltrating more data than needed.
- Record the role, object owner, tenant, route, HTTP method, token audience, and time.
- If the impact is account takeover or cross-tenant access, stop and notify the user before continuing.

For protocol-level OAuth, OIDC, SAML, and JWT testing, load `websec-oauth-saml`. For workflow and race-condition testing, load `websec-business-logic`.

## References

- OWASP WSTG authentication and authorization sections: https://wstg.owasp.org/latest/
- OWASP API Security Top 10 2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- OWASP JWT Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html
- OWASP OAuth 2.0 Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/OAuth_2_0_Cheat_Sheet.html
- OWASP SAML Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html
- PortSwigger Web Security Academy access control and authentication topics: https://portswigger.net/web-security
