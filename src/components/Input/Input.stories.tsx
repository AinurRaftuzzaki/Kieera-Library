import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    helperText: 'We will only use this for account notifications.',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    defaultValue: 'invalid-email',
    error: 'Please enter a valid email address.',
    helperText: undefined,
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      <Input size="sm" label="Small" placeholder="Small input" />
      <Input size="md" label="Medium" placeholder="Medium input" />
      <Input size="lg" label="Large" placeholder="Large input" />
    </div>
  ),
};

export const WithAddons: Story = {
  args: {
    label: 'Amount',
    placeholder: '0.00',
    leftAddon: <span className="text-xs font-medium">$</span>,
    rightAddon: <span className="text-xs font-medium">USD</span>,
    helperText: undefined,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Readonly field',
    defaultValue: 'Cannot edit this',
    disabled: true,
    helperText: undefined,
  },
};
