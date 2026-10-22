# Architecture
- Keep IP protection in global TanStack request middleware and private service-role tables; this covers dynamic pages, APIs, and RPCs without exposing visitor addresses.
- IP controls use the existing verified admin cookie, not app-user roles; preserve the current dashboard authentication owner.
- Use ipaddr.js for canonical address validation and only the edge-provided client-IP header for enforcement; forwarded headers are not trustworthy.
- AI detection records declared crawler user agents, not inferred human AI usage; the administrator decides whether to block an address.