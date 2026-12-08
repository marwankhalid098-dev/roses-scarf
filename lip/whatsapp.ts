// Placeholder number — replace with the real WhatsApp business number (international format, no "+")
export const WHATSAPP_NUMBER = "+2491067890368";

export type OrderLine = {
  name: string;
  color: string;
  quantity: number;
  price: number;
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export function buildOrderMessage(lines: OrderLine[]) {
  const total = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const body = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name}\n   اللون: ${l.color}\n   الكمية: ${l.quantity}\n   السعر: ${l.price * l.quantity} جنيه مصري`,
    )
    .join("\n\n");
  return `مرحبًا Roses Scarf 🌹\nأود إتمام الطلب التالي:\n\n${body}\n\nالإجمالي: ${total} جنيه مصري\n\nشكرًا لكم.`;
}
