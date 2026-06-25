const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}/api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  health: () => fetchApi<{ status: string }>('/health'),

  tournaments: {
    list: () => fetchApi<unknown[]>('/tournaments'),
    get: (id: string) => fetchApi<unknown>(`/tournaments/${id}`),
    create: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/tournaments', { method: 'POST', body: JSON.stringify(data) }),
    teams: (id: string) => fetchApi<unknown[]>(`/tournaments/${id}/teams`),
    players: (id: string) => fetchApi<unknown[]>(`/tournaments/${id}/players`),
    matches: (id: string) => fetchApi<unknown[]>(`/tournaments/${id}/matches`),
  },

  branding: {
    generate: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/branding/generate', { method: 'POST', body: JSON.stringify(data) }),
    get: (tournamentId: string) =>
      fetchApi<unknown>(`/branding/tournament/${tournamentId}`),
  },

  graphics: {
    modules: () => fetchApi<unknown[]>('/graphics/modules'),
    generate: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/graphics/generate', { method: 'POST', body: JSON.stringify(data) }),
    bulkGenerate: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/graphics/bulk-generate', { method: 'POST', body: JSON.stringify(data) }),
    byTournament: (id: string) => fetchApi<unknown[]>(`/graphics/tournament/${id}`),
  },

  captions: {
    generate: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/captions/generate', { method: 'POST', body: JSON.stringify(data) }),
  },

  integration: {
    status: () => fetchApi<unknown>('/integration/status'),
    import: (liveAuctionId: string) =>
      fetchApi<unknown>('/integration/import', {
        method: 'POST',
        body: JSON.stringify({ liveAuctionId }),
      }),
  },
};
