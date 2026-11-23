import styles from "./WorkoutBuilder.module.css";
import WorkoutDetailsForm from "./WorkoutDetailsForm";
import WorkoutSetList from "./WorkoutSetList";
import WorkoutSummary from "./WorkoutSummary";

function WorkoutEditor({ workout, exercises, onWorkoutChange, onDelete }) {
    function updateWorkoutField(field, value) {
        onWorkoutChange({ ...workout, [field]: value });
    }

    function updateSets(sets) {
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
                />
                <WorkoutSetList sets={workout.sets} exercises={exercises} onChange={updateSets} />
            </section>
            <WorkoutSummary workout={workout} />
        </>
    );
}

export default WorkoutEditor;
