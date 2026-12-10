import { products, type Product } from "./products";

export type ConsoleTone = "live" | "neutral" | "alert";

export interface ConsoleMetric {
	label: string;
	value: string;
}

export interface ConsoleBar {
	label: string;
	value: number;
}

export interface ConsoleRow {
	primary: string;
	secondary: string;
	status: string;
	tone: ConsoleTone;
}

export interface ConsoleSpec {
	app: string;
	subtitle: string;
	chartLabel: string;
	metrics: readonly ConsoleMetric[];
	bars: readonly ConsoleBar[];
	rows: readonly ConsoleRow[];
}

export interface Industry {
	product: Product;
	console: ConsoleSpec;
}

const consoleSpecs: Record<string, ConsoleSpec> = {
	"sistemas-a-medida": {
		app: "VESLA CORE",
		subtitle: "Operación central · 6 módulos activos",
		chartLabel: "ACTIVIDAD DE LA SEMANA",
		metrics: [
			{ label: "UPTIME", value: "99.9%" },
			{ label: "MÓDULOS", value: "06" },
			{ label: "USUARIOS", value: "48" },
		],
		bars: [
			{ label: "LUN", value: 42 },
			{ label: "MAR", value: 58 },
			{ label: "MIÉ", value: 51 },
			{ label: "JUE", value: 76 },
			{ label: "VIE", value: 88 },
			{ label: "SÁB", value: 34 },
			{ label: "DOM", value: 18 },
		],
		rows: [
			{
				primary: "API de facturación",
				secondary: "Sin errores en las últimas 24 h",
				status: "ESTABLE",
				tone: "live",
			},
			{
				primary: "Sincronización de depósito",
				secondary: "Última corrida hace 2 min",
				status: "AL DÍA",
				tone: "live",
			},
			{
				primary: "Roles y permisos",
				secondary: "Actualizado por Marina",
				status: "CAMBIOS",
				tone: "neutral",
			},
			{
				primary: "Reporte de cierre",
				secondary: "Listo para exportar",
				status: "LISTO",
				tone: "live",
			},
		],
	},
	restaurantes: {
		app: "VESLA SALA",
		subtitle: "Servicio de cena · 42 mesas",
		chartLabel: "OCUPACIÓN POR FRANJA",
		metrics: [
			{ label: "MESAS", value: "18/42" },
			{ label: "TICKET", value: "$24.800" },
			{ label: "DEMORA", value: "12 MIN" },
		],
		bars: [
			{ label: "19H", value: 35 },
			{ label: "20H", value: 62 },
			{ label: "21H", value: 88 },
			{ label: "22H", value: 74 },
			{ label: "23H", value: 41 },
		],
		rows: [
			{
				primary: "Mesa 12",
				secondary: "2 platos en cocina",
				status: "EN PREPARACIÓN",
				tone: "live",
			},
			{
				primary: "Mesa 07",
				secondary: "Cuenta pedida",
				status: "COBRAR",
				tone: "neutral",
			},
			{
				primary: "Delivery #219",
				secondary: "En reparto",
				status: "EN CAMINO",
				tone: "live",
			},
			{
				primary: "Mesa 03",
				secondary: "Postres servidos",
				status: "LIBERAR",
				tone: "neutral",
			},
		],
	},
	reservas: {
		app: "VESLA AGENDA",
		subtitle: "Hoy · 34 turnos confirmados",
		chartLabel: "OCUPACIÓN POR HORA",
		metrics: [
			{ label: "OCUPACIÓN", value: "84%" },
			{ label: "CONFIRMADOS", value: "34" },
			{ label: "AUSENCIAS", value: "02" },
		],
		bars: [
			{ label: "09H", value: 30 },
			{ label: "10H", value: 55 },
			{ label: "11H", value: 78 },
			{ label: "12H", value: 90 },
			{ label: "13H", value: 64 },
		],
		rows: [
			{
				primary: "10:30 · Ana R.",
				secondary: "Corte y color",
				status: "CONFIRMADO",
				tone: "live",
			},
			{
				primary: "11:15 · Bruno P.",
				secondary: "Barba",
				status: "SEÑADO",
				tone: "live",
			},
			{
				primary: "12:00 · Carla M.",
				secondary: "Primera visita",
				status: "PENDIENTE",
				tone: "neutral",
			},
			{
				primary: "13:30 · Diego S.",
				secondary: "Consulta",
				status: "CONFIRMADO",
				tone: "live",
			},
		],
	},
	gimnasios: {
		app: "VESLA GYM",
		subtitle: "Sede Abancay · 1.240 socios",
		chartLabel: "INGRESOS POR FRANJA",
		metrics: [
			{ label: "ACTIVOS", value: "1.240" },
			{ label: "HOY", value: "186" },
			{ label: "AL DÍA", value: "92%" },
		],
		bars: [
			{ label: "07H", value: 22 },
			{ label: "09H", value: 48 },
			{ label: "12H", value: 36 },
			{ label: "18H", value: 92 },
			{ label: "20H", value: 76 },
		],
		rows: [
			{
				primary: "Lucía F.",
				secondary: "Musculación · plan mensual",
				status: "INGRESÓ",
				tone: "live",
			},
			{
				primary: "Mateo R.",
				secondary: "Cuota vencida hace 4 días",
				status: "REVISAR",
				tone: "alert",
			},
			{
				primary: "Sofía L.",
				secondary: "Clase 19:00 · funcional",
				status: "RESERVADA",
				tone: "live",
			},
			{
				primary: "Joaquín P.",
				secondary: "Plan anual renovado",
				status: "RENOVÓ",
				tone: "live",
			},
		],
	},
	veterinarias: {
		app: "VESLA VET",
		subtitle: "Sede Abancay · 12 pacientes hoy",
		chartLabel: "CONSULTAS POR FRANJA",
		metrics: [
			{ label: "TURNOS", value: "12" },
			{ label: "VACUNAS", value: "05" },
			{ label: "INTERNADOS", value: "03" },
		],
		bars: [
			{ label: "09H", value: 30 },
			{ label: "11H", value: 58 },
			{ label: "13H", value: 44 },
			{ label: "16H", value: 82 },
			{ label: "18H", value: 68 },
		],
		rows: [
			{
				primary: "Luna · Golden",
				secondary: "Control post-cirugía",
				status: "EN SALA",
				tone: "live",
			},
			{
				primary: "Rocky · Mestizo",
				secondary: "Vacuna antirrábica",
				status: "APLICADA",
				tone: "live",
			},
			{
				primary: "Misha · Siamés",
				secondary: "Guardia por vómitos",
				status: "EN ESPERA",
				tone: "alert",
			},
			{
				primary: "Toto · Caniche",
				secondary: "Receta entregada",
				status: "LISTO",
				tone: "neutral",
			},
		],
	},
	comercios: {
		app: "VESLA POS",
		subtitle: "Sucursal Centro · 3 cajas",
		chartLabel: "VENTAS POR FRANJA",
		metrics: [
			{ label: "VENTAS", value: "$1,8M" },
			{ label: "TICKETS", value: "214" },
			{ label: "STOCK", value: "07" },
		],
		bars: [
			{ label: "09H", value: 28 },
			{ label: "11H", value: 46 },
			{ label: "13H", value: 70 },
			{ label: "16H", value: 58 },
			{ label: "19H", value: 94 },
		],
		rows: [
			{
				primary: "Venta #8841",
				secondary: "Mostrador 2 · 3 ítems",
				status: "COBRADA",
				tone: "live",
			},
			{
				primary: "Reposición",
				secondary: "Azúcar 1 kg · bajo mínimo",
				status: "PENDIENTE",
				tone: "alert",
			},
			{
				primary: "Venta #8842",
				secondary: "Mostrador 1 · 1 ítem",
				status: "COBRADA",
				tone: "live",
			},
			{
				primary: "Proveedor Norte",
				secondary: "Transferencia recibida",
				status: "RECIBIDA",
				tone: "live",
			},
		],
	},
};

export const industries: readonly Industry[] = products.flatMap((product) => {
	const spec = consoleSpecs[product.slug];

	return spec ? [{ product, console: spec }] : [];
});

export const capabilities = [
	"Sistemas a medida",
	"Web",
	"Mobile",
	"APIs",
	"Integraciones",
	"Automatización",
	"Datos",
	"Soporte",
] as const;

export const stack = [
	"Astro",
	"React",
	"TypeScript",
	"Node",
	"PostgreSQL",
	"Supabase",
	"Stripe",
	"WhatsApp API",
	"Docker",
] as const;
