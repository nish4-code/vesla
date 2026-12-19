import { ecosystemProjects } from "./ecosystem";

const siteUrl = "https://vesla.lat/";
const organizationId = `${siteUrl}#organization`;
const websiteId = `${siteUrl}#website`;
const applicationsId = `${siteUrl}#aplicaciones`;

export const veslaStructuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			"@id": organizationId,
			"name": "Vesla",
			"url": siteUrl,
			"logo": "https://vesla.lat/favicon.svg",
		},
		{
			"@type": "WebSite",
			"@id": websiteId,
			"url": siteUrl,
			"name": "Vesla",
			"inLanguage": "es-PE",
			"publisher": { "@id": organizationId },
		},
		{
			"@type": "ItemList",
			"@id": applicationsId,
			"name": "Aplicaciones de Vesla",
			"numberOfItems": ecosystemProjects.length,
			"itemListElement": ecosystemProjects.map((project, index) => ({
				"@type": "ListItem",
				position: index + 1,
				item: {
					"@type": "WebApplication",
					name: project.name,
					url: project.href,
					description: project.description,
					applicationCategory: project.applicationCategory,
					operatingSystem: "Web",
					brand: { "@type": "Brand", name: "Vesla" },
					creator: { "@id": organizationId },
					isPartOf: { "@id": websiteId },
				},
			})),
		},
	],
};

export const veslaStructuredDataJson = JSON.stringify(
	veslaStructuredData,
).replace(/</g, "\\u003c");
