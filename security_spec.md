# Veflix Firestore Security Specification

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: A `users/{userId}` profile contains PII (`email`) and may only be read, created, or updated by the verified user whose `request.auth.uid == userId`.
2. **Master Gate on Watchlist Subcollection**: Every `users/{userId}/watchlist/{imdbId}` document requires the parent `users/{userId}` document to exist and belong to `request.auth.uid`.
3. **Immutable Ownership & Creation Timestamps**: `uid` and `createdAt` / `addedAt` can never be changed after document creation.
4. **Strict Schema Enforcement**: Shadow/ghost fields (`isAdmin`, `role`, `verified`) are rejected on all creates and updates via `keys().hasOnly(...)` and `affectedKeys().hasOnly(...)`.
5. **Server Timestamp Integrity**: `createdAt`, `addedAt`, and `updatedAt` must equal `request.time`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated Profile Read**: `get /users/userA` with `auth = null` -> `PERMISSION_DENIED`.
2. **Cross-User PII Read**: `get /users/userA` with `auth.uid = userB` -> `PERMISSION_DENIED`.
3. **Unverified Email Write**: `create /users/userA` with `email_verified = false` -> `PERMISSION_DENIED`.
4. **Identity Spoofing on Create**: `create /users/userA` with `uid: "userB"` -> `PERMISSION_DENIED`.
5. **Shadow / Ghost Field Injection**: `create /users/userA` including `isAdmin: true` -> `PERMISSION_DENIED`.
6. **DisplayName Buffer Exhaustion**: `update /users/userA` with 500-char `displayName` -> `PERMISSION_DENIED`.
7. **Client-Forged Timestamp**: `create /users/userA` with past `createdAt` -> `PERMISSION_DENIED`.
8. **Immutable Field Tampering**: `update /users/userA` changing `createdAt` or `uid` -> `PERMISSION_DENIED`.
9. **Path ID Poisoning**: `create /users/userA/watchlist/tt123;drop` -> `PERMISSION_DENIED`.
10. **Orphaned Watchlist Item**: `create /users/userA/watchlist/tt27988879` when `/users/userA` does not exist -> `PERMISSION_DENIED`.
11. **Out-of-Bounds Progress**: `update /users/userA/watchlist/tt27988879` with `progressPercent: 999` -> `PERMISSION_DENIED`.
12. **Blanket Collection Listing**: `list /users` as `userA` -> `PERMISSION_DENIED`.
