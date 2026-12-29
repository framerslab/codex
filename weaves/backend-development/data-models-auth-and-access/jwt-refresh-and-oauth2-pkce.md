---
id: 454c6c2d-27be-5db3-81bf-7f7947e7baa2
slug: jwt-refresh-and-oauth2-pkce
title: JWT refresh and OAuth 2.0 PKCE
summary: A JSON Web Token (JWT) packs three Base64url segments (`header.payload.signature`) carrying claims
  such as `sub`, `iss`, `aud`, `exp`, and `iat`.
extractiveSummary: A JSON Web Token (JWT) packs three Base64url segments (`header.payload.signature`)
  carrying claims such as `sub`, `iss`, `aud`, `exp`, and `iat`.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - backend-development
  - data-models-auth-and-access
tags:
- backend-development
- computing
- data-models-auth-and-access
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - backend-development/data-models-auth-and-access/password-hashing-and-sessions
  requires: *id001
  references:
  - javascript
  - linux
  - sql
  seeAlso:
  - backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# JWT refresh and OAuth 2.0 PKCE

> **Distilled Summary** — Part of [Backend Development and APIs](https://quarry.school/courses/backend-development/) → Data models, auth, and access control on [Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A JSON Web Token (JWT) packs three Base64url segments (`header.payload.signature`) carrying claims such as `sub`, `iss`, `aud`, `exp`, and `iat`. Asymmetric JWT signing lets downstream APIs verify signatures against a trusted public key (either fetched from a published **JWKS** endpoint or configured locally) while only the authorization server holds the private signing key. Because a signed JWT payload is only Base64url-encoded (not encrypted), anyone who holds the token can decode its claims, so never place secrets or sensitive personal data inside a JWT.

## Core Rule

Verify every JWT against an explicit pinned algorithm and trusted key (locally configured or fetched via JWKS), validate `iss`, `aud` (matching a string or array entry), and `exp`, keep access JWTs short-lived, rotate server-stored refresh tokens with family revocation on reuse, and require PKCE on OAuth 2.0 Authorization Code flows.

## Key Steps

1. Hardcode the allowed verification algorithm (for example `EdDSA` or `RS256`) on the server instead of trusting the unverified `alg` field inside the incoming JWT header.
2. Verify signature against a trusted key (local or JWKS), `exp` (expiration with tight clock skew), `iss` (expected issuer), and `aud` (this API's identifier matching the `aud` string or appearing in the `aud` array) on every request.
3. Store opaque refresh tokens hashed in the database (never plaintext) alongside a `family_id`, `used` flag, and expiration timestamp so each refresh call enforces single-use rotation and revokes the family on reuse.
4. When an already-used refresh token arrives, reject the call with HTTP `400` (`invalid_grant`) and revoke the active refresh tokens in that `family_id` so the user must re-authenticate.
5. Require `S256` PKCE challenges and exact redirect-URI matching on OAuth 2.0 authorization endpoints so authorization codes are sent only to pre-registered destinations.

## Watch Out

Two recurring JWT bugs expose APIs in production: accepting `alg: "none"` or letting an asymmetric public key be fed into an HMAC (`HS256`) verifier, and placing secrets or sensitive personal data inside a signed JWT payload assuming signatures encrypt it (JWS is only Base64url-encoded). Also never put `access_token` in URL query strings, where proxies and logs record it in plaintext.

## Diagrams

![Sequence diagram showing Client sending PKCE challenge to AuthServer, receiving auth code, exchanging code and verifier for a short-lived JWT and refresh token, and calling ResourceAPI which verifies the JWT signature and required claims.](./assets/diagrams/jwt-refresh-and-oauth2-pkce-picture-1.svg)

## Connections

- **Interactive lesson:** [JWT refresh and OAuth 2.0 PKCE on Quarry School](https://quarry.school/courses/backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/backend-development/data-models-auth-and-access/jwt-refresh-and-oauth2-pkce.md)
- **Previous in unit:** [Password hashing and sessions](./password-hashing-and-sessions.md)
- **Next in unit:** [RBAC, ABAC, and BOLA defense](./rbac-abac-and-bola-defense.md)
- **Builds on:** [Password hashing and sessions](../../backend-development/data-models-auth-and-access/password-hashing-and-sessions.md) — Stateless access JWT revocation tradeoffs motivate short lifetimes paired with server-stored refresh tokens.
- **Comes back in:** [RBAC, ABAC, and BOLA defense](../../backend-development/data-models-auth-and-access/rbac-abac-and-bola-defense.md) — Verified JWT claims provide the authoritative subject, tenant, and role inputs to policy checks.
