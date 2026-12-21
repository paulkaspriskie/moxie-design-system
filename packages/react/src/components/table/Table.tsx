import {
  createContext,
  useContext,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';

type TableSection = 'head' | 'body';

// Lets a TableHeader pick its default scope: a column header in the head,
// a row header in the body.
const TableSectionContext = createContext<TableSection>('body');

function classNames(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(' ');
}

export interface TableProps extends Omit<
  ComponentPropsWithoutRef<'table'>,
  'className'
> {
  /** Visible title, rendered as the table's <caption>. */
  caption?: ReactNode;
  /** Shade every other body row. */
  striped?: boolean;
  /**
   * Keep the first column in place while the other columns scroll sideways,
   * so row labels stay visible on narrow screens.
   */
  stickyFirstColumn?: boolean;
  /** Class for the scrolling wrapper around the table. */
  className?: string;
  children: ReactNode;
}

/**
 * A data table built from `<TableHead>`, `<TableBody>`, `<TableRow>`,
 * `<TableHeader>` and `<TableCell>` children. Renders a native <table> inside
 * a wrapper that scrolls sideways on narrow screens.
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function Table({
  caption,
  striped = false,
  stickyFirstColumn = false,
  className,
  children,
  ...rest
}: TableProps) {
  return (
    <div
      className={classNames(
        'mds-table',
        striped && 'mds-table--striped',
        stickyFirstColumn && 'mds-table--sticky-first-column',
        className
      )}
    >
      <table className="mds-table__table" {...rest}>
        {caption != null && (
          <caption className="mds-table__caption">{caption}</caption>
        )}
        {children}
      </table>
    </div>
  );
}

export type TableHeadProps = ComponentPropsWithoutRef<'thead'>;

export function TableHead({ className, ...rest }: TableHeadProps) {
  return (
    <TableSectionContext.Provider value="head">
      <thead className={classNames('mds-table__head', className)} {...rest} />
    </TableSectionContext.Provider>
  );
}

export type TableBodyProps = ComponentPropsWithoutRef<'tbody'>;

export function TableBody({ className, ...rest }: TableBodyProps) {
  return (
    <TableSectionContext.Provider value="body">
      <tbody className={classNames('mds-table__body', className)} {...rest} />
    </TableSectionContext.Provider>
  );
}

export type TableRowProps = ComponentPropsWithoutRef<'tr'>;

export function TableRow({ className, ...rest }: TableRowProps) {
  return <tr className={classNames('mds-table__row', className)} {...rest} />;
}

export type TableAlign = 'start' | 'end';

export interface TableHeaderProps extends Omit<
  ComponentPropsWithoutRef<'th'>,
  'align'
> {
  /** Use `end` for numeric columns. */
  align?: TableAlign;
}

/**
 * A header cell. Its scope defaults to `col` inside `<TableHead>` and `row`
 * inside `<TableBody>`.
 */
export function TableHeader({
  align = 'start',
  scope,
  className,
  ...rest
}: TableHeaderProps) {
  const section = useContext(TableSectionContext);

  return (
    <th
      scope={scope ?? (section === 'head' ? 'col' : 'row')}
      className={classNames(
        'mds-table__header',
        align === 'end' && 'mds-table__header--end',
        className
      )}
      {...rest}
    />
  );
}

export interface TableCellProps extends Omit<
  ComponentPropsWithoutRef<'td'>,
  'align'
> {
  /** Use `end` for numeric columns. */
  align?: TableAlign;
}

export function TableCell({
  align = 'start',
  className,
  ...rest
}: TableCellProps) {
  return (
    <td
      className={classNames(
        'mds-table__cell',
        align === 'end' && 'mds-table__cell--end',
        className
      )}
      {...rest}
    />
  );
}
