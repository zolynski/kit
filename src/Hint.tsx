import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/** How long the pointer rests on something before it is told what that does. */
const RESTS_MS = 1000;
/** Whoever just read one gets the next without waiting. */
const STILL_READING_MS = 400;
const GAP = 8;
const EDGE = 8;

/** What a control of the kit takes, beside what it is made of. */
export interface Hinted {
	/** What it does, in a few words, once the pointer rests on it. */
	hint?: string;
}

/** The attributes that carry a hint. Said aloud too, unless the name of the control says it already. */
export const hinted = (hint: string | undefined, name?: string) =>
	hint ? { 'data-hint': hint, 'aria-description': hint === name ? undefined : hint } : undefined;

const hintedAt = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>('[data-hint]') : null);

/**
 * What the thing under the pointer does. One for the whole page, whatever has a `data-hint`: `Toasts` brings
 * it along. It shows nothing for a finger, and for the keyboard only where Tab led.
 */
export function Hint() {
	const [shown, setShown] = useState<{ of: HTMLElement; text: string } | null>(null);
	const box = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let over: HTMLElement | null = null;
		let timer: ReturnType<typeof setTimeout> | undefined;
		let isShown = false;
		let closedAt = -Infinity;
		let tabbed = false;

		const close = () => {
			clearTimeout(timer);
			if (!isShown) return;
			isShown = false;
			closedAt = performance.now();
			setShown(null);
		};
		const wait = (of: HTMLElement) => {
			const reading = performance.now() - closedAt < STILL_READING_MS;
			timer = setTimeout(
				() => {
					const text = of.dataset.hint;
					if (!text || !of.isConnected) return;
					isShown = true;
					setShown({ of, text });
				},
				reading ? 0 : RESTS_MS,
			);
		};
		const point = (event: PointerEvent) => {
			if (event.pointerType === 'touch') return;
			const of = hintedAt(event.target);
			if (of === over) return;
			over = of;
			close();
			if (of && event.buttons === 0) wait(of);
		};
		const leave = () => {
			over = null;
			close();
		};
		// Pressed is understood: nothing more is said until the pointer comes back.
		const press = () => {
			close();
			closedAt = -Infinity;
		};
		const key = (event: KeyboardEvent) => {
			tabbed = event.key === 'Tab';
			press();
		};
		const focus = (event: FocusEvent) => {
			// A menu focuses the row the pointer is on. That is still the pointer resting there.
			if (!tabbed && over?.contains(event.target as Node)) return;
			close();
			const of = tabbed ? hintedAt(event.target) : null;
			tabbed = false;
			if (of) wait(of);
		};

		const root = document.documentElement;
		// Before anybody on the page can keep them.
		const options = { capture: true, passive: true };
		document.addEventListener('pointerover', point, options);
		root.addEventListener('pointerleave', leave);
		document.addEventListener('pointerdown', press, options);
		document.addEventListener('keydown', key, options);
		document.addEventListener('focusin', focus, options);
		document.addEventListener('scroll', close, options);
		window.addEventListener('blur', close);
		return () => {
			clearTimeout(timer);
			document.removeEventListener('pointerover', point, options);
			root.removeEventListener('pointerleave', leave);
			document.removeEventListener('pointerdown', press, options);
			document.removeEventListener('keydown', key, options);
			document.removeEventListener('focusin', focus, options);
			document.removeEventListener('scroll', close, options);
			window.removeEventListener('blur', close);
		};
	}, []);

	useLayoutEffect(() => {
		const hint = box.current;
		if (!hint || !shown) return;
		// The browser's top layer: over every dialog, and cut off by nothing.
		hint.showPopover?.();
		const at = shown.of.getBoundingClientRect();
		const { offsetWidth: width, offsetHeight: height } = hint;
		const { clientWidth, clientHeight } = document.documentElement;
		const left = Math.max(EDGE, Math.min(at.left + at.width / 2 - width / 2, clientWidth - width - EDGE));
		const fitsUnder = at.bottom + GAP + height + EDGE <= clientHeight;
		hint.style.left = `${left}px`;
		hint.style.top = `${fitsUnder ? at.bottom + GAP : Math.max(EDGE, at.top - GAP - height)}px`;
	}, [shown]);

	// The control says it aloud by itself.
	return shown && (
		<div ref={box} className="hint-box" popover="manual" aria-hidden="true">
			{shown.text}
		</div>
	);
}
