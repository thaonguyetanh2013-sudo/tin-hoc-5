import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  LESSON_1_CRITERIA_VERSION,
  LESSON_1_TASK1_ITEMS,
  LESSON_1_TASK2_CORRECT_STEPS,
  LESSON_1_TASK2_INITIAL_ORDER,
  LESSON_1_TASK3_AI_DRAFT_CLAIMS,
  LESSON_1_TASK3_RESPONSIBILITY_STATEMENTS,
  LESSON_1_TASK3_VERIFY_ACTIONS,
  LESSON_1_TASKS,
  Lesson1WorkspaceState,
} from '../data/lesson1';
import {
  PracticeAttemptRecord,
  TaskProgress,
  ValidationResult,
} from '../types/curriculum';
import {
  CheckPedagogicalFeedback,
  buildCheckPedagogicalFeedback,
} from '../utils/pedagogicalFeedback';
import { AttemptRecordPayload } from './LessonChallengeView';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMood } from './RobotMascot';

interface TaskRunSession {
  startedAt: string;
  turnStartedAt: string;
  correctActions: number;
  wrongActions: number;
  turnCorrectActions: number;
  turnWrongActions: number;
  turnHintsUsed: number;
  openedHintLevels: (1 | 2 | 3)[];
  activeHintLevel: 0 | 1 | 2 | 3;
  stepHintCount: number;
  lastCheckedAt: string | null;
  retryingAfterComplete?: boolean;
  retryElapsedSeconds?: number;
}

function createFreshSession(retryingAfterComplete = false): TaskRunSession {
  const now = new Date().toISOString();
  return {
    startedAt: now,
    turnStartedAt: now,
    correctActions: 0,
    wrongActions: 0,
    turnCorrectActions: 0,
    turnWrongActions: 0,
    turnHintsUsed: 0,
    openedHintLevels: [],
    activeHintLevel: 0,
    stepHintCount: 1,
    lastCheckedAt: null,
    retryingAfterComplete,
    retryElapsedSeconds: 0,
  };
}

interface Lesson1PracticeViewProps {
  workspace: Lesson1WorkspaceState;
  taskProgress: Record<string, TaskProgress>;
  sessionRecords?: PracticeAttemptRecord[];
  onUpdateWorkspace: (
    updater: (prev: Lesson1WorkspaceState) => Lesson1WorkspaceState
  ) => void;
  onUpdateTaskProgress: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onRecordAttempt?: (payload: AttemptRecordPayload) => void;
  onGoToSelfAssessment: () => void;
  onOpenProgress?: () => void;
  sessionRunCount?: number;
  initialTaskId?: string;
}

