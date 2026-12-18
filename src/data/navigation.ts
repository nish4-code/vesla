import type { NavLink } from "../types/navigation";
import { kipu } from "./ecosystem";

export const pageNavLinks: readonly NavLink[] = [
	{ label: "INICIO", href: "/" },
	{ label: "SISTEMAS", href: "/#productos" },
	{ label: "BLOG", href: "/blog" },
	{ label: "CONTACTO", href: "/contacto" },
	{ label: "KIPU", href: kipu.href, external: true },
];

export const footerLinks: readonly NavLink[] = [
	{ label: "BLOG", href: "/blog" },
	{ label: "CONTACTO", href: "/contacto" },
	{ label: "KIPU", href: kipu.href, external: true },
	{ label: "PRIVACIDAD", href: "/privacidad" },
	{ label: "TÉRMINOS", href: "/terminos" },
];
