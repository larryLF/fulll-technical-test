import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { useGithubUsers } from '../../hooks/useGithubUsers';
import { searchGithubUsers } from '../../api/github';

// Mock du module entier
vi.mock('../../api/github');
const mockedSearch = vi.mocked(searchGithubUsers);

beforeEach(() => {
  vi.clearAllMocks();
});


describe('useGithubUsers', () => {
    it('should show rate limit error', async () => {
        mockedSearch.mockRejectedValue(new Error('RATE_LIMIT'));

        const { result } = renderHook(() => useGithubUsers('octocat'));

        await waitFor(() => {
            expect(result.current.error).toBe('GitHub API rate limit reached. Please try again later.');
        });
    });

    it('should ignore AbortError', async () => {
        const abortError = new DOMException('The operation was aborted.', 'AbortError');
        mockedSearch.mockRejectedValue(abortError);

        const { result } = renderHook(() => useGithubUsers('octocat'));

        await act(async () => {});

        expect(result.current.error).toBeNull();
        expect(result.current.isLoading).toBe(false);
    });

    it('should return users on success', async () => {
        mockedSearch.mockResolvedValue({
            items: [{ id: 1, login: 'octocat', avatar_url: '...', html_url: '...' }],
            total_count: 1,
            incomplete_results: false,
        });

        const { result } = renderHook(() => useGithubUsers('octocat'));

        await waitFor(() => {
            expect(result.current.users).toHaveLength(1);
            expect(result.current.users[0].login).toBe('octocat');
        });
    });
})