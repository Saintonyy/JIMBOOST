# Security Specification: JIMBOOST

## Data Invariants
1. A user profile can only be created by the authenticated owner.
2. An order must belong to a valid authenticated user.
3. Only the owner can cancel a pending order.
4. Only the assigned booster (currently any signed-in user for simplicity in this draft, but restricted by `boosterId`) can update progress.
5. All price and balance fields must be numeric and non-negative.
6. Timestamps are server-authoritative.

## The Dirty Dozen Payloads (Rejection Tests)
1. **Identity Spoofing**: Create a user profile with `uid: "attacker_id"` while logged in as `victim_id`.
2. **Resource Poisoning**: Create an order with an ID like `../../../junk_data`.
3. **State Shortcutting**: Update an order status from `pending` straight to `completed` without being the booster.
4. **Unauthorized Read**: Attempt to `get` another user's profile at `/users/victim_id`.
5. **Shadow Field Injection**: Create a user profile with an extra field `isAdmin: true`.
6. **Balance Manipulation**: Update own balance to a higher value.
7. **Timestamp Fraud**: Create an order with `createdAt: "2020-01-01"`.
8. **Invalid Rank**: Set `currentRank` to a 1MB string.
9. **Orphaned Order**: Create an order with a non-existent `userId`.
10. **Global Search**: Try to `list` all orders without a `userId` filter.
11. **Review Spam**: Create a review with 10,000 characters.
12. **Double Cancellation**: Try to cancel an order that is already `in-progress`.

## Security Rule Logic
The rules implement `isValid[Entity]` helpers and `affectedKeys().hasOnly()` gates to prevent these attacks.
- `isValidId` prevents ID poisoning.
- `affectedKeys` prevents shadow field injection and unauthorized field updates.
- `request.time` prevents timestamp fraud.
- `resource.data` checks in `list` operations prevent query scraping.
