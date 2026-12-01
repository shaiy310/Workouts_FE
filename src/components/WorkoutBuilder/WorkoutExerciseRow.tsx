import styles from "./WorkoutBuilder.module.css";
import { Options } from "../Shared/Options";
import type { Exercise, ExercisePrescription } from "../../types";

interface WorkoutExerciseRowProps {
    exercise: ExercisePrescription;
    exerciseOptions: Exercise[];
    onChange: (exercise: ExercisePrescription) => void;
    onRemove: () => void;
}

function WorkoutExerciseRow({
    exercise,
    exerciseOptions,
    onChange,
    onRemove,
}: WorkoutExerciseRowProps) {
    return (
        <div className={styles.exerciseField}>
            <label>
                <span>Name</span>
                <select
                    className={styles.exerciseSelect}
                    value={exercise.name}
                    onChange={(event) => onChange({ ...exercise, name: event.target.value })}
                >
                    <option value="Select exercise" disabled>
                        Select exercise
                    </option>
                    <Options options={exerciseOptions} />
                </select>
            </label>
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
