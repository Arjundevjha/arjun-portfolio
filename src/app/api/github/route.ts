import { NextResponse } from "next/server"

const GITHUB_USERNAME = "Arjundevjha"
const CONTRIBUTIONS_ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`

export const revalidate = 3600

export async function GET() {
    try {
        const response = await fetch(CONTRIBUTIONS_ENDPOINT, { next: { revalidate: 3600 } })
        if (!response.ok) throw new Error(`Upstream responded ${response.status}`)

        const payload = await response.json()
        const contributions = Array.isArray(payload?.contributions) ? payload.contributions : []

        if (contributions.length === 0) throw new Error("Upstream returned no contributions")

        return NextResponse.json(
            {
                total: Number(payload?.total?.lastYear) || 0,
                contributions,
            },
            { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
        )
    } catch {
        return NextResponse.json({ error: "GitHub activity unavailable" }, { status: 503 })
    }
}
