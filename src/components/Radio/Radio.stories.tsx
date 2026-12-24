import type { Meta, StoryObj } from '@storybook/react';
import { Radio, RadioGroup } from './Radio';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/Radio',
  component: RadioGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Deployment environment',
    defaultValue: 'production',
    orientation: 'vertical',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio
        value="production"
        label="Production"
        description="Live environment served to end users."
      />
      <Radio value="staging" label="Staging" description="Pre-release environment for QA." />
      <Radio value="preview" label="Preview" description="Ephemeral PR preview builds." />
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Billing cycle',
    defaultValue: 'monthly',
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="monthly" label="Monthly" />
      <Radio value="yearly" label="Yearly (Save 20%)" />
    </RadioGroup>
  ),
};

export const WithError: Story = {
  args: {
    error: 'Please select a deployment target.',
    defaultValue: '',
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="vercel" label="Vercel" />
      <Radio value="gh-pages" label="GitHub Pages" />
    </RadioGroup>
  ),
};
