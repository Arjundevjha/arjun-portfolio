"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowUpRight, Github } from "lucide-react"
import Link from "next/link"
import { loadGithubActivity, type Contribution, type GithubActivity } from "@/lib/github-activity"

const PROFILE_URL = "https://github.com/Arjundevjha"

const LEVEL_FILLS = ["#151A25", "#123B2D", "#0F6B4B", "#12A276", "#3BE0AE"] as const

type Status = "loading" | "ready" | "error"

function useGithubActivity() {
    const [activity, setActivity] = useState<GithubActivity | null>(null)
    const [status, setStatus] = useState<Status>("loading")

    useEffect(() => {
        let active = true

        loadGithubActivity()
            .then((data) => {
                if (!active) return
                setActivity(data)
                setStatus("ready")
            })
            .catch(() => {
                if (active) setStatus("error")
            })

        return () => {
            active = false
        }
    }, [])

    return { activity, status }
}

function toWeeks(contributions: Contribution[]): Contribution[][] {
    const weeks: Contribution[][] = []

    for (let index = 0; index < contributions.length; index += 7) {
        weeks.push(contributions.slice(index, index + 7))
    }

    return weeks
}

function formatDay(date: string): string {
    const parsed = new Date(`${date}T00:00:00`)
    if (Number.isNaN(parsed.getTime())) return date

    return new Intl.DateTimeFormat("en-SG", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(parsed)
}

/** Live total of contributions from the last twelve months. */
export function LiveContributionCount() {
    const { activity, status } = useGithubActivity()

    if (status === "ready" && activity) {
        return <span className="tabular-nums">{activity.total.toLocaleString("en-US")}</span>
    }

    return (
        <span className="inline-flex items-center" aria-hidden="true">
            <span
                className={`inline-block h-[0.72em] w-14 rounded bg-[#151A25] align-middle ${
                    status === "loading" ? "animate-pulse" : ""
                }`}
            />
        </span>
    )
}

/** Live GitHub contribution calendar, rendered from the last 12 months of activity. */
export function ContributionGraph() {
    const { activity, status } = useGithubActivity()

    const weeks = useMemo(() => (activity ? toWeeks(activity.contributions) : []), [activity])
    const isReady = status === "ready" && weeks.length > 0

    return (
        <div className="mt-8 sm:mt-10 max-w-3xl border-t border-[#1C2230] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 mb-3">
                <div className="flex items-center gap-2">
                    <Github className="w-3.5 h-3.5 text-[#949BAC] shrink-0" aria-hidden="true" />
                    <span className="text-xs text-[#949BAC]">GitHub activity · last 12 months</span>
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span className="text-[10px] uppercase tracking-wider text-emerald-400/80">Live</span>
                </div>

                <Link
                    href={PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#EDEDEB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 rounded py-0.5"
                >
                    <span>@Arjundevjha</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </Link>
            </div>

            {status === "error" ? (
                <p className="text-xs text-[#6B7280]">
                    Contribution feed is unreachable right now —{" "}
                    <Link
                        href={PROFILE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#949BAC] hover:text-[#EDEDEB] underline decoration-[#3A4254] underline-offset-2 transition-colors"
                    >
                        view the graph on GitHub
                    </Link>
                    .
                </p>
            ) : (
                <>
                    <div className="min-w-0 overflow-x-auto no-scrollbar">
                        <div
                            className={`flex gap-[2px] sm:gap-1 min-w-0 ${
                                isReady ? "" : "animate-pulse opacity-70"
                            }`}
                            role="img"
                            aria-label={
                                isReady && activity
                                    ? `${activity.total.toLocaleString("en-US")} GitHub contributions in the last 12 months`
                                    : "GitHub contribution graph loading"
                            }
                        >
                            {(isReady ? weeks : Array.from({ length: 53 }, () => [])).map((week, weekIndex) => (
                                <div key={weekIndex} className="flex min-w-0 flex-1 flex-col gap-[2px] sm:gap-1">
                                    {week.length > 0
                                        ? week.map((day) => {
                                              const level = Math.min(Math.max(day.level, 0), 4)
                                              const label = `${day.count} contribution${
                                                  day.count === 1 ? "" : "s"
                                              } on ${formatDay(day.date)}`

                                              return (
                                                  <div
                                                      key={day.date}
                                                      title={label}
                                                      className="aspect-square w-full rounded-[2px] transition-transform duration-150 hover:scale-[1.35] hover:outline hover:outline-1 hover:outline-emerald-300/70"
                                                      style={{ backgroundColor: LEVEL_FILLS[level] }}
                                                  />
                                              )
                                          })
                                        : Array.from({ length: 7 }, (_, dayIndex) => (
                                              <div
                                                  key={dayIndex}
                                                  className="aspect-square w-full rounded-[2px] bg-[#151A25]"
                                              />
                                          ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-3">
                        <span className="text-[10px] text-[#6B7280]">Each square is one day.</span>
                        <div className="flex items-center gap-1" aria-hidden="true">
                            <span className="text-[10px] text-[#6B7280] mr-1">Less</span>
                            {LEVEL_FILLS.map((fill) => (
                                <span
                                    key={fill}
                                    className="h-2.5 w-2.5 rounded-[2px]"
                                    style={{ backgroundColor: fill }}
                                />
                            ))}
                            <span className="text-[10px] text-[#6B7280] ml-1">More</span>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
