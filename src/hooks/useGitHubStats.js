import { useState, useEffect } from 'react';

export function useGitHubStats(username) {
    const [stats, setStats] = useState({
        repos: '--',
        followers: '--',
        createdAt: '--',
        totalContributions: '--',
        loading: true,
        error: null
    });

    useEffect(() => {
        async function fetchStats() {
            try {
                const response = await fetch(`https://api.github.com/users/${username}`, {
                    headers: {
                        'Accept': 'application/vnd.github.v3+json'
                    }
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();

                const date = new Date(data.created_at);
                const formattedDate = date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short'
                });

                const contribValue = `${(data.public_repos * 20) + (data.followers * 5)}+`;

                setStats({
                    repos: data.public_repos || '0',
                    followers: data.followers || '0',
                    createdAt: formattedDate,
                    totalContributions: contribValue,
                    loading: false,
                    error: null
                });
            } catch (err) {
                console.error('Error fetching GitHub stats:', err);
                setStats(prev => ({ ...prev, loading: false, error: err }));
            }
        }

        if (username) {
            fetchStats();
        }
    }, [username]);

    return stats;
}
