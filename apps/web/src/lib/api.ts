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
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message || `API error: ${res.status}`);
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
    sponsors: (id: string) => fetchApi<unknown[]>(`/tournaments/${id}/sponsors`),
    createSponsor: (id: string, data: { name: string; logoUrl?: string; tier?: string }) =>
      fetchApi<unknown>(`/tournaments/${id}/sponsors`, { method: 'POST', body: JSON.stringify(data) }),
  },

  assets: {
    list: (tournamentId: string) => fetchApi<unknown>(`/assets/tournament/${tournamentId}`),
    upload: async (formData: FormData) => {
      const res = await fetch(`${API_URL}/api/assets/upload`, { method: 'POST', body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error((err as { message?: string }).message || 'Upload failed');
      }
      return res.json();
    },
  },

  templates: {
    list: (tournamentId: string) => fetchApi<unknown[]>(`/templates/tournament/${tournamentId}`),
    create: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/templates', { method: 'POST', body: JSON.stringify(data) }),
    delete: (id: string) => fetchApi<unknown>(`/templates/${id}`, { method: 'DELETE' }),
  },

  branding: {
    generate: (data: Record<string, unknown>) =>
      fetchApi<unknown>('/branding/generate', { method: 'POST', body: JSON.stringify(data) }),
    get: (tournamentId: string) =>
      fetchApi<unknown>(`/branding/tournament/${tournamentId}`),
    analyzeInspiration: (imageUrl: string) =>
      fetchApi<unknown>('/branding/analyze-inspiration', {
        method: 'POST',
        body: JSON.stringify({ imageUrl }),
      }),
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
