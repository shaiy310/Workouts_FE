import { cn } from "@/lib/utils";
import ModifiedFieldLabel from "./ModifiedFieldLabel";
import styles from "./WorkoutBuilder.module.css";

interface WorkoutDetailsFormProps {
    isEditing: boolean;
    isSaving: boolean;
    hasChanges: boolean;
    name: string;
    description?: string;
    isNameModified: boolean;
    isDescriptionModified: boolean;
    onEdit: () => void;
    onCopy: () => void;
    onDelete: () => void;
    onExitEditMode: () => void;
    onSave: () => void;
    onFieldChange: (field: "name" | "description", value: string) => void;
}

function WorkoutDetailsForm({
    isEditing,
    isSaving,
    hasChanges,
    name,
    description,
    isNameModified,
    isDescriptionModified,
    onEdit,
    onCopy,
    onDelete,
    onExitEditMode,
    onSave,
    onFieldChange,
}: WorkoutDetailsFormProps) {
    return (
        <section className={cn("card", styles.wbSection)}>
            <div className={styles.cardHeader}>
                <h2>Workout details</h2>
                <div className={styles.editorActions}>
                    {isEditing ? (
                        <>
                            <button
                                type="button"
                                className={styles.button + " " + styles.buttonSecondary}
                                onClick={onExitEditMode}
                                aria-label="Exit edit mode"
                                title="Exit edit mode"
                                disabled={isSaving}
                            >
                                ×
                            </button>
                            <button
                                type="button"
                                className={styles.button + " " + styles.buttonPrimary}
                                onClick={onSave}
                                disabled={!hasChanges || isSaving}
                            >
                                {isSaving ? "Saving…" : "Save"}
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                className={styles.button + " " + styles.buttonSecondary}
                                onClick={onEdit}
                                disabled={!name}
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                className={styles.button + " " + styles.buttonSecondary}
                                onClick={onCopy}
                                disabled={!name}
                            >
                                Copy
                            </button>
                            <button
                                type="button"
                                className={styles.button + " " + styles.buttonDanger}
                                onClick={onDelete}
                                disabled={!name}
                            >
                                Delete
                            </button>
                        </>
                    )}
                </div>
            </div>

            {!isEditing ? (
                <dl className={styles.readOnlyDetails}>
                    <dt>Name</dt>
                    <dd>{name || "No workout selected"}</dd>
                    <dt>Description</dt>
                    <dd>{description || "No description"}</dd>
                </dl>
            ) : (
                <div className={styles.cardFieldGroup}>
                    <label className={styles.cardField}>
                        <span>
                            <ModifiedFieldLabel isModified={isNameModified}>
                                Workout name
                            </ModifiedFieldLabel>
                        </span>
                        <input
                            type="text"
                            placeholder="Enter workout name"
                            value={name}
                            onChange={(event) => onFieldChange("name", event.target.value)}
                            disabled={isSaving}
                        />
                    </label>

                    <label className={styles.cardField}>
                        <span>
                            <ModifiedFieldLabel isModified={isDescriptionModified}>
                                Workout description
                            </ModifiedFieldLabel>
                        </span>
                        <input
                            type="text"
                            placeholder="Strength / Hypertrophy / Conditioning"
                            value={description ?? ""}
                            onChange={(event) => onFieldChange("description", event.target.value)}
                            disabled={isSaving}
                        />
                    </label>
                </div>
            )}
        </section>
    );
}

export default WorkoutDetailsForm;
