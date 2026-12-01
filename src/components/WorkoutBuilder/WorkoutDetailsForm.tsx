import styles from "./WorkoutBuilder.module.css";

interface WorkoutDetailsFormProps {
    name: string;
    description?: string;
    onFieldChange: (field: "name" | "description", value: string) => void;
    onDelete: () => void;
    onSave: () => void;
}

function WorkoutDetailsForm({
    name,
    description,
    onFieldChange,
    onDelete,
    onSave,
}: WorkoutDetailsFormProps) {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>Workout details</h2>
                <div className={styles.cardHeaderButtons}>
                    <button
                        type="button"
                        className={styles.button + " " + styles.buttonDanger}
                        onClick={onDelete}
                    >
                        Delete
                    </button>
                    <button
                        type="button"
                        className={styles.button + " " + styles.buttonPrimary}
                        onClick={onSave}
                    >
                        Save
                    </button>
                </div>
            </div>

            <div className={styles.cardFieldGroup}>
                <label className={styles.cardField}>
                    <span>Workout name</span>
                    <input
                        type="text"
                        placeholder="Enter workout name"
                        value={name}
                        onChange={(event) => onFieldChange("name", event.target.value)}
                    />
                </label>

                <label className={styles.cardField}>
                    <span>Workout description</span>
                    <input
                        type="text"
                        placeholder="Strength / Hypertrophy / Conditioning"
                        value={description}
                        onChange={(event) => onFieldChange("description", event.target.value)}
                    />
                </label>
            </div>
        </div>
    );
}

export default WorkoutDetailsForm;
