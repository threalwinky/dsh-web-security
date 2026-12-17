---
name: websec-microsoft
description: "Authorized Microsoft web-surface assessment for SharePoint, Exchange/OWA/EWS/ECP, and Microsoft 365. Use to map endpoints, authentication and hybrid identity, sharing and consent settings, product build baselines, and safe business-impact testing."
---

# Microsoft web surfaces: SharePoint, Exchange, and Microsoft 365

## Preconditions

Use only your own tenant, an explicitly authorized test tenant, or an authorized on-premises lab. Do not test a customer's tenant based on a public bug-bounty policy unless that policy explicitly covers it and you have accepted its rules. Never access another tenant's data to prove an impact.

Record:

- Cloud or on-premises deployment, tenant ID, on-premises hostnames, roles, and build numbers.
- Authorized users, sites, mailboxes, applications, and data sets.
- Allowed authentication methods and any legacy protocols approved for testing.
- Rate limits, maintenance windows, contacts, and stop conditions.

## Surface map

### SharePoint

- Site collections, web applications, tenant administration, and OneDrive-connected content.
- SharePoint REST (`_api`), CSOM, legacy `_vti_bin` endpoints, pages, web parts, app catalogs, and add-in registrations.
- Sharing models: anonymous links, guest access, external sharing policies, organization-wide links.
- App-only/Entra ID permissions, site-level roles, custom scripts, and tenant settings.

### Exchange

- Outlook on the web/OWA, ECP, EWS, Autodiscover, and any authorized remote PowerShell surface.
- Mailboxes, shared mailboxes, delegates, forwarding, transport rules, and application permissions.
- Exchange Online vs Exchange Server; for Exchange Online, verify current Microsoft deprecation and migration guidance before choosing EWS as a test target.

### Microsoft 365 and identity

- Entra ID authentication, conditional access, MFA, guest users, app registrations, and OAuth consent.
- Service principals, managed identities, scopes, roles, and overprivileged applications.
- Hybrid identity synchronization, federation, and cross-tenant access settings.

## Authentication and configuration checklist

| Area | Questions |
|---|---|
| Authentication | Modern auth/OAuth2, forms-based auth, NTLM/Kerberos, anonymous access, app-only, token audience |
| Authorization | Site/mailbox permissions, role assignments, sharing links, app permissions, tenant administration |
| Legacy exposure | Legacy auth protocols, basic auth, EWS/OWA reachability, unused services or endpoints |
| Client integration | App registrations, consent grants, redirect URIs, custom domains, webhooks |
| Patch baseline | Product build, latest cumulative/security update, support lifecycle, Microsoft Security Update Guide |
| Data flow | External sharing, mail flow, forwarders, connectors, connector credentials, logs and retention |

## Assessment workflow

1. Confirm the environment and authorization; identify the tenant, site collections, mailboxes, and on-premises roles.
2. Baseline build/version and configuration from the authorized admin surface, logs, or documented inventory. Do not use an exploit to obtain a build number.
3. Map endpoints and authentication flows; verify that both anonymous and authenticated paths are understood.
4. Review access-control decisions with owned test content and test users.
5. Test one hypothesis at a time using low-impact requests. Avoid mailbox flooding, mass enumeration, lockout, or broad permission changes.
6. For any suspected patch-derived vulnerability, switch to `dotnetsec-exchange-sharepoint` for assembly and update analysis; do not rely on version strings alone.
7. Report configuration issues separately from exploitability. A hardening gap is not automatically a vulnerability.

## High-value hypothesis classes

These are research directions, not a claim that a product is vulnerable:

- Broken object/function access across sites, mailboxes, groups, or tenant boundaries.
- Authentication and token confusion across legacy and modern endpoints.
- Unsafe handling of uploaded files, attachments, or structured XML/JSON.
- Server-side fetch or preview features that cross a network boundary.
- Unsafe serialization or state management (use the .NET specialist).
- Information disclosure through errors, metadata, version headers, or directory behavior.
- Overbroad app registration, consent, or delegated permissions.

## Safety

- No brute force, password spraying, mass mailbox enumeration, destructive changes, or data exfiltration.
- Do not change tenant-wide settings, sharing policies, role assignments, or transport rules without explicit change approval.
- Use synthetic test content and a dedicated test site or mailbox.
- Preserve and redact evidence; mailbox content may contain personal or regulated data.
- Stop immediately if production availability, mail flow, or another tenant is affected.

## References

- Microsoft SharePoint REST endpoints: https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/complete-basic-operations-using-sharepoint-rest-endpoints
- SharePoint object model: https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/get-started-with-the-sharepoint-object-model
- Exchange Web Services: https://learn.microsoft.com/en-us/exchange/client-developer/exchange-web-services/explore-the-ews-managed-api-ews-and-web-services-in-exchange
- Exchange build numbers and release dates: https://learn.microsoft.com/en-us/exchange/new-features/build-numbers-and-release-dates
- SharePoint updates: https://learn.microsoft.com/en-us/officeupdates/sharepoint-updates
- Microsoft Security Update Guide: https://msrc.microsoft.com/update-guide/
- ASP.NET Core security documentation: https://learn.microsoft.com/en-us/aspnet/core/security/?view=aspnetcore-11.0
