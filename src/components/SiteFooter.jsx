export default function SiteFooter() {
    return (
        <footer className="border-t border-line bg-panel dark:border-night-line dark:bg-night-panel">
            <div className="mx-auto flex max-w-track flex-wrap items-center justify-between gap-x-4 px-page py-2">
                <p className="text-sm text-muted dark:text-night-muted">Podium Picks</p>
                <a
                    href="https://github.com/sergiovazquezz/mission4"
                    className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold underline underline-offset-4 hover:text-signal focus-visible:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:text-night-signal dark:focus-visible:text-night-signal motion-safe:transition-colors"
                >
                    View project on GitHub
                </a>
            </div>
        </footer>
    );
}
