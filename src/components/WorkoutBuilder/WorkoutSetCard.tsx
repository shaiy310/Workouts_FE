import styles from "./WorkoutBuilder.module.css";
import WorkoutExerciseList from "./WorkoutExerciseList";
import type { Exercise, NamedMap, WorkoutSet } from "../../types";
import { cn } from "@/lib/utils";

interface WorkoutSetCardProps {
    exercises: NamedMap<Exercise>;
    set: WorkoutSet;
    index: number;
    onChange: (set: WorkoutSet) => void;
    onRemove: () => void;
}

function WorkoutSetCard({ exercises, set, index, onChange, onRemove }: WorkoutSetCardProps) {
    return (
        <section className={cn("card-inset", styles.setItem)}>
            <div className={styles.setItemHeader}>
                <h3>Set {index + 1}</h3>
                <button
                    type="button"
                    className={styles.button + " " + styles.buttonSecondary}
                    onClick={onRemove}
                >
                    Remove
                </button>
            </div>

            <div className={styles.setItemBody}>
                <div className={styles.cardFieldGroup}>
                    <label className={styles.cardField}>
                        <span>Set Repeats</span>
                        <input
                            type="text"
                            value={set.setNumber}
                            onChange={(event) =>
                                onChange({
                                    ...set,
                                    setNumber: parseInt(event.target.value, 10) || 3,
                                })
                            }
                        />
                    </label>

                    <label className={styles.cardField}>
                        <span>Rest</span>
                        <input
                            type="text"
                            value={set.rest}
                            onChange={(event) =>
                                onChange({ ...set, rest: parseInt(event.target.value, 10) || 60 })
                            }
                        />
                    </label>
                </div>

                <WorkoutExerciseList
                    exercises={exercises}
                    selectedExercises={set.exercises}
                    onChange={(nextExercises) => onChange({ ...set, exercises: nextExercises })}
                />
            </div>
        </section>
    );
}

export default WorkoutSetCard;
