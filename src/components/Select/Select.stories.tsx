import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Framework',
    placeholder: 'Select a framework',
    defaultValue: '',
    helperText: 'Choose your preferred UI framework.',
    options: [
      { label: 'React 18', value: 'react' },
      { label: 'Next.js', value: 'nextjs' },
      { label: 'Remix', value: 'remix' },
      { label: 'Astro (disabled)', value: 'astro', disabled: true },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    error: 'Please select a framework.',
    helperText: undefined,
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: 'react',
    disabled: true,
    helperText: undefined,
  },
};
