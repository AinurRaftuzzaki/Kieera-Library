import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Table, type TableColumn } from './Table';

interface UserRow {
  id: string;
  name: string;
  score: number;
}

const columns: TableColumn<UserRow>[] = [
  { key: 'name', header: 'Name', accessor: 'name', sortable: true },
  { key: 'score', header: 'Score', accessor: 'score', sortable: true, align: 'right' },
];

const rows: UserRow[] = [
  { id: '1', name: 'Charlie', score: 80 },
  { id: '2', name: 'Alice', score: 95 },
  { id: '3', name: 'Bob', score: 70 },
];

describe('Table', () => {
  it('renders data rows and sorts ascending/descending on header click', async () => {
    const user = userEvent.setup();
    render(<Table columns={columns} data={rows} />);

    const nameHeader = screen.getByRole('columnheader', { name: /Name/ });
    expect(nameHeader).toHaveAttribute('aria-sort', 'none');

    await user.click(screen.getByRole('button', { name: 'Name' }));
    expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');

    const bodyRowsAsc = screen.getAllByRole('row').slice(1);
    expect(bodyRowsAsc[0]).toHaveTextContent('Alice');
    expect(bodyRowsAsc[2]).toHaveTextContent('Charlie');

    await user.click(screen.getByRole('button', { name: 'Name' }));
    expect(nameHeader).toHaveAttribute('aria-sort', 'descending');

    const bodyRowsDesc = screen.getAllByRole('row').slice(1);
    expect(bodyRowsDesc[0]).toHaveTextContent('Charlie');
  });

  it('renders empty state when data is empty', () => {
    render(<Table columns={columns} data={[]} emptyState="Nothing found here." />);
    expect(screen.getByText('Nothing found here.')).toBeInTheDocument();
  });

  it('renders loading skeleton rows and sets aria-busy', () => {
    render(<Table columns={columns} data={rows} loading loadingRows={3} />);
    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getAllByTestId('table-loading-row')).toHaveLength(3);
  });

  it('forwards ref to HTMLTableElement', () => {
    const ref = createRef<HTMLTableElement>();
    render(<Table ref={ref} columns={columns} data={rows} />);
    expect(ref.current).toBeInstanceOf(HTMLTableElement);
  });
});
