import styles from "./WorkoutBuilder.module.css";
import WorkoutExerciseList from "./WorkoutExerciseList";
import type { Exercise, NamedMap, WorkoutSet } from "../../types";
import { cn } from "@/lib/utils";
import ModifiedFieldLabel from "./ModifiedFieldLabel";
import { hasRemovedExercises, isSetFieldModified } from "./workoutBuilderUtils";

interface WorkoutSetCardProps {
    exercises: NamedMap<Exercise>;
    set: WorkoutSet;
    baselineSet?: WorkoutSet;
    index: number;
    isSaving: boolean;
    onChange: (set: WorkoutSet) => void;
    onRemove: () => void;
}

function WorkoutSetCard({
    exercises,
    set,
    baselineSet,
    index,
    isSaving,
    onChange,
    onRemove,
}: WorkoutSetCardProps) {
    const removedExercises = hasRemovedExercises(set, baselineSet);

    function updateSetNumber(value: string) {
        const nextNumber = parseInt(value, 10) || 3;
        onChange({
            ...set,
            num: nextNumber,
            ...(set.setNumber === undefined ? {} : { setNumber: nextNumber }),
        });
    }

    return (
        <section
            className={cn(
                "card-inset",
                styles.setItem,
                removedExercises && styles.removedChildren,
            )}
            aria-label={removedExercises ? `Set ${index + 1}, modified` : undefined}
        >
            <div className={styles.setItemHeader}>
                <h3>
                    <ModifiedFieldLabel isModified={removedExercises}>
                        Set {index + 1}
                    </ModifiedFieldLabel>
                </h3>
                <button
                    type="button"
                    className={styles.button + " " + styles.buttonSecondary}
                    onClick={onRemove}
                    disabled={isSaving}
                >
                    Remove
                </button>
            </div>

            <div className={styles.setItemBody}>
                <div className={styles.cardFieldGroup}>
                    <label className={styles.cardField}>
                        <span>
                            <ModifiedFieldLabel
                                isModified={isSetFieldModified(set, baselineSet, "num")}
                            >
                                Set Repeats
                            </ModifiedFieldLabel>
                        </span>
                        <input
                            type="text"
                            value={set.setNumber ?? set.num ?? ""}
                            onChange={(event) => updateSetNumber(event.target.value)}
                            disabled={isSaving}
                        />
                    </label>

                    <label className={styles.cardField}>
                        <span>
                            <ModifiedFieldLabel
                                isModified={isSetFieldModified(set, baselineSet, "rest")}
                            >
                                Rest
                            </ModifiedFieldLabel>
                        </span>
                        <input
                            type="text"
                            value={set.rest ?? ""}
                            onChange={(event) =>
                                onChange({ ...set, rest: parseInt(event.target.value, 10) || 60 })
                            }
                            disabled={isSaving}
                        />
                    </label>
                </div>

                <WorkoutExerciseList
                    exercises={exercises}
                    baselineSet={baselineSet}
                    isSaving={isSaving}
                    selectedExercises={set.exercises}
                    onChange={(nextExercises) => onChange({ ...set, exercises: nextExercises })}
                />
            </div>
        </section>
    );
}

export default WorkoutSetCard;
