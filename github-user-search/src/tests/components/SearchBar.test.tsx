import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from '../../components/searchBar/SearchBar';

describe('SearchBar', () => {
  it('should render input with placeholder', () => {
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value=""
        onChange={mockOnChange}
        isLoading={false}
      />,
    );

    const input = screen.getByPlaceholderText('Search GitHub users...');
    expect(input).toBeInTheDocument();
  });

  it('should display the current value', () => {
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value="test query"
        onChange={mockOnChange}
        isLoading={false}
      />,
    );

    const input = screen.getByDisplayValue('test query');
    expect(input).toBeInTheDocument();
  });

  it('should call onChange when input value changes', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value=""
        onChange={mockOnChange}
        isLoading={false}
      />,
    );

    const input = screen.getByPlaceholderText('Search GitHub users...');
    await user.type(input, 'react');

    // Le composant est contrôlé : onChange est appelé à chaque frappe
    expect(mockOnChange).toHaveBeenCalledTimes(5);
    expect(mockOnChange).toHaveBeenLastCalledWith('t');
  });

  it('should disable input when loading', () => {
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value="test"
        onChange={mockOnChange}
        isLoading={true}
      />,
    );

    const input = screen.getByPlaceholderText('Search GitHub users...');
    expect(input).toBeDisabled();
  });

  it('should show loader when loading', () => {
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value="test"
        onChange={mockOnChange}
        isLoading={true}
      />,
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should not show loader when not loading', () => {
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value="test"
        onChange={mockOnChange}
        isLoading={false}
      />,
    );

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('should not be disabled when not loading', () => {
    const mockOnChange = vi.fn();

    render(
      <SearchBar
        value="test"
        onChange={mockOnChange}
        isLoading={false}
      />,
    );

    const input = screen.getByPlaceholderText('Search GitHub users...');
    expect(input).not.toBeDisabled();
  });
});
