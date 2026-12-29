import type { ReactNode } from 'react';

/** Lucide's geometry. Only what the kit draws itself, and what more than one app has in its column.
 * Plus and cross turn under the pointer, and the bin tilts. */
const icon = (size: number, paths: ReactNode, gesture?: 'turns' | 'tilts') => () => (
	<svg
		className={gesture}
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		{paths}
	</svg>
);

export const Magnifier = icon(16, <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>);
export const Plus = icon(16, <path d="M12 5v14M5 12h14" />, 'turns');
export const Close = icon(16, <path d="M18 6 6 18M6 6l12 12" />, 'turns');
export const Tick = icon(12, <path d="M20 6 9 17l-5-5" />);
export const More = icon(16, <><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></>);
export const TrashCan = icon(18, <><path d="M3 6h18" /><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M10 11v6" /><path d="M14 11v6" /></>, 'tilts');
/** Something is taken in from a file. */
export const BringIn = icon(18, <><path d="M12 3v12" /><path d="m8 11 4 4 4-4" /><path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" /></>);
export const CloudOff = icon(16, <><path d="m2 2 20 20" /><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193" /><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07" /></>);
