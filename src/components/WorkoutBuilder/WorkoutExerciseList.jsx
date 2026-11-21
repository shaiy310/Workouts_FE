import React from "react";
import styles from "./WorkoutBuilder.module.css";
import { sortObjectsByName } from "/src/utils";
import { Options } from "../Shared/Options";
import WorkoutExerciseRow from "./WorkoutExerciseRow";
import { createEditorKey } from "./workoutBuilderUtils";

const EMPTY_EXERCISE = "Select exercise";

function WorkoutExerciseList({ exercises, selectedExercises, onChange }) {
    const sortedExercises = React.useMemo(() => sortObjectsByName(exercises), [exercises]);

    function updateExercise(index, nextExercise) {
        onChange(
            selectedExercises.map((exercise, exerciseIndex) =>
                exerciseIndex === index ? nextExercise : exercise,
            ),
        );
    }

    function removeExercise(index) {
        onChange(selectedExercises.filter((_, exerciseIndex) => exerciseIndex !== index));
    }

    function addExercise(name) {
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
