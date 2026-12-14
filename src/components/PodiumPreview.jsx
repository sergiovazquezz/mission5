import { examplePrediction } from "../examplePodium.js";

const podiumSteps = [
    { block: "h-28 bg-signal text-on-signal", column: "col-start-2" },
    { block: "h-20 bg-podium", column: "col-start-1" },
    { block: "h-16 bg-podium", column: "col-start-3" },
];

export default function PodiumPreview() {
    return (
        <figure className="overflow-hidden rounded-lg border border-board-line bg-board text-board-ink shadow-lg">
            <figcaption className="border-b border-board-line px-4 py-4 font-data text-xs font-semibold uppercase tracking-widest sm:px-6">
                Example prediction
            </figcaption>

            <ol role="list" className="grid grid-cols-3 items-end gap-2 px-4 pt-6 pb-4 text-center sm:gap-3 sm:px-6">
                {examplePrediction.map((driver, index) => {
                    const { block, column } = podiumSteps[index];

                    return (
                        <li key={driver} className={`row-start-1 min-w-0 ${column}`}>
                            <p className="mb-2 text-sm leading-snug font-semibold">{driver}</p>
                            <div className={`flex items-center justify-center rounded-t-sm ${block}`}>
                                <span className="sr-only">Predicted position </span>
                                <span className="font-display text-4xl tabular-nums">{index + 1}</span>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </figure>
    );
}