export const Lesson1PracticeView: React.FC<Lesson1PracticeViewProps> = ({
  workspace,
  taskProgress,
  sessionRecords = [],
  onUpdateWorkspace,
  onUpdateTaskProgress,
  onRecordAttempt,
  onGoToSelfAssessment,
  onOpenProgress,
  sessionRunCount,
  initialTaskId = 'task-1',
}) => {
  const [activeTaskId, setActiveTaskId] = useState<string>(initialTaskId);
  const [validationResult, setValidationResult] =
    useState<ValidationResult | null>(null);
  const [pedagogicalFeedback, setPedagogicalFeedback] =
    useState<CheckPedagogicalFeedback | null>(null);
  const [lastRecordedMeta, setLastRecordedMeta] = useState<{
    attemptNumber: number;
    durationSeconds: number;
    hintsUsed: number;
    turnCorrectActions?: number;
    turnErrors?: number;
    completionStatus: 'Hoàn thành' | 'Chưa hoàn thành';
    resultText: string;
  } | null>(null);
  const [sessionsByTask, setSessionsByTask] = useState<
    Record<string, TaskRunSession>
  >(() => ({
    'task-1': createFreshSession(),
    'task-2': createFreshSession(),
    'task-3': createFreshSession(),
  }));

  useEffect(() => {
    setActiveTaskId(initialTaskId);
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
  }, [initialTaskId]);

  const activeTask = useMemo(
    () =>
      LESSON_1_TASKS.find((t) => t.id === activeTaskId) || LESSON_1_TASKS[0],
    [activeTaskId]
  );

  const currentProgress = taskProgress[activeTask.id];
  const currentSession =
    sessionsByTask[activeTask.id] || createFreshSession();

  // Bộ đếm thời gian từng giây giống Bài 4
  useEffect(() => {
    if (!currentProgress) return;
    const isRetryingCompleted =
      currentProgress.completed && Boolean(currentSession.retryingAfterComplete);
    if (currentProgress.completed && !isRetryingCompleted) return;

    const timer = window.setInterval(() => {
      if (isRetryingCompleted) {
        setSessionsByTask((prev) => {
          const cur = prev[activeTask.id] || createFreshSession(true);
          return {
            ...prev,
            [activeTask.id]: {
              ...cur,
              retryElapsedSeconds: (cur.retryElapsedSeconds || 0) + 1,
            },
          };
        });
      } else {
        onUpdateTaskProgress(activeTask.id, (prev) => {
          if (prev.completed) return prev;
          return {
            ...prev,
            elapsedSeconds: prev.elapsedSeconds + 1,
          };
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    activeTask.id,
    currentProgress,
    currentProgress?.completed,
    currentSession.retryingAfterComplete,
    onUpdateTaskProgress,
  ]);

  function updateSession(
    taskId: string,
    updater: (prev: TaskRunSession) => TaskRunSession
  ) {
    setSessionsByTask((prev) => ({
      ...prev,
      [taskId]: updater(prev[taskId] || createFreshSession()),
    }));
  }

  function handleSelectTask(taskId: string) {
    setActiveTaskId(taskId);
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
    setSessionsByTask((prev) =>
      prev[taskId] ? prev : { ...prev, [taskId]: createFreshSession() }
    );
  }

  function applyWorkspaceChange(
    computeNext: (prev: Lesson1WorkspaceState) => Lesson1WorkspaceState,
    explicitIsCorrect?: boolean
  ) {
    const prevEval = activeTask.validate(workspace);
    const nextWorkspace = computeNext(workspace);
    const nextEval = activeTask.validate(nextWorkspace);
    const prevPassed = prevEval.steps.filter((s) => s.done).length;
    const nextPassed = nextEval.steps.filter((s) => s.done).length;

    const isPositiveAction =
      typeof explicitIsCorrect === 'boolean'
        ? explicitIsCorrect
        : nextPassed >= prevPassed;

    onUpdateWorkspace(() => nextWorkspace);

    updateSession(activeTask.id, (prev) => ({
      ...prev,
      correctActions: isPositiveAction
        ? prev.correctActions + 1
        : prev.correctActions,
      wrongActions: isPositiveAction ? prev.wrongActions : prev.wrongActions + 1,
      turnCorrectActions: isPositiveAction
        ? prev.turnCorrectActions + 1
        : prev.turnCorrectActions,
      turnWrongActions: isPositiveAction
        ? prev.turnWrongActions
        : prev.turnWrongActions + 1,
    }));

    onUpdateTaskProgress(activeTask.id, (prev) => ({
      ...prev,
      correctActions: (prev.correctActions || 0) + (isPositiveAction ? 1 : 0),
      wrongActions: (prev.wrongActions || 0) + (isPositiveAction ? 0 : 1),
    }));
  }

  function handleSelectHintLevel(level: 1 | 2 | 3) {
    const alreadyOpened = currentSession.openedHintLevels.includes(level);
    updateSession(activeTask.id, (prev) => ({
      ...prev,
      activeHintLevel: level,
      openedHintLevels: prev.openedHintLevels.includes(level)
        ? prev.openedHintLevels
        : [...prev.openedHintLevels, level],
      turnHintsUsed: alreadyOpened ? prev.turnHintsUsed : prev.turnHintsUsed + 1,
      stepHintCount:
        level === 3 ? Math.max(1, prev.stepHintCount) : prev.stepHintCount,
    }));

    if (!alreadyOpened) {
      onUpdateTaskProgress(activeTask.id, (prev) => ({
        ...prev,
        hintsUsed: prev.hintsUsed + 1,
      }));
    }
  }

  function handleRevealMoreStepHints() {
    const liveEval = activeTask.validate(workspace);
    const maxSteps = liveEval.steps.length;
    if (currentSession.stepHintCount >= maxSteps) return;

    updateSession(activeTask.id, (prev) => ({
      ...prev,
      activeHintLevel: 3,
      openedHintLevels: prev.openedHintLevels.includes(3)
        ? prev.openedHintLevels
        : [...prev.openedHintLevels, 3],
      turnHintsUsed: prev.turnHintsUsed + 1,
      stepHintCount: Math.min(maxSteps, prev.stepHintCount + 1),
    }));

    onUpdateTaskProgress(activeTask.id, (prev) => ({
      ...prev,
      hintsUsed: prev.hintsUsed + 1,
    }));
  }

  function handleCheckResult() {
    const result = activeTask.validate(workspace);
    setValidationResult(result);

    const endedAt = new Date().toISOString();
    const startMs = new Date(currentSession.startedAt).getTime();
    const turnStartMs = new Date(
      currentSession.turnStartedAt || currentSession.startedAt
    ).getTime();
    const endMs = new Date(endedAt).getTime();
    const wallElapsedSeconds =
      !Number.isNaN(startMs) && !Number.isNaN(endMs)
        ? Math.max(0, Math.round((endMs - startMs) / 1000))
        : 0;
    const turnDurationSeconds =
      !Number.isNaN(turnStartMs) && !Number.isNaN(endMs)
        ? Math.max(0, Math.round((endMs - turnStartMs) / 1000))
        : 0;

    const prevAttempts = currentProgress?.attempts || 0;
    const nextAttempts = prevAttempts + 1;

    const durationSnapshot =
      currentProgress?.completed && currentSession.retryingAfterComplete
        ? Math.max(
            currentSession.retryElapsedSeconds || 0,
            wallElapsedSeconds
          )
        : Math.max(currentProgress?.elapsedSeconds || 0, wallElapsedSeconds);

    const hintsSnapshot = currentProgress?.hintsUsed || 0;
    const turnHintsSnapshot = currentSession.turnHintsUsed;

    const addCheckError =
      !result.passed && currentSession.turnWrongActions === 0 ? 1 : 0;
    const turnCorrectActions = currentSession.turnCorrectActions;
    const turnErrors = currentSession.turnWrongActions + addCheckError;

    const maxHintLevelUsed = (
      currentSession.openedHintLevels.length > 0
        ? Math.max(...currentSession.openedHintLevels)
        : 0
    ) as 0 | 1 | 2 | 3;

    const passedSteps = result.steps.filter((s) => s.done).length;
    const totalSteps = result.steps.length;

    const previousTaskRecords = sessionRecords.filter(
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-1'
    );
    const feedback = buildCheckPedagogicalFeedback({
      validation: result,
      previousTaskRecords,
      currentTurnErrors: turnErrors,
    });
    setPedagogicalFeedback(feedback);

    updateSession(activeTask.id, (prev) => ({
      ...prev,
      wrongActions: prev.wrongActions + addCheckError,
      turnCorrectActions: 0,
      turnWrongActions: 0,
      turnHintsUsed: 0,
      turnStartedAt: endedAt,
      lastCheckedAt: endedAt,
    }));

    onUpdateTaskProgress(activeTask.id, (prev) => {
      const updatedAttempts = prev.attempts + 1;
      const nowLabel = new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      });

      if (result.passed) {
        const bestTime =
          prev.bestTimeSeconds === null
            ? durationSnapshot
            : Math.min(prev.bestTimeSeconds, durationSnapshot);
        return {
          ...prev,
          attempts: updatedAttempts,
          elapsedSeconds: prev.completed ? prev.elapsedSeconds : durationSnapshot,
          wrongActions: (prev.wrongActions || 0) + addCheckError,
          completed: true,
          bestTimeSeconds: bestTime,
          lastUpdatedAt: nowLabel,
          lastErrorSummary: null,
        };
      }

      const firstError =
        result.steps.find((s) => !s.done)?.errorFeedback || null;
      return {
        ...prev,
        attempts: updatedAttempts,
        elapsedSeconds: prev.completed ? prev.elapsedSeconds : durationSnapshot,
        wrongActions: (prev.wrongActions || 0) + addCheckError,
        lastUpdatedAt: nowLabel,
        lastErrorSummary: firstError,
      };
    });

    setLastRecordedMeta({
      attemptNumber: nextAttempts,
      durationSeconds: durationSnapshot,
      hintsUsed: hintsSnapshot,
      turnCorrectActions,
      turnErrors,
      completionStatus: result.passed ? 'Hoàn thành' : 'Chưa hoàn thành',
      resultText: `${passedSteps}/${totalSteps} bước đạt`,
    });

    if (onRecordAttempt) {
      onRecordAttempt({
        lessonId: 'bai-1',
        taskId: activeTask.id,
        criteriaVersion: LESSON_1_CRITERIA_VERSION,
        result,
        attemptCountAfterCheck: nextAttempts,
        durationSeconds: durationSnapshot,
        turnDurationSeconds,
        hintsUsed: hintsSnapshot,
        turnHintsUsed: turnHintsSnapshot,
        startedAt: currentSession.turnStartedAt || currentSession.startedAt,
        endedAt,
        correctActions: turnCorrectActions,
        wrongActions: turnErrors,
        turnCorrectActions,
        turnErrors,
        maxHintLevelUsed,
      });
    }
  }

  function handleResetTask() {
    onUpdateWorkspace((prev) => {
      if (activeTask.id === 'task-1') {
        return { ...prev, task1Answers: {} };
      }
      if (activeTask.id === 'task-2') {
        return { ...prev, task2Order: [...LESSON_1_TASK2_INITIAL_ORDER] };
      }
      return {
        ...prev,
        task3FlaggedClaims: [],
        task3VerifyActions: [],
        task3ResponsibilityId: '',
      };
    });
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
    updateSession(activeTask.id, () =>
      createFreshSession(Boolean(currentProgress?.completed))
    );
  }

  function moveTask2Step(index: number, direction: -1 | 1) {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= workspace.task2Order.length) return;
    applyWorkspaceChange((prev) => {
      const next = [...prev.task2Order];
      const temp = next[index];
      next[index] = next[targetIdx];
      next[targetIdx] = temp;
      return { ...prev, task2Order: next };
    });
  }

  const activeHintSteps = useMemo(() => {
    if (currentSession.activeHintLevel !== 3) return [];
    const liveEval = activeTask.validate(workspace);
    const ordered = [
      ...liveEval.steps.filter((s) => !s.done),
      ...liveEval.steps.filter((s) => s.done),
    ];
    return ordered
      .slice(0, currentSession.stepHintCount)
      .map((s) => s.hintStep);
  }, [
    activeTask,
    workspace,
    currentSession.activeHintLevel,
    currentSession.stepHintCount,
  ]);

  const totalStepsInTask = useMemo(
    () => activeTask.validate(workspace).steps.length,
    [activeTask, workspace]
  );

  const robotMood: RobotMood = validationResult?.passed
    ? 'celebrate'
    : validationResult && !validationResult.passed
    ? 'thinking'
    : currentSession.activeHintLevel > 0
    ? 'guide'
    : 'happy';

  const currentTaskIndex = LESSON_1_TASKS.findIndex(
    (t) => t.id === activeTask.id
  );
  const nextTask =
    currentTaskIndex >= 0 && currentTaskIndex < LESSON_1_TASKS.length - 1
      ? LESSON_1_TASKS[currentTaskIndex + 1]
      : null;

  const nextActionSlot = validationResult?.passed ? (
    nextTask ? (
      <button
        type="button"
        onClick={() => handleSelectTask(nextTask.id)}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        <span>Chuyển sang {nextTask.title.split(':')[0]}</span>
        <ArrowRight size={16} />
      </button>
    ) : (
      <button
        type="button"
        onClick={onGoToSelfAssessment}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 transition-colors cursor-pointer"
      >
        <Sparkles size={16} />
        <span>Sang Bước 4: Tự đánh giá & 5 câu hỏi</span>
      </button>
    )
  ) : null;

  const displayedElapsedSeconds =
    currentProgress?.completed && currentSession.retryingAfterComplete
      ? currentSession.retryElapsedSeconds || 0
      : currentProgress?.elapsedSeconds || 0;

  return (
    <div className="space-y-5">
      {/* Thanh chọn 3 nhiệm vụ Bài 1 */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
        role="tablist"
        aria-label="Chọn nhiệm vụ thực hành Bài 1"
      >
        {LESSON_1_TASKS.map((task) => {
          const progress = taskProgress[task.id];
          const isActive = task.id === activeTask.id;
          const isDone = Boolean(progress?.completed);

          return (
            <button
              key={task.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTask(task.id)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer min-h-[78px] ${
                isActive
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className={isActive ? 'text-amber-300' : 'text-violet-700'}>
                  {task.difficultyLabel}
                </span>
                <span
                  className={`inline-flex items-center gap-1 ${
                    isActive
                      ? 'text-white'
                      : isDone
                      ? 'text-emerald-700'
                      : 'text-slate-500'
                  }`}
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 size={14} />
                      <span>Đã hoàn thành</span>
                    </>
                  ) : (
                    <span>Chưa hoàn thành</span>
                  )}
                </span>
              </div>
              <div className="text-base font-bold mt-1 leading-snug">
                {task.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Khu vực thực hành dùng chung mẫu PracticeTaskTemplate */}
      <PracticeTaskTemplate
        taskTitle={activeTask.title}
        difficultyLabel={activeTask.difficultyLabel}
        isCompleted={Boolean(currentProgress?.completed)}
        goalSummary={activeTask.story}
        objectives={activeTask.objectives}
        guideText={activeTask.guideText}
        startedAtLabel={currentSession.turnStartedAt || currentSession.startedAt}
        elapsedSeconds={displayedElapsedSeconds}
        attemptsCount={currentProgress?.attempts || 0}
        hintsUsedCount={currentProgress?.hintsUsed || 0}
        correctActionsCount={currentSession.turnCorrectActions}
        wrongActionsCount={currentSession.turnWrongActions}
        onReset={handleResetTask}
        onCheckResult={handleCheckResult}
        validationResult={validationResult}
        pedagogicalFeedback={pedagogicalFeedback}
        lastRecordedMeta={lastRecordedMeta}
        onViewResults={onOpenProgress}
        sessionRunsCount={sessionRunCount}
        nextActionSlot={nextActionSlot}
        hintLevels={activeTask.hintLevels}
        activeHintLevel={currentSession.activeHintLevel}
        openedHintLevels={currentSession.openedHintLevels}
        onSelectHintLevel={handleSelectHintLevel}
        level3Steps={activeHintSteps}
        level3TotalSteps={totalStepsInTask}
        onRevealMoreLevel3Steps={handleRevealMoreStepHints}
        robotMood={robotMood}
      >
        {/* Nhiệm vụ 1: Chọn công cụ phù hợp cho 4 công việc */}
        {activeTask.id === 'task-1' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="text-sm font-bold text-slate-900">
              Chọn 1 công cụ/phần mềm phù hợp cho từng công việc của bạn An:
            </div>
            <div className="space-y-4">
              {LESSON_1_TASK1_ITEMS.map((item) => {
                const chosen = workspace.task1Answers[item.id];
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
                  >
                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      {item.scenario}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {item.options.map((opt) => {
                        const isPicked = chosen === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              applyWorkspaceChange(
                                (prev) => ({
                                  ...prev,
                                  task1Answers: {
                                    ...prev.task1Answers,
                                    [item.id]: opt,
                                  },
                                }),
                                opt === item.correctOption
                              )
                            }
                            className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer min-h-[48px] ${
                              isPicked
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'bg-white border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Nhiệm vụ 2: Sắp xếp thứ tự 5 bước sử dụng máy tính */}
        {activeTask.id === 'task-2' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-slate-900">
                Sắp xếp 5 bước dưới đây theo thứ tự từ trên xuống dưới (Vị trí 1 → Vị trí 5):
              </div>
              <span className="text-xs font-semibold text-blue-700">
                Bấm mũi tên Lên / Xuống để đổi vị trí
              </span>
            </div>

            <div className="space-y-2.5">
              {workspace.task2Order.map((stepId, idx) => {
                const stepObj = LESSON_1_TASK2_CORRECT_STEPS.find(
                  (s) => s.id === stepId
                );
                if (!stepObj) return null;
                const isFirst = idx === 0;
                const isLast = idx === workspace.task2Order.length - 1;
                return (
                  <div
                    key={stepObj.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70"
                  >
                    <div className="flex items-start gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 text-xs font-extrabold shrink-0 tabular-nums">
                        Vị trí {idx + 1}
                      </span>
                      <div>
                        <div className="text-sm sm:text-base font-bold text-slate-900">
                          {stepObj.label}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {stepObj.shortExplain}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isFirst}
                        onClick={() => moveTask2Step(idx, -1)}
                        aria-label={`Đưa lên vị trí ${idx}`}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[40px]"
                      >
                        <ArrowUp size={15} />
                        <span>Lên</span>
                      </button>
                      <button
                        type="button"
                        disabled={isLast}
                        onClick={() => moveTask2Step(idx, 1)}
                        aria-label={`Đưa xuống vị trí ${idx + 2}`}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[40px]"
                      >
                        <ArrowDown size={15} />
                        <span>Xuống</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Nhiệm vụ 3: Kiểm chứng kết quả do AI tạo ra & Chịu trách nhiệm cuối cùng (5.A1.MR1) */}
        {activeTask.id === 'task-3' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            {/* Phần 1: Đọc đoạn văn AI tạo và đánh dấu 2 câu sai */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <ShieldCheck size={18} className="text-violet-700" />
                <span>
                  Phần 1: Bấm chọn đúng 2 câu có nội dung SAI trong đoạn văn AI vừa tạo
                </span>
              </div>
              <div className="space-y-2">
                {LESSON_1_TASK3_AI_DRAFT_CLAIMS.map((claim) => {
                  const flagged = workspace.task3FlaggedClaims.includes(
                    claim.id
                  );
                  return (
                    <button
                      key={claim.id}
                      type="button"
                      onClick={() => {
                        const willFlag = !flagged;
                        const isGoodMove = willFlag
                          ? claim.isSuspiciousError
                          : !claim.isSuspiciousError;
                        applyWorkspaceChange(
                          (prev) => ({
                            ...prev,
                            task3FlaggedClaims: flagged
                              ? prev.task3FlaggedClaims.filter(
                                  (id) => id !== claim.id
                                )
                              : [...prev.task3FlaggedClaims, claim.id],
                          }),
                          isGoodMove
                        );
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        flagged
                          ? 'bg-amber-50 border-amber-500 text-amber-950 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span className="leading-relaxed">{claim.text}</span>
                      <span
                        className={`text-xs font-bold shrink-0 px-2.5 py-1 rounded-lg ${
                          flagged
                            ? 'bg-amber-400 text-slate-900'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {flagged ? 'Đã đánh dấu ý sai' : 'Đánh dấu nếu sai'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phần 2: Chọn cách kiểm chứng đáng tin cậy */}
            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <div className="text-sm font-extrabold text-slate-900">
                Phần 2: Em chọn những việc cần làm để kiểm chứng kết quả của AI (chọn 2 việc đúng)
              </div>
              <div className="space-y-2">
                {LESSON_1_TASK3_VERIFY_ACTIONS.map((act) => {
                  const checked = workspace.task3VerifyActions.includes(act.id);
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => {
                        const willCheck = !checked;
                        const isGoodMove = willCheck
                          ? act.isRequired
                          : !act.isRequired;
                        applyWorkspaceChange(
                          (prev) => ({
                            ...prev,
                            task3VerifyActions: checked
                              ? prev.task3VerifyActions.filter(
                                  (id) => id !== act.id
                                )
                              : [...prev.task3VerifyActions, act.id],
                          }),
                          isGoodMove
                        );
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-3 ${
                        checked
                          ? 'bg-blue-50 border-blue-500 text-blue-950 font-semibold'
                          : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        readOnly
                        className="w-4 h-4 accent-blue-600 shrink-0 pointer-events-none"
                      />
                      <span>{act.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phần 3: Xác nhận người chịu trách nhiệm cuối cùng */}
            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <div className="text-sm font-extrabold text-slate-900">
                Phần 3: Chọn khẳng định đúng theo chuẩn AI 5.A1.MR1
              </div>
              <div className="space-y-2">
                {LESSON_1_TASK3_RESPONSIBILITY_STATEMENTS.map((stmt) => {
                  const selected = workspace.task3ResponsibilityId === stmt.id;
                  return (
                    <button
                      key={stmt.id}
                      type="button"
                      onClick={() =>
                        applyWorkspaceChange(
                          (prev) => ({
                            ...prev,
                            task3ResponsibilityId: stmt.id,
                          }),
                          stmt.isCorrect
                        )
                      }
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-3 ${
                        selected
                          ? 'bg-violet-600 border-violet-600 text-white font-semibold'
                          : 'bg-white border-slate-200 text-slate-800 hover:bg-violet-50'
                      }`}
                    >
                      <input
                        type="radio"
                        checked={selected}
                        readOnly
                        className="w-4 h-4 accent-violet-600 shrink-0 pointer-events-none"
                      />
                      <span>{stmt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </PracticeTaskTemplate>
    </div>
  );
};
