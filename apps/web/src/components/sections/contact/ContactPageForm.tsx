/**
 * `ContactPageForm` is now a thin re-export of the canonical
 * `ContactFormCard`. The two used to be sibling components — one for
 * the Contact Us page (with "Ready to Scale Your Business?" heading
 * + privacy/ToS checkbox) and one for the service-page heroes (with
 * a simpler "Contact Us!" heading) — but the unified design now uses
 * the same form everywhere, so `ContactFormCard` carries the body and
 * this file just preserves the original import path so existing
 * callers don't need to change.
 */
export { ContactFormCard as ContactPageForm } from "@/components/ui/ContactFormCard";
