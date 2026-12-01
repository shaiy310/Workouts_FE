import React from "react";
import styles from "./WorkoutBuilder.module.css";
import { sortObjectsByName } from "@/utils";
import { Options } from "../Shared/Options";
import WorkoutExerciseRow from "./WorkoutExerciseRow";
import { createEditorKey } from "./workoutBuilderUtils";
import type { Exercise, ExercisePrescription, NamedMap } from "@/types";

const EMPTY_EXERCISE = "Select exercise";

interface WorkoutExerciseListProps {
    exercises: NamedMap<Exercise>;
    selectedExercises: ExercisePrescription[];
    onChange: (exercises: ExercisePrescription[]) => void;
}

function WorkoutExerciseList({ exercises, selectedExercises, onChange }: WorkoutExerciseListProps) {
    const sortedExercises = React.useMemo(() => sortObjectsByName(exercises), [exercises]);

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

    function addExercise(name: string) {
        if (name === EMPTY_EXERCISE) return;
        onChange([...selectedExercises, { editorKey: createEditorKey(), name, reps: 12 }]);
    }

    return (
        <div className={styles.exerciseGroup}>
            <span className={styles.exerciseGroupLabel}>Exercises</span>
            {selectedExercises.map((exercise, index) => (
                <WorkoutExerciseRow
                    key={exercise.editorKey}
                    exercise={exercise}
                    exerciseOptions={sortedExercises}
                    onChange={(nextExercise) => updateExercise(index, nextExercise)}
                    onRemove={() => removeExercise(index)}
                />
            ))}
            <select
                className={styles.exerciseSelect}
                value={EMPTY_EXERCISE}
                aria-label="Add exercise"
                onChange={(event) => addExercise(event.target.value)}
            >
                <option value={EMPTY_EXERCISE} disabled>
                    Select exercise
                </option>
                <Options options={sortedExercises} />
            </select>
        </div>
    );
}

export default WorkoutExerciseList;
