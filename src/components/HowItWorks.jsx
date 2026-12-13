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
            className="scroll-mt-6 border-y border-line bg-panel focus-visible:outline-2 focus-visible:-outline-offset-2"
        >
            <div className="mx-auto max-w-track px-page py-section">
                <h2 id="how-it-works-title" className="font-display text-4xl uppercase">
                    How it works
                </h2>
                <ol className="mt-6 space-y-4 pl-6 marker:font-data marker:font-bold">
                    {steps.map(({ title, description }) => (
                        <li key={title} className="pl-2">
                            <h3 className="text-lg font-bold">{title}</h3>
                            <p className="mt-1 leading-relaxed text-muted">{description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
