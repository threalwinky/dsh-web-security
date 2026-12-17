---
name: websec-graphql
description: "Authorized GraphQL security testing. Use for endpoint and schema discovery, introspection defenses, field-level authorization, aliases and batching, depth/complexity limits, persisted queries, mutations, subscriptions, federation, and error leakage."
---

# GraphQL security

## Objective

Test the GraphQL schema, its resolvers, and the surrounding gateway for authorization, injection, resource-consumption, and information-disclosure failures. GraphQL is usually one endpoint, so authorization and cost controls must be tested per operation as well as per HTTP request.

## Scope and safety

- Use test users, test objects, and a test tenant. Do not mass-read production data.
- Do not run alias bombs, depth exhaustion, recursive fragments, or large batched queries against production. Use a lab or an explicitly approved environment and start with small counts.
- Do not mutate or delete real data unless the engagement authorizes the specific mutation and a test object.
- Treat schema introspection and error messages as evidence; avoid publishing schema details that increase risk without the engagement's permission.

## Discovery

- Endpoint paths and whether GraphQL is exposed through a gateway, BFF, mobile API, or federated service.
- Schema discovery from the client, documentation, build artifacts, source maps, and an introspection query if enabled.
- If introspection is disabled, infer types and operations from client bundles, error messages, field suggestions, and authorized requests. Avoid aggressive endpoint fuzzing.
- Record query, mutation, subscription operations; input types; interfaces/unions; custom scalars; directives; pagination/connection fields; and id fields.
- Note authentication schemes, CORS behavior, GET vs POST support, batching, persisted queries, and automatic persisted queries (APQ).

## Test matrix

| Area | Checks |
|---|---|
| Object authorization | Nested object returns, node/global IDs, connection edges, batch operations, cross-tenant references |
| Function authorization | Admin mutations, hidden operations, alternate routes, gateway vs resolver checks |
| Field authorization | Fields that should be restricted by role or ownership; resolver-level checks for each field |
| Input handling | SQL/NoSQL/command/LDAP/template injection through arguments; type confusion; custom scalar parsing |
| Resource consumption | Query depth, aliases, fragments, repeated fields, batch queries, subscription fan-out; low-impact tests only |
| Persisted queries | Allowlist enforcement, APQ hash handling, query hash replacement, cache behavior |
| Request integrity | GET mutations, CSRF, CORS, content-type handling, multipart uploads |
| Subscriptions | WebSocket origin, connection-init auth, per-event authorization, rate limits |
| Federation | `_service`/`_entities` exposure, subgraph trust, gateway-only authorization, cross-service references |
| Information leakage | Error messages, field suggestions, debug/tracing, GraphiQL/Playground, introspection, stack traces |

Authorization must be enforced at the resolver or data-source boundary. A gateway-level check or a hidden field in the client does not protect a direct query.

## Workflow

1. Confirm authorization, target endpoint, and test accounts.
2. Baseline a simple authorized query; inspect headers, cookies, and error shape.
3. Obtain or infer the schema, then build a role/object authorization matrix.
4. Test one operation or field per hypothesis with a test object.
5. Use bounded resource tests only in a lab or with explicit approval.
6. Validate that the server enforces each control, not just the client.
7. Record the operation, variables, identity, and result.

## Evidence

- Endpoint, operation type/name, query document, variables, and headers.
- Authenticated role, object/tenant ownership, and the expected authorization rule.
- Response excerpt, error messages, timing, or resource measurement.
- Preconditions and whether the effect is repeatable.
- Remediation at the resolver, schema, gateway, or rate-limit layer.

## References

- GraphQL security: https://graphql.org/learn/security/
- GraphQL authorization: https://graphql.org/learn/authorization/
- OWASP GraphQL Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html
- PortSwigger GraphQL API vulnerabilities: https://portswigger.net/web-security/graphql
- OWASP API Security Top 10 2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- OWASP WSTG: https://wstg.owasp.org/latest/
