---
name: websec-injection
description: "Authorized web injection and parser testing. Use for SQL/NoSQL, OS command, SSTI, LDAP/XPath, XXE, CRLF, unsafe deserialization, and parser-differential hypotheses with minimal, non-destructive validation."
---

# Injection and parser testing

## Objective

Identify places where untrusted input changes the structure of a query, command, template, XML document, header, or serialized object, and prove the effect with the smallest safe signal.

## Inputs and sinks

Start from the application's data flow. Note the input (path, query, JSON, XML, header, cookie, filename, upload), the processing layer (browser, API gateway, application, query builder, template engine, XML parser, operating system), the sink, and the expected output or side effect.

Common classes and safe signals:

| Class | Typical sinks | Safe first signal |
|---|---|---|
| SQL/NoSQL injection | Raw SQL, ORM escapes, JSON query operators, sort/order parameters | Controlled boolean, timing, or error difference |
| OS command injection | `Process.Start`, shell wrappers, CLI invocations, job runners | Output or timing difference with benign input |
| Server-side template injection | Dynamic template names, user-edited templates, expression engines | Benign arithmetic or reflection within a sandboxed test template |
| LDAP/XPath injection | Directory or XML filter construction | Filter behavior change with test data |
| XXE | XML parsers resolving external entities | Out-of-band request to an approved collaborator or parser error |
| CRLF/header injection | User input in headers, redirects, logs | Header or response splitting in a controlled test |
| Unsafe deserialization | Binary, XML, JSON type metadata, ViewState | Class or marker instantiation in a test harness (see `.NET` notes) |
| Parser differentials | Duplicate keys, encoding, path normalization, content-type sniffing | Different interpretations between two permitted layers |

## Testing workflow

1. Identify the exact input and sink; avoid blind guessing.
2. Establish a baseline request and response.
3. Use a minimal, benign probe; do not use destructive commands, large outputs, or unbounded timing payloads.
4. Confirm the difference: error shape, boolean result, timing, parser behavior, or approved out-of-band interaction.
5. Determine preconditions and impact with test data only.
6. Record the raw request/response, the server version, and the exact payload if one is required for reproduction.

## Guardrails

- No file deletion, credential dumping, reverse shells, persistence, or outbound connections to anyone other than an approved collaborator.
- Use test accounts and synthetic data; stop before reading real records.
- Keep timing probes short and few, and ask before any test that may consume significant CPU or memory.
- Confirm that the tool or payload is permitted by the engagement. Public exploit databases and automated scanners are not scope approvals.
- Treat out-of-band interaction systems as controlled infrastructure; do not use them to attack unrelated hosts.

## Tool classes

Use an intercepting proxy for manual manipulation, a browser for client-visible behavior, and a controlled out-of-band collaborator when blind confirmation is required. Automated scanners can help generate candidates, but every reported finding needs a human-validated request and a clear explanation of impact. If you use a scanner, constrain it to the authorized hosts, method, rate, and time window.

## Deserialization and .NET

For .NET-specific serializers, ViewState, `BinaryFormatter`, JSON type metadata, and gadget-chain analysis, switch to `dotnetsec-deserialization`. In this web skill, record the transport (cookie, view state, message body, cache entry, queue) and whether the payload is authenticated or encrypted as a precondition.

## Evidence

- Endpoint and parameter, input location, and baseline.
- Minimal request that demonstrates the difference.
- Observed result, expected result, and control request.
- Data or state touched; prove impact with synthetic records and no unnecessary extraction.
- Remediation: parameterization, output encoding, safe template APIs, parser settings, allowlists, signed/encrypted inputs, and least privilege.

For parser disagreements across proxies, caches, or other intermediaries, load `websec-advanced-http`. For GraphQL-specific query, mutation, and resolver input testing, load `websec-graphql`.

## References

- OWASP WSTG injection and input validation: https://wstg.owasp.org/latest/
- OWASP Top 10: https://owasp.org/Top10/
- OWASP Deserialization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
- OWASP REST Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
- PortSwigger Web Security Academy: https://portswigger.net/web-security
