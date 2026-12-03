import React from "react";
import styles from "./WorkoutBuilder.module.css";
import { sortObjectsByName } from "@/utils";
import WorkoutExerciseRow from "./WorkoutExerciseRow";
import ExercisePicker from "./ExercisePicker";
import { createEditorKey } from "./workoutBuilderUtils";
import type { Exercise, ExercisePrescription, NamedMap } from "@/types";
import type { WorkoutSet } from "../../types";
import { isExerciseFieldModified } from "./workoutBuilderUtils";

type SelectionTarget = { type: "add" } | { type: "replace"; index: number };

interface WorkoutExerciseListProps {
    exercises: NamedMap<Exercise>;
    baselineSet?: WorkoutSet;
    isSaving: boolean;
    selectedExercises: ExercisePrescription[];
    onChange: (exercises: ExercisePrescription[]) => void;
}

function WorkoutExerciseList({
    exercises,
    baselineSet,
    isSaving,
    selectedExercises,
    onChange,
}: WorkoutExerciseListProps) {
    const sortedExercises = React.useMemo(() => sortObjectsByName(exercises), [exercises]);
    const [selectionTarget, setSelectionTarget] = React.useState<SelectionTarget | null>(null);

    function updateExercise(index: number, nextExercise: ExercisePrescription) {
        onChange(
            selectedExercises.map((exercise, exerciseIndex) =>
                exerciseIndex === index ? nextExercise : exercise,
            ),
        );
    }

    function removeExercise(index: number) {
        onChange(selectedExercises.filter((_, exerciseIndex) => exerciseIndex !== index));
    }

    function selectExercise(exercise: Exercise) {
        if (!selectionTarget) return;
        if (selectionTarget.type === "add") {
            onChange([
                ...selectedExercises,
                { editorKey: createEditorKey(), name: exercise.name, reps: 12 },
            ]);
        } else {
            onChange(
                selectedExercises.map((selectedExercise, index) =>
                    index === selectionTarget.index
                        ? { ...selectedExercise, name: exercise.name }
                        : selectedExercise,
                ),
            );
        }
        setSelectionTarget(null);
    }

    return (
        <div className={styles.exerciseGroup}>
            <span className={styles.exerciseGroupLabel}>Exercises</span>
            {selectedExercises.map((exercise, index) => (
                <WorkoutExerciseRow
                    key={exercise.editorKey}
                    exercise={exercise}
                    isNameModified={isExerciseFieldModified(
                        exercise,
                        baselineSet,
                        "name",
                    )}
                    isRepsModified={isExerciseFieldModified(
                        exercise,
                        baselineSet,
                        "reps",
                    )}
                    isSaving={isSaving}
                    onChange={(nextExercise) => updateExercise(index, nextExercise)}
                    onRemove={() => removeExercise(index)}
                    onChangeExercise={() => setSelectionTarget({ type: "replace", index })}
                />
            ))}
            <button
                type="button"
                className={styles.button + " " + styles.buttonSecondary}
                onClick={() => setSelectionTarget({ type: "add" })}
                disabled={isSaving}
            >
                Add exercise
            </button>
            {selectionTarget && (
                <ExercisePicker
                    exercises={sortedExercises}
                    selectionMode={selectionTarget.type}
                    onSelect={selectExercise}
                    onClose={() => setSelectionTarget(null)}
                />
            )}
        </div>
    );
}

export default WorkoutExerciseList;
