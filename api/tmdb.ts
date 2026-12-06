const ALLOWED = /^(discover|search|trending|movie|tv)\//;

export default async function handler(req: any, res: any) {
    if (req.method !== "GET") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const key = process.env.TMDB_API_KEY;
    if (!key) {
        return res.status(500).json({ error: "TMDB_API_KEY is not set" });
    }

    // Accept both "/trending/movie/day" and "trending/movie/day".
    const path = String(req.query.path ?? "").replace(/^\/+/, "");

    if (!ALLOWED.test(path) || path.includes("..")) {
        return res.status(400).json({ error: "Invalid path" });
    }

    const url = new URL(`https://api.themoviedb.org/3/${path}`);

    for (const [name, value] of Object.entries(req.query)) {
        if (name === "path" || name === "api_key") continue;
        if (typeof value === "string" && value) url.searchParams.set(name, value);
    }

    url.searchParams.set("api_key", key);

    try {
        const upstream = await fetch(url);
        return res.status(upstream.status).json(await upstream.json());
    } catch {
        return res.status(502).json({ error: "TMDB request failed" });
    }
}
