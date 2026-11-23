import React from 'react';
import { sortObjectsByName, getExerciseImage } from '/src/utils';
import ObjectDirectoryList from '../Shared/ObjectDirectoryList';
import './ExerciseLibraryPage.css';
import { exportAsJsonFile } from '../../utils';
import PageHeader from '../Shared/PageHeader';

function ExerciseLibraryPage({
    exercises,
    weights,
    weightEventSummary,
    summaryLoading,
    summaryError,
    weightHistoryByExercise,
    historyLoading,
    historyError,
    onLoadWeightHistory,
}) {
    const sortedExercises = sortObjectsByName(exercises);
    const [selectedExerciseName, setSelectedExerciseName] = React.useState(sortedExercises[0]?.name);
    const [isWeightHistoryOpen, setIsWeightHistoryOpen] = React.useState(false);
    const selectedExercise = sortedExercises.find((exercise) => exercise.name === selectedExerciseName);
    const currentWeight = weights[selectedExerciseName] ?? selectedExercise?.weight;
    const images = selectedExercise ? getExerciseImage(exercises, selectedExercise.name) : [];
    const weightSummary = weightEventSummary?.[selectedExerciseName];
    const weightHistoryState = weightHistoryByExercise[selectedExerciseName];
    const weightHistory = weightHistoryState?.items ?? [];

    React.useEffect(() => {
        if (!isWeightHistoryOpen) return undefined;

        function handleKeyDown(event) {
            if (event.key === 'Escape') setIsWeightHistoryOpen(false);
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isWeightHistoryOpen]);

    function handleExport() {
        const data = {};

        sortedExercises.forEach((exercise) => {
            data[exercise.name] = {
                ...exercise,
                weight: weights[exercise.name] ?? exercise.weight,
            };
        });

        exportAsJsonFile(data);
    }

    return (
        <section className="exercise-library">
            <PageHeader
                title="Exercise library"
                eyebrow="MOVEMENT REFERENCE"
                description="Browse your exercises and view their equipment, working weight, and movement reference."
                buttons={[
                    {
                        text: "Export",
                        isPrimary: true,
                        onClick: handleExport,
                    }
                ]}
            />
            <div className="exercise-library-layout">
                <ObjectDirectoryList
                    objects={sortedExercises}
                    selectedObjectName={selectedExerciseName}
                    title="All exercises"
                    ariaLabel="Exercises"
                    onSelect={(name) => {
                        setSelectedExerciseName(name);
                        setIsWeightHistoryOpen(false);
                    }}
                />

                {selectedExercise && (
                    <article className="exercise-detail" aria-live="polite">
                        <div className="exercise-detail-heading">
                            <div>
                                <p className="exercise-detail-eyebrow">EXERCISE DETAILS</p>
                                <h3>{selectedExercise.name}</h3>
                            </div>
                            <span className="exercise-equipment-badge">{selectedExercise.equipment}</span>
                        </div>

                        <div className="exercise-detail-facts">
                            <div>
                                <span>Equipment</span>
                                <strong>{selectedExercise.equipment}</strong>
                            </div>
                            <div>
                                <span>Working weight</span>
                                <strong>{currentWeight === 0 ? 'Bodyweight' : `${currentWeight} kg`}</strong>
                            </div>
                            <div>
                                <button
                                    type="button"
                                    className="weight-history-link"
                                    onClick={() => {
                                        setIsWeightHistoryOpen(true);
                                        onLoadWeightHistory(selectedExercise.name, 0);
                                    }}
                                >
                                    View weight changes
                                    {weightSummary
                                        ? ` (${weightSummary.weightChangeCount})`
                                        : summaryLoading
                                          ? " (…)"
                                          : ""}
                                </button>
                            </div>
                        </div>

                        <section className="exercise-reference" aria-label="Exercise movement reference">
                            <h4>Movement reference</h4>
                            {images.length > 0 ? (
                                <div className="exercise-reference-images">
                                    {images.map((image, index) => (
                                        <img
                                            key={image}
                                            src={image}
                                            alt={`${selectedExercise.name} movement demonstration ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="exercise-reference-empty">
                                    <span aria-hidden="true">◎</span>
                                    <p>No GIF available for this exercise yet.</p>
                                </div>
                            )}
                        </section>
                    </article>
                )}
            </div>
            {summaryError && <p role="alert">{summaryError}</p>}
            {isWeightHistoryOpen && selectedExercise && (
                <div
                    className="weight-history-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setIsWeightHistoryOpen(false);
                    }}
                >
                    <section
                        className="weight-history-popup"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="weight-history-popup-title"
                    >
                        <header>
                            <div>
                                <p className="exercise-detail-eyebrow">WEIGHT HISTORY</p>
                                <h3 id="weight-history-popup-title">{selectedExercise.name}</h3>
                            </div>
                            <button
                                type="button"
                                className="weight-history-close"
                                aria-label="Close weight history"
                                onClick={() => setIsWeightHistoryOpen(false)}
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
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                            })}
                                        </time>
                                        <span>{event.previousWeight} kg</span>
                                        <span className="weight-history-arrow" aria-hidden="true">→</span>
                                        <strong>{event.newWeight} kg</strong>
                                    </li>
                                ))}
                            </ul>
                        ) : !historyLoading && !historyError ? (
                            <p className="exercise-weight-history-empty">No weight changes logged yet.</p>
                        ) : null}
                        {weightHistoryState &&
                            weightHistory.length < weightHistoryState.totalCount && (
                                <button
                                    type="button"
                                    className="weight-history-load-more"
                                    disabled={historyLoading}
                                    onClick={() =>
                                        onLoadWeightHistory(
                                            selectedExercise.name,
                                            weightHistoryState.page + 1,
                                        )
                                    }
                                >
                                    {historyLoading ? "Loading..." : "Load older changes"}
                                </button>
                            )}
                    </section>
                </div>
            )}
        </section>
    );
}

export default ExerciseLibraryPage;
