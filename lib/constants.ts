export const brand = {
  name: "Dar Tarz",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "212600000000",
  email: "atelier@dartarz.ma",
  instagram: "https://instagram.com/dartarz",
  city: "Rabat, Maroc"
};

export const categoriesSeed = [
  "caftan",
  "takchita",
  "jellaba",
  "bridal",
  "modern",
  "traditional",
  "luxury",
  "simple",
  "new-rechmat",
  "most-requested"
] as const;

export const paymentMethods = [
  { value: "cih", label: "CIH" },
  { value: "wakala", label: "Wakala / agence" },
  { value: "cod", label: "Cash on delivery" },
  { value: "online", label: "Online payment" },
  { value: "whatsapp", label: "WhatsApp confirmation" }
] as const;

export const orderStatuses = [
  "new",
  "pending_payment",
  "confirmed",
  "in_progress",
  "finished",
  "delivered",
  "cancelled"
] as const;
