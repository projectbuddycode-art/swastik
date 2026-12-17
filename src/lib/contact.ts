// Replace this placeholder with the verified WhatsApp business number.
// Format: country code followed by phone number, digits only.
export const WHATSAPP_NUMBER = "";

export type WhatsAppContext = "general" | "building" | "road" | "renovation" | "commercial" | "industrial" | "turnkey";

const messages: Record<WhatsAppContext, string> = {
  general: "Hello Swastik Constructions, I would like to discuss a construction requirement. Please contact me.",
  building: "Hello, I am interested in building construction services. I would like to discuss my project.",
  road: "Hello, I have a road construction requirement. Please share how we can discuss the project.",
  renovation: "Hello, I would like to discuss renovation work for our housing society.",
  commercial: "Hello, I am interested in commercial construction work. I would like to discuss my project.",
  industrial: "Hello, I have an industrial civil construction requirement. I would like to discuss the project.",
  turnkey: "Hello, I am interested in turnkey construction services. I would like to discuss my project.",
};

export function whatsappUrl(context: WhatsAppContext = "general") {
  if (!WHATSAPP_NUMBER) return "/contact?channel=whatsapp";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messages[context])}`;
}
