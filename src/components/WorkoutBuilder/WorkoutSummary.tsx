import styles from "./WorkoutBuilder.module.css";
import { calculateEstimatedDuration } from "./workoutBuilderUtils";
import type { Workout } from "../../types";
import { cn } from "@/lib/utils";

function WorkoutSummary({ workout }: { workout: Workout }) {
    const exerciseCount = workout.sets.reduce((count, set) => count + set.exercises.length, 0);

    return (
        <aside className={styles.summary}>
            <section className={cn("card", styles.wbSection)}>
                <h2>Summary</h2>

                <div className={styles.summaryRow}>
                    <span>Exercises</span>
                    <strong>{exerciseCount}</strong>
                </div>

                <div className={styles.summaryRow}>
                    <span>Sets</span>
                    <strong>{workout.sets.length}</strong>
                </div>

                <div className={styles.summaryRow}>
                    <span>Estimated duration</span>
                    <strong>{workout.duration ?? calculateEstimatedDuration(workout.sets)} min</strong>
                </div>
            </section>
        </aside>
    );
}

export default WorkoutSummary;
