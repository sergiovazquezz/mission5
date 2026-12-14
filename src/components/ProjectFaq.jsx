const questions = [
    {
        question: "Why the 2025 season?",
        answer: "The season is complete, so you can make a prediction and compare it with the official podium right away.",
    },
    {
        question: "Can I pick the same driver twice?",
        answer: "Each position needs a different driver. Choose who you think finished first, second, and third for the same race.",
    },
    {
        question: "When do I see the official result?",
        answer: "The result stays hidden until you choose to reveal it in the app, so you can make your picks first.",
    },
];

export default function ProjectFaq() {
    return (
        <section
            aria-labelledby="faq-title"
            className="mx-auto grid max-w-track items-start gap-layout px-page py-section md:grid-cols-2"
        >
            <div>
                <h2 id="faq-title" className="font-display text-4xl uppercase">
                    Before you make your picks
                </h2>
                <dl className="mt-6 divide-y divide-line border-y border-line dark:divide-night-line dark:border-night-line">
                    {questions.map(({ question, answer }) => (
                        <div key={question} className="space-y-2 py-4">
                            <dt className="text-lg leading-tight font-bold">{question}</dt>
                            <dd className="leading-relaxed text-muted dark:text-night-muted">{answer}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="overflow-hidden rounded-lg border border-line bg-panel dark:border-night-line dark:bg-night-panel">
                <div aria-hidden="true" className="checkered-strip h-2" />
                <div className="p-5 sm:p-8">
                    <h3 className="font-display text-3xl uppercase">Explore the project</h3>
                    <p className="mt-3 max-w-sm leading-relaxed text-muted dark:text-night-muted">
                        The Mission 4 repository contains the React app for
                        choosing races, saving predictions, and revealing the podium.
                    </p>
                    <a
                        href="https://github.com/sergiovazquezz/mission4"
                        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-sm bg-signal px-4 text-sm font-bold text-on-signal hover:bg-signal-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink dark:bg-night-signal dark:text-ink dark:hover:bg-night-signal-hover dark:focus-visible:outline-night-ink motion-safe:transition-colors"
                    >
                        View Mission 4 on GitHub <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
