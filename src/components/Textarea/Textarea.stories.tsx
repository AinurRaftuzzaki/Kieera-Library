import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    resize: {
      control: 'select',
      options: ['none', 'vertical', 'horizontal', 'both'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Description',
    placeholder: 'Write a short summary...',
    helperText: 'Supports plain text up to 500 characters.',
    size: 'md',
    resize: 'vertical',
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    error: 'Description must be at least 20 characters.',
    helperText: undefined,
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: 'Disabled textarea content',
    disabled: true,
    helperText: undefined,
  },
};
