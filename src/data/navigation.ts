import type { NavLink } from "../types/navigation";
import { ecosystemProjects } from "./ecosystem";

const projectLinks: readonly NavLink[] = ecosystemProjects.map((project) => ({
	label: project.name.toUpperCase(),
	href: project.href,
	external: true,
	description: project.tagline,
}));

export const pageNavLinks: readonly NavLink[] = [
	{ label: "INICIO", href: "/" },
	{ label: "SISTEMAS", href: "/#productos" },
	{ label: "BLOG", href: "/blog" },
	{ label: "CONTACTO", href: "/contacto" },
	...projectLinks,
];

export const footerLinks: readonly NavLink[] = [
	{ label: "BLOG", href: "/blog" },
	{ label: "CONTACTO", href: "/contacto" },
	...projectLinks,
	{ label: "PRIVACIDAD", href: "/privacidad" },
	{ label: "TÉRMINOS", href: "/terminos" },
];
