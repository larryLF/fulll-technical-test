import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toolbar } from '../../components/toolbar/Toolbar';

describe('Toolbar', () => {
  const mockProps = {
    selectedCount: 2,
    totalCount: 5,
    isAllSelected: false,
    onSelectAll: vi.fn(),
    onDuplicate: vi.fn(),
    onDelete: vi.fn(),
  };

  it('should render selection count', () => {
    render(<Toolbar {...mockProps} />);

    expect(screen.getByText('2 items selected')).toBeInTheDocument();
  });

  it('should use correct text for single item', () => {
    const props = { ...mockProps, selectedCount: 1 };
    render(<Toolbar {...props} />);

    expect(screen.getByText('1 item selected')).toBeInTheDocument();
  });

  it('should render checkbox', () => {
    render(<Toolbar {...mockProps} />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
  });

  it('should call onSelectAll when checkbox is clicked', async () => {
    const user = userEvent.setup();
    const mockOnSelectAll = vi.fn();

    render(
      <Toolbar
        {...mockProps}
        onSelectAll={mockOnSelectAll}
      />,
    );

    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);

    expect(mockOnSelectAll).toHaveBeenCalledWith(true);
  });

  it('should show checked checkbox when isAllSelected is true', () => {
    render(
      <Toolbar
        {...mockProps}
        isAllSelected={true}
      />,
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should render action buttons when items are selected', () => {
    render(<Toolbar {...mockProps} />);

    expect(screen.getByRole('button', { name: /duplicate/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('should not render action buttons when no items are selected', () => {
    render(
      <Toolbar
        {...mockProps}
        selectedCount={0}
      />,
    );

    expect(screen.queryByRole('button', { name: /duplicate/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /delete/i })).not.toBeInTheDocument();
  });

  it('should call onDuplicate when duplicate button is clicked', async () => {
    const user = userEvent.setup();
    const mockOnDuplicate = vi.fn();

    render(
      <Toolbar
        {...mockProps}
        onDuplicate={mockOnDuplicate}
      />,
    );

    const duplicateButton = screen.getByRole('button', { name: /duplicate/i });
    await user.click(duplicateButton);

    expect(mockOnDuplicate).toHaveBeenCalled();
  });

  it('should call onDelete when delete button is clicked', async () => {
    const user = userEvent.setup();
    const mockOnDelete = vi.fn();

    render(
      <Toolbar
        {...mockProps}
        onDelete={mockOnDelete}
      />,
    );

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    await user.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalled();
  });

  it('should disable checkbox when no items available', () => {
    render(
      <Toolbar
        {...mockProps}
        totalCount={0}
        selectedCount={0}
      />,
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });
});
