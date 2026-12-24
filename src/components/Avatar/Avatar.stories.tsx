import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    shape: {
      control: 'select',
      options: ['circle', 'rounded'],
    },
    status: {
      control: 'select',
      options: [undefined, 'online', 'offline', 'busy', 'away'],
    },
  },
  args: {
    name: 'Kieera Design',
    size: 'md',
    shape: 'circle',
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {};

export const SizesAndStatus: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar size="xs" name="Ana" status="online" />
      <Avatar size="sm" name="Budi Santoso" status="away" />
      <Avatar size="md" name="Citra Dewi" status="busy" />
      <Avatar size="lg" name="Dian Pratama" status="offline" />
      <Avatar size="xl" name="Eka Wijaya" shape="rounded" status="online" />
    </div>
  ),
};
