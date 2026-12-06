/**
 * Demo branding for a fictional garage ("Demo Garage"). Everything here is
 * placeholder data; Vercel/host environment variables take priority.
 */
export const BRAND = {
  domain: "demo-garage.example",
  appUrl: "https://demo-garage.example",
  shopId: "shop-demo",
  shopName: "Demo Garage Inc.",
  logoPath: "/logo.png",
  ogImagePath: "/logo.png",
  bookingSlug: "demo-garage",
  timezone: "America/Montreal",
  emails: {
    contact: "info@demo-garage.example",
    billing: "info@demo-garage.example",
    info: "info@demo-garage.example",
    providers: "providers@demo-garage.example",
    newsletter: "newsletter@demo-garage.example",
  },
  mailFrom: {
    invoices: "Demo Garage <info@demo-garage.example>",
    reminders: "Demo Garage <info@demo-garage.example>",
    accounting: "Demo Garage <info@demo-garage.example>",
    web: "Demo Garage <info@demo-garage.example>",
    fallback: "Demo Garage <info@demo-garage.example>",
  },
  /** Interac e-transfer address shown on invoices (fictional). */
  etransferEmail: "payments@demo-garage.example",
  legacyHosts: [] as string[],
} as const;

export function bookingPublicPath(slug: string = BRAND.bookingSlug): string {
  return `/book/${slug}`;
}

export function bookingPublicUrl(slug: string = BRAND.bookingSlug): string {
  return `${BRAND.appUrl}${bookingPublicPath(slug)}`;
}
