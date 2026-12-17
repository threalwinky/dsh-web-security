---
name: websec-upload-api
description: "Authorized file-upload, parser, and API security testing. Use for extension/MIME/content validation, archive and document parsers, storage exposure, REST/GraphQL/WebSocket/SOAP discovery, authorization, mass assignment, and rate-limit checks."
---

# File uploads, parsers, and APIs

## File upload and parser testing

### Checklist

- Server-side validation of extension, MIME type, magic bytes, content, size, and destination.
- Filename normalization: case, Unicode, double extensions, trailing characters, null/control characters, path separators.
- Symlinks, zip-slip, archive bombs, overwrite, race conditions, and storage path selection.
- Content served back: HTML, SVG, PDF, Office documents, thumbnails, previews, and image processing.
- Public storage, CDN caching, signed URLs, predictable names, and cross-tenant buckets.
- Antivirus or content scanners: what they cover and what happens on timeout/failure.

Use harmless synthetic files and a local lab replica. Do not upload malware, credential stealers, or files that target the production parser. If a parser test needs a specially structured harmless file, record its hashes and remove it after the test.

### Parser chain

Map the full chain:

```
upload -> validation -> storage -> preview/convert/render -> download
```

Each hop can change the trust decision: a file accepted by an image resize service may be served to a browser, indexed, or parsed again by an office component. Test parser behavior with a distinct, harmless marker and verify what is stored and served.

## API discovery and testing

### Surface discovery

- OpenAPI/Swagger, GraphQL schema/introspection, WSDL, API documentation, client SDKs, and mobile traffic.
- Versioned routes, undocumented endpoints, webhooks, batch endpoints, and internal API hosts.
- Authentication schemes: cookies, bearer tokens, API keys, mTLS, signed requests.

### Test matrix

| Area | Checks |
|---|---|
| Object authorization | IDOR/BOLA across owners, tenants, and nested resources |
| Function authorization | Admin routes, role/scope checks, HTTP method and API version differences |
| Property authorization | Hidden fields, mass assignment, excessive data exposure |
| Input handling | Schema validation, type confusion, content types, parser differences |
| Resource limits | Pagination, batch size, query depth/complexity, rate limits, webhook retries |
| Business flow | Coupon/refund/approval steps, state transitions, replay, idempotency |
| Webhooks/callbacks | Signature verification, replay, SSRF, callback URL trust |

### Protocol notes

- **REST:** Check method overrides, content types, versioned endpoints, pagination, filtering language, and error leakage.
- **GraphQL:** Check introspection exposure, query depth/complexity, alias and batch behavior, field-level authorization, mutations over GET, and error messages. Do not use depth attacks to exhaust a production service.
- **WebSocket:** Check origin, handshake authentication, per-message authorization, connection-scoped identity, and subscription filtering.
- **SOAP:** Check WSDL exposure, action routing, WS-Security, XML parser settings, and authorization on each operation.

## Evidence

- Endpoint and method, authenticated role, test object, and content type.
- The exact file or request, with hashes where useful.
- What was accepted, stored, returned, or interpreted differently.
- Proof that the effect is bounded to test data and the authorized environment.
- Remediation: server-side validation, random stored names, isolated storage, safe serving headers, parser isolation, schema and authorization enforcement.

For workflow, state-machine, and race-condition work, load `websec-business-logic`. For GraphQL-specific endpoint, schema, operation, and subscription testing, load `websec-graphql`.

## References

- OWASP File Upload Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- OWASP API Security Top 10 2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- OWASP GraphQL Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html
- OWASP REST Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- OWASP WSTG: https://wstg.owasp.org/latest/
