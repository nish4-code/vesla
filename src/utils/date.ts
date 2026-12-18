const dateFormatter = new Intl.DateTimeFormat("es-PE", {
	day: "2-digit",
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});

export function formatDate(date: Date): string {
	return dateFormatter.format(date);
}
