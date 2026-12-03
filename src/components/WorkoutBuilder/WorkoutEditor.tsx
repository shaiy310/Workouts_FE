import styles from "./WorkoutBuilder.module.css";
import WorkoutDetailsForm from "./WorkoutDetailsForm";
import WorkoutSetList from "./WorkoutSetList";
import WorkoutSummary from "./WorkoutSummary";
import WorkoutTable from "../Workouts/WorkoutTable";
import type { Exercise, NamedMap, Workout, WorkoutSet } from "../../types";
import { useAppState } from "@/features/app/AppStateProvider";
import { cn } from "@/lib/utils";
import {
    hasRemovedSets,
    isWorkoutFieldModified,
} from "./workoutBuilderUtils";

interface WorkoutEditorProps {
    workout: Workout;
    baselineWorkout: Workout;
    exercises: NamedMap<Exercise>;
    isEditing: boolean;
    hasChanges: boolean;
    isSaving: boolean;
    onWorkoutChange: (workout: Workout) => void;
    onDelete: () => void;
    onSave: () => void;
    onEdit: () => void;
    onExitEditMode: () => void;
    onCopy: () => void;
}

function WorkoutEditor({
    workout,
    baselineWorkout,
    exercises,
    isEditing,
    hasChanges,
    isSaving,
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

    return (
        <>
            <section className={styles.content}>
                <WorkoutDetailsForm
                    isEditing={isEditing}
                    isSaving={isSaving}
                    hasChanges={hasChanges}
                    name={workout.name}
                    description={workout.description}
                    isNameModified={isWorkoutFieldModified(
                        workout,
                        baselineWorkout,
                        "name",
                    )}
                    isDescriptionModified={isWorkoutFieldModified(
                        workout,
                        baselineWorkout,
                        "description",
                    )}
                    onFieldChange={updateWorkoutField}
                    onEdit={onEdit}
                    onCopy={onCopy}
                    onDelete={onDelete}
                    onExitEditMode={onExitEditMode}
                    onSave={onSave}
                />
                {isEditing ? (
                    <fieldset
                        className={styles.setsFieldset}
                        disabled={isSaving}
                        aria-label="Edit workout sets"
                    >
                        <WorkoutSetList
                            sets={workout.sets}
                            baselineWorkout={baselineWorkout}
                            exercises={exercises}
                            isSaving={isSaving}
                            hasRemovedSets={hasRemovedSets(workout, baselineWorkout)}
                            onChange={updateSets}
                        />
                    </fieldset>
                ) : (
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
                )}
            </section>
            <WorkoutSummary workout={workout} />
        </>
    );
}

export default WorkoutEditor;
