export interface EcosystemProject {
	id: string;
	name: string;
	href: string;
	domain: string;
	kicker: string;
	tagline: string;
	description: string;
	topics: readonly string[];
	cta: string;
	applicationCategory: string;
}

export const kipu: EcosystemProject = {
	id: "kipu",
	name: "Kipu",
	href: "https://kipu.vesla.lat",
	domain: "kipu.vesla.lat",
	kicker: "PORTAL DE OPORTUNIDADES",
	tagline: "Portal de empleos, becas, convocatorias y trámites en Perú",
	description:
		"Reunimos oportunidades laborales, becas, convocatorias y trámites en un solo lugar, con la información ordenada para consultarla en tiempo real desde cualquier dispositivo.",
	topics: ["Empleos", "Becas", "Convocatorias", "Trámites"],
	cta: "Abrir Kipu →",
	applicationCategory: "BusinessApplication",
};

export const yupay: EcosystemProject = {
	id: "yupay",
	name: "Yupay",
	href: "https://yupay.vesla.lat",
	domain: "yupay.vesla.lat",
	kicker: "UTILIDADES TRIBUTARIAS",
	tagline: "Utilidades contables y tributarias para Perú",
	description:
		"Utilidades contables y tributarias para Perú: conversor de XML UBL 2.1 (SUNAT) a Excel en el navegador, calculadora de IGV y detracciones.",
	topics: ["Gratis", "Perú", "XML / SUNAT"],
	cta: "Abrir Yupay →",
	applicationCategory: "FinanceApplication",
};

export const kamay: EcosystemProject = {
	id: "kamay",
	name: "Kamay",
	href: "https://kamay.vesla.lat",
	domain: "kamay.vesla.lat",
	kicker: "HERRAMIENTAS DIGITALES",
	tagline: "Suite de herramientas digitales privadas, sin registro",
	description:
		"Suite de 6 herramientas digitales privadas sin registro: PDFs (unir, dividir, firmar), CV formato ATS, mockups, códigos QR, compresión de imágenes y simulador de créditos en soles.",
	topics: ["Sin registro", "100% Local", "6 herramientas"],
	cta: "Abrir Kamay →",
	applicationCategory: "UtilitiesApplication",
};

export const ecosystemProjects: readonly EcosystemProject[] = [
	kipu,
	yupay,
	kamay,
];
