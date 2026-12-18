import type { Platform } from "@/lib/platform";

// TODO: replace with the real App Store / Play Store listing URLs once the app is published.
export const STORE_URLS = {
  ios: null as string | null,
  android: null as string | null,
};

// TODO: the numeric App Store id (apps.apple.com/app/id<ID>) once published — turns on Safari's
// Smart App Banner on listing pages.
export const APP_STORE_ID: string | null = null;

// The key the app reads the listing id from in the install referrer — the app's
// INSTALL_REFERRER_LISTING_PARAM (src/lib/deep-links.ts). Change it in both projects at once.
const INSTALL_REFERRER_LISTING_PARAM = "listing_id";

// Where a Play Store link was tapped: the `utm_medium` of its referrer, which the Play Console's
// acquisition reports break installs down by.
export type StoreLinkMedium = "listing_page" | "area_page" | "guide";

// The Play Store link for this page's visitor. With a listing, Google Play hands the `referrer`
// parameter back to the app after the install (Install Referrer API), so the app opens that
// listing once sign-up is done instead of an empty Home. Without one (an area page, a guide) the
// referrer only carries the utm_* keys, which the app ignores. The App Store can't pass anything
// to the app, so iOS links stay as they are. The home page passes neither and gets the bare link.
export function androidStoreUrl(listingId?: string, medium?: StoreLinkMedium): string | null {
  const base = STORE_URLS.android;
  if (!base || (!listingId && !medium)) return base;
  const url = new URL(base);
  const referrer = [`utm_source=shortterm_web`, `utm_medium=${medium ?? "listing_page"}`];
  if (listingId) referrer.push(`${INSTALL_REFERRER_LISTING_PARAM}=${listingId}`);
  url.searchParams.set("referrer", referrer.join("&"));
  return url.toString();
}

// The app's Android package (`app.json`'s `android.package`) and URL scheme (`expo.scheme`).
const ANDROID_PACKAGE = "com.neuenm.shortterm";
const APP_SCHEME = "shortterm";

// A link that opens this listing in the app when it's installed, and goes to `fallbackUrl`
// (absolute http/https) when it isn't. A web page can't tell whether an app is installed, but
// Chrome (and Samsung Internet, Firefox, most in-app browsers) can: an `intent://` link names the
// package, and the browser checks for it at the tap. A plain `shortterm://` link does nothing
// without the app, and a link to this same page never leaves the browser (Android only hands a
// link to the app when it comes from outside the site), so the page's buttons go through this.
export function androidOpenAppUrl(listingId: string, fallbackUrl: string): string {
  return (
    `intent://listing/${encodeURIComponent(listingId)}#Intent;scheme=${APP_SCHEME};` +
    `package=${ANDROID_PACKAGE};S.browser_fallback_url=${encodeURIComponent(fallbackUrl)};end`
  );
}

export function storeUrlFor(platform: Platform, listingId?: string): string | null {
  if (platform === "other") return null;
  return platform === "android" ? androidStoreUrl(listingId) : STORE_URLS.ios;
}
