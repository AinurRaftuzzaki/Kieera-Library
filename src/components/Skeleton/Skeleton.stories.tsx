import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['text', 'circular', 'rectangular', 'rounded'],
    },
    animate: { control: 'boolean' },
  },
  args: {
    variant: 'rounded',
    animate: true,
    width: 240,
    height: 20,
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {};

export const CardPlaceholder: Story = {
  render: () => (
    <div className="flex max-w-sm items-start gap-4 rounded-lg border border-border p-4">
      <Skeleton variant="circular" width={44} height={44} />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" lines={3} />
      </div>
    </div>
  ),
};
