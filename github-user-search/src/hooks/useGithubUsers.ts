import { useEffect, useState } from 'react';
import type { UserCardItem } from '../types/github.type';
import { searchGithubUsers } from '../api/github';

type GithubUsersState = {
  users: UserCardItem[];
  isLoading: boolean;
  error: string | null;
};

/**
 * Fetches GitHub users from a search term.
 * Handles loading, errors, and cancellation of stale requests.
 *
 * @param query The search term.
 * @returns The current GitHub search state.
 */
export function useGithubUsers(query: string) {
  const [state, setState] = useState<GithubUsersState>({
    users: [],
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    const trimmedQuery = query.trim();

    // Reset state when the query is empty.
    if (!trimmedQuery) {
      setState({
        users: [],
        isLoading: false,
        error: null,
      });
      return;
    }

    // Create an AbortController so in-flight requests can be cancelled.
    const controller = new AbortController();
    let isMounted = true;

    // Start loading.
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    // Execute the request.
    searchGithubUsers(trimmedQuery, controller.signal)
      .then((data) => {
        if (!isMounted) return;

        setState({
          users: data.items.map((user) => ({
            ...user,
            localId: user.id.toString(),
            isSelected: false,
          })),
          isLoading: false,
          error: null,
        });
      })
      .catch((error) => {
        if (!isMounted) return;

        // Ignore aborted requests in the UI.
        if (error.name === 'AbortError') {
          setState((prev) => ({ ...prev, isLoading: false }));
          return;
        }

        // Map API error codes to user-friendly messages.
        const errorMessage = getErrorMessage(error.message);

        setState({
          users: [],
          isLoading: false,
          error: errorMessage,
        });
      });

    // Cleanup: mark the component as unmounted and cancel pending requests.
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [query]);

  return { ...state };
}

/**
 * Converts API error codes into user-friendly messages.
 */
function getErrorMessage(errorCode: string): string {
  const errorMessages: Record<string, string> = {
    RATE_LIMIT: 'GitHub API rate limit reached. Please try again later.',
    NETWORK_ERROR: 'Network error. Please check your connection.',
    INVALID_QUERY: 'Invalid search query. Please try again.',
    HTTP_ERROR_422: 'Invalid search query. Please try again.',
  };

  return errorMessages[errorCode] || 'Something went wrong while searching users. Please try again.';
}