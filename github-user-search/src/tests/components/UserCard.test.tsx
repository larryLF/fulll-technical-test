import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UserCard } from '../../components/userCard/UserCard';
import type { UserCardItem } from '../../types/github.type';

describe('UserCard', () => {
  const mockUser: UserCardItem = {
    id: 1,
    login: 'testuser',
    avatar_url: 'https://avatars.githubusercontent.com/u/1',
    html_url: 'https://github.com/testuser',
    localId: 'test-1',
  };

  it('should render user information', () => {
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={mockUser}
        isSelected={false}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={false}
      />,
    );

    expect(screen.getByText('ID: 1')).toBeInTheDocument();
    expect(screen.getByText('testuser')).toBeInTheDocument();
    expect(screen.getByAltText('testuser')).toHaveAttribute('src', mockUser.avatar_url);
  });

  it('should display checkbox and call onToggleSelect when checkbox is clicked', async () => {
    const user = userEvent.setup();
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={mockUser}
        isSelected={false}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={true}
      />,
    );

    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);

    expect(mockOnToggleSelect).toHaveBeenCalledWith(mockUser.localId);
  });

  it('should show checked checkbox when isSelected is true', () => {
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={mockUser}
        isSelected={true}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={true}
      />,
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should show unchecked checkbox when isSelected is false', () => {
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={mockUser}
        isSelected={false}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={true}
      />,
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render duplicated badge when user is duplicated', () => {
    const duplicatedUser: UserCardItem = {
      ...mockUser,
      duplicated: true,
    };
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={duplicatedUser}
        isSelected={false}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={true}
      />,
    );

    expect(screen.getByText('Duplicated')).toBeInTheDocument();
  });

  it('should not render duplicated badge when user is not duplicated', () => {
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={mockUser}
        isSelected={false}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={false}
      />,
    );

    expect(screen.queryByText('Duplicated')).not.toBeInTheDocument();
  });

  it('should render a link to the GitHub profile', () => {
    const mockOnToggleSelect = vi.fn();

    render(
      <UserCard
        user={mockUser}
        isSelected={false}
        onToggleSelect={mockOnToggleSelect}
        isEditMode={false}
      />,
    );

    const link = screen.getByRole('link', { name: 'Voir le profil' });
    expect(link).toHaveAttribute('href', mockUser.html_url);
    expect(link).toHaveAttribute('target', '_blank');
  });
});
