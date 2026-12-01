import styles from "./WorkoutBuilder.module.css";
import WorkoutSetCard from "./WorkoutSetCard";
import { createEditorKey } from "./workoutBuilderUtils";
import type { Exercise, NamedMap, WorkoutSet } from "../../types";

interface WorkoutSetListProps {
    sets: WorkoutSet[];
    exercises: NamedMap<Exercise>;
    onChange: (sets: WorkoutSet[]) => void;
}

function WorkoutSetList({ sets, exercises, onChange }: WorkoutSetListProps) {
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
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>Sets</h2>
                <button
                    type="button"
                    className={styles.button + " " + styles.buttonSecondary}
                    onClick={addSet}
                >
                    Add Set
                </button>
            </div>

            <div className={styles.setList}>
                {sets.map((set, index) => (
                    <WorkoutSetCard
                        key={set.editorKey}
                        set={set}
                        index={index}
                        exercises={exercises}
                        onChange={(nextSet) => updateSet(index, nextSet)}
                        onRemove={() => removeSet(index)}
                    />
                ))}
            </div>
        </div>
    );
}

export default WorkoutSetList;
