import styles from "./WorkoutBuilder.module.css";
import WorkoutDetailsForm from "./WorkoutDetailsForm";
import WorkoutSetList from "./WorkoutSetList";
import WorkoutSummary from "./WorkoutSummary";
import WorkoutTable from "../Workouts/WorkoutTable";
import type { Exercise, NamedMap, Workout, WorkoutSet } from "../../types";
import { useAppState } from "@/features/app/AppStateProvider";
import { cn } from "@/lib/utils";

interface WorkoutEditorProps {
    workout: Workout;
    exercises: NamedMap<Exercise>;
    isEditing: boolean;
    isCreatingNew: boolean;
    onWorkoutChange: (workout: Workout) => void;
    onDelete: () => void;
    onSave: () => void;
    onEdit: () => void;
    onExitEditMode: () => void;
    onCopy: () => void;
}

function WorkoutEditor({
    workout,
    exercises,
    isEditing,
    isCreatingNew,
    onWorkoutChange,
    onDelete,
    onSave,
    onEdit,
    onExitEditMode,
    onCopy,
}: WorkoutEditorProps) {
    const { weights } = useAppState();

    function updateWorkoutField(field: "name" | "description", value: string) {
        onWorkoutChange({ ...workout, [field]: value });
    }

    function updateSets(sets: WorkoutSet[]) {
        onWorkoutChange({ ...workout, sets });
    }

    const readOnlyButtons = [
        <button
            key="edit"
            type="button"
            className={styles.button + " " + styles.buttonSecondary}
            onClick={onEdit}
        >
            Edit
        </button>,
        <button
            key="copy"
            type="button"
            className={styles.button + " " + styles.buttonSecondary}
            onClick={onCopy}
            disabled={!Boolean(workout)}
        >
            Copy
        </button>
        ,
        <button
            key="delete"
            type="button"
            className={styles.button + " " + styles.buttonDanger}
            onClick={onDelete}
            disabled={!Boolean(workout)}
        >
            Delete
        </button>
    ];

    const editModeButtons = [
        <button
            key="exit"
            type="button"
            className={styles.button + " " + styles.buttonSecondary}
            onClick={onExitEditMode}
            aria-label="Exit edit mode"
            title="Exit edit mode"
        >
            ×
        </button>
        ,
        <button
            key="save"
            type="button"
            className={styles.button + " " + styles.buttonPrimary}
            onClick={onSave}
        >
            Save
        </button>
    ];

    return (
        <>
            <section className={styles.content}>
                <div className={styles.editorActions}>
                    {isEditing ? (editModeButtons) : (readOnlyButtons)}
                </div>

                {isEditing ? (
                    <>
                        <WorkoutDetailsForm
                            name={workout.name}
                            description={workout.description}
                            onFieldChange={updateWorkoutField}
                        />
                        <WorkoutSetList
                            sets={workout.sets}
                            exercises={exercises}
                            onChange={updateSets}
                        />
                    </>
                ) : (
                    <>
                        <section className={cn("card", styles.wbSection)}>
                            <h2>Workout details</h2>
                            <dl className={styles.readOnlyDetails}>
                                <dt>Name</dt>
                                <dd>{workout.name || "No workout selected"}</dd>
                                <dt>Description</dt>
                                <dd>{workout.description || "No description"}</dd>
                            </dl>
                        </section>
                        <section className={cn("card", styles.wbSection, styles.readOnlyTable)}>
                            <h2>Sets</h2>
                            <WorkoutTable
                                exercises={exercises}
                                weights={weights}
                                day={1}
                                workout={workout}
                                readOnly
                            />
                        </section>
                    </>
                )}
            </section>
            <WorkoutSummary workout={workout} />
        </>
    );
}

export default WorkoutEditor;
