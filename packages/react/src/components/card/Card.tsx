import type { HTMLAttributes } from 'react';

export type CardProps = HTMLAttributes<HTMLDivElement>;

/**
 * A bordered container that groups related content.
 *
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function Card({ className, ...props }: CardProps) {
  const classes = ['mds-card', className].filter(Boolean).join(' ');

  return <div className={classes} {...props} />;
}
