export interface FaqItem {
	question: string;
	answer: string;
}

export const faqItems: readonly FaqItem[] = [
	{
		question: "¿Hacen sistemas para mi rubro?",
		answer:
			"Sí. Trabajamos con restaurantes, reservas, gimnasios, veterinarias y comercios. Si tu operación no entra en un molde, empezamos por entenderla y construimos el sistema a medida.",
	},
	{
		question: "¿Puedo empezar por un solo módulo?",
		answer:
			"Sí. Puedes empezar por caja, reservas, turnos, stock o accesos y sumar módulos cuando la operación lo pida. No hace falta reemplazar todo de una vez.",
	},
	{
		question: "¿Se integra con lo que ya uso?",
		answer:
			"Sí. Partimos de lo que ya existe: importamos datos, conectamos APIs y reemplazamos partes sin frenar la operación. Si hay un sistema viejo que funciona, lo integramos en lugar de tirarlo.",
	},
	{
		question: "¿Cómo definen el alcance y el presupuesto?",
		answer:
			"Primero entendemos el proceso y las restricciones. Después proponemos etapas con entregables concretos, para que sepas qué se construye, cuándo se prueba y cuánto cuesta.",
	},
	{
		question: "¿Qué pasa después de la entrega?",
		answer:
			"Medimos el uso real, corregimos lo que aparece en producción y acompañamos la evolución del sistema con el equipo que lo opera.",
	},
	{
		question: "¿Trabajan con equipos de otras ciudades?",
		answer:
			"Sí. Trabajamos de forma remota con equipos de todo el Perú y de la región, con reuniones cortas y decisiones documentadas.",
	},
];
