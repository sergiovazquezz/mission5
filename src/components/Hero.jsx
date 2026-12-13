export default function Hero() {
    return (
        <section
            aria-labelledby="hero-title"
            className="mx-auto max-w-track px-page py-section"
        >
            <div>
                <p className="font-data text-xs font-semibold uppercase tracking-widest text-muted">
                    2025 F1 practice mode
                </p>
                <h1 id="hero-title" className="mt-3 max-w-xl font-display text-5xl leading-none uppercase lg:text-7xl">
                    Call the podium.
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted lg:text-lg">
                    Pick a Grand Prix from the 2025 Formula 1 season. Predict
                    who finished first, second, and third, then see how your
                    picks compare with the official result.
                </p>
                <a
                    href="#how-it-works"
                    className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-sm bg-signal px-5 font-bold hover:bg-signal-hover focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                    See how it works <span aria-hidden="true">↓</span>
                </a>
            </div>
        </section>
    );
}
