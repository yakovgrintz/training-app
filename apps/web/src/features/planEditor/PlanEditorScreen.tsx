'use client';

import { planEditorCopy } from './PlanEditor.copy';
import styles from './PlanEditorScreen.styles.module.css';
import { usePlanEditorScreen } from './usePlanEditorScreen';

export const PlanEditorScreen = () => {
  const s = usePlanEditorScreen();

  return (
    <section className={styles.root} aria-labelledby="plan-editor-title">
      <div className={styles.header}>
        <h2 id="plan-editor-title" className={styles.title}>
          {planEditorCopy.title}
        </h2>
        <p className={styles.subtitle}>{planEditorCopy.subtitle}</p>
        {!s.canEditPlan ? <p className={styles.notice}>{planEditorCopy.readOnlyNotice}</p> : <p className={styles.notice}>{planEditorCopy.permissionOk}</p>}
      </div>

      <div className={styles.layout}>
        <aside className={styles.panel}>
          <h3 className={styles.panelTitle}>{planEditorCopy.workouts}</h3>
          <div className={styles.list}>
            {s.draftWorkouts.map((workout) => (
              <button className={styles.button} key={workout.id} type="button" onClick={() => s.setSelectedWorkoutId(workout.id)}>
                {workout.nameHe}
              </button>
            ))}
          </div>
        </aside>

        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>{planEditorCopy.selectedWorkout}</h3>
          {s.selectedWorkout ? (
            <>
              <label className={styles.field}>
                {planEditorCopy.selectedWorkout}
                <input
                  className={styles.input}
                  disabled={!s.canEditPlan}
                  value={s.selectedWorkout.nameHe}
                  onChange={(event) => s.renameSelectedWorkout(event.target.value)}
                />
              </label>

              <ul className={styles.exerciseList}>
                {s.selectedWorkout.plannedExercises.map((exercise) => (
                  <li className={styles.exerciseItem} key={exercise.id}>
                    <strong>{exercise.nameHeSnapshot}</strong>
                    <div>{exercise.targetTextHe}</div>
                  </li>
                ))}
              </ul>

              <h3 className={styles.panelTitle}>{planEditorCopy.exerciseLibrary}</h3>
              <div className={styles.list}>
                {s.exerciseLibrary.slice(0, 4).map((exercise) => (
                  <button className={styles.secondaryButton} disabled={!s.canEditPlan} key={exercise.id} type="button" onClick={() => s.addExercise(exercise)}>
                    {exercise.nameHe}
                  </button>
                ))}
              </div>

              <h3 className={styles.panelTitle}>{planEditorCopy.cues}</h3>
              <button className={styles.secondaryButton} disabled={!s.canEditPlan} type="button" onClick={s.addRestCueToFirstExercise}>
                {planEditorCopy.addCue}
              </button>
              <ul className={styles.exerciseList}>
                {s.cuePreviews.map((cue) => (
                  <li className={styles.exerciseItem} key={cue.cueId}>
                    {planEditorCopy.previewCue}: {cue.labelHe}
                  </li>
                ))}
              </ul>

              <label className={styles.field}>
                {planEditorCopy.changeReason}
                <input className={styles.input} value={s.changeReasonHe} onChange={(event) => s.setChangeReasonHe(event.target.value)} />
              </label>
              <button className={styles.primaryButton} disabled={!s.saveCommand.canSave} type="button">
                {s.saveCommand.canSave ? planEditorCopy.save : planEditorCopy.savingDisabled}
              </button>
            </>
          ) : (
            <p>{planEditorCopy.emptySelection}</p>
          )}
        </div>
      </div>
    </section>
  );
};
