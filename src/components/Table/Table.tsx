import {
  forwardRef,
  useMemo,
  useState,
  type ForwardedRef,
  type ReactElement,
  type ReactNode,
  type TableHTMLAttributes,
} from 'react';
import { Skeleton } from '@/components/Skeleton';
import { cn } from '@/utils/cn';

export type SortDirection = 'asc' | 'desc';

export interface SortState {
  key: string;
  direction: SortDirection;
}

export interface TableColumn<T> {
  /** Unique column identifier. */
  key: string;
  /** Column header content. */
  header: ReactNode;
  /** Field name or custom cell renderer. */
  accessor?: keyof T | ((row: T, index: number) => ReactNode);
  /** Extracts a primitive value for client-side sorting when `accessor` returns custom JSX. */
  sortValue?: (row: T) => string | number;
  /** Enables sorting on this column. */
  sortable?: boolean;
  /** Text alignment for header and cells. Defaults to 'left'. */
  align?: 'left' | 'center' | 'right';
  /** Optional width CSS class or value. */
  width?: string;
}

export interface TableProps<T> extends TableHTMLAttributes<HTMLTableElement> {
  /** Column definitions. */
  columns: TableColumn<T>[];
  /** Data rows to render. */
  data: T[];
  /** Key extractor for React list reconciliation. */
  rowKey?: keyof T | ((row: T, index: number) => string);
  /** Accessible table caption (rendered visually or screen-reader-only). */
  caption?: string;
  /** Displays skeleton rows instead of data. */
  loading?: boolean;
  /** Number of skeleton rows shown while loading. Defaults to 5. */
  loadingRows?: number;
  /** Custom content rendered when `data` is empty and not loading. */
  emptyState?: ReactNode;
  /** Controlled sort state. */
  sortState?: SortState | null;
  /** Initial sort state for uncontrolled sorting. */
  defaultSort?: SortState | null;
  /** Callback fired when a sortable column header is activated. */
  onSortChange?: (sort: SortState | null) => void;
  /** Alternates row background shading. */
  striped?: boolean;
  /** Highlights rows on hover. Defaults to true. */
  hoverable?: boolean;
  /** Additional classes for the outer scrollable container. */
  wrapperClassName?: string;
}

const alignClasses: Record<'left' | 'center' | 'right', string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

function toComparablePrimitive(val: unknown): string | number {
  if (typeof val === 'number' || typeof val === 'string') {
    return val;
  }
  if (typeof val === 'boolean') {
    return val ? 1 : 0;
  }
  return '';
}

function getSortRawValue<T>(row: T, column: TableColumn<T>): string | number {
  if (column.sortValue) {
    return column.sortValue(row);
  }
  if (typeof column.accessor === 'string' || typeof column.accessor === 'number') {
    return toComparablePrimitive(row[column.accessor as keyof T]);
  }
  return toComparablePrimitive((row as Record<string, unknown>)[column.key]);
}

const SortIndicator = ({ direction }: { direction?: SortDirection }) => {
  return (
    <span className="inline-flex flex-col text-foreground-subtle" aria-hidden="true">
      <svg
        className={cn(
          '-mb-0.5 h-2.5 w-2.5',
          direction === 'asc' && 'text-primary-600 dark:text-primary-400'
        )}
        viewBox="0 0 16 16"
        fill="currentColor"
      >
        <path d="M8 4l4 5H4l4-5z" />
      </svg>
      <svg
        className={cn(
          '-mt-0.5 h-2.5 w-2.5',
          direction === 'desc' && 'text-primary-600 dark:text-primary-400'
        )}
        viewBox="0 0 16 16"
        fill="currentColor"
      >
        <path d="M8 12l-4-5h8l-4 5z" />
      </svg>
    </span>
  );
};

