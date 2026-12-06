import axios from "axios";

const apiClient = axios.create({ baseURL: "/api/tmdb" });

export default apiClient;

export function tmdbGet(path: string, params: Record<string, unknown> = {}) {
    // "/trending/movie/day" and "trending/movie/day" both normalise to the latter
    const cleanPath = path.replace(/^\/+/, "");
    return apiClient.get("", { params: { path: cleanPath, ...params } });
}
