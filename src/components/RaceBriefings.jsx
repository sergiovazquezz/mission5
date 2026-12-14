const briefings = [
    {
        race: "Monaco Grand Prix",
        dates: "May 23–25",
        summary: "Monaco’s narrow streets make overtaking difficult, even for a faster car.",
        notes: "Start with the qualifying order. With so little space to pass, ask which drivers can hold their starting position through the pit stops.",
    },
    {
        race: "British Grand Prix",
        dates: "July 4–6",
        summary: "Silverstone’s fast Maggots–Becketts sequence puts cornering speed in the spotlight.",
        notes: "Look at who was quick through the high-speed corners in practice. Would you still pick the same top three if your favorite car was quickest only on the straights?",
    },
    {
        race: "Italian Grand Prix",
        dates: "September 5–7",
        summary: "Monza pairs long straights with tight chicanes and heavy braking.",
        notes: "Consider which cars are fast enough to draw alongside on the straight and stable enough under braking to finish the pass into the first chicane.",
    },
];

export default function RaceBriefings() {
    return (
        <section
            id="race-briefings"
            aria-labelledby="race-briefings-title"
            tabIndex={-1}
            className="mx-auto max-w-track scroll-mt-6 px-page py-section focus-visible:outline-2 focus-visible:-outline-offset-2"
        >
            <h2 id="race-briefings-title" className="font-display text-4xl uppercase">
                Race weekend briefings
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted dark:text-night-muted">
                Three races from the 2025 calendar, with a different clue to
                weigh before you pick a podium.
            </p>

            <ul role="list" className="mt-6 grid items-start gap-4 md:grid-cols-3">
                {briefings.map(({ race, dates, summary, notes }) => (
                    <li key={race} className="rounded-lg border border-line bg-panel p-5 dark:border-night-line dark:bg-night-panel">
                        <p className="font-data text-xs font-bold uppercase tracking-wider text-signal dark:text-night-signal">
                            {dates}
                        </p>
                        <h3 className="mt-2 text-xl leading-tight font-bold">{race}</h3>
                        <p className="mt-3 leading-relaxed text-muted dark:text-night-muted">{summary}</p>

                        <details className="group mt-5 rounded-md border border-line hover:border-signal open:border-signal open:bg-paper dark:border-night-line dark:hover:border-night-signal dark:open:border-night-signal dark:open:bg-night motion-safe:transition-colors motion-safe:slide-track-notes">
                            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-sm px-3 text-sm font-semibold hover:text-signal focus-visible:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:text-night-signal dark:focus-visible:text-night-signal motion-safe:transition-colors [&::-webkit-details-marker]:hidden">
                                <span>
                                    Track notes<span className="sr-only"> for {race}</span>
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="mr-0.5 size-2 shrink-0 rotate-45 border-r-2 border-b-2 border-signal group-open:rotate-225 dark:border-night-signal motion-safe:transition-transform"
                                />
                            </summary>
                            <p className="px-3 pb-3 text-sm leading-relaxed text-muted dark:text-night-muted">{notes}</p>
                        </details>
                    </li>
                ))}
            </ul>
        </section>
    );
}
