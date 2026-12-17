// Verified WhatsApp business number. Format: country code followed by phone number, digits only.
export const WHATSAPP_NUMBER = "919978632869";

export type WhatsAppContext = "general" | "building" | "road" | "renovation" | "commercial" | "industrial" | "turnkey";

const messagesEn: Record<WhatsAppContext, string> = {
  general: "Hello Swastik Constructions, I would like to discuss a construction requirement. Please contact me.",
  building: "Hello, I am interested in building construction services. I would like to discuss my project.",
  road: "Hello, I have a road construction requirement. Please share how we can discuss the project.",
  renovation: "Hello, I would like to discuss renovation work for our housing society.",
  commercial: "Hello, I am interested in commercial construction work. I would like to discuss my project.",
  industrial: "Hello, I have an industrial civil construction requirement. I would like to discuss the project.",
  turnkey: "Hello, I am interested in turnkey construction services. I would like to discuss my project.",
};

const messagesHi: Record<WhatsAppContext, string> = {
  general: "नमस्ते स्वस्तिक कंस्ट्रक्शन, मुझे निर्माण परियोजना पर चर्चा करनी है। कृपया मुझे संपर्क करें।",
  building: "नमस्ते, मुझे भवन निर्माण सेवा में रुचि है। मैं अपनी परियोजना पर चर्चा करना चाहता हूं।",
  road: "नमस्ते, मुझे सड़क निर्माण कार्य की आवश्यकता है। कृपया परियोजना पर चर्चा करें।",
  renovation: "नमस्ते, मुझे आवासीय सोसाइटी के नवीनीकरण कार्य पर चर्चा करनी है।",
  commercial: "नमस्ते, मुझे वाणिज्यिक निर्माण कार्य पर चर्चा करनी है।",
  industrial: "नमस्ते, मुझे औद्योगिक सिविल निर्माण की आवश्यकता है। कृपया चर्चा करें।",
  turnkey: "नमस्ते, मुझे टर्नकी निर्माण सेवा में रुचि है। कृपया अपनी परियोजना पर चर्चा करें।",
};

const messagesTe: Record<WhatsAppContext, string> = {
  general: "నమస్కారం స్వస్తిక్ కన్‌స్ట్రక్షన్స్, నా construction requirement గురించి discuss చేయాలనుకుంటున్నాను. దయచేసి సంప్రదించండి.",
  building: "నమస్కారం, నాకు భవన నిర్మాణ సేవలపై ఆసక్తి ఉంది. నా project గురించి discuss చేయాలనుకుంటున్నాను.",
  road: "నమస్కారం, నాకు రోడ్డు నిర్మాణ అవసరం ఉంది. Project గురించి discuss చేద్దాం.",
  renovation: "నమస్కారం, మా హౌసింగ్ సొసైటీ నవీకరణ పని గురించి discuss చేయాలనుకుంటున్నాను.",
  commercial: "నమస్కారం, నాకు వాణిజ్య నిర్మాణ పని గురించి discuss చేయాలనుకుంటున్నాను.",
  industrial: "నమస్కారం, నాకు పారిశ్రామిక సివిల్ నిర్మాణ అవసరం ఉంది. వివరంగా discuss చేద్దాం.",
  turnkey: "నమస్కారం, నాకు turnkey construction సేవలపై interest ఉంది. Project గురించి discuss చేద్దాం.",
};

export function whatsappUrl(context: WhatsAppContext = "general", locale: "en"|"hi"|"te"="en") {
  if (!WHATSAPP_NUMBER) return "/contact?channel=whatsapp";
  const message=locale==="hi"?messagesHi[context]:locale==="te"?messagesTe[context]:messagesEn[context];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
