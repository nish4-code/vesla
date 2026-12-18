export const contact = {
	email: "vesla.contact@gmail.com",
	whatsapp: {
		number: "51929918682",
		display: "+51 929 918 682",
		href: "https://wa.me/51929918682",
	},
	location: "Abancay, Apurímac, Perú",
} as const;

export function whatsappLink(message?: string): string {
	return message
		? `${contact.whatsapp.href}?text=${encodeURIComponent(message)}`
		: contact.whatsapp.href;
}

export function mailtoLink(subject?: string): string {
	return subject
		? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`
		: `mailto:${contact.email}`;
}
