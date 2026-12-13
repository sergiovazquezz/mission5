function App() {
    return (
        <div className="mx-auto max-w-5xl space-y-12 px-4 py-6">
            <header className="font-semibold">Pit Wall</header>

            <main className="space-y-12">
                <section aria-labelledby="hero-title" className="space-y-4">
                    <h1 id="hero-title" className="text-4xl font-bold">
                        Make the call from the pit wall.
                    </h1>
                    <p>
                        You have six laps left and a podium within reach. Do you
                        trade track position for fresh tires or defend on worn
                        rubber?
                    </p>
                    <a
                        href="#demo"
                        className="inline-block rounded bg-zinc-900 px-4 py-3 font-semibold text-white"
                    >
                        Make the call
                    </a>
                </section>

                <section
                    id="demo"
                    aria-labelledby="demo-title"
                    className="space-y-3 border-t border-zinc-200 pt-6"
                >
                    <h2 id="demo-title" className="text-2xl font-semibold">
                        The late pit stop
                    </h2>
                    <p>
                        It’s lap 18 of 24. You’re running fourth, and your tires
                        are losing grip.
                    </p>
                </section>
            </main>

            <footer className="border-t border-zinc-200 pt-6 text-sm">
                Pit Wall · A fictional race strategy game
            </footer>
        </div>
    );
}

export default App;
