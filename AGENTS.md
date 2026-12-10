- Every checkout click outcome is logged client-side to `checkout_attempts` (outcome + details); check it first when customers report payment failures, since edge logs are short-lived.
- Centralize Offre Gourmande availability in `promotionService` so promotional displays and cart-triggered dialogs enforce identical restaurant/day rules.
- Order details and printing must prioritize the immutable `orders.items_summary` by order ID; any backup fallback must match `cart_backup.order_id`, never email/session, to isolate repeat purchases.
- Store full purchase compositions in checkout drafts and order snapshots; missing historical descriptions may only be enriched from exact lines of that order's Stripe session through an admin-only read-only function, never another cart.

- Delay estimates remain relative to the original booked slot; the authenticated notification function resolves order contacts, confirms delivery-provider acceptance and verifies persistence before reporting success.

- Driver portal (/livraison/:slug) never reads tables directly: it goes through password-session SECURITY DEFINER RPCs (delivery_login/get_orders/update_status) so access is cut as soon as a code is disabled or deleted.
- Driver delivery completion uses the shared predicate for both `delivered` and `completed` so admin-finished orders cannot return to the active list.

- Catering quote forms submit through the public validated catering-quote edge function, persist server-side before notifying via the existing Resend provider, and expose stored requests only to admins so notification failures never lose leads.
- Global typography is loaded through hosted font asset pointers and global CSS, with legacy heading utilities mapped to the heading family so existing pages inherit font changes.
- Catering service selections are serialized with project details into the existing `needs` field, keeping the validated quote endpoint and admin/email storage compatible.
- Catering event dates use null only for an explicitly selected undefined date, with nullable storage and matching form, endpoint, admin and email handling so no invented date is saved.
- Resolve administrator accounts by server-selected role IDs after verifying super-admin access, so Auth directory pagination and caller-supplied IDs cannot affect the list.
- Self-service admin password changes reauthenticate the current account and use Supabase global sign-out; active admin pages revalidate Auth sessions without treating network errors as revocations.
- Automatic printing uses a shared server-side dispatcher after paid order persistence in both confirmation paths, with a service-only atomic order-ID claim for new orders and a single admin-managed global setting checked inside that claim; disabled orders are consumed without later catch-up. Never retry ambiguous OVH delivery because its queue has no idempotency support; manual admin printing stays independent.
- Manual and automatic print transport serialize the stored French local slot by order ID to an ISO instant using Europe/Paris DST rules; PHP ticket templates share order-time.php to render that instant or legacy local slots without fixed-hour additions. These endpoint adapters never change stored slots or UI times.

- Promo-code restrictions share the pure booked-slot evaluator in _shared/promoCodeRules and server-only paid-order counts; both cart validation and create-checkout call the same validator so client RLS or stale selections cannot bypass conditions.

- Public restaurant records contain no private Stripe keys and mirror only non-secret fields to the service-only original configuration; guarded synchronization preserves admin settings and Realtime, while all server payment paths prefer per-restaurant runtime secrets before the protected legacy configuration during rotation.
