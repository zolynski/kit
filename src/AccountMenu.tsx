import * as Popover from '@radix-ui/react-popover';
import type { ReactNode } from 'react';
import { Avatar } from './controls.tsx';

interface Props {
	person: { name: string; colour: string };
	/** `AccountItem`s and `AccountLink`s. */
	children: ReactNode;
	/** What went wrong, for as long as the menu is open. */
	problem?: string | false;
	onOpenChange?: (open: boolean) => void;
}

/** One's own face, and behind it what is about oneself and not about the page. */
export function AccountMenu({ person, children, problem, onOpenChange }: Props) {
	return (
		<Popover.Root onOpenChange={onOpenChange}>
			<Popover.Trigger className="account" aria-label={person.name}>
				<Avatar person={person} size={30} />
			</Popover.Trigger>
			<Popover.Portal>
				<Popover.Content className="popover menu" align="end" sideOffset={8} collisionPadding={12}>
					<p className="menu-name">{person.name}</p>
					{children}
					{problem && (
						<p className="menu-problem" role="alert">
							{problem}
						</p>
					)}
				</Popover.Content>
			</Popover.Portal>
		</Popover.Root>
	);
}

/** `stay` where the menu has to show how it went. */
export function AccountItem({ children, onClick, stay }: { children: ReactNode; onClick: () => void; stay?: boolean }) {
	const item = (
		<button type="button" className="menu-item" onClick={onClick}>
			{children}
		</button>
	);
	return stay ? item : <Popover.Close asChild>{item}</Popover.Close>;
}

export const AccountLink = ({ children, href }: { children: ReactNode; href: string }) => (
	<a className="menu-item" href={href}>
		{children}
	</a>
);
