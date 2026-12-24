import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../Button';
import { Toast } from './Toast';
import { ToastProvider, useToast } from './ToastProvider';

const ToastDemo = () => {
  const { toast, clearAll } = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Information',
            description: 'A new version of Kieera Library is available.',
            variant: 'info',
          })
        }
      >
        Info Toast
      </Button>
      <Button
        onClick={() =>
          toast({
            title: 'Changes saved',
            description: 'Your design tokens were updated successfully.',
            variant: 'success',
          })
        }
      >
        Success Toast
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Storage almost full',
            description: 'You have used 90% of your workspace quota.',
            variant: 'warning',
          })
        }
      >
        Warning Toast
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({
            title: 'Deployment failed',
            description: 'Could not connect to GitHub Pages.',
            variant: 'danger',
          })
        }
      >
        Danger Toast
      </Button>
      <Button variant="ghost" onClick={clearAll}>
        Clear All
      </Button>
    </div>
  );
};

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const InteractiveQueue: Story = {
  render: () => (
    <ToastProvider position="top-right" maxToasts={4}>
      <ToastDemo />
    </ToastProvider>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Toast variant="info" title="Info" description="New component update available." />
      <Toast variant="success" title="Success" description="Build completed in 2.4s." />
      <Toast variant="warning" title="Warning" description="API rate limit approaching." />
      <Toast variant="danger" title="Error" description="Failed to save changes." />
    </div>
  ),
};
