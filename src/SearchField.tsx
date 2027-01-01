import { useEffect, useRef } from 'react';
import { Close, Magnifier } from './icons.tsx';
import { isMac, MOD } from './keys.ts';

const FIELDS = 'input:not([type=checkbox]), textarea, select, [contenteditable]';
const isCovered = () => document.querySelector('[role="dialog"], [role="menu"]') !== null;

interface Props {
	value: string;
	onChange: (value: string) => void;
	label: string;
	placeholder: string;
	clearLabel: string;
	/** The search of the whole page: `/` and ⌘K lead to it, and it says so. */
	keys?: boolean;
	/** Whether something else has the keyboard, so that `/` is not for the search. */
	busy?: () => boolean;
	onEnter?: () => void;
	autoFocus?: boolean;
}

export function SearchField({ value, onChange, label, placeholder, clearLabel, keys, busy = isCovered, onEnter, autoFocus }: Props) {
	const input = useRef<HTMLInputElement>(null);
	useEffect(() => {
		if (!keys) return;
		const press = (event: KeyboardEvent) => {
			if (event.defaultPrevented || event.isComposing || event.altKey) return;
			const plain = !event.ctrlKey && !event.metaKey;
			if (plain && event.key === '/' && !(event.target as Element | null)?.closest?.(FIELDS) && !busy()) {
				event.preventDefault();
				input.current!.select();
				return;
			}
			if (event.key.toLowerCase() !== 'k' || event.shiftKey || !(isMac ? event.metaKey : event.ctrlKey)) return;
			event.preventDefault();
			// A dialog keeps the focus until it is answered.
			if (!document.querySelector('.dialog, .modal')) input.current!.select();
		};
		window.addEventListener('keydown', press);
		return () => window.removeEventListener('keydown', press);
	}, [keys, busy]);

	return (
		<label className="search-field">
			<Magnifier />
			<input
				ref={input}
				role="searchbox"
				aria-label={label}
				aria-keyshortcuts={keys ? (isMac ? '/ Meta+K' : '/ Control+K') : undefined}
				placeholder={placeholder}
				autoComplete="off"
				autoFocus={autoFocus}
				enterKeyHint="search"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				onKeyDown={(e) => {
					if (e.key === 'Enter' && onEnter && value.trim() && !e.nativeEvent.isComposing) {
						e.preventDefault();
						onEnter();
					}
					// In a dialog, Escape is the dialog's.
					if (e.key !== 'Escape' || !keys) return;
					onChange('');
					input.current!.blur();
				}}
			/>
			{value ? (
				<button
					type="button"
					className="pops"
					aria-label={clearLabel}
					data-hint={clearLabel}
					onClick={() => {
						onChange('');
						input.current!.focus();
					}}
				>
					<Close />
				</button>
			) : (
				keys && <kbd aria-hidden="true">{isMac ? `${MOD}K` : `${MOD} K`}</kbd>
			)}
		</label>
	);
}
