// Internal workspace sites can read the authenticated OpenAI user from the
// forwarded request headers:
//
// import { headers } from "next/headers";
//
// export default async function Home() {
//   const requestHeaders = await headers();
//   const email = requestHeaders.get("oai-authenticated-user-email");
//   const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
//   const fullName =
//     encodedFullName &&
//     requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
//       "percent-encoded-utf-8"
//       ? decodeURIComponent(encodedFullName)
//       : null;
//   const displayName = fullName ?? email;
//   // ...
// }

"use client";

import { useMemo, useState } from "react";
import { sources, tournaments } from "./world-cup-data";

type Filter = "All" | "Titles" | "Top four" | "Early exits";

const filters: Filter[] = ["All", "Titles", "Top four", "Early exits"];

function ordinal(rank: number) {
  if (rank % 100 >= 11 && rank % 100 <= 13) return `${rank}th`;
  return `${rank}${rank % 10 === 1 ? "st" : rank % 10 === 2 ? "nd" : rank % 10 === 3 ? "rd" : "th"}`;
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedYear, setSelectedYear] = useState(2014);
  const [newestFirst, setNewestFirst] = useState(true);

  const visible = useMemo(() => {
    const matches = tournaments.filter((tournament) => {
      if (filter === "Titles") return tournament.stage === "Champions";
      if (filter === "Top four") return tournament.rank !== null && tournament.rank <= 4;
      if (filter === "Early exits") return tournament.tone === "exit";
      return true;
    });
    return newestFirst ? [...matches].reverse() : matches;
  }, [filter, newestFirst]);

  const selected = tournaments.find((tournament) => tournament.year === selectedYear) ?? tournaments[19];

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Germany World Cup history home">
          <span className="flag-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>DEUTSCHLAND<span className="muted-mark">/WM</span></span>
        </a>
        <a className="header-link" href="#tournaments">Explore tournaments <span aria-hidden="true">↓</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>1934—2026</span> Men’s FIFA World Cup</p>
          <h1>Four stars.<br /><em>One long story.</em></h1>
          <p className="hero-intro">
            Trace Germany’s World Cup journey from its 1934 debut to the 2026 Round of 32—every triumph, near miss, and early exit.
          </p>
          <a className="primary-action" href="#timeline">Start the journey <span aria-hidden="true">↘</span></a>
        </div>

        <div className="hero-visual" aria-label="Germany's four World Cup titles">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="title-core">
            <span className="star-row" aria-hidden="true">★ ★ ★ ★</span>
            <strong>4×</strong>
            <span>WORLD<br />CHAMPIONS</span>
          </div>
          {[1954, 1974, 1990, 2014].map((year, index) => (
            <span className={`title-year title-year-${index + 1}`} key={year}>{year}</span>
          ))}
        </div>
      </section>

      <section className="stat-rail" aria-label="World Cup summary">
        <article><strong>21</strong><span>appearances</span></article>
        <article><strong>8</strong><span>finals reached</span></article>
        <article><strong>13</strong><span>top-four finishes</span></article>
        <article className="current-stat"><i aria-hidden="true" /><strong>2026</strong><span>Round of 32</span></article>
      </section>

      <section className="timeline-section" id="timeline">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The performance line</p>
            <h2>Ranked through time</h2>
          </div>
          <p>Select a tournament to see the moment behind the ranking. Lower on the scale means a deeper finish.</p>
        </div>

        <div className="rank-chart" aria-label="Interactive chart of Germany's final World Cup rankings">
          <div className="rank-axis" aria-hidden="true"><span>1</span><span>8</span><span>16</span><span>24</span></div>
          <div className="chart-scroll">
            <div className="chart-grid" role="list">
              {tournaments.filter((tournament) => tournament.rank !== null).map((tournament) => (
                <button
                  className={`rank-point tone-${tournament.tone} ${selectedYear === tournament.year ? "is-selected" : ""}`}
                  key={tournament.year}
                  onClick={() => setSelectedYear(tournament.year)}
                  style={{ "--rank": tournament.rank } as React.CSSProperties}
                  aria-label={`${tournament.year}: ${tournament.stage}, ranked ${tournament.rank}`}
                >
                  <span className="point-dot" />
                  <span className="point-year">{String(tournament.year).slice(2)}</span>
                </button>
              ))}
              <button
                className={`rank-point tone-exit current-point ${selectedYear === 2026 ? "is-selected" : ""}`}
                onClick={() => setSelectedYear(2026)}
                style={{ "--rank": 16 } as React.CSSProperties}
                aria-label="2026: reached the Round of 32"
              >
                <span className="point-dot" />
                <span className="point-year">26</span>
              </button>
            </div>
          </div>
          <article className={`chart-detail tone-${selected.tone}`}>
            <div><span>{selected.year}</span><small>{selected.host}</small></div>
            <strong>{selected.stage}</strong>
            <p>{selected.story}</p>
            <b>{selected.rank ? ordinal(selected.rank) : "Stage result"}</b>
          </article>
        </div>
        <div className="chart-legend" aria-label="Chart legend">
          <span><i className="legend-title" /> Champion</span>
          <span><i className="legend-podium" /> Podium</span>
          <span><i className="legend-deep" /> Deep run</span>
          <span><i className="legend-exit" /> Early exit</span>
        </div>
      </section>

      <section className="tournaments-section" id="tournaments">
        <div className="section-heading tournament-heading">
          <div><p className="eyebrow">Tournament archive</p><h2>Every campaign</h2></div>
          <button className="sort-button" onClick={() => setNewestFirst((value) => !value)}>
            {newestFirst ? "Newest first" : "Oldest first"} <span aria-hidden="true">⇅</span>
          </button>
        </div>

        <div className="filter-row" role="group" aria-label="Filter tournaments">
          {filters.map((item) => (
            <button className={filter === item ? "active" : ""} key={item} onClick={() => setFilter(item)}>{item}</button>
          ))}
          <span>{visible.length} editions</span>
        </div>

        <div className="tournament-list">
          {visible.map((tournament) => (
            <details className={`tournament-row tone-${tournament.tone}`} data-year={tournament.year} key={tournament.year}>
              <summary>
                <span className="row-year">{tournament.year}</span>
                <span className="row-host">{tournament.host}<small>{tournament.teamName}</small></span>
                <span className="row-stage"><i />{tournament.stage}</span>
                <span className="row-rank">{tournament.rank ? `#${tournament.rank}` : "—"}</span>
                <span className="expand-icon" aria-hidden="true">＋</span>
              </summary>
              <div className="row-detail">
                <div><span>Record</span><strong>{tournament.record}</strong></div>
                <div><span>Defining moment</span><strong>{tournament.highlight}</strong></div>
                <p>{tournament.story}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <footer>
        <div>
          <span className="flag-mark" aria-hidden="true"><i /><i /><i /></span>
          <p>Germany’s men’s World Cup record, including West Germany (1954–1990). Final numeric ranking for 2026 will be added after the tournament.</p>
        </div>
        <div className="source-links">
          {sources.map((source) => <a href={source.href} key={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a>)}
        </div>
      </footer>
    </main>
  );
}
