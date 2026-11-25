import { useState, useEffect, useCallback } from 'react';
import { fetchUserRepos, fallbackRepos } from '../services/githubService';

export function useGitHubRepos() {
  const [repos, setRepos] = useState(fallbackRepos);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    const result = await fetchUserRepos(forceRefresh);
    setRepos(result.repos || fallbackRepos);
    setIsFallback(result.isFallback);
    setError(result.error || null);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    fetchUserRepos(false).then((result) => {
      if (!active) return;
      setRepos(result.repos || fallbackRepos);
      setIsFallback(result.isFallback);
      setError(result.error || null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const retry = useCallback(() => load(true), [load]);

  return { repos, loading, isFallback, error, retry };
}
