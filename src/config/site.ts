export const site = {
  url: "https://www.allservicespro.ma",
  name: "All Services Pro SARL",
  shortName: "ASP",
  tagline: "Votre marque. Votre client. Notre expertise terrain.",
  city: "Meknès",
  country: "Maroc",
  phones: ["0661 575 681", "0665 318 880"],
  telLinks: ["+212661575681", "+212665318880"],
  whatsapp: "212661575681",
  /** Leave empty to hide every e-mail link and the "send by e-mail" form option. */
  email: "" as string,
  socials: {
    facebook: "https://www.facebook.com/allservicsPro",
    instagram: "https://www.instagram.com/all.services.pro",
    linkedin: "https://www.linkedin.com/company/all-services-pro",
  },
  /** Google Business Profile listing. */
  googleBusiness: "https://maps.app.goo.gl/hZzjTvqbmmzZGMrK9",
  address: "Imm. C2, magasin n°13, Al Mansour 5, 50050 Meknès",
  coordinates: { latitude: 33.868794, longitude: -5.585797 },
  experienceYears: 20,
  monthlyCapacity: 100,
  zones: ["Meknès", "Fès", "El Hajeb", "Ifrane", "Azrou", "Sidi Kacem"],
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

/** Opens the Google Business Profile (reviews, opening hours, directions). */
export const mapLink = site.googleBusiness;

// Embed of the "all Services Pro" listing, as copied from Google Maps ("Share" > "Embed a map").
const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6519.490130026216!2d-5.592418010203812!3d33.87048155254476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda0455cae97814f%3A0x64d79e2d251e73aa!2sall%20Services%20Pro!5e0!3m2!1sfr!2sma!4v1797344259465!5m2!1sfr!2sma";

/** Same embed, with Google's interface in the page language. */
export const mapEmbed = (locale: "fr" | "ar") =>
  mapEmbedUrl.replaceAll("!1sfr!2sma", `!1s${locale}!2sma`);
