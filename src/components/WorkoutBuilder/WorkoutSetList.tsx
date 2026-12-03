import styles from "./WorkoutBuilder.module.css";
import WorkoutSetCard from "./WorkoutSetCard";
import {
    createEditorKey,
    findBaselineSet,
} from "./workoutBuilderUtils";
import type { Exercise, NamedMap, Workout, WorkoutSet } from "../../types";
import { cn } from "@/lib/utils";
import ModifiedFieldLabel from "./ModifiedFieldLabel";

interface WorkoutSetListProps {
    sets: WorkoutSet[];
    baselineWorkout: Workout;
    exercises: NamedMap<Exercise>;
    isSaving: boolean;
    hasRemovedSets: boolean;
    onChange: (sets: WorkoutSet[]) => void;
}

function WorkoutSetList({
    sets,
    baselineWorkout,
    exercises,
    isSaving,
    hasRemovedSets,
    onChange,
}: WorkoutSetListProps) {
    function addSet() {
        onChange([...sets, { editorKey: createEditorKey(), num: 3, rest: 60, exercises: [] }]);
    }

    function updateSet(index: number, nextSet: WorkoutSet) {
        onChange(sets.map((set, setIndex) => (setIndex === index ? nextSet : set)));
    }

    function removeSet(index: number) {
        onChange(sets.filter((_, setIndex) => setIndex !== index));
    }

    return (
        <section
            className={cn(
                "card",
                styles.wbSection,
                hasRemovedSets && styles.removedChildren,
            )}
            aria-label={hasRemovedSets ? "Sets, modified" : undefined}
        >
            <div className={styles.cardHeader}>
                <h2>
                    <ModifiedFieldLabel isModified={hasRemovedSets}>Sets</ModifiedFieldLabel>
                </h2>
                <button
                    type="button"
                    className={styles.button + " " + styles.buttonSecondary}
                    onClick={addSet}
                    disabled={isSaving}
                >
                    Add Set
                </button>
            </div>

            <div className={styles.setList}>
                {sets.map((set, index) => (
                    <WorkoutSetCard
                        key={set.editorKey}
                        set={set}
                        baselineSet={findBaselineSet(baselineWorkout, set)}
                        index={index}
                        exercises={exercises}
                        isSaving={isSaving}
                        onChange={(nextSet) => updateSet(index, nextSet)}
                        onRemove={() => removeSet(index)}
                    />
                ))}
            </div>
        </section>
    );
}

export default WorkoutSetList;
