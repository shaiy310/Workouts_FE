import React from "react";
import type { Exercise, WeightHistoryPage } from "../../types";

function WeightChangePopup({
    exercise,
    closePopup,
    historyLoading,
    historyError,
    weightHistoryState,
    onLoadWeightHistory,
}: {
    exercise: Exercise;
    closePopup: () => void;
    historyLoading: boolean;
    historyError: string;
    weightHistoryState: WeightHistoryPage | undefined;
    onLoadWeightHistory: (exerciseName: string, page?: number) => Promise<void>;
}) {
    const weightHistory = weightHistoryState?.items ?? [];

    return (
        <section
            className="weight-history-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="weight-history-popup-title"
        >
            <header>
                <div>
                    <p className="exercise-detail-eyebrow">WEIGHT HISTORY</p>
                    <h3 id="weight-history-popup-title">{exercise.name}</h3>
                </div>
                <button
                    type="button"
                    className="weight-history-close"
                    aria-label="Close weight history"
                    onClick={closePopup}
                >
                    ×
                </button>
            </header>
            {historyLoading && <p>Loading weight changes...</p>}
            {historyError && <p role="alert">{historyError}</p>}
            {weightHistory.length > 0 ? (
                <ul>
                    {weightHistory.map((event) => (
                        <li key={event.id}>
                            <time dateTime={event.date}>
                                {new Date(`${event.date}T12:00:00`).toLocaleDateString(undefined, {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </time>
                            <span>{event.prevWeight} kg</span>
                            <span className="weight-history-arrow" aria-hidden="true">
                                →
                            </span>
                            <strong>{event.newWeight} kg</strong>
                        </li>
                    ))}
                </ul>
            ) : !historyLoading && !historyError ? (
                <p className="exercise-weight-history-empty">No weight changes logged yet.</p>
            ) : null}
            {weightHistoryState && weightHistory.length < weightHistoryState.totalCount && (
                <button
                    type="button"
                    className="weight-history-load-more"
                    disabled={historyLoading}
                    onClick={() => onLoadWeightHistory(exercise.name, weightHistoryState.page + 1)}
                >
                    {historyLoading ? "Loading..." : "Load older changes"}
                </button>
            )}
        </section>
    );
}

export default WeightChangePopup;
