import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { LESSON_4, LESSON_4_CRITERIA_VERSION } from '../data/lesson4';
import {
  FSNode,
  PracticeAttemptRecord,
  TaskProgress,
  ValidationResult,
} from '../types/curriculum';
import {
  CheckPedagogicalFeedback,
  buildCheckPedagogicalFeedback,
} from '../utils/pedagogicalFeedback';
import { FileTreeSimulator, SimulatorActionEvent } from './FileTreeSimulator';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMood } from './RobotMascot';

export interface AttemptRecordPayload {
  lessonId?: string;
  taskId: string;
  criteriaVersion: string;
  result: ValidationResult;
  attemptCountAfterCheck: number;
  durationSeconds: number;
  turnDurationSeconds: number;
  hintsUsed: number;
  turnHintsUsed: number;
  startedAt: string;
  endedAt: string;
  correctActions: number;
  wrongActions: number;
  turnCorrectActions: number;
  turnErrors: number;
  maxHintLevelUsed: 0 | 1 | 2 | 3;
}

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

interface LessonChallengeViewProps {
  taskTrees: Record<string, FSNode[]>;
  taskProgress: Record<string, TaskProgress>;
  sessionRecords?: PracticeAttemptRecord[];
  onUpdateTaskTree: (taskId: string, nextNodes: FSNode[]) => void;
  onUpdateTaskProgress: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onRecordAttempt?: (payload: AttemptRecordPayload) => void;
  onGoToSelfAssessment: () => void;
  onOpenProgress?: () => void;
  sessionRunCount?: number;
  initialTaskId?: string;
  hideTopBanner?: boolean;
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

export const LessonChallengeView: React.FC<LessonChallengeViewProps> = ({
  taskTrees,
  taskProgress,
  sessionRecords = [],
  onUpdateTaskTree,
  onUpdateTaskProgress,
  onRecordAttempt,
  onGoToSelfAssessment,
  onOpenProgress,
  sessionRunCount,
  initialTaskId = 'task-1',
  hideTopBanner = false,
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
      LESSON_4.tasks.find((t) => t.id === activeTaskId) || LESSON_4.tasks[0],
    [activeTaskId]
  );

  const currentNodes =
    taskTrees[activeTask.id] || activeTask.initialNodes;
  const currentProgress = taskProgress[activeTask.id];
  const currentSession =
    sessionsByTask[activeTask.id] || createFreshSession();

  // Bộ đếm thời gian từng giây khi nhiệm vụ chưa hoàn thành hoặc đang làm lại sau khi đã hoàn thành
  useEffect(() => {
    if (!currentProgress) {
      return;
    }
    const isRetryingCompleted =
      currentProgress.completed && Boolean(currentSession.retryingAfterComplete);
    if (currentProgress.completed && !isRetryingCompleted) {
      return;
    }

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

  function handleSimulatorNodesChange(nextNodes: FSNode[]) {
    const prevEval = activeTask.validate(currentNodes);
    const nextEval = activeTask.validate(nextNodes);
    const prevPassed = prevEval.steps.filter((s) => s.done).length;
    const nextPassed = nextEval.steps.filter((s) => s.done).length;

    const isRegression = nextPassed < prevPassed;

    onUpdateTaskTree(activeTask.id, nextNodes);

    updateSession(activeTask.id, (prev) => ({
      ...prev,
      correctActions: isRegression
        ? prev.correctActions
        : prev.correctActions + 1,
      wrongActions: isRegression ? prev.wrongActions + 1 : prev.wrongActions,
      turnCorrectActions: isRegression
        ? prev.turnCorrectActions
        : prev.turnCorrectActions + 1,
      turnWrongActions: isRegression
        ? prev.turnWrongActions + 1
        : prev.turnWrongActions,
    }));

    onUpdateTaskProgress(activeTask.id, (prev) => ({
      ...prev,
      correctActions:
        (prev.correctActions || 0) + (isRegression ? 0 : 1),
      wrongActions: (prev.wrongActions || 0) + (isRegression ? 1 : 0),
    }));
  }

  function handleSimulatorActionEvent(event: SimulatorActionEvent) {
    if (!event.valid) {
      updateSession(activeTask.id, (prev) => ({
        ...prev,
        wrongActions: prev.wrongActions + 1,
        turnWrongActions: prev.turnWrongActions + 1,
      }));
      onUpdateTaskProgress(activeTask.id, (prev) => ({
        ...prev,
        wrongActions: (prev.wrongActions || 0) + 1,
      }));
      return;
    }

    if (event.kind === 'search-jump') {
      updateSession(activeTask.id, (prev) => ({
        ...prev,
        correctActions: prev.correctActions + 1,
        turnCorrectActions: prev.turnCorrectActions + 1,
      }));
      onUpdateTaskProgress(activeTask.id, (prev) => ({
        ...prev,
        correctActions: (prev.correctActions || 0) + 1,
      }));
    }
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
    const liveEval = activeTask.validate(currentNodes);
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
    const result = activeTask.validate(currentNodes);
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

    // Lỗi phát sinh trong lượt hiện tại (tách riêng, không cộng trùng sang lượt sau)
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-4'
    );
    const feedback = buildCheckPedagogicalFeedback({
      validation: result,
      previousTaskRecords,
      currentTurnErrors: turnErrors,
    });
    setPedagogicalFeedback(feedback);

    // Reset bộ đếm phát sinh ở lượt sau khi kiểm tra để lượt kế tiếp không bị cộng dồn lỗi/thao tác cũ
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
        lessonId: 'bai-4',
        taskId: activeTask.id,
        criteriaVersion: LESSON_4_CRITERIA_VERSION,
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
    onUpdateTaskTree(
      activeTask.id,
      activeTask.initialNodes.map((n) => ({ ...n }))
    );
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
    updateSession(activeTask.id, () =>
      createFreshSession(Boolean(currentProgress?.completed))
    );
  }

  const activeHintSteps = useMemo(() => {
    if (currentSession.activeHintLevel !== 3) return [];
    const liveEval = activeTask.validate(currentNodes);
    const ordered = [
      ...liveEval.steps.filter((s) => !s.done),
      ...liveEval.steps.filter((s) => s.done),
    ];
    return ordered
      .slice(0, currentSession.stepHintCount)
      .map((s) => s.hintStep);
  }, [
    activeTask,
    currentNodes,
    currentSession.activeHintLevel,
    currentSession.stepHintCount,
  ]);

  const totalStepsInTask = useMemo(
    () => activeTask.validate(currentNodes).steps.length,
    [activeTask, currentNodes]
  );

  const robotMood: RobotMood = validationResult?.passed
    ? 'celebrate'
    : validationResult && !validationResult.passed
    ? 'thinking'
    : currentSession.activeHintLevel > 0
    ? 'guide'
    : 'happy';

  const currentTaskIndex = LESSON_4.tasks.findIndex(
    (t) => t.id === activeTask.id
  );
  const nextTask =
    currentTaskIndex >= 0 && currentTaskIndex < LESSON_4.tasks.length - 1
      ? LESSON_4.tasks[currentTaskIndex + 1]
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
        <span>Sang Bước 4: Tự đánh giá</span>
      </button>
    )
  ) : null;

