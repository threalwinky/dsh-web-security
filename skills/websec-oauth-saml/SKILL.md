---
name: websec-oauth-saml
description: "Authorized OAuth 2.0, OpenID Connect, SAML, and JWT security testing. Use for redirect URI, state/nonce/PKCE, token audience, consent, SSO, assertion validation, signature wrapping, key selection, and session/token boundaries."
---

# OAuth, OpenID Connect, SAML, and JWT

## Objective

Test whether an identity protocol is implemented according to its security requirements and whether the application binds the resulting identity, audience, scopes, and session to the correct user and client.

## Scope and safety

- Use a test identity provider, test tenant, and test accounts. Do not attack an IdP-wide service, a shared SSO provider, or a third-party app.
- Do not use a real user's token, session, or mailbox. If a test would create a real account, send a real message, or grant a real permission, get explicit approval first.
- Limit probes: a protocol test should not lock accounts, flood consent screens, or create persistent app grants you do not clean up.
- Stop if you can access another user's session, admin role, or tenant. Preserve only the minimum evidence and report it.

## Map the protocol

Record:

- Client type: web, SPA, native, service, or confidential client.
- Grants and response types: authorization code, client credentials, device code, refresh; implicit or hybrid only as legacy behavior.
- Authorization endpoint, token endpoint, userinfo, JWKS, logout, and metadata (`.well-known/openid-configuration`, SAML metadata).
- Scopes, audiences, claims, token format (opaque vs JWT), key rotation, session cookie, refresh policy.
- Identity mapping: how a claim, email, subject, NameID, or attribute becomes a local user, role, or tenant.
- Trust store, certificate rotation, multi-tenant registration, and admin-consent state.

## OAuth 2.0 and OIDC checklist

### Redirect and client binding

- Exact redirect URI matching; wildcard, prefix, path traversal, open redirect, scheme, port, loopback, and mobile deep-link handling.
- Authorization code replay, code injection, mix-up between IdPs, PKCE downgrade, and state/nonce binding.
- Token leakage through Referer, browser history, postMessage, fragments, logs, XSS, or a permissive CORS origin.

### Tokens and claims

- Signature verification; accepted algorithm; `iss`, `aud`, `azp`, `exp`, `nbf`, `iat`, `sub`, `nonce`, and required scopes.
- Access-token type and audience; resource server enforcement, not just the client's belief.
- Refresh-token rotation, revocation, reuse detection, and binding to the client or sender.
- Token storage and transmission: cookies vs browser storage, `HttpOnly`, `Secure`, `SameSite`, and CSRF exposure.

### Flows and consent

- Consent page: scope display, CSRF, clickjacking, redirect after consent, and user/tenant binding.
- Multi-tenant client registration, dynamic client registration, app permissions, admin consent, and overbroad scopes.
- Device flow: user-code binding, polling rate, and confirmation.
- Browser-based apps: follow current OAuth security guidance; prefer a backend-for-frontend or other architecture that keeps tokens away from untrusted JavaScript where appropriate.

## SAML checklist

- Is the assertion signature verified over the element that is actually consumed? Check XML signature wrapping, canonicalization, duplicate IDs, and comment/namespace handling at a high level.
- Validate Issuer, Audience, Recipient, Destination, `NotBefore`/`NotOnOrAfter`, `InResponseTo`, and assertion replay.
- Check trust-store and certificate-rollover behavior; do not trust a certificate supplied only by the request.
- Test SP-initiated and IdP-initiated flows, artifact/POST/redirect bindings, and response/assertion confusion.
- Check attribute mapping, NameID normalization, role/admin group mapping, JIT provisioning, and session/logout (SLO) behavior.
- Verify that admin or sensitive roles cannot be injected through a user-controlled attribute.

## JWT and JOSE checklist

- Do not stop at decoding a token. Verify what the server enforces.
- Check algorithm acceptance, signature verification, key selection (`kid`, JWKS, `jku`, `x5u`), and key-rotation behavior.
- Check issuer/audience/expiry, token type, claim types, and whether a client-supplied token is confused with a server-issued one.
- Check replay and revocation; test logout and password reset with a still-valid token.

## Test workflow

1. Baseline a successful login for each test user.
2. Capture the authorization request, callback, token exchange, session cookie, and any refresh or logout.
3. Mutate one parameter or trust decision at a time; compare to the control.
4. Determine whether the server enforces the check, or only the browser/UI does.
5. Prove impact with test users and no real personal data.
6. Record every precondition and the exact trust boundary that failed.

## Evidence

- Protocol, flow, client ID, redirect URI, scope, audience, and issuer.
- Test users and roles; token claims redacted where not needed.
- The request/response or SAML message excerpt that demonstrates the difference.
- The server-side enforcement point and why it is missing or insufficient.
- Impact, prerequisites, and cleanup of sessions, grants, and test users.

## References

- RFC 9700, OAuth 2.0 Security Best Current Practice: https://www.rfc-editor.org/rfc/rfc9700.html
- RFC 10017, OAuth 2.0 for Browser-Based Applications: https://www.rfc-editor.org/rfc/rfc10017.html
- OpenID Connect Core 1.0: https://openid.net/specs/openid-connect-core-1_0.html
- RFC 6749, OAuth 2.0: https://www.rfc-editor.org/rfc/rfc6749.html
- RFC 7636, PKCE: https://www.rfc-editor.org/rfc/rfc7636.html
- RFC 9449, DPoP: https://www.rfc-editor.org/rfc/rfc9449.html
- OWASP JWT Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html
- OWASP OAuth 2.0 Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/OAuth_2_0_Cheat_Sheet.html
- OWASP SAML Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html
- PortSwigger Web Security Academy: https://portswigger.net/web-security
