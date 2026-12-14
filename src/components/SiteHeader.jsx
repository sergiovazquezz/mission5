import ThemeToggle from "./ThemeToggle.jsx";

export default function SiteHeader() {
    return (
        <header className="border-b border-line bg-panel dark:border-night-line dark:bg-night-panel">
            <div className="mx-auto flex max-w-track flex-wrap items-center justify-between gap-x-4 px-page py-2">
                <a
                    href="#top"
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm font-display text-2xl uppercase focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    <span aria-hidden="true" className="checkered-strip size-4 shrink-0" />
                    Podium Picks
                </a>
                <div className="flex w-full flex-wrap items-center justify-between gap-x-4 sm:w-auto sm:gap-x-6">
                    <nav aria-label="Main" className="flex flex-wrap items-center gap-x-4 sm:gap-x-6">
                        <a
                            href="#how-it-works"
                            className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold underline-offset-4 hover:text-signal hover:underline focus-visible:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:text-night-signal dark:focus-visible:text-night-signal motion-safe:transition-colors"
                        >
                            How it works
                        </a>
                        <a
                            href="#race-briefings"
                            className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold underline-offset-4 hover:text-signal hover:underline focus-visible:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:text-night-signal dark:focus-visible:text-night-signal motion-safe:transition-colors"
                        >
                            Race briefings
                        </a>
                    </nav>
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