  const displayedElapsedSeconds =
    currentProgress?.completed && currentSession.retryingAfterComplete
      ? currentSession.retryElapsedSeconds || 0
      : currentProgress?.elapsedSeconds || 0;

  return (
    <div className="space-y-5">
      {!hideTopBanner && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              {LESSON_4.numberLabel} · {LESSON_4.textbook}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5">
              {LESSON_4.title} — Thử thách kỹ năng
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Hoàn thành cả 3 nhiệm vụ tăng dần độ khó bằng các thao tác tạo thư mục, tạo tệp giả lập, kéo thả, đổi tên và tìm tệp.
            </p>
          </div>
        </div>
      )}

      {/* Thanh chọn 3 nhiệm vụ */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
        role="tablist"
        aria-label="Chọn nhiệm vụ thực hành"
      >
        {LESSON_4.tasks.map((task) => {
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

      {/* Dùng mẫu giao diện nhiệm vụ thực hành dùng chung */}
      <PracticeTaskTemplate
        taskTitle={activeTask.title}
        difficultyLabel={activeTask.difficultyLabel}
        isCompleted={Boolean(currentProgress?.completed)}
        goalSummary={activeTask.story}
        objectives={activeTask.objectives}
        guideText="Thực hiện lần lượt các bước trên cây thư mục bên trái, sau đó bấm nút Kiểm tra kết quả."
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
        <FileTreeSimulator
          key={activeTask.id}
          nodes={currentNodes}
          initialFolderId={activeTask.initialSelectedFolderId}
          onChangeNodes={handleSimulatorNodesChange}
          onActionEvent={handleSimulatorActionEvent}
        />
      </PracticeTaskTemplate>
    </div>
  );
};
