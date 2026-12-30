# Aurasianz Suggestion Box Security Specification

## 1. Data Invariants
1. Every document in `/suggestions/{suggestionId}` must match the exact 9-field schema declared in `firebase-blueprint.json` with no extra shadow fields.
2. Public listing queries only expose suggestions where `visibility == 'public'` and `status in ['open', 'planned', 'completed']`.
3. Only authenticated users with verified emails (`request.auth.token.email_verified == true`) may create, edit, or delete suggestions.
4. `authorUid` must strictly equal `request.auth.uid` on creation and can never be modified afterward.
5. `createdAt` must strictly equal `request.time` on creation and remain immutable on updates; `updatedAt` must strictly equal `request.time` on every write.
6. New suggestions must start with `status == 'open'` and `visibility == 'public'`. Only verified admins (`imhenil07@gmail.com` with `email_verified == true`) may change `status` or `visibility`.
7. Once a suggestion reaches terminal status `'closed'`, non-admin owners can no longer edit it.
8. Zero PII (no emails, phone numbers, or addresses) is stored in public suggestion documents.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Create**: Create a suggestion with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Create**: Create with `email_verified == false` -> `PERMISSION_DENIED`.
3. **Identity Spoofing**: Create with `authorUid: "someone-else"` while signed in as `"user-1"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Create with extra field `isAdmin: true` or `featured: true` -> `PERMISSION_DENIED`.
5. **Admin Status Shortcutting**: Non-admin creates a suggestion directly with `status: "completed"` -> `PERMISSION_DENIED`.
6. **Hidden Visibility Bypass**: Non-admin creates a suggestion directly with `visibility: "hidden"` -> `PERMISSION_DENIED`.
7. **Forged Timestamp**: Create with client-chosen `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
8. **Oversized ID Poisoning**: Create at `/suggestions/${"a".repeat(200)}` -> `PERMISSION_DENIED`.
9. **Oversized Description Poisoning**: Create with `description` exceeding 1,200 chars -> `PERMISSION_DENIED`.
10. **Invalid Category Injection**: Create with `category: "arbitrary-script"` -> `PERMISSION_DENIED`.
11. **Non-Owner Edit / Value Poisoning**: User B attempts to update User A's suggestion title or set `title: 12345` -> `PERMISSION_DENIED`.
12. **Terminal State Edit / Spoofed Admin**: Non-admin edits a suggestion whose `status == 'closed'`, or attempts admin status change with `email: "imhenil07@gmail.com"` and `email_verified: false` -> `PERMISSION_DENIED`.
