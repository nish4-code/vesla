import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(pointer: fine)";

interface ServicesElements {
	root: HTMLElement;
	tabs: readonly HTMLButtonElement[];
	tabList: HTMLElement | null;
	panels: readonly HTMLElement[];
	track: HTMLElement | null;
	title: HTMLElement | null;
	frame: HTMLElement | null;
	marquee: HTMLElement | null;
}

function readElements(): ServicesElements | null {
	const root = document.querySelector<HTMLElement>("[data-services]");

	if (!root) {
		return null;
	}

	const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-system-tab]"));
	const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-system-panel]"));

	if (tabs.length === 0 || tabs.length !== panels.length) {
		return null;
	}

	return {
		root,
		tabs,
		tabList: root.querySelector<HTMLElement>("[data-system-tabs]"),
		panels,
		track: root.querySelector<HTMLElement>("[data-services-track]"),
		title: root.querySelector<HTMLElement>("[data-services-title]"),
		frame: root.querySelector<HTMLElement>("[data-system-frame]"),
		marquee: root.querySelector<HTMLElement>("[data-services-marquee]"),
	};
}

export function initServices(): () => void {
	const elements = readElements();

	if (!elements) {
		return () => {};
	}

	const { root, tabs, tabList, panels, track, title, frame, marquee } = elements;
	const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
	const finePointer = window.matchMedia(FINE_POINTER_QUERY).matches;
	const cleanups: Array<() => void> = [];
	let activeIndex = -1;
	let panelTimeline: gsap.core.Timeline | null = null;

	const showPanel = (index: number, animate: boolean): void => {
		if (index < 0 || index >= panels.length || index === activeIndex) {
			return;
		}

		activeIndex = index;

		tabs.forEach((tab, tabIndex) => {
			const isActive = tabIndex === index;
			tab.dataset.active = String(isActive);
			tab.setAttribute("aria-selected", String(isActive));
			tab.tabIndex = isActive ? 0 : -1;
		});

		panels.forEach((panel, panelIndex) => {
			const isActive = panelIndex === index;
			panel.style.pointerEvents = isActive ? "auto" : "none";
			panel.classList.toggle("pointer-events-none", !isActive);
			panel.classList.toggle("z-10", isActive);
			panel.classList.toggle("z-0", !isActive);
			panel.setAttribute("aria-hidden", String(!isActive));
			panel.toggleAttribute("inert", !isActive);
		});

		panelTimeline?.kill();

		const nextPanel = panels[index];

		if (!nextPanel) {
			return;
		}

		if (!animate || reducedMotion) {
			panels.forEach((panel, panelIndex) => {
				gsap.set(panel, {
					autoAlpha: panelIndex === index ? 1 : 0,
					y: 0,
					pointerEvents: panelIndex === index ? "auto" : "none",
				});
			});
			gsap.set(nextPanel.querySelectorAll("[data-system-bar]"), { scaleY: 1 });
			return;
		}

		panelTimeline = gsap.timeline();

		panels.forEach((panel, panelIndex) => {
			if (panelIndex === index) {
				return;
			}

			panelTimeline?.to(
				panel,
				{
					autoAlpha: 0,
					y: -18,
					duration: 0.24,
					ease: "power2.in",
				},
				0,
			);
		});

		const bars = nextPanel.querySelectorAll("[data-system-bar]");
		const metrics = nextPanel.querySelectorAll("[data-system-metric]");
		const rows = nextPanel.querySelectorAll("[data-system-row]");
		const features = nextPanel.querySelectorAll("[data-system-feature]");

		panelTimeline.fromTo(
			nextPanel,
			{ autoAlpha: 0, y: 30 },
			{ autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
			0.04,
		);
		panelTimeline.fromTo(
			metrics,
			{ autoAlpha: 0, y: 8 },
			{ autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.05, ease: "power2.out" },
			0.14,
		);
		panelTimeline.fromTo(
			bars,
			{ scaleY: 0 },
			{ scaleY: 1, duration: 0.56, stagger: 0.045, ease: "power2.out" },
			0.16,
		);
		panelTimeline.fromTo(
			rows,
			{ autoAlpha: 0, x: -12 },
			{ autoAlpha: 1, x: 0, duration: 0.38, stagger: 0.05, ease: "power2.out" },
			0.22,
		);
		panelTimeline.fromTo(
			features,
			{ autoAlpha: 0, y: 6 },
			{ autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.03, ease: "power2.out" },
			0.3,
		);
	};

	const onTabClick = (event: MouseEvent): void => {
		const button = event.currentTarget;

		if (!(button instanceof HTMLButtonElement)) {
			return;
		}

		const index = Number(button.dataset.systemTab);

		if (!Number.isNaN(index)) {
			showPanel(index, true);
		}
	};

	const onTabKeyDown = (event: KeyboardEvent): void => {
		if (tabs.length === 0) {
			return;
		}

		const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
		let next = current;

		switch (event.key) {
			case "ArrowDown":
			case "ArrowRight":
				next = current < 0 ? 0 : (current + 1) % tabs.length;
				break;
			case "ArrowUp":
			case "ArrowLeft":
				next = current <= 0 ? tabs.length - 1 : current - 1;
				break;
			case "Home":
				next = 0;
				break;
			case "End":
				next = tabs.length - 1;
				break;
			default:
				return;
		}

		event.preventDefault();

		const tab = tabs[next];

		if (!tab) {
			return;
		}

		tab.focus();
		tab.click();
	};

	tabs.forEach((tab) => tab.addEventListener("click", onTabClick));
	tabList?.addEventListener("keydown", onTabKeyDown);

	cleanups.push(() => {
		tabs.forEach((tab) => tab.removeEventListener("click", onTabClick));
		tabList?.removeEventListener("keydown", onTabKeyDown);
	});

	gsap.set(root.querySelectorAll("[data-system-bar]"), { transformOrigin: "bottom center" });
	showPanel(0, false);

	const pings = root.querySelectorAll("[data-system-ping]");

	if (pings.length > 0 && !reducedMotion) {
		const pulse = gsap.to(pings, {
			scale: 2.4,
			opacity: 0,
			duration: 1.7,
			ease: "power1.out",
			repeat: -1,
			stagger: 0.25,
		});

		cleanups.push(() => pulse.kill());
	}

	if (!reducedMotion) {
		if (title) {
			const split = new SplitText(title, {
				type: "lines",
				mask: "lines",
				linesClass: "services-line",
				aria: "auto",
			});
			const titleTween = gsap.from(split.lines, {
				yPercent: 112,
				duration: 1,
				ease: "power4.out",
				stagger: 0.08,
				scrollTrigger: {
					trigger: title,
					start: "top 84%",
					once: true,
				},
			});

			cleanups.push(() => {
				titleTween.scrollTrigger?.kill();
				titleTween.kill();
				split.revert();
			});
		}

		if (tabList) {
			const tabsTween = gsap.from(tabList.children, {
				autoAlpha: 0,
				y: 18,
				duration: 0.55,
				ease: "power2.out",
				stagger: 0.05,
				scrollTrigger: {
					trigger: tabList,
					start: "top 84%",
					once: true,
				},
			});

			cleanups.push(() => {
				tabsTween.scrollTrigger?.kill();
				tabsTween.kill();
			});
		}

		if (frame) {
			const frameTween = gsap.from(frame, {
				autoAlpha: 0,
				y: 64,
				duration: 1,
				ease: "power3.out",
				scrollTrigger: {
					trigger: frame,
					start: "top 82%",
					once: true,
				},
			});

			cleanups.push(() => {
				frameTween.scrollTrigger?.kill();
				frameTween.kill();
			});
		}

		const initialBars = panels[0]?.querySelectorAll("[data-system-bar]");

		if (initialBars && initialBars.length > 0) {
			gsap.set(initialBars, { scaleY: 0 });
			const barsTween = gsap.to(initialBars, {
				scaleY: 1,
				duration: 0.8,
				ease: "power2.out",
				stagger: 0.06,
				scrollTrigger: {
					trigger: root,
					start: "top 62%",
					once: true,
				},
			});

			cleanups.push(() => {
				barsTween.scrollTrigger?.kill();
				barsTween.kill();
			});
		}
	}

	if (track && !reducedMotion) {
		const marqueeTween = gsap.to(track, {
			xPercent: -50,
			duration: 28,
			ease: "none",
			repeat: -1,
		});

		const marqueeTrigger = ScrollTrigger.create({
			trigger: marquee ?? root,
			start: "top bottom",
			end: "bottom top",
			onUpdate: (self) => {
				const speed = 1 + Math.min(3, Math.abs(self.getVelocity()) / 500);
				marqueeTween.timeScale(speed);
			},
		});

		const settleMarquee = (): void => {
			const current = marqueeTween.timeScale();

			if (current > 1.001) {
				marqueeTween.timeScale(Math.max(1, current - 0.018));
			}
		};

		gsap.ticker.add(settleMarquee);

		cleanups.push(() => {
			marqueeTrigger.kill();
			marqueeTween.kill();
			gsap.ticker.remove(settleMarquee);
		});
	}

	if (frame && finePointer && !reducedMotion) {
		gsap.set(frame, { transformPerspective: 1200, transformOrigin: "center center" });

		const rotateX = gsap.quickTo(frame, "rotationX", {
			duration: 0.65,
			ease: "power3.out",
		});
		const rotateY = gsap.quickTo(frame, "rotationY", {
			duration: 0.65,
			ease: "power3.out",
		});

		const onPointerMove = (event: PointerEvent): void => {
			const rect = frame.getBoundingClientRect();

			if (rect.width === 0 || rect.height === 0) {
				return;
			}

			const x = (event.clientX - rect.left) / rect.width - 0.5;
			const y = (event.clientY - rect.top) / rect.height - 0.5;

			rotateY(x * 3.2);
			rotateX(y * -2.4);
		};

		const onPointerLeave = (): void => {
			rotateX(0);
			rotateY(0);
		};

		frame.addEventListener("pointermove", onPointerMove);
		frame.addEventListener("pointerleave", onPointerLeave);

		cleanups.push(() => {
			frame.removeEventListener("pointermove", onPointerMove);
			frame.removeEventListener("pointerleave", onPointerLeave);
			gsap.set(frame, { clearProps: "transform,transformPerspective,transformOrigin" });
		});
	}

	return () => {
		panelTimeline?.kill();
		gsap.killTweensOf(panels);
		for (const cleanup of cleanups) {
			cleanup();
		}
	};
}

initServices();
