import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { products } from "../data/products";

const SITE = "https://vesla.lat";

const staticPaths = [
	"/",
	"/blog",
	"/contacto",
	"/privacidad",
	"/terminos",
	...products.map((product) => `/productos/${product.slug}`),
];

export const GET: APIRoute = async () => {
	const posts = await getCollection("blog");
	const postsSorted = [...posts].sort(
		(a, b) => b.data.date.getTime() - a.data.date.getTime(),
	);

	const urls = [
		...staticPaths.map((path) => ({
			path,
			lastmod: undefined as string | undefined,
		})),
		...postsSorted.map((post) => ({
			path: `/blog/${post.id}`,
			lastmod: post.data.date.toISOString().slice(0, 10),
		})),
	];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map(({ path, lastmod }) => {
			const loc = path === "/" ? `${SITE}/` : `${SITE}${path}`;
			const lastmodTag = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
			return `  <url><loc>${loc}</loc>${lastmodTag}</url>`;
		}),
		"</urlset>",
		"",
	].join("\n");

	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