function TableInner<T>(
  {
    columns,
    data,
    rowKey,
    caption,
    loading = false,
    loadingRows = 5,
    emptyState,
    sortState,
    defaultSort = null,
    onSortChange,
    striped = false,
    hoverable = true,
    className,
    wrapperClassName,
    ...props
  }: TableProps<T>,
  ref: ForwardedRef<HTMLTableElement>
) {
  const [internalSort, setInternalSort] = useState<SortState | null>(defaultSort);
  const isControlledSort = sortState !== undefined;
  const activeSort = isControlledSort ? sortState : internalSort;

  const handleSortClick = (columnKey: string) => {
    let nextSort: SortState | null;
    if (!activeSort || activeSort.key !== columnKey) {
      nextSort = { key: columnKey, direction: 'asc' };
    } else if (activeSort.direction === 'asc') {
      nextSort = { key: columnKey, direction: 'desc' };
    } else {
      nextSort = null;
    }

    if (!isControlledSort) {
      setInternalSort(nextSort);
    }
    onSortChange?.(nextSort);
  };

  const sortedData = useMemo(() => {
    if (!activeSort) return data;
    const column = columns.find((col) => col.key === activeSort.key);
    if (!column) return data;

    const multiplier = activeSort.direction === 'asc' ? 1 : -1;
    return [...data].sort((a, b) => {
      const aVal = getSortRawValue(a, column);
      const bVal = getSortRawValue(b, column);
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * multiplier;
      }
      return String(aVal).localeCompare(String(bVal)) * multiplier;
    });
  }, [activeSort, columns, data]);

  const resolveRowKey = (row: T, index: number): string => {
    if (typeof rowKey === 'function') return rowKey(row, index);
    if (rowKey !== undefined) return String(row[rowKey]);
    const maybeId = (row as Record<string, unknown>).id;
    if (typeof maybeId === 'string' || typeof maybeId === 'number') {
      return String(maybeId);
    }
    return String(index);
  };

  const renderCell = (row: T, column: TableColumn<T>, rowIndex: number): ReactNode => {
    if (typeof column.accessor === 'function') {
      return column.accessor(row, rowIndex);
    }
    if (column.accessor !== undefined) {
      return row[column.accessor] as ReactNode;
    }
    return (row as Record<string, unknown>)[column.key] as ReactNode;
  };

  return (
    <div
      className={cn(
        'w-full overflow-x-auto rounded-lg border border-border bg-surface shadow-sm',
        wrapperClassName
      )}
    >
      <table
        ref={ref}
        aria-busy={loading || undefined}
        className={cn('w-full border-collapse text-sm text-foreground', className)}
        {...props}
      >
        {caption && (
          <caption className="border-b border-border bg-surface-subtle px-4 py-2.5 text-left text-xs font-medium text-foreground-muted">
            {caption}
          </caption>
        )}
        <thead className="border-b border-border bg-surface-subtle">
          <tr>
            {columns.map((column) => {
              const isSorted = activeSort?.key === column.key;
              const ariaSort = column.sortable
                ? isSorted
                  ? activeSort.direction === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none'
                : undefined;

              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={ariaSort}
                  style={column.width ? { width: column.width } : undefined}
                  className={cn(
                    'px-4 py-3 text-xs font-semibold uppercase tracking-wide text-foreground-muted',
                    alignClasses[column.align ?? 'left']
                  )}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSortClick(column.key)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded px-1 py-0.5 font-semibold uppercase text-foreground-muted transition-colors hover:text-foreground',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                      )}
                    >
                      <span>{column.header}</span>
                      <SortIndicator direction={isSorted ? activeSort.direction : undefined} />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {loading ? (
            Array.from({ length: loadingRows }).map((_, rowIdx) => (
              <tr key={`skeleton-${rowIdx}`} data-testid="table-loading-row">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    <Skeleton variant="text" height={16} />
                  </td>
                ))}
              </tr>
            ))
          ) : sortedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-sm text-foreground-muted"
              >
                {emptyState ?? 'No data available.'}
              </td>
            </tr>
          ) : (
            sortedData.map((row, rowIndex) => (
              <tr
                key={resolveRowKey(row, rowIndex)}
                className={cn(
                  'transition-colors',
                  striped && rowIndex % 2 === 1 && 'bg-surface-subtle/60',
                  hoverable && 'hover:bg-surface-muted/60'
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn('px-4 py-3', alignClasses[column.align ?? 'left'])}
                  >
                    {renderCell(row, column, rowIndex)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Accessible data table supporting column sorting, empty states, and loading skeletons.
 */
export const Table = forwardRef(TableInner) as <T>(
  props: TableProps<T> & { ref?: ForwardedRef<HTMLTableElement> }
) => ReactElement;
