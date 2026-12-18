import type { NavLink } from "../types/navigation";

export const heroNavLinks: readonly NavLink[] = [
	{ label: "ABOUT", href: "#nosotros" },
	{ label: "SISTEMAS", href: "#productos" },
	{ label: "SERVICIOS", href: "#servicios" },
	{ label: "PROCESO", href: "#proceso" },
	{ label: "BLOG", href: "/blog" },
	{ label: "CONTACTO", href: "#contacto" },
];

export const heroBackground = {
	alt: "Una construcción de piedra frente a un lago en calma, entre montañas, al atardecer",
	poster: "/assets/img/background.webp",
} as const;
