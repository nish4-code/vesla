import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(pointer: fine)";
const MAGNET_STRENGTH = 0.22;

export function initMotion(): () => void {
	const cleanups: Array<() => void> = [];
	const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
	const finePointer = window.matchMedia(FINE_POINTER_QUERY).matches;

	const progress = document.querySelector<HTMLElement>("[data-scroll-progress]");

	if (progress) {
		if (reducedMotion) {
			gsap.set(progress, { scaleX: 0 });
		} else {
			const tween = gsap.to(progress, {
				scaleX: 1,
				ease: "none",
				scrollTrigger: {
					trigger: document.body,
					start: "top top",
					end: "bottom bottom",
					scrub: 0.35,
				},
			});

			cleanups.push(() => {
				tween.scrollTrigger?.kill();
				tween.kill();
			});
		}
	}

	if (finePointer && !reducedMotion) {
		const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));

		for (const element of magnets) {
			const xTo = gsap.quickTo(element, "x", {
				duration: 0.45,
				ease: "power3.out",
			});
			const yTo = gsap.quickTo(element, "y", {
				duration: 0.45,
				ease: "power3.out",
			});

			const onPointerMove = (event: PointerEvent): void => {
				const rect = element.getBoundingClientRect();

				if (rect.width === 0 || rect.height === 0) {
					return;
				}

				const offsetX = event.clientX - (rect.left + rect.width / 2);
				const offsetY = event.clientY - (rect.top + rect.height / 2);

				xTo(offsetX * MAGNET_STRENGTH);
				yTo(offsetY * MAGNET_STRENGTH);
			};

			const onPointerLeave = (): void => {
				xTo(0);
				yTo(0);
			};

			element.addEventListener("pointermove", onPointerMove);
			element.addEventListener("pointerleave", onPointerLeave);

			cleanups.push(() => {
				element.removeEventListener("pointermove", onPointerMove);
				element.removeEventListener("pointerleave", onPointerLeave);
				gsap.set(element, { clearProps: "transform" });
			});
		}
	}

	return () => {
		for (const cleanup of cleanups) {
			cleanup();
		}
	};
}

initMotion();
