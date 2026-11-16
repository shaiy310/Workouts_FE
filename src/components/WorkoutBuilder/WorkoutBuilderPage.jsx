import React from "react";

import styles from "./WorkoutBuilderPage.module.css";

import { sortObjectsByName } from "/src/utils";
import { Options } from "../Shared/Options";
import ObjectDirectoryList from "../Shared/ObjectDirectoryList";
import { exportAsJsonFile } from "../../utils";
import PageHeader from "../Shared/PageHeader";

const calculateEstimatedDuration = (sets) => {
  let duration = sets.reduce((acc, set) => {
    const setDuration = (90 * set.exercises.length + set.rest) * set.num;
    return acc + setDuration;
  }, 0) / 60;

  return Math.round(duration);
};

function WorkoutBuilderPage({ workouts, exercises, createWorkout, deleteWorkout }) {
  const sortedExercises = sortObjectsByName(exercises);
  const sortedWorkouts = sortObjectsByName(workouts);
  const [workout, setWorkout] = React.useState(sortedWorkouts[0] ?? undefined);

  function saveWorkout() {
    createWorkout({
      ...workout,
      duration: calculateEstimatedDuration(workout.sets)
    });
  }

  function exportWorkouts() {
    exportAsJsonFile(workouts, 'workouts.json');
  }

  function deleteWorkoutCallBack() {
    deleteWorkout(workout.name);
    setWorkout({ name: '', emphasis: '', sets: [] });
  }

  function removeSet(index) {
    const newSets = [...workout.sets];
    newSets.splice(index, 1);
    setWorkout({ ...workout, sets: newSets });
  }

  return (
    <section className={styles.page}>
      <PageHeader
        title="Workout Library"
        eyebrow="Workout Builder"
        buttons={[
          {
            text: 'New',
            onClick: () => setWorkout({ name: '', emphasis: '', sets: [] }),
          },
          {
            text: 'Save',
            isPrimary: true,
            onClick: saveWorkout,
          },
          {
            text: 'Export All',
            onClick: exportWorkouts,
          },
        ]}
      />

      <section className={styles.layout}>
        <ObjectDirectoryList
          objects={sortedWorkouts}
          selectedObjectName={workout.name}
          title="All Workouts"
          ariaLabel="Workouts"
          onSelect={(name) => setWorkout(workouts[name])}
        />

        <section className={styles.content}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Workout details</h2>
              <button type="button" className={styles.button} onClick={deleteWorkoutCallBack}>
                Delete
              </button>
            </div>

            <div className={styles.cardFieldGroup}>
              <label className={styles.cardField}>
                <span>Workout name</span>
                <input
                  type="text"
                  placeholder="Enter workout name"
                  value={workout.name}
                  onChange={(e) =>
                    setWorkout({ ...workout, name: e.target.value })
                  }
                />
              </label>

              <label className={styles.cardField}>
                <span>Workout emphasis</span>
                <input
                  type="text"
                  placeholder="Strength / Hypertrophy / Conditioning"
                  value={workout.emphasis}
                  onChange={(e) =>
                    setWorkout({ ...workout, emphasis: e.target.value })
                  }
                />
              </label>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Sets</h2>
              <button
                type="button"
                className={styles.button + " " + styles.buttonSecondary}
                onClick={() =>
                  setWorkout({
                    ...workout,
                    sets: [
                      ...workout.sets,
                      { num: 3, rest: 60, exercises: [] },
                    ],
                  })
                }
              >
                Add Set
              </button>
            </div>

            <div className={styles.setList}>
              {workout.sets.map((set, index) => (
                <article className={styles.setItem} key={index}>
                  <div className={styles.setItemHeader}>
                    <h3>Set {index + 1}</h3>
                    <button type="button" className={styles.button + " " + styles.buttonSecondary} onClick={() => removeSet(index)}>
                      Remove
                    </button>
                  </div>

                  <div className={styles.setItemBody}>
                    <div className={styles.cardFieldGroup}>
                      <label className={styles.cardField}>
                        <span>Set Repeats</span>
                        <input
                          type="text"
                          placeholder={set.num}
                          onChange={(e) => {
                            const newSets = [...workout.sets];
                            newSets[index].num = parseInt(e.target.value) || 3;
                            setWorkout({ ...workout, sets: newSets });
                          }}
                        />
                      </label>

                      <label className={styles.cardField}>
                        <span>Rest</span>
                        <input
                          type="text"
                          placeholder={set.rest}
                          onChange={(e) => {
                            const newSets = [...workout.sets];
                            newSets[index].rest = parseInt(e.target.value) || 60;
                            setWorkout({ ...workout, sets: newSets });
                          }}
                        />
                      </label>
                    </div>

                    <div className={styles.cardFieldGroup}>
                      <label className={styles.cardField}>
                        <span>Exercises</span>
                        {set.exercises.map((exercise, i) => (
                          <div className={styles.exerciseField} key={i}>
                            <span>Name:</span>
                            <select className={styles.exerciseSelect} value={exercise.name} onChange={(e) => {
                              const newSets = [...workout.sets];
                              newSets[index].exercises[i].name = e.target.value;
                              setWorkout({ ...workout, sets: newSets });
                            }}>
                              <option value="Select exercise" disabled>Select exercise</option>
                              <Options options={Object.values(sortedExercises)} />
                            </select>
                            <span>reps:</span>
                            <input type="text"
                              value={exercise.reps}
                              onChange={(e) => {
                                const newSets = [...workout.sets];
                                newSets[index].exercises[i].reps = parseInt(e.target.value) || 12;
                                setWorkout({ ...workout, sets: newSets });
                              }}
                            />
                            <button type="button" className={styles.button + " " + styles.buttonSecondary} onClick={() => {
                              const newSets = [...workout.sets];
                              newSets[index].exercises.splice(i, 1);
                              setWorkout({ ...workout, sets: newSets });
                            }}>
                              X
                            </button>
                          </div>
                        ))}
                        <select className={styles.exerciseSelect} value="Select exercise" onChange={(e) => {
                          const newSets = [...workout.sets];
                          newSets[index].exercises.push({ name: e.target.value, reps: 12 });
                          e.target.value = 'Select exercise';
                          setWorkout({ ...workout, sets: newSets });
                        }}>
                          <option value="Select exercise" disabled>Select exercise</option>
                          <Options options={Object.values(sortedExercises)} />
                        </select>
                      </label>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className={styles.summary}>
          <div className={styles.card}>
            <h2>Summary</h2>

            <div className={styles.summaryRow}>
              <span>Exercises</span>
              <strong>{workout.sets.reduce((acc, set) => acc + set.exercises.length, 0)}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Sets</span>
              <strong>{workout.sets.length}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Estimated duration</span>
              <strong>{calculateEstimatedDuration(workout.sets)} min</strong>
            </div>
          </div>
        </aside>
      </section>
    </section>
  );
}

export default WorkoutBuilderPage;