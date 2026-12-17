---
name: websec-cloud-web
description: "Authorized cloud-hosted web surface testing. Use for object storage, CDN and edge caches, serverless and API gateways, cloud metadata/IMDS, IAM, secrets, and cloud-hosted application configuration."
---

# Cloud-hosted web surfaces

## Objective

Test the cloud resources behind an authorized web application: storage, edge delivery, serverless functions, API gateways, metadata services, identity, and build artifacts. The focus is on whether a web-facing resource crosses a trust boundary or exposes data/access that the application did not intend.

## Scope and safety

- The authorization must name the provider, account/subscription/project, region, and resource families covered.
- Use the provided inventory or read-only cloud APIs where authorized. Do not enumerate other accounts, projects, or regions.
- Test object storage, functions, gateways, and IAM changes only with test resources. Never delete, publicize, or reconfigure production resources without explicit change approval.
- Metadata/IMDS access is permitted only when the engagement explicitly covers it. Stop at a minimal proof; never paste credentials or tokens into the report.
- Do not use cloud metadata, messaging, or function endpoints to attack unrelated systems.

## Map the cloud web surface

- DNS, TLS certificates, CNAMEs, CDN hints, and response headers that reveal provider or service type.
- Object storage buckets/containers, static-site hosting, CDN distributions, API gateways, serverless functions, queues/topics, webhooks, and identity providers.
- Cloud accounts/subscriptions/projects and regions; cross-account or cross-tenant trust.
- IaC files, CI/CD configuration, build artifacts, source maps, public container images, and environment configuration exposed through the app.
- Application code or configuration that reads credentials, calls cloud APIs, or fetches user-supplied URLs.

## Checks

### Object storage

- Public listing, anonymous read/write, bucket/container policies, ACLs, object ownership, and cross-account access.
- Signed URLs: scope, expiry, reusability, and whether a signature can be issued for an unintended object.
- Static website hosting, default index/error documents, directory indexing, custom domains, and CORS.
- Versioning, soft delete, logging, lifecycle rules, and unexpected backups or snapshots.
- Content delivery through CDN cache rules; cross-ref `websec-advanced-http` for cache poisoning.

### CDN and edge

- Origin exposure and direct origin bypass; protected origin access; firewall/allowlist assumptions.
- Cache keys, signed CDN URLs, stale-content behavior, geographic/WAF rules, and edge functions.
- Host-header, forwarded-header, and origin-host trust; TLS and certificate coverage.

### Serverless and API gateways

- Route/method authorization, function URLs, IAM/SAS/OIDC authentication, and unauthenticated routes.
- Overbroad execution roles, environment variables, secret injection, logging, and artifact/source exposure.
- Egress and outbound-fetch behavior (cross-ref `websec-client-ssrf`), event injection, timeouts, and resource limits.
- CORS, rate limits, request size, and webhook/callback authentication.

### Metadata and network identity

- Whether the application or an SSRF path can reach the provider metadata endpoint; consult the provider's current documentation.
- IMDS version and access controls, workload identity, service-account tokens, and network policy.
- Use only your authorized test instance/workload and a minimal marker; do not extract or persist cloud credentials.

### IAM, tokens, and secrets

- Least privilege, trust policies, CI-OIDC federation, cross-account roles, service accounts, and long-lived keys.
- Token lifetime, scope, audience, rotation, and exposure in browser bundles, source maps, logs, or errors.
- Secret storage and retrieval: secret manager vs environment/config; secrets in build logs or artifacts.

### Build and CI artifacts

- Public artifacts, container registries, test reports, source packages, dependency caches, and CI tokens.
- Deployment workflow permissions, untrusted pull-request execution, and artifact signing/provenance.

## Workflow

1. Verify authorization and the provider account/project scope.
2. Build the inventory from the authorized cloud console/API and from passive web/DNS discovery.
3. Baseline public versus private access and the identity used.
4. State one resource/trust hypothesis and test it with a test object or read-only call.
5. Stop before changing production configuration or extracting more data than needed.
6. Record resource identifiers, region, timestamps, and the access path.
7. Clean up test objects and report.

## Evidence

- Provider, account/subscription/project, region, resource ID, and URL.
- Authentication state and the policy/role/credential path involved.
- The exact read request or response, or a safe reproduction.
- The expected boundary, observed access, and impact; include whether the finding is a configuration weakness or a confirmed exploit.

## References

- OWASP Cloud-Native Application Security Top 10: https://owasp.org/www-project-cloud-native-application-security-top-10/
- OWASP WSTG: https://wstg.owasp.org/latest/
- AWS EC2 instance metadata: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html
- Azure Instance Metadata Service: https://learn.microsoft.com/en-us/azure/virtual-machines/instance-metadata-service
- Google Cloud VM metadata: https://cloud.google.com/compute/docs/metadata/overview
- AWS S3 security best practices: https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html
- Azure storage security guide: https://learn.microsoft.com/en-us/azure/storage/common/storage-security-guide
- Google Cloud storage security: https://cloud.google.com/storage/docs/security
