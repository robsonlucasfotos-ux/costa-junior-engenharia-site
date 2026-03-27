const whatsappNumber = "5561993705645";

export const siteContact = {
  whatsappNumber,
  displayPhone: "+55 (61) 99370-5645",
  phoneHref: `tel:+${whatsappNumber}`,
  email: "contato@costaengenharia.com.br",
  location: "Cidade, Estado - Brasil",
} as const;

export function buildWhatsAppUrl(message = "Olá, gostaria de solicitar um orçamento.") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
