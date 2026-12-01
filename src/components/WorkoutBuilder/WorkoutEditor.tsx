import styles from "./WorkoutBuilder.module.css";
import WorkoutDetailsForm from "./WorkoutDetailsForm";
import WorkoutSetList from "./WorkoutSetList";
import WorkoutSummary from "./WorkoutSummary";
import type { Exercise, NamedMap, Workout, WorkoutSet } from "../../types";

interface WorkoutEditorProps {
    workout: Workout;
    exercises: NamedMap<Exercise>;
    onWorkoutChange: (workout: Workout) => void;
    onDelete: () => void;
    onSave: () => void;
}

function WorkoutEditor({
    workout,
    exercises,
    onWorkoutChange,
    onDelete,
    onSave,
}: WorkoutEditorProps) {
    function updateWorkoutField(field: "name" | "description", value: string) {
        onWorkoutChange({ ...workout, [field]: value });
    }

    function updateSets(sets: WorkoutSet[]) {
        onWorkoutChange({ ...workout, sets });
    }

    return (
        <>
            <section className={styles.content}>
                <WorkoutDetailsForm
                    name={workout.name}
                    description={workout.description}
                    onFieldChange={updateWorkoutField}
                    onDelete={onDelete}
                    onSave={onSave}
                />
                <WorkoutSetList sets={workout.sets} exercises={exercises} onChange={updateSets} />
            </section>
            <WorkoutSummary workout={workout} />
        </>
    );
}

export default WorkoutEditor;
