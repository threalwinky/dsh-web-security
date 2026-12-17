---
name: websec-business-logic
description: "Authorized business-logic and race-condition testing. Use to model workflows and state machines, test step skipping, parameter tampering, limits, coupons, refunds, approvals, idempotency, and safe low-concurrency race conditions."
---

# Business logic and race conditions

## Objective

Find where the application's server-side rules can be violated while every individual request looks valid. Business-logic flaws are application-specific; the work is modeling the intended process and testing its invariants with synthetic data.

## Scope and safety

- Use a test environment, test accounts, and owned test objects. Do not use real money, real orders, or another user's account.
- Do not run concurrency tests against production unless the engagement explicitly permits them. Even then, use a low request count and a controlled object.
- Stop if a test affects real inventory, billing, notifications, or another customer.
- Do not mass-create accounts, send bulk messages, or consume shared quotas.

## Model the process

For each feature, write down:

- Actors and roles (user, owner, admin, support, tenant).
- Objects and states (draft, pending, approved, paid, shipped, cancelled).
- Allowed transitions and the side effects of each transition.
- Invariants: price, quantity, balance, quota, ownership, approval order, one-time use, and tenant separation.
- Limits: per-user, per-tenant, per-IP, per-session, per-item, and global.
- External effects: email, webhook, invoice, file delivery, job, or callback.

Only then choose tests. Record coverage as proved, ruled out, skipped, or blocked so the final report is honest.

## Hypothesis areas

### Workflow and state

- Skip a step, call a later step first, repeat a step, or complete from the wrong state.
- Reuse a one-time token, invitation, approval, quote, or pending action.
- Race a rollback or cancellation against completion.
- Leave an application half-finished and resume; check whether intermediate objects are usable.
- Replay asynchronous callbacks, webhooks, or confirmation links.
- Use an object from one workflow in another.

### Input and values

- Negative, zero, fractional, huge, or misordered quantities; rounding and currency differences.
- Price, discount, tax, shipping, fee, or unit-of-measure tampering.
- Tampering with owner, tenant, role, status, date, or hidden IDs.
- Mass assignment of server-controlled fields; client-supplied totals.
- Time-window boundaries, timezone parsing, and expired-item reuse.

### Money, credit, and entitlement

- Coupon stacking, reuse, refund loops, partial refunds, gift cards, credits, and transfers.
- Bonus/points logic, quota grants, trial extension, and plan upgrade/downgrade.
- Check whether state is recalculated server-side or trusted from a previous response.

### Multi-actor and tenant

- Owner/admin/support/delegate boundaries.
- Invitation acceptance, sharing, ownership transfer, and membership changes.
- Cross-tenant object references, shared links, and support-impersonation paths.

### Limits and resource consumption

- Per-user and global limits, batch endpoints, pagination, import size, and file quotas.
- Rate-limit bypass through alternate identifiers, headers, API versions, or async retries.
- Denial-of-service-like exhaustion is out of scope unless explicitly approved; stop before impact.

## Race conditions

Look for check-then-act gaps around limited or single-use resources:

- limit overrun (coupon, quota, stock, vote, follow, withdraw);
- double spend, duplicate refund, duplicate order;
- TOCTOU on files, permissions, or state;
- partial-construction races (object visible before fully initialized);
- duplicate processing from retries or webhook delivery;
- eventual consistency between a check and its side effect.

Identification matters more than tooling. Use the smallest safe concurrent request set, in a test environment, on objects you created. Compare the final state, not just two responses. Do not flood a service or hold connections open to exhaust it.

## Evidence

- Feature, role, object, and initial state.
- The full sequence, including any parallel branch, with timestamps or request ordering.
- Final state and side effects, ideally with a control run.
- Expected invariant, observed outcome, and impact.
- Whether the effect is repeatable and what prerequisites are required.

## Remediation

- Enforce invariants and authorization on the server at every transition.
- Use transactions, locking, idempotency keys, and single-use state where the business rule requires it.
- Recompute price, entitlement, and totals server-side.
- Rate-limit and monitor per-object and per-tenant; use approval steps that cannot be skipped by another endpoint.
- Add tests for invalid state transitions and concurrent use.

## References

- OWASP WSTG business logic testing: https://wstg.owasp.org/latest/14-Business_Logic/
- PortSwigger Web Security Academy, business logic: https://portswigger.net/web-security/logic-flaws
- PortSwigger Web Security Academy, race conditions: https://portswigger.net/web-security/race-conditions
- OWASP ASVS: https://asvs.dev/v5.0.0/
- OWASP Top 10: https://owasp.org/Top10/
