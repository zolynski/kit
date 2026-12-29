import type { ComponentPropsWithoutRef } from 'react';

type CardProps = ComponentPropsWithoutRef<'section'> & {
	as?: 'section' | 'article' | 'div';
	/** `raised` lies over the page, `inset` lies in another card or a dialog. */
	look?: 'raised' | 'inset';
};

/** Paper with something on it. How it is laid out is its own affair. */
export function Card({ as: Tag = 'section', look, className, ...rest }: CardProps) {
	return <Tag {...rest} className={['card', look, className].filter(Boolean).join(' ')} />;
}
