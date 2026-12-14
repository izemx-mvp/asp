export const site = {
  name: "All Services Pro SARL",
  shortName: "ASP",
  tagline: "Votre marque. Votre client. Notre expertise terrain.",
  city: "Meknès",
  country: "Maroc",
  phones: ["0661 575 681", "0665 318 880"],
  telLinks: ["+212661575681", "+212665318880"],
  whatsapp: "212661575681",
  address: "Imm. C2, magasin n°13, Al Mansour 5, 50050 Meknès",
  coordinates: { latitude: 33.868794, longitude: -5.585797 },
  experienceYears: 20,
  monthlyCapacity: 100,
  zones: ["Meknès", "Fès", "El Hajeb", "Ifrane", "Azrou", "Sidi Kacem"],
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mapLink = `https://www.google.com/maps?q=${site.coordinates.latitude},${site.coordinates.longitude}`;