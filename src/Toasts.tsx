import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { IconButton } from './controls.tsx';
import { Hint } from './Hint.tsx';
import { Close, CloudOff } from './icons.tsx';

export interface ToastAction {
	label: string;
	run: () => void;
}

interface ToastProps {
	/** `status` is how things are, for as long as they are. `info` is what was just done. */
	kind: 'status' | 'info';
	/** What takes it back. Ctrl or ⌘ and Z does the same while this is shown. */
	action?: ToastAction;
	/** Without it, there is no cross. */
	onClose?: () => void;
	closeLabel?: string;
	children: ReactNode;
}

/** In a field these keys take back what was typed, and in a dialog the toast is out of reach. */
const ELSEWHERE = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

export function Toast({ kind, action, onClose, closeLabel, children }: ToastProps) {
	const run = action?.run;
	useEffect(() => {
		if (!run) return;
		const press = (event: KeyboardEvent) => {
			if (event.defaultPrevented || event.repeat || event.key.toLowerCase() !== 'z') return;
			if (event.shiftKey || event.altKey || !(event.metaKey || event.ctrlKey)) return;
			if ((event.target as Element | null)?.closest?.(ELSEWHERE) || document.querySelector('.dialog, .modal')) return;
			event.preventDefault();
			run();
		};
		window.addEventListener('keydown', press);
		return () => window.removeEventListener('keydown', press);
	}, [run]);

	return (
		<div className={`toast ${kind}`}>
			{kind === 'status' && (
				<span className="toast-icon">
					<CloudOff />
				</span>
			)}
			<p>{children}</p>
			{action && (
				<button type="button" className="tints" onClick={action.run}>
					{action.label}
				</button>
			)}
			{onClose && (
				<IconButton label={closeLabel ?? ''} onClick={onClose}>
					<Close />
				</IconButton>
			)}
		</div>
	);
}

interface Said {
	id: number;
	message: ReactNode;
	action?: ToastAction;
}

let said: Said | null = null;
let last = 0;
const listeners = new Set<() => void>();
const say = (next: Said | null) => {
	said = next;
	for (const listener of listeners) listener();
};
const listen = (listener: () => void) => {
	listeners.add(listener);
	return () => void listeners.delete(listener);
};

/** Says what was just done, from anywhere, in place of what was said before. `Toasts` shows it. */
export const toast = (message: ReactNode, action?: ToastAction) => say({ id: ++last, message, action });

/** How long there is to take something back. Under the pointer, or with the focus in it, time stands still. */
const STAYS_MS = 10_000;

function Passing({ id, message, action }: Said) {
	const [read, setRead] = useState(false);
	const gone = () => said?.id === id && say(null);
	useEffect(() => {
		if (read) return;
		const timer = setTimeout(gone, STAYS_MS);
		return () => clearTimeout(timer);
	}, [read]);
	const [undo] = useState(() => action && { label: action.label, run: () => (gone(), action.run()) });
	return (
		<div
			onPointerEnter={(event) => event.pointerType === 'mouse' && setRead(true)}
			onPointerLeave={() => setRead(false)}
			onFocus={() => setRead(true)}
			onBlur={() => setRead(false)}
		>
			<Toast kind="info" action={undo}>
				{message}
			</Toast>
		</div>
	);
}

/** Once in every app, at the end of the page. What it is given stands above what `toast` says. Brings the `Hint` along. */
export function Toasts({ children }: { children?: ReactNode }) {
	const now = useSyncExternalStore(listen, () => said);
	return (
		<>
			<div className="toasts" role="status">
				{children}
				{now && <Passing key={now.id} {...now} />}
			</div>
			<Hint />
		</>
	);
}

/** A status that can be put aside until it is over. Give it a `key` where one status can follow another. */
export function StatusToast({ closeLabel, children }: { closeLabel: string; children: ReactNode }) {
	const [closed, setClosed] = useState(false);
	if (closed) return null;
	return (
		<Toast kind="status" closeLabel={closeLabel} onClose={() => setClosed(true)}>
			{children}
		</Toast>
	);
}
