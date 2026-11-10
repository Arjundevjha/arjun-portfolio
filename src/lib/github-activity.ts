export interface Contribution {
    date: string
    count: number
    level: number
}

export interface GithubActivity {
    total: number
    contributions: Contribution[]
}

let pending: Promise<GithubActivity> | null = null

/**
 * Single-flight loader for the contribution calendar. The result is shared by
 * every component that asks for it during a page visit, so the live commit
 * counter and the contribution graph only trigger one request.
 */
export function loadGithubActivity(): Promise<GithubActivity> {
    if (pending) return pending

    pending = fetch("/api/github")
        .then(async (response) => {
            if (!response.ok) throw new Error(`GitHub activity unavailable (${response.status})`)

            const payload = (await response.json()) as GithubActivity
            const contributions = Array.isArray(payload.contributions) ? payload.contributions : []

            if (contributions.length === 0) throw new Error("GitHub activity payload was empty")

            return {
                total: Number(payload.total) || 0,
                contributions,
            }
        })
        .catch((error: unknown) => {
            pending = null
            throw error
        })

    return pending
}
