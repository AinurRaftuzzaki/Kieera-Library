import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
    },
    collapsible: { control: 'boolean' },
  },
  args: {
    type: 'single',
    collapsible: true,
    defaultValue: ['item-1'],
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => (
    <Accordion {...args} className="max-w-lg">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is Kieera Library accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. Every component follows WAI-ARIA patterns, supports keyboard navigation, and
          maintains WCAG AA contrast in both light and dark modes.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How does dark mode work?</AccordionTrigger>
        <AccordionContent>
          All colors and shadows are backed by CSS variables under <code>data-theme="dark"</code>{' '}
          and managed by <code>ThemeProvider</code>.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it tree-shakeable?</AccordionTrigger>
        <AccordionContent>
          Yes, the Vite library build uses <code>preserveModules</code> so bundlers only include the
          components you import.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  args: {
    type: 'multiple',
    defaultValue: ['item-1', 'item-2'],
  },
  render: Default.render,
};
