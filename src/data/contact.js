// Contact details used across the site. Change a number here and every
// button, link and label that shows it updates.

/** Main support hotline. */
export const supportPhone = { display: "09644-840180", tel: "+8809644840180" };
/** Second support number. */
export const supportPhone2 = { display: "01410-391353", tel: "+8801410391353" };

/** WhatsApp support (wa.me needs the international number without "+"). */
export const waNumber = "8801410391353";
export const waLocal = "01410391353";
export const waLink = (text) =>
  `https://wa.me/${waNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** bKash / Nagad / Rocket payment number. */
export const paymentNumber = "01410391353";

export const email = "spacelinkbd.net@gmail.com";
export const facebookUrl = "https://www.facebook.com/spacelinkbd.net";
/** Google "share" link for the office location. */
export const mapUrl = "https://share.google/3WOd14o34dOYtFF0a";
/** Embedded Google Map of the office. */
export const mapEmbedUrl =
  "https://maps.google.com/maps?q=104/A/12%20Babri%20Masjid%20Road%20Pulpar%20Mohammadpur%20Dhaka%201207&t=&z=15&ie=UTF8&iwloc=&output=embed";

export const developerUrl = "https://sarif.aihrbd.com/";
