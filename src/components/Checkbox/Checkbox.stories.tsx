import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Email notifications',
    description: 'Receive updates about component releases.',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};

export const Indeterminate: Story = {
  args: {
    label: 'Select all items',
    indeterminate: true,
    description: undefined,
  },
};

export const WithError: Story = {
  args: {
    label: 'Accept terms and conditions',
    error: 'You must accept the terms before continuing.',
    description: undefined,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled option',
    defaultChecked: true,
    disabled: true,
  },
};
