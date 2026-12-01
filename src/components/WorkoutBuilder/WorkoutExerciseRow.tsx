import styles from "./WorkoutBuilder.module.css";
import type { ExercisePrescription } from "../../types";

interface WorkoutExerciseRowProps {
    exercise: ExercisePrescription;
    onChange: (exercise: ExercisePrescription) => void;
    onRemove: () => void;
    onChangeExercise: () => void;
}

function WorkoutExerciseRow({
    exercise,
    onChange,
    onRemove,
    onChangeExercise,
}: WorkoutExerciseRowProps) {
    return (
        <div className={styles.exerciseField}>
            <div className={styles.exerciseNameField}>
                <span>Name</span>
                <strong>{exercise.name}</strong>
                
                    <button
                        type="button"
                        className={styles.button + " " + styles.buttonSecondary}
                        onClick={onChangeExercise}
                        aria-label={`Change ${exercise.name}`}
                    >
                        Change
                    </button>
                
            </div>
            <label>
                <span>Reps</span>
                <input
                    type="text"
                    value={exercise.reps}
                    onChange={(event) =>
                        onChange({
                            ...exercise,
                            reps: parseInt(event.target.value, 10) || 12,
                        })
                    }
                />
            </label>
            <button
                type="button"
                className={styles.button + " " + styles.buttonSecondary}
                aria-label={`Remove ${exercise.name}`}
                onClick={onRemove}
            >
                X
            </button>
        </div>
    );
}

export default WorkoutExerciseRow;
