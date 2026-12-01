import React from "react";
import { sortObjectsByName, getExerciseImage } from "@/utils";
import ObjectDirectoryList from "../Shared/ObjectDirectoryList";
import "./ExerciseLibraryPage.css";
import { exportAsJsonFile } from "../../utils";
import PageHeader from "../Shared/PageHeader";
import { cn } from "../../lib/utils";
import WeightChangePopup from "./WeightChangePopup";
import type {
    EntityId,
    Exercise,
    NamedMap,
    WeightEventSummary,
    WeightHistoryPage,
} from "../../types";

interface ExerciseLibraryPageProps {
    exercises: NamedMap<Exercise>;
    weights: Record<string, number>;
    weightEventSummary: Record<string, WeightEventSummary> | null;
    summaryLoading: boolean;
    summaryError: string;
    weightHistoryByExercise: Record<string, WeightHistoryPage>;
    historyLoading: boolean;
    historyError: string;
    onLoadWeightHistory: (exerciseName: string, page?: number) => Promise<void>;
}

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
}: ExerciseLibraryPageProps) {
    const sortedExercises = sortObjectsByName(exercises);
    const [selectedExerciseId, setSelectedExerciseId] = React.useState<EntityId | undefined>(
        sortedExercises[0]?.id,
    );
    const [isWeightHistoryOpen, setIsWeightHistoryOpen] = React.useState(false);
    const selectedExercise = sortedExercises.find((exercise) => exercise.id === selectedExerciseId);
    const selectedExerciseName = selectedExercise?.name;
    const currentWeight = selectedExerciseName
        ? (weights[selectedExerciseName] ?? selectedExercise?.weight)
        : undefined;
    const images = selectedExercise ? getExerciseImage(exercises, selectedExercise.name) : [];
    const weightSummary = selectedExerciseName
        ? weightEventSummary?.[selectedExerciseName]
        : undefined;
    const weightChangeCount = weightSummary?.weightChangeCount ?? 0;
    const weightHistoryState = selectedExerciseName
        ? weightHistoryByExercise[selectedExerciseName]
        : undefined;

    React.useEffect(() => {
        if (!isWeightHistoryOpen) return undefined;

        function handleKeyDown(event: KeyboardEvent): void {
            if (event.key === "Escape") setIsWeightHistoryOpen(false);
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isWeightHistoryOpen]);

    function handleExport(): void {
        const data: NamedMap<Exercise> = {};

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
                    },
                ]}
            />
            <div className="exercise-library-layout">
                <ObjectDirectoryList
                    objects={sortedExercises}
                    selectedObjectId={selectedExerciseId}
                    title="All exercises"
                    ariaLabel="Exercises"
                    onSelect={(id) => {
                        setSelectedExerciseId(id);
                        setIsWeightHistoryOpen(false);
                    }}
                />

                {selectedExercise && (
                    <article className={cn("card", "exercise-detail")} aria-live="polite">
                        <div className="exercise-detail-heading">
                            <div>
                                <p className="exercise-detail-eyebrow">EXERCISE DETAILS</p>
                                <h3>{selectedExercise.name}</h3>
                            </div>
                            <span className="exercise-equipment-badge">
                                {selectedExercise.equipment}
                            </span>
                        </div>

                        <div className="exercise-detail-facts">
                            <div>
                                <span>Equipment</span>
                                <strong>{selectedExercise.equipment}</strong>
                            </div>
                            <div>
                                <span>Working weight</span>
                                <strong>
                                    {currentWeight === 0 ? "Bodyweight" : `${currentWeight} kg`}
                                </strong>
                            </div>
                            <div>
                                <button
                                    type="button"
                                    className="weight-history-link"
                                    disabled={weightChangeCount <= 0}
                                    onClick={() => {
                                        setIsWeightHistoryOpen(true);
                                        onLoadWeightHistory(selectedExercise.name, 0);
                                    }}
                                >
                                    {weightChangeCount > 0
                                        ? `View weight changes (${weightChangeCount})`
                                        : summaryLoading
                                          ? "View weight changes (…)"
                                          : "No weight changes"}
                                </button>
                            </div>
                        </div>

                        <section
                            className="exercise-reference"
                            aria-label="Exercise movement reference"
                        >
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
                    className="overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setIsWeightHistoryOpen(false);
                    }}
                >
                    <WeightChangePopup
                        exercise={selectedExercise}
                        closePopup={() => setIsWeightHistoryOpen(false)}
                        historyLoading={historyLoading}
                        historyError={historyError}
                        weightHistoryState={weightHistoryState}
                        onLoadWeightHistory={onLoadWeightHistory}
                    />
                </div>
            )}
        </section>
    );
}

export default ExerciseLibraryPage;
