import { cn } from "@/lib/utils";
import styles from "./WorkoutBuilder.module.css";

interface WorkoutDetailsFormProps {
    name: string;
    description?: string;
    onFieldChange: (field: "name" | "description", value: string) => void;
}

function WorkoutDetailsForm({ name, description, onFieldChange }: WorkoutDetailsFormProps) {
    return (
        <section className={cn("card", styles.wbSection)}>
            <h2>Workout details</h2>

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
        </section>
    );
}

export default WorkoutDetailsForm;
