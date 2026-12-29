import type { ComponentProps, CSSProperties, ReactNode } from 'react';

export type ButtonKind = 'secondary' | 'primary' | 'soft' | 'danger' | 'danger-fill';

export function Button({ kind = 'secondary', className, ...rest }: ComponentProps<'button'> & { kind?: ButtonKind }) {
	return <button type="button" {...rest} className={['button', kind, className].filter(Boolean).join(' ')} />;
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
