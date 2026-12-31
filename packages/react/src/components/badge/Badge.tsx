import type { HTMLAttributes } from 'react';

export type BadgeVariant =
  'neutral' | 'primary' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/**
 * A short label for a status, category or count.
 *
 * Color alone doesn't reach everyone, so the text has to carry the meaning:
 * "Failed", not just a red "3".
 *
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function Badge({
  variant = 'neutral',
  className,
  ...props
}: BadgeProps) {
  const classes = [
    'mds-badge',
    variant !== 'neutral' && `mds-badge--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes} {...props} />;
}
