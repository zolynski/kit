import type { ReactNode } from 'react';
import { ButtonLink } from './controls.tsx';
import { Card } from './Card.tsx';

/** The page before one is signed in. */
export function SignInPage({ title, blurb, href, button, note }: { title: string; blurb: string; href: string; button: string; note?: string }) {
	return (
		<main className="sign-in">
			<Card as="div" look="raised">
				<span className="wordmark-badge" aria-hidden="true" />
				<h1>{title}</h1>
				<p>{blurb}</p>
				<ButtonLink kind="primary" href={href}>
					{button}
				</ButtonLink>
				{note && <small>{note}</small>}
			</Card>
		</main>
	);
}

/** Across the top of the page. `bad` where something is lost, and not only late. A button or a link in it is underlined. */
export const Banner = ({ bad, children }: { bad?: boolean; children: ReactNode }) => (
	<p className={bad ? 'banner bad' : 'banner'}>{children}</p>
);

export interface Keys {
	name: string;
	/** What is pressed, and what it does. */
	keys: readonly (readonly [readonly string[], string])[];
}

/** What the keyboard does, in a large dialog. */
export function KeyList({ groups }: { groups: readonly Keys[] }) {
	return (
		<div className="key-list">
			{groups.map(({ name, keys }) => (
				<section key={name} aria-label={name}>
					<h3 className="eyebrow">{name}</h3>
					<dl>
						{keys.map(([pressed, what], at) => (
							<div key={at}>
								<dt>
									{pressed.map((key) => (
										<kbd key={key}>{key}</kbd>
									))}
								</dt>
								<dd>{what}</dd>
							</div>
						))}
					</dl>
				</section>
			))}
		</div>
	);
}
