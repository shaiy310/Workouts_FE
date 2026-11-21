import styles from "./WorkoutBuilder.module.css";

function WorkoutDetailsForm({ name, emphasis, onFieldChange, onDelete }) {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>Workout details</h2>
                <button type="button" className={styles.button} onClick={onDelete}>
                    Delete
                </button>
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
                    <span>Workout emphasis</span>
                    <input
                        type="text"
                        placeholder="Strength / Hypertrophy / Conditioning"
                        value={emphasis}
                        onChange={(event) => onFieldChange("emphasis", event.target.value)}
                    />
                </label>
            </div>
        </div>
    );
}

export default WorkoutDetailsForm;
