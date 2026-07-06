export const BRAND = {
  name: "PulpRouteTech",
  tagline: "Patna's local tech partner",
  whatsapp: "+919031351113",
  whatsappBase: "https://wa.me/9031351113",
  email: "techpulproute@gmail.com",
  city: "Patna",
};

export function waLink(message) {
  const url = new URL(BRAND.whatsappBase);
  if (message) url.searchParams.set("text", message);
  return url.toString();
}
