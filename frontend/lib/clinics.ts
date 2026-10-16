// Branch data shared by the nav's Directions picker, the Location section and
// the footer. Addresses are demo placeholders for the portfolio clinic.

export type Clinic = {
  city: "Miami" | "New York" | "Boston";
  address: string;
  area: string;
  lat: number;
  lng: number;
  phoneDisplay: string;
  phoneHref: string;
  hours: { days: string; time: string }[];
};

const DEFAULT_HOURS = [
  { days: "Mon–Fri", time: "8:00 AM – 6:00 PM" },
  { days: "Saturday", time: "9:00 AM – 2:00 PM" },
  { days: "Sunday", time: "Closed" },
];

export const CLINICS: Clinic[] = [
  {
    city: "Miami",
    address: "1450 Brickell Ave",
    area: "Miami, FL 33131",
    lat: 25.759,
    lng: -80.1918,
    phoneDisplay: "(305) 555-0142",
    phoneHref: "tel:+13055550142",
    hours: DEFAULT_HOURS,
  },
  {
    city: "New York",
    address: "88 Lexington Ave",
    area: "New York, NY 10016",
    lat: 40.7425,
    lng: -73.983,
    phoneDisplay: "(212) 555-0187",
    phoneHref: "tel:+12125550187",
    hours: DEFAULT_HOURS,
  },
  {
    city: "Boston",
    address: "45 Newbury St",
    area: "Boston, MA 02116",
    lat: 42.3519,
    lng: -71.0727,
    phoneDisplay: "(617) 555-0123",
    phoneHref: "tel:+16175550123",
    hours: DEFAULT_HOURS,
  },
];

export const MAIN_PHONE_DISPLAY = CLINICS[0].phoneDisplay;
export const MAIN_PHONE_HREF = CLINICS[0].phoneHref;
export const CLINIC_EMAIL = "hello@brightsmiledental.com";

export const SOCIALS = [
  { label: "Instagram", icon: "mdi:instagram", href: "https://instagram.com" },
  { label: "Facebook", icon: "mdi:facebook", href: "https://facebook.com" },
  { label: "TikTok", icon: "ic:baseline-tiktok", href: "https://tiktok.com" },
];

export function googleMapsUrl(c: Clinic) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.address}, ${c.area}`)}`;
}

export function wazeUrl(c: Clinic) {
  return `https://waze.com/ul?ll=${c.lat},${c.lng}&navigate=yes`;
}

// Direct /maps/embed URL (not the "?output=embed" shorthand, which redirects
// through a SAMEORIGIN-framed hop that some browsers refuse to render).
export function mapEmbedUrl(c: Clinic) {
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${c.lat},${c.lng}`;
}
