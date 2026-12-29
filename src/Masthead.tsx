import type { ReactNode } from 'react';

interface Props {
	/** What the page belongs to: a `Wordmark`, or the way back and a title. */
	start: ReactNode;
	/** Stays in sight while the page scrolls under it. */
	sticky?: boolean;
	/** What stands at the far end: an `AccountMenu`, or what can be done here. */
	children?: ReactNode;
}

/**
 * The bar over the page, for an app without a `Side`. It spans the window, and what is in it stands on the
 * page's own column: `--masthead-width` and `--masthead-gutter` say which.
 */
export function Masthead({ start, sticky, children }: Props) {
	return (
		<header className={sticky ? 'masthead sticky' : 'masthead'}>
			<div className="masthead-row">
				<div className="masthead-start">{start}</div>
				<div className="masthead-end">{children}</div>
			</div>
		</header>
	);
}
