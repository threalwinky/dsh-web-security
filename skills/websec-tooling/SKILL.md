---
name: websec-tooling
description: "Authorized web-security tooling and lab setup. Use to configure browser profiles, an intercepting proxy, scoped CLI tools, out-of-band callbacks, rate limits, and reproducible evidence capture."
---

# Web security tooling and lab

## Objective

Make every request attributable, scoped, and reproducible. The toolchain exists to support a human-directed test, not to maximize request volume.

This pack does not install tools or run scans. Install and license any tool yourself, and use only what the engagement permits.

## Lab and evidence layout

- Browser profile separate from your personal or work profile.
- Test accounts and synthetic records; never use a real user's session for a proof.
- Scope file listing hosts, paths, methods, exclusions, rate limits, and contacts.
- Controlled out-of-band infrastructure (a proxy Collaborator or a self-hosted callback server).
- Evidence directory per finding:

```text
evidence/<engagement>/<finding-id>/
  scope-and-auth.md
  request.http
  response.http
  screenshots/
  tool-output/
  notes.md
```

Record the tool name/version, command or UI action, target, test account, timestamp, and output path. Redact tokens, cookies, personal data, and internal hostnames before sharing.

## Intercepting proxy

Use Burp Suite or OWASP ZAP as the primary request editor.

- Put the authorized hosts in the proxy's target scope. Exclude third-party analytics, CDNs, and domains outside scope where possible.
- Keep one project/file per engagement, and save the proxy history with the evidence.
- Use Repeater or manual editing for single-request hypotheses.
- Use Intruder or fuzzing only with explicit permission, a small request budget, and a measured delay. Stop before auth lockout, data growth, or shared-resource exhaustion.
- Be deliberate with match/replace rules; a broad rule can alter requests you did not intend to test.
- Use the scanner only after checking its scope and rate configuration. A scanner's candidate is not a confirmed finding.
- Prefer a local replicas or a test tenant for destructive, state-changing, or concurrency tests.

## Browser workflow

- Use Chromium/Chrome developer tools to observe the real client, network requests, console, storage, and responses.
- Preserve the network log, disable cache when comparing responses, and capture HAR files only after checking for secrets.
- Review JavaScript bundles, source maps, service workers, and feature flags as reconnaissance evidence.
- Treat browser extensions and injected scripts as part of the attack surface only when authorized and relevant.
- Do not paste target data, cookies, or private JavaScript into third-party analysis services without permission.

## Scoped CLI tools

| Tool class | Examples | Guardrail |
|---|---|---|
| Baseline HTTP | `curl`, `httpx` | One host or small allowlist at a time; low rate; save headers and bodies |
| Content discovery | `ffuf`, `gobuster` | Authorized paths only; small wordlists; low thread/rate counts |
| Fingerprinting | `whatweb`, `httpx -tech-detect`, headers | Treat detection output as a lead; verify manually |
| Crawling | `katana`, browser automation | Scope includes; no form submission or destructive action without permission |
| Known-template checks | `nuclei` | Curated templates and rate limits; no destructive templates; verify every hit |
| Subdomain/DNS discovery | `subfinder`, `amass` | Authorization for the parent domain; passive first; do not touch unrelated hosts |
| Port/service discovery | `nmap` | Explicit network authorization; limited ports/rates; no exploitation defaults |
| TLS inspection | `openssl s_client`, `testssl.sh` | Reading only; no cipher downgrade tests that affect availability |
| JSON/HTML processing | `jq`, `htmlq` | Parse locally; do not upload client data |
| Out-of-band testing | Burp Collaborator, Interactsh | Approved collector only; no callback to unrelated hosts |

Example baseline commands (replace the host and check the rate/scope first):

```sh
curl -sS --max-time 10 -D headers.txt -o body.bin https://target.example/
httpx -u https://target.example/ -status-code -title -tech-detect -rate-limit 5
ffuf -u https://target.example/FUZZ -w ./authorized-wordlist.txt -t 1 -rate 5 -mc 200,204,301,302,401,403
```

Never launch a default high-concurrency scan, a full password brute force, or a denial-of-service-like load test. Do not use a public scanner to attack a third-party service.

## Out-of-band testing

- Use an approved collector (Burp Collaborator or a controlled Interactsh instance) to detect blind fetches, DNS lookups, or mail sends.
- Keep payloads benign and tied to one hypothesis. Record the payload, target field, callback time, and observed interaction.
- Do not point target infrastructure at unrelated internal hosts or customer systems.
- Stop if the target makes unexpected outbound calls or reaches shared services.

## Evidence capture

Capture:

- Raw request and response, including headers the model needs to prove the claim.
- Request method, path, edge stack, authenticated role, and test object owner.
- Screenshots of the UI only when state matters; do not capture unrelated user data.
- HAR, proxy history, console logs, or tool output as supporting evidence.
- The exact steps to reproduce and the cleanup performed.

## Tooling stop conditions

Stop and contact the user if a tool:

- sends traffic outside the allowed domains or ports;
- causes lockouts, data growth, state changes you did not intend, or availability issues;
- triggers unexpected outbound connections;
- captures real user credentials, cookies, or private content; or
- leaves the test environment in a state that requires manual repair.

## References

- OWASP WSTG: https://wstg.owasp.org/latest/
- PortSwigger Web Security Academy: https://portswigger.net/web-security
- Burp Suite documentation: https://portswigger.net/burp/documentation
- Burp Collaborator: https://portswigger.net/burp/documentation/desktop/tools/collaborator
- OWASP ZAP documentation: https://www.zaproxy.org/docs/
- Interactsh overview: https://docs.projectdiscovery.io/opensource/interactsh/overview
- ffuf: https://github.com/ffuf/ffuf
- ProjectDiscovery CLI documentation: https://docs.projectdiscovery.io/quickstart/index
- OWASP ASVS: https://asvs.dev/v5.0.0/
