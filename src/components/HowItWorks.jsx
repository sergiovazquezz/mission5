const steps = [
    {
        title: "Choose a Grand Prix",
        description: "Select a race from the 2025 calendar.",
    },
    {
        title: "Save your prediction",
        description: "Choose a different driver for each of the three podium positions.",
    },
    {
        title: "Reveal the result",
        description: "See the official podium and check who you placed correctly.",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            aria-labelledby="how-it-works-title"
            tabIndex={-1}
            className="scroll-mt-6 border-y border-line bg-panel focus-visible:outline-2 focus-visible:-outline-offset-2 dark:border-night-line dark:bg-night-panel"
        >
            <div className="mx-auto max-w-track px-page py-section">
                <h2 id="how-it-works-title" className="font-display text-4xl uppercase">
                    How it works
                </h2>
                <ol role="list" className="mt-6 grid gap-4 md:grid-cols-3">
                    {steps.map(({ title, description }, index) => (
                        <li key={title} className="rounded-lg border border-line bg-paper p-5 dark:border-night-line dark:bg-night">
                            <span aria-hidden="true" className="font-data text-sm font-bold text-signal dark:text-night-signal">
                                0{index + 1}
                            </span>
                            <h3 className="mt-3 text-lg leading-tight font-bold">{title}</h3>
                            <p className="mt-2 leading-relaxed text-muted dark:text-night-muted">{description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
