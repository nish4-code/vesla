export type SceneName =
	| "background"
	| "expression"
	| "craftsmanship"
	| "refinement"
	| "balance"
	| "origin";

export interface Product {
	slug: string;
	scene: SceneName;
	rail: string;
	headline: [string, string];
	blurb: [string, ...string[]];
	cta: string;
	href: string;
	name: string;
	tagline: string;
	description: string;
	features: string[];
}

export const products: Product[] = [
	{
		slug: "sistemas-a-medida",
		scene: "origin",
		rail: "A MEDIDA",
		headline: ["Software que ", "trabaja contigo"],
		blurb: [
			"Diseñamos el sistema que tu operación necesita: web, mobile,",
			"APIs e integraciones. Sin capas de más ni funciones que nadie",
			"usa. Empezamos por el proceso que hoy te está frenando y lo",
			"convertimos en una herramienta clara.",
		],
		cta: "VER SISTEMAS A MEDIDA",
		href: "/productos/sistemas-a-medida",
		name: "Sistemas a medida",
		tagline: "Tu operación, en un solo sistema.",
		description:
			"Diseñamos y construimos web, mobile, APIs e integraciones por etapas, con entregas visibles y acompañamiento de punta a punta.",
		features: [
			"Descubrimiento y definición de producto",
			"Diseño de experiencia e interfaz",
			"Desarrollo web, mobile y APIs",
			"Integraciones, soporte y evolución",
		],
	},
	{
		slug: "restaurantes",
		scene: "background",
		rail: "RESTAURANTES",
		headline: ["Sala, cocina ", "y caja en orden"],
		blurb: [
			"Comandas que llegan a cocina, mesas que se liberan solas y",
			"cierre de caja sin contar tickets a mano. El salón, la barra y",
			"la cocina trabajan sobre la misma información, en tiempo real,",
			"incluso en el servicio más intenso.",
		],
		cta: "VER RESTAURANTES",
		href: "/productos/restaurantes",
		name: "Restaurantes",
		tagline: "Sala, cocina y caja en la misma pantalla.",
		description:
			"Comandas digitales, mesas en vivo y cierre de caja sin contar tickets a mano, con la cocina y el salón sincronizados.",
		features: [
			"Mesas y comandas en tiempo real",
			"Carta digital con precios por canal",
			"Pantalla de cocina y barra (KDS)",
			"Caja, arqueo y cierre de turno",
		],
	},
	{
		slug: "reservas",
		scene: "expression",
		rail: "RESERVAS",
		headline: ["La agenda que ", "se llena sola"],
		blurb: [
			"Tus clientes reservan solos, el sistema confirma, recuerda y",
			"cubre los huecos. Menos llamadas, menos ausencias y una agenda",
			"que se acomoda según tu capacidad real, sin planillas paralelas",
			"ni mensajes perdidos.",
		],
		cta: "VER RESERVAS",
		href: "/productos/reservas",
		name: "Reservas y turnos",
		tagline: "Agenda online, recordatorios y anticipos.",
		description:
			"Tus clientes reservan solos; el sistema confirma, recuerda y cubre los huecos para que la agenda trabaje a tu favor.",
		features: [
			"Reservas y turnos online 24/7",
			"Recordatorios por WhatsApp",
			"Anticipos y política de cancelación",
			"Lista de espera automática",
		],
	},
	{
		slug: "gimnasios",
		scene: "balance",
		rail: "GIMNASIOS",
		headline: ["Membresías ", "sin planillas"],
		blurb: [
			"Cobra cuotas, controla ingresos y reserva clases desde un solo",
			"panel. Cada socio tiene su estado, su plan y su historial a la",
			"vista, y sabes qué pasa en la sede sin abrir tres sistemas",
			"distintos.",
		],
		cta: "VER GIMNASIOS",
		href: "/productos/gimnasios",
		name: "Gimnasios",
		tagline: "Membresías, accesos y cobros automáticos.",
		description:
			"Cobra cuotas, controla ingresos y reserva clases desde un solo panel, con el estado de cada socio siempre a la vista.",
		features: [
			"Membresías y cobros recurrentes",
			"Control de acceso y molinete",
			"Clases, cupos y reservas",
			"Panel para socios",
		],
	},
	{
		slug: "veterinarias",
		scene: "craftsmanship",
		rail: "VETERINARIAS",
		headline: ["Cada paciente, ", "su historia"],
		blurb: [
			"Historia clínica, turnos, vacunas y stock de medicamentos en",
			"un mismo lugar. Cada paciente llega con su contexto completo y",
			"el equipo deja de buscar datos entre papeles, chats y carpetas",
			"sueltas.",
		],
		cta: "VER SISTEMA PARA VETERINARIAS",
		href: "/productos/veterinarias",
		name: "Veterinarias",
		tagline: "Historia clínica, turnos y stock.",
		description:
			"Cada paciente con su historia, sus vacunas y su próximo control a la vista, sin buscar datos entre papeles y chats.",
		features: [
			"Historia clínica por paciente",
			"Turnos, guardias y cirugías",
			"Vacunas y vencimientos",
			"Stock de medicamentos",
		],
	},
	{
		slug: "comercios",
		scene: "refinement",
		rail: "COMERCIOS",
		headline: ["Ventas, stock ", "y facturación"],
		blurb: [
			"Vende en mostrador y online, controla stock por sucursal y",
			"factura sin fricción. Compras, proveedores y reportes se leen",
			"juntos, para que la decisión de reposición no dependa de una",
			"planilla desactualizada.",
		],
		cta: "VER SISTEMA PARA COMERCIOS",
		href: "/productos/comercios",
		name: "Comercios",
		tagline: "Punto de venta, stock y facturación.",
		description:
			"Vende en mostrador y online, controla stock por sucursal y factura sin fricción, con compras y reportes en el mismo lugar.",
		features: [
			"Punto de venta y facturación",
			"Stock por sucursal",
			"Compras y proveedores",
			"Reportes en tiempo real",
		],
	},
];
