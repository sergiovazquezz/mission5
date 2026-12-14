import PodiumPreview from "./PodiumPreview.jsx";

export default function Hero() {
    return (
        <section
            aria-labelledby="hero-title"
            className="mx-auto grid max-w-track items-center gap-layout px-page py-section md:grid-cols-2 motion-safe:animate-hero-entrance"
        >
            <div>
                <p className="font-data text-xs font-semibold uppercase tracking-widest text-muted dark:text-night-muted">
                    2025 F1 practice mode
                </p>
                <h1 id="hero-title" className="mt-3 max-w-xl font-display text-display leading-none uppercase">
                    Call the podium.
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted lg:text-lg dark:text-night-muted">
                    Pick a Grand Prix from the 2025 Formula 1 season. Predict
                    who finished first, second, and third, then see how your
                    picks compare with the official result.
                </p>
                <a
                    href="#how-it-works"
                    className="group mt-6 inline-flex min-h-12 items-center gap-3 rounded-sm bg-signal px-5 font-bold text-on-signal hover:bg-signal-hover focus-visible:bg-signal-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink dark:bg-night-signal dark:text-ink dark:hover:bg-night-signal-hover dark:focus-visible:bg-night-signal-hover dark:focus-visible:outline-night-ink motion-safe:transition-colors"
                >
                    See how it works
                    <span
                        aria-hidden="true"
                        className="motion-safe:transition-transform motion-safe:group-hover:translate-y-1 motion-safe:group-focus-visible:translate-y-1"
                    >
                        ↓
                    </span>
                </a>
            </div>

            <PodiumPreview />
        </section>
    );
}
