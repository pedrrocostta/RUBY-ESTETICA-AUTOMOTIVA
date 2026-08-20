export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSchedulingMessage(params: {
  service: string;
  name: string;
  phone: string;
  email: string;
}): string {
  return [
    "Olá! Gostaria de agendar um serviço na Ruby Estética Automotiva.",
    "",
    `Serviço: ${params.service}`,
    `Nome: ${params.name}`,
    `WhatsApp: ${params.phone}`,
    `E-mail: ${params.email}`,
    "",
    "Poderiam me informar os horários disponíveis?",
  ].join("\n");
}
