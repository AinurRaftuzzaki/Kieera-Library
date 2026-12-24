import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Select } from './Select';

const frameworkOptions = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' },
];

describe('Select', () => {
  it('renders options and allows selection', async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Framework"
        placeholder="Choose a framework"
        options={frameworkOptions}
        defaultValue=""
      />
    );

    const select = screen.getByLabelText('Framework');
    await user.selectOptions(select, 'react');
    expect(select).toHaveValue('react');
  });

  it('supports error state and helper text', () => {
    render(
      <Select
        label="Role"
        options={[{ label: 'Admin', value: 'admin' }]}
        error="Role is required"
        helperText="Select your workspace role."
      />
    );

    const select = screen.getByLabelText('Role');
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Role is required');
    expect(select).toHaveAccessibleDescription('Role is required Select your workspace role.');
  });

  it('forwards ref and supports option children', () => {
    const ref = createRef<HTMLSelectElement>();
    render(
      <Select ref={ref} label="Country">
        <option value="id">Indonesia</option>
        <option value="sg">Singapore</option>
      </Select>
    );

    expect(ref.current).toBeInstanceOf(HTMLSelectElement);
    expect(screen.getByRole('option', { name: 'Indonesia' })).toBeInTheDocument();
  });
});
