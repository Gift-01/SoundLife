const digits = (value: string) => value.replace(/\D/g, "");

export const phoneUrl = (phone: string) => `tel:+${digits(phone)}`;
export const whatsappUrl = (number: string) => `https://wa.me/${digits(number)}`;
