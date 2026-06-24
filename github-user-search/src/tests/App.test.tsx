import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import type { UserCardItem } from '../types/github.type';
import { useGithubUsers } from '../hooks/useGithubUsers';
import { useUserActions } from '../hooks/useUserActions';
import { useSelection } from '../hooks/useSelection';

vi.mock('../hooks/useDebounce', () => ({
  useDebounce: (value: string) => value,
}));

vi.mock('../hooks/useGithubUsers');
vi.mock('../hooks/useUserActions');
vi.mock('../hooks/useSelection');

const mockedUseGithubUsers = vi.mocked(useGithubUsers);
const mockedUseUserActions = vi.mocked(useUserActions);
const mockedUseSelection = vi.mocked(useSelection);

describe('App integration', () => {
  let mockReset: () => void;

  const mockUsers: UserCardItem[] = [
    {
      id: 1,
      login: 'octocat',
      avatar_url: 'https://avatars.githubusercontent.com/u/1',
      html_url: 'https://github.com/octocat',
      localId: '1',
      isSelected: false,
    },
    {
      id: 2,
      login: 'hubot',
      avatar_url: 'https://avatars.githubusercontent.com/u/2',
      html_url: 'https://github.com/hubot',
      localId: '2',
      isSelected: false,
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    mockReset = vi.fn<() => void>();

    mockedUseGithubUsers.mockReturnValue({
      users: mockUsers,
      isLoading: false,
      error: null,
    });

    mockedUseUserActions.mockReturnValue({
      users: mockUsers,
      duplicate: vi.fn(),
      deleteSelected: vi.fn(),
    });

    mockedUseSelection.mockReturnValue({
      selectedIds: new Set<string>(),
      selectedCount: 0,
      isAllSelected: false,
      toggleSelect: vi.fn(),
      selectAll: vi.fn(),
      reset: mockReset,
    });
  });

  it('should render main app elements', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'GitHub User Search' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search GitHub users...')).toBeInTheDocument();
    expect(screen.getByText('Start typing to search Github users...')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Search results' })).toBeInTheDocument();
    expect(screen.getByText('octocat')).toBeInTheDocument();
    expect(screen.getByText('hubot')).toBeInTheDocument();
  });

  it('should display toolbar only when edit mode is enabled', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByText('0 items selected')).not.toBeInTheDocument();

    const editModeCheckbox = screen.getByRole('checkbox', { name: /edit mode/i });
    await user.click(editModeCheckbox);

    expect(screen.getByText('0 items selected')).toBeInTheDocument();
  });

  it('should hide toolbar when edit mode is disabled again', async () => {
    const user = userEvent.setup();
    render(<App />);

    const editModeCheckbox = screen.getByRole('checkbox', { name: /edit mode/i });

    await user.click(editModeCheckbox);
    expect(screen.getByText('0 items selected')).toBeInTheDocument();

    await user.click(editModeCheckbox);
    expect(screen.queryByText('0 items selected')).not.toBeInTheDocument();
  });

  it('should reset selection when leaving edit mode', async () => {
    const user = userEvent.setup();
    render(<App />);

    const editModeCheckbox = screen.getByRole('checkbox', { name: /edit mode/i });

    await user.click(editModeCheckbox);
    await user.click(editModeCheckbox);

    expect(mockReset).toHaveBeenCalledTimes(1);
  });
});
