import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['neutral', 'primary', 'secondary', 'success', 'warning', 'danger'],
    },
    tone: {
      control: 'select',
      options: ['soft', 'solid', 'outline'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    dot: { control: 'boolean' },
  },
  args: {
    children: 'Badge',
    variant: 'primary',
    tone: 'soft',
    size: 'md',
    dot: false,
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const VariantsAndTones: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(['soft', 'solid', 'outline'] as const).map((tone) => (
        <div key={tone} className="flex flex-wrap items-center gap-2">
          <Badge tone={tone} variant="neutral">
            Neutral
          </Badge>
          <Badge tone={tone} variant="primary">
            Primary
          </Badge>
          <Badge tone={tone} variant="secondary">
            Secondary
          </Badge>
          <Badge tone={tone} variant="success" dot>
            Success
          </Badge>
          <Badge tone={tone} variant="warning">
            Warning
          </Badge>
          <Badge tone={tone} variant="danger">
            Danger
          </Badge>
        </div>
      ))}
    </div>
  ),
};
