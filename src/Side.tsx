import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { AddButton, Button, Swatch } from './controls.tsx';
import { hinted, type Hinted } from './Hint.tsx';
import { More, Plus, Tick } from './icons.tsx';

interface WordmarkProps {
	name: string;
	/** Leads home without loading the app again. */
	onHome?: () => void;
	/** Where home has an address, so that it opens in a new tab too. */
	href?: string;
	homeLabel?: string;
}

/** The app's mark and name. A link or a button where it leads somewhere. */
export function Wordmark({ name, onHome, href, homeLabel }: WordmarkProps) {
	const mark = (
		<>
			<span className="wordmark-badge" aria-hidden="true" />
			<span className="app-name">{name}</span>
		</>
	);
	if (href) {
		const follow = (event: MouseEvent) => {
			// Anything but a plain click is the browser's.
			if (!onHome || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			onHome();
		};
		return (
			<a className="wordmark" href={href} aria-label={homeLabel} data-hint={homeLabel} onClick={follow}>
				{mark}
			</a>
		);
	}
	return onHome ? (
		<button type="button" className="wordmark" aria-label={homeLabel} data-hint={homeLabel} onClick={onHome}>
			{mark}
		</button>
	) : (
		<span className="wordmark">{mark}</span>
	);
}

/** The column beside the page: who and what at the top, then the search, then a `SideNav`. */
export function Side({ wordmark, account, search, children }: { wordmark: ReactNode; account: ReactNode; search: ReactNode; children: ReactNode }) {
	return (
		<div className="side">
			<header className="side-head">
				{wordmark}
				{account}
			</header>
			{search}
			{children}
		</div>
	);
}

interface NavProps {
	label: string;
	/** What is made here most often. */
	action: { name: string; hint?: string; onClick: () => void; disabled?: boolean };
	/** What is put away, and what is brought in. It stays in sight while the rest scrolls. */
	foot: ReactNode;
	children: ReactNode;
}

/** What is in the column. On its own it also fits a drawer or a sheet. */
export function SideNav({ label, action, foot, children }: NavProps) {
	return (
		<nav className="side-nav" aria-label={label}>
			<Button kind="primary" className="side-action" hint={action.hint} disabled={action.disabled} onClick={action.onClick}>
				<Plus />
				{action.name}
			</Button>
			<div className="side-scroll">{children}</div>
			<div className="side-foot">{foot}</div>
		</nav>
	);
}

export function SideSection({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="side-section" aria-label={title}>
			<h2 className="eyebrow">{title}</h2>
			{children}
		</section>
	);
}

type RowProps = Omit<ComponentProps<'button'>, 'name' | 'children'> & Hinted & {
	name: string;
	/** Before the name: an icon, or the colour of what it leads to. */
	icon?: ReactNode;
	paint?: string;
	/** How many are in there. None is not said. */
	count?: number;
	/** The count asks for something: said aloud with these words. */
	due?: string | false;
	current?: boolean;
};

/** Leads somewhere. What else a button takes, it takes too. */
export function SideRow({ name, icon, paint, count, due, current, hint, className, ...rest }: RowProps) {
	return (
		<button type="button" {...hinted(hint)} {...rest} className={className ? `side-row ${className}` : 'side-row'} aria-current={current ? 'page' : undefined}>
			<span className="side-mark">{paint ? <Swatch paint={paint} /> : icon}</span>
			<span className="side-name">{name}</span>
			{count ? (
				<span className={due ? 'side-count due' : 'side-count'} aria-label={due || undefined}>
					{count}
				</span>
			) : null}
		</button>
	);
}

interface TickProps {
	name: string;
	paint: string;
	checked: boolean;
	onChange: () => void;
	count?: number;
	/** Something is wrong with it. */
	warning?: ReactNode;
	settings?: { label: string; onClick: () => void };
}

/** Shows or hides something, and has its settings behind the dots. */
export function SideTick({ name, paint, checked, onChange, count, warning, settings }: TickProps) {
	return (
		<div className={settings ? 'side-tick has-settings' : 'side-tick'}>
			<label className="side-row">
				<input type="checkbox" checked={checked} onChange={onChange} />
				<span className="side-mark">
					<span className="tick" aria-hidden="true" style={{ borderColor: paint, background: checked ? paint : undefined }}>
						{checked && <Tick />}
					</span>
				</span>
				<span className="side-name">{name}</span>
				{warning && <span className="side-count">{warning}</span>}
				{count ? <span className="side-count">{count}</span> : null}
			</label>
			{settings && (
				<button type="button" aria-label={settings.label} data-hint={settings.label} onClick={settings.onClick}>
					<More />
				</button>
			)}
		</div>
	);
}

/** One more of what is above it, in the column. */
export const SideAdd = ({ children, hint, onClick }: Hinted & { children: ReactNode; onClick: () => void }) => (
	<AddButton className="side-add" hint={hint} onClick={onClick}>
		{children}
	</AddButton>
);

/** What a section is for, while there is nothing in it. */
export const SideNote = ({ children }: { children: ReactNode }) => <p className="side-note">{children}</p>;
