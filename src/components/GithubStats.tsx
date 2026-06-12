"use client";

import { useEffect, useState } from "react";

interface GithubStatsProps {
  repo: string; // e.g. "EliasDevis/datolite"
}

interface RepoData {
  stars: number;
  forks: number;
  language: string;
}

// Simple client-side cache
const cache: Record<string, { data: RepoData; timestamp: number }> = {};
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export default function GithubStats({ repo }: GithubStatsProps) {
  const [stats, setStats] = useState<RepoData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!repo) {
      setLoading(false);
      return;
    }

    const cached = cache[repo];
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      setStats(cached.data);
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function fetchStats() {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}`);
        if (!res.ok) throw new Error("Failed to fetch repository data");
        const data = await res.json();
        
        const repoStats: RepoData = {
          stars: data.stargazers_count || 0,
          forks: data.forks_count || 0,
          language: data.language || "",
        };

        cache[repo] = {
          data: repoStats,
          timestamp: Date.now(),
        };

        if (isMounted) {
          setStats(repoStats);
        }
      } catch (err) {
        console.error("Error fetching github stats:", err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, [repo]);

  if (loading || !stats) {
    return (
      <div className="flex items-center gap-3 text-xs font-code text-secondary">
        <span>Loading repo stats...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-xs font-code text-secondary">
      {stats.language && (
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          {stats.language}
        </span>
      )}
      <span className="flex items-center gap-1">
        ⭐ {stats.stars}
      </span>
      <span className="flex items-center gap-1">
        🍴 {stats.forks}
      </span>
    </div>
  );
}
