export function getAdminWhatsAppLink(message, number = import.meta.env?.VITE_ADMIN_WHATSAPP || '') {
  let phone = number.replace(/\D/g, '');
  if (phone.startsWith('0')) phone = `62${phone.slice(1)}`;
  if (!/^\d{8,15}$/.test(phone)) return '';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
