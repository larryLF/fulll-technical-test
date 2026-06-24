import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from '../../components/header/Header';

describe('Header', () => {
  it('should render title', () => {
    const mockOnToggleEditMode = vi.fn();

    render(
      <Header
        isEditMode={false}
        onToggleEditMode={mockOnToggleEditMode}
      />,
    );

    expect(screen.getByRole('heading', { name: 'GitHub User Search' })).toBeInTheDocument();
  });

  it('should render edit mode checkbox', () => {
    const mockOnToggleEditMode = vi.fn();

    render(
      <Header
        isEditMode={false}
        onToggleEditMode={mockOnToggleEditMode}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: /edit mode/i });
    expect(checkbox).toBeInTheDocument();
  });

  it('should show checked checkbox when isEditMode is true', () => {
    const mockOnToggleEditMode = vi.fn();

    render(
      <Header
        isEditMode={true}
        onToggleEditMode={mockOnToggleEditMode}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: /edit mode/i });
    expect(checkbox).toBeChecked();
  });

  it('should show unchecked checkbox when isEditMode is false', () => {
    const mockOnToggleEditMode = vi.fn();

    render(
      <Header
        isEditMode={false}
        onToggleEditMode={mockOnToggleEditMode}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: /edit mode/i });
    expect(checkbox).not.toBeChecked();
  });

  it('should call onToggleEditMode with true when checkbox is clicked from unchecked state', async () => {
    const user = userEvent.setup();
    const mockOnToggleEditMode = vi.fn();

    render(
      <Header
        isEditMode={false}
        onToggleEditMode={mockOnToggleEditMode}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: /edit mode/i });
    await user.click(checkbox);

    expect(mockOnToggleEditMode).toHaveBeenCalledWith(true);
  });

  it('should call onToggleEditMode with false when checkbox is clicked from checked state', async () => {
    const user = userEvent.setup();
    const mockOnToggleEditMode = vi.fn();

    render(
      <Header
        isEditMode={true}
        onToggleEditMode={mockOnToggleEditMode}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: /edit mode/i });
    await user.click(checkbox);

    expect(mockOnToggleEditMode).toHaveBeenCalledWith(false);
  });
});
