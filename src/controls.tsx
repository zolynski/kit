import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Plus } from './icons.tsx';

const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

export type ButtonKind = 'secondary' | 'primary' | 'soft' | 'danger' | 'danger-fill' | 'plain' | 'plain-danger';

interface ButtonLook {
	/** One `primary` in a place at most. `plain` is words alone, for what is seldom done. */
	kind?: ButtonKind;
	/** `small` beside a title or in a row, `big` for the one thing on an empty page. */
	size?: 'small' | 'big';
}

const buttonClass = (kind: ButtonKind, size: ButtonLook['size'], className?: string) => classes('button', kind, size, className);

export function Button({ kind = 'secondary', size, className, ...rest }: ComponentProps<'button'> & ButtonLook) {
	return <button type="button" {...rest} className={buttonClass(kind, size, className)} />;
}

/** Leads to another page, and looks like a button. */
export function ButtonLink({ kind = 'secondary', size, className, ...rest }: ComponentProps<'a'> & ButtonLook) {
	return <a {...rest} className={buttonClass(kind, size, className)} />;
}

type IconButtonProps = Omit<ComponentProps<'button'>, 'aria-label'> & {
	/** What it does, for whoever does not see the icon. */
	label: string;
	danger?: boolean;
	/** On paper of its own: for a bar that has none. */
	raised?: boolean;
};

export function IconButton({ label, danger, raised, className, ...rest }: IconButtonProps) {
	return <button type="button" {...rest} aria-label={label} className={classes('icon-button', danger && 'bad', raised && 'raised', className)} />;
}

/** What is made here most often, over the page in a narrow window. */
export function RoundButton({ label, className, children, ...rest }: Omit<ComponentProps<'button'>, 'aria-label'> & { label: string }) {
	return (
		<button type="button" {...rest} aria-label={label} className={classes('round-button', className)}>
			{children ?? <Plus />}
		</button>
	);
}

/** One more of what is above it. */
export function AddButton({ children, className, ...rest }: ComponentProps<'button'>) {
	return (
		<button type="button" {...rest} className={classes('dashed', className)}>
			<Plus />
			{children}
		</button>
	);
}

/** Something that is on or off, or leads to what it names. */
export function Pill({ pressed, className, ...rest }: ComponentProps<'button'> & { pressed?: boolean }) {
	return <button type="button" {...rest} aria-pressed={pressed} className={classes('pill', className)} />;
}

interface SegmentsProps<T> {
	label: string;
	options: readonly { value: T; name: ReactNode }[];
	value: T;
	onChange: (value: T) => void;
	/** For a toolbar that is dense already. */
	small?: boolean;
}

/** One of a few, all of them in sight. */
export function Segments<T extends string | number | boolean>({ label, options, value, onChange, small }: SegmentsProps<T>) {
	return (
		<div className={small ? 'segments small' : 'segments'} role="group" aria-label={label}>
			{options.map((option) => (
				<button key={String(option.value)} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
					{option.name}
				</button>
			))}
		</div>
	);
}

/** The colour of a group, a tag or a calendar, beside its name. `paint` is any CSS colour. */
export const Swatch = ({ paint }: { paint: string }) => (
	<span className="swatch" aria-hidden="true" style={{ '--tint': paint } as CSSProperties} />
);

interface ColoursProps<T> {
	label: string;
	options: readonly { value: T; name: string; paint: string }[];
	value: T;
	onChange: (value: T) => void;
}

/** To pick one of those colours. */
export function Colours<T extends string>({ label, options, value, onChange }: ColoursProps<T>) {
	return (
		<div className="colours" role="radiogroup" aria-label={label}>
			{options.map((option) => (
				<label key={option.value} title={option.name}>
					<input
						type="radio"
						name="colour"
						aria-label={option.name}
						checked={option.value === value}
						onChange={() => onChange(option.value)}
					/>
					<Swatch paint={option.paint} />
				</label>
			))}
		</div>
	);
}

/** Somebody, in their own colour. Whoever has none yet is grey. */
export function Avatar({ person, size }: { person: { name: string; colour: string }; size?: number }) {
	const style: CSSProperties & { '--size'?: string } = { background: `var(--participant-${person.colour || 'none'}, var(--muted))` };
	if (size) style['--size'] = `${size}px`;
	return (
		<span className="avatar" aria-hidden="true" style={style}>
			{person.name.charAt(0).toUpperCase()}
		</span>
	);
}
