import styles from "./WorkoutBuilder.module.css";
import ModifiedFieldLabel from "./ModifiedFieldLabel";
import type { ExercisePrescription } from "../../types";

interface WorkoutExerciseRowProps {
    exercise: ExercisePrescription;
    isNameModified: boolean;
    isRepsModified: boolean;
    isSaving: boolean;
    onChange: (exercise: ExercisePrescription) => void;
    onRemove: () => void;
    onChangeExercise: () => void;
}

function WorkoutExerciseRow({
    exercise,
    isNameModified,
    isRepsModified,
    isSaving,
    onChange,
    onRemove,
    onChangeExercise,
}: WorkoutExerciseRowProps) {
    return (
        <div className={styles.exerciseField}>
            <div className={styles.exerciseNameField}>
                <span>
                    <ModifiedFieldLabel isModified={isNameModified}>Name</ModifiedFieldLabel>
                </span>
                <strong>{exercise.name}</strong>
                <button
                    type="button"
                    className={styles.button + " " + styles.buttonSecondary}
                    onClick={onChangeExercise}
                    aria-label={`Change ${exercise.name}`}
                    disabled={isSaving}
                >
                    Change
                </button>
            </div>
            <label>
                <span>
                    <ModifiedFieldLabel isModified={isRepsModified}>Reps</ModifiedFieldLabel>
                </span>
                <input
                    type="text"
                    value={exercise.reps}
                    onChange={(event) =>
                        onChange({
                            ...exercise,
                            reps: parseInt(event.target.value, 10) || 12,
                        })
                    }
                    disabled={isSaving}
                />
            </label>
            <button
                type="button"
                className={styles.button + " " + styles.buttonSecondary}
                aria-label={`Remove ${exercise.name}`}
                onClick={onRemove}
                disabled={isSaving}
            >
                X
            </button>
        </div>
    );
}

export default WorkoutExerciseRow;
