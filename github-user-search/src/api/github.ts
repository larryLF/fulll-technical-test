// src/api/github.ts

import type { GithubSearchResponse } from '../types/github.type';

const GITHUB_SEARCH_URL = 'https://api.github.com/search/users';

/**
 * Recherche des utilisateurs GitHub via l'API officielle
 * @param query - Le terme de recherche
 * @param signal - Signal d'annulation pour les requêtes AbortController
 * @returns Les résultats de recherche
 * @throws Error avec le message 'RATE_LIMIT' si l'API rate limit est atteint
 * @throws Error si la requête échoue
 */
export async function searchGithubUsers(
  query: string,
  signal?: AbortSignal,
): Promise<GithubSearchResponse> {
  if (!query || !query.trim()) {
    throw new Error('INVALID_QUERY');
  }

  try {
    const response = await fetch(
      `${GITHUB_SEARCH_URL}?q=${encodeURIComponent(query)}`,
      {
        signal,
        headers: {
          Accept: 'application/vnd.github+json',
        },
      },
    );

    if (response.status === 403) {
      throw new Error('RATE_LIMIT');
    }

    if (!response.ok) {
      throw new Error(`HTTP_ERROR_${response.status}`);
    }

    return response.json() as Promise<GithubSearchResponse>;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('NETWORK_ERROR');
    }
    throw error;
  }
}