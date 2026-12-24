import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Table, type TableColumn } from './Table';

interface Member {
  id: string;
  name: string;
  role: string;
  status: 'Active' | 'Pending' | 'Inactive';
  commits: number;
}

const sampleData: Member[] = [
  { id: '1', name: 'Aulia Rahman', role: 'Lead Engineer', status: 'Active', commits: 142 },
  { id: '2', name: 'Bima Pratama', role: 'UI Designer', status: 'Active', commits: 98 },
  { id: '3', name: 'Citra Lestari', role: 'QA Engineer', status: 'Pending', commits: 45 },
  { id: '4', name: 'Dimas Wijaya', role: 'DevOps', status: 'Inactive', commits: 19 },
];

const statusVariantMap = {
  Active: 'success',
  Pending: 'warning',
  Inactive: 'neutral',
} as const;

const columns: TableColumn<Member>[] = [
  {
    key: 'name',
    header: 'Member',
    sortable: true,
    sortValue: (row) => row.name,
    accessor: (row) => (
      <div className="flex items-center gap-2.5">
        <Avatar size="sm" name={row.name} />
        <span className="font-medium text-foreground">{row.name}</span>
      </div>
    ),
  },
  { key: 'role', header: 'Role', accessor: 'role', sortable: true },
  {
    key: 'status',
    header: 'Status',
    accessor: (row) => (
      <Badge variant={statusVariantMap[row.status]} dot>
        {row.status}
      </Badge>
    ),
  },
  { key: 'commits', header: 'Commits', accessor: 'commits', sortable: true, align: 'right' },
];

const meta: Meta<typeof Table<Member>> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  args: {
    columns,
    data: sampleData,
    loading: false,
    striped: false,
    hoverable: true,
  },
};

export default meta;
type Story = StoryObj<typeof Table<Member>>;

export const Default: Story = {};

export const LoadingSkeleton: Story = {
  args: {
    loading: true,
    loadingRows: 4,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    emptyState: 'No team members match your filter.',
  },
};
