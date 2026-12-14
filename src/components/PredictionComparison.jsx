import { examplePrediction } from "../examplePodium.js";

const [first, second, third] = examplePrediction;
const illustrativeResult = [first, third, second];

export default function PredictionComparison() {
    return (
        <section
            aria-labelledby="comparison-title"
            className="border-y border-line bg-panel dark:border-night-line dark:bg-night-panel"
        >
            <div className="mx-auto grid max-w-track items-start gap-layout px-page py-section lg:grid-cols-3">
                <div>
                    <h2 id="comparison-title" className="font-display text-4xl uppercase">
                        What counts as a correct pick?
                    </h2>
                    <p className="mt-4 max-w-lg leading-relaxed text-muted dark:text-night-muted">
                        Podium Picks checks each finishing position individually.
                        In this example, Verstappen is correct in first place.
                        Antonelli and Norris both make the podium, but swapping
                        their positions makes those two picks incorrect.
                    </p>
                </div>

                <div className="min-w-0 overflow-hidden rounded-lg border border-board-line bg-board text-board-ink shadow-lg lg:col-span-2">
                    <table className="w-full table-fixed text-left">
                        <caption className="border-b border-board-line px-3 py-4 text-left font-data text-xs font-semibold tracking-wider uppercase sm:px-5">
                            Sample podium comparison
                        </caption>
                        <thead className="border-b border-board-line bg-podium font-data text-xs">
                            <tr>
                                <th scope="col" className="w-18 px-3 py-3 sm:w-24 sm:px-5">Position</th>
                                <th scope="col" className="px-3 py-3 sm:px-5">Example prediction</th>
                                <th scope="col" className="px-3 py-3 sm:px-5">Illustrative result</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-board-line">
                            {examplePrediction.map((driver, index) => {
                                const result = illustrativeResult[index];
                                const correct = driver === result;

                                return (
                                    <tr key={driver} className="align-top">
                                        <th scope="row" className="px-3 py-3 font-data text-sm sm:px-5">P{index + 1}</th>
                                        <td className="px-3 py-3 text-sm font-semibold sm:px-5">
                                            {driver}
                                            <span className={`mt-1 block font-data text-xs ${correct ? "text-match" : "text-night-signal"}`}>
                                                {correct ? "Correct" : "Incorrect"}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-sm sm:px-5">{result}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
