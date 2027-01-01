import * as Radix from '@radix-ui/react-dialog';
import { type CSSProperties, type FormEvent, type ReactNode, useId, useLayoutEffect, useRef } from 'react';
import { Button, IconButton } from './controls.tsx';
import { Close } from './icons.tsx';

interface DialogProps {
	title: string;
	closeLabel: string;
	onClose: () => void;
	children?: ReactNode;
	/** Under the title: what this is about, or what will happen. */
	blurb?: string;
	/** Wider, with a head and a foot that stay while the rest scrolls. */
	large?: boolean;
	/** Holds more than is typed again gladly: a click beside it does not close it. */
	keeps?: boolean;
	/** Before the title: a face or a colour. */
	before?: ReactNode;
	/** In place of the title, which is then only said aloud. */
	head?: ReactNode;
	foot?: ReactNode;
	/** With this it is a form, and a `submit` button in its foot sends it off. */
	onSubmit?: () => void;
	/** Another dialog that this one opened. Outside of its form. */
	over?: ReactNode;
	onEscapeKeyDown?: (event: KeyboardEvent) => void;
	className?: string;
	style?: CSSProperties;
}

/** The dialog that closed last, and when. */
let last = { id: '', at: -Infinity };

/** Where a dialog opens as another closes, the page stays dim and does not flash. */
function Backdrop() {
	const id = useId();
	const backdrop = useRef<HTMLDivElement>(null);
	useLayoutEffect(() => {
		if (last.id !== id && performance.now() - last.at < 100) backdrop.current!.dataset.tookOver = '';
		return () => {
			last = { id, at: performance.now() };
		};
	}, [id]);
	return <Radix.Overlay ref={backdrop} className="backdrop" />;
}

export function Dialog({ title, closeLabel, onClose, children, blurb, large, keeps, before, head, foot, onSubmit, over, onEscapeKeyDown, className, style }: DialogProps) {
	const inside = (
		<>
			<header className="dialog-head">
				{before}
				<Radix.Title className={head ? 'dialog-unseen' : undefined}>{title}</Radix.Title>
				{head}
				<Radix.Close asChild>
					<IconButton label={closeLabel}>
						<Close />
					</IconButton>
				</Radix.Close>
			</header>
			<div className="dialog-body">
				{blurb && <Radix.Description>{blurb}</Radix.Description>}
				{children}
			</div>
			{foot && <footer className="dialog-foot">{foot}</footer>}
		</>
	);
	const send = (event: FormEvent) => {
		event.preventDefault();
		// A dialog in a form is in that form as React sees it.
		event.stopPropagation();
		onSubmit!();
	};
	return (
		<Radix.Root open onOpenChange={(open) => !open && onClose()}>
			<Radix.Portal>
				<Backdrop />
				<Radix.Content
					className={['dialog', large && 'large', className].filter(Boolean).join(' ')}
					style={style}
					{...(!blurb && { 'aria-describedby': undefined })}
					onEscapeKeyDown={onEscapeKeyDown}
					onInteractOutside={(event) => keeps && event.preventDefault()}
				>
					{onSubmit ? (
						<form className="dialog-sheet" onSubmit={send}>
							{inside}
						</form>
					) : (
						<div className="dialog-sheet">{inside}</div>
					)}
					{over}
				</Radix.Content>
			</Radix.Portal>
		</Radix.Root>
	);
}

type FormDialogProps = Omit<DialogProps, 'foot' | 'onSubmit'> & {
	submit: string;
	/** What `submit` does, once the pointer rests on it. */
	submitHint?: string;
	cancel: string;
	onSubmit: () => void;
	disabled?: boolean;
	/** What is sent off destroys something. */
	danger?: boolean;
	/** At the other end of the foot, away from the answers. */
	aside?: ReactNode;
};

/** Is filled in, or only read, and then sent off or left. */
export function FormDialog({ submit, submitHint, cancel, onSubmit, disabled = false, danger, aside, ...rest }: FormDialogProps) {
	return (
		<Dialog
			{...rest}
			onSubmit={() => !disabled && onSubmit()}
			foot={
				<>
					{aside}
					<Button className="first-answer" onClick={rest.onClose}>
						{cancel}
					</Button>
					<Button type="submit" hint={submitHint} kind={danger ? 'danger-fill' : 'primary'} disabled={disabled}>
						{submit}
					</Button>
				</>
			}
		/>
	);
}
