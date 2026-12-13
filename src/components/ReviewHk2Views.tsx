import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  LessonPpctMeta,
  PracticeAttemptRecord,
  TaskProgress,
  ValidationResult,
} from '../types/curriculum';
import {
  HK2_TASK1_ALLOWED_BLOCKS,
  HK2_TASK1_STAGE,
  HK2_TASK2_ALLOWED_BLOCKS,
  HK2_TASK2_STAGE,
  HK2_TASK3_ALLOWED_BLOCKS,
  HK2_TASK3_STAGE,
  REVIEW_HK2_CRITERIA_VERSION,
  REVIEW_HK2_MINDMAP_BRANCHES,
  REVIEW_HK2_QUESTION_BANK,
  REVIEW_HK2_TASKS,
  ReviewHk2WorkspaceState,
  createInitialHk2Task1Blocks,
  createInitialHk2Task2Blocks,
  createInitialHk2Task3Blocks,
} from '../data/reviewHk2';
import { AttemptRecordPayload } from './LessonChallengeView';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import {
  ReviewQuizAttemptSummary,
  ReviewQuizEngine,
} from './ReviewQuizEngine';
import { MiniScratchStudio } from './MiniScratchStudio';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { RobotMascot, RobotMood } from './RobotMascot';
import {
  CheckPedagogicalFeedback,
  buildCheckPedagogicalFeedback,
} from '../utils/pedagogicalFeedback';
import { formatDateTimeVN } from '../utils/storage';

// =====================================================================
// BƯỚC 1: KHÁM PHÁ – SƠ ĐỒ TƯ DUY LẬP TRÌNH HỌC KỲ II (BÀI 10 – BÀI 16)
// =====================================================================
export const ReviewHk2ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
  onOpenLesson?: (lessonId: string) => void;
}> = ({ lessonLabel, meta, onGoToPractice, onOpenLesson }) => {
  const [activeBranchId, setActiveBranchId] = useState<string>(
    REVIEW_HK2_MINDMAP_BRANCHES[0].id
  );
  const [visitedBranchIds, setVisitedBranchIds] = useState<string[]>([
    REVIEW_HK2_MINDMAP_BRANCHES[0].id,
  ]);

  const activeBranch =
    REVIEW_HK2_MINDMAP_BRANCHES.find((b) => b.id === activeBranchId) ||
    REVIEW_HK2_MINDMAP_BRANCHES[0];

  function handleSelectBranch(branchId: string) {
    setActiveBranchId(branchId);
    setVisitedBranchIds((prev) =>
      prev.includes(branchId) ? prev : [...prev, branchId]
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-violet-50 via-indigo-50 to-sky-50 border border-violet-200 rounded-3xl p-5 flex flex-col md:flex-row items-center gap-5">
        <RobotMascot mood="happy" size="md" />
        <div className="flex-1 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            Hệ thống hóa kiến thức Học kỳ II (Bài 10 – Bài 16)
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Sơ đồ tư duy 6 mạch lập trình trực quan Scratch
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Robot Bít Bốp gợi ý:</strong> Nhấn vào từng nhánh (Tuần tự, Lặp, Rẽ nhánh, Biến, Biểu thức, Kịch bản → Chương trình) để xem ví dụ khối lệnh mẫu và mở lại đúng bài học từ Bài 10 đến Bài 16 khi cần ôn sâu hơn.
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-5">
        <div className="flex flex-col items-center">
          <div className="px-5 py-2.5 rounded-2xl bg-violet-700 text-white font-extrabold text-sm md:text-base shadow-sm text-center">
            ÔN TẬP HỌC KỲ II • LẬP TRÌNH SCRATCH (BÀI 10 – BÀI 16)
          </div>
          <div className="w-0.5 h-5 bg-violet-200" />
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {REVIEW_HK2_MINDMAP_BRANCHES.map((branch) => {
              const isSelected = branch.id === activeBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => handleSelectBranch(branch.id)}
                  className={`text-left p-3.5 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? 'border-violet-600 bg-violet-50/80 shadow-sm'
                      : 'border-slate-200 bg-slate-50/60 hover:border-violet-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border ${branch.badgeColor}`}
                    >
                      {branch.pillarCode}
                    </span>
                    {visitedBranchIds.includes(branch.id) && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                  </div>
                  <div className="font-extrabold text-sm text-slate-900">
                    {branch.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 md:p-5 space-y-4 ${activeBranch.accentBg}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-violet-700">
                {activeBranch.pillarCode}
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {activeBranch.title}
              </h3>
              <p className="text-sm text-slate-700 mt-0.5">
                {activeBranch.summary}
              </p>
            </div>
            <div className="text-xs font-bold text-slate-600 bg-white/90 border border-slate-200 px-3 py-1.5 rounded-xl">
              Đã xem {visitedBranchIds.length}/
              {REVIEW_HK2_MINDMAP_BRANCHES.length} nhánh
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Kiến thức cốt lõi cần nhớ
              </div>
              <ul className="space-y-2 text-xs md:text-sm text-slate-700">
                {activeBranch.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Mẹo lập trình:</strong> {activeBranch.rememberTip}
                </span>
              </div>
            </div>

            <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                  <Code2 className="w-4 h-4" />
                  Ví dụ luồng khối lệnh
                </div>
                <div className="space-y-1.5 font-mono text-xs leading-relaxed">
                  {activeBranch.blockExample.map((line, i) => (
                    <div
                      key={i}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-sky-100"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              {onOpenLesson && (
                <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-2">
                  {activeBranch.lessons.map((ls) => (
                    <button
                      key={ls.lessonId}
                      type="button"
                      onClick={() => onOpenLesson(ls.lessonId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-extrabold transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Mở lại {ls.lessonCode}
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onGoToPractice}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-sm shadow-sm transition-colors"
        >
          Sang Bước 2: Luyện tập 15 câu hỏi lập trình
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// =====================================================================
// BƯỚC 2: LUYỆN TẬP TỔNG HỢP HK II (NGÂN HÀNG 30 CÂU, MỖI LƯỢT 15 CÂU)
// =====================================================================
export const ReviewHk2GamesView: React.FC<{
  onGoToTasks: () => void;
  onOpenLesson?: (lessonId: string) => void;
  onSummaryChange?: (summary: ReviewQuizAttemptSummary) => void;
}> = ({ onGoToTasks, onOpenLesson, onSummaryChange }) => {
  return (
    <ReviewQuizEngine
      title="Luyện tập tổng hợp Học kỳ II (Bài 10 – Bài 16)"
      subtitle="Mỗi lượt gồm 15 câu hỏi được chọn cân đối từ ngân hàng 30 câu (Dự đoán kết quả chương trình, Sắp xếp khối lệnh, Ghép nối, Đúng/Sai, Tìm & sửa lỗi)."
      questionBank={REVIEW_HK2_QUESTION_BANK}
      roundSize={15}
      onGoToTasks={onGoToTasks}
      onOpenLesson={onOpenLesson}
      onSummaryChange={onSummaryChange}
    />
  );
};

// =====================================================================
// BƯỚC 3: THỰC HÀNH TỔNG HỢP HỌC KỲ II (3 NHIỆM VỤ SCRATCH)
// =====================================================================
interface TaskSessionState {
  startedAt: string;
  turnStartedAt: string;
  lastCheckedAt: string | null;
  activeHintLevel: 0 | 1 | 2 | 3;
  openedHintLevels: (1 | 2 | 3)[];
  stepHintCount: number;
  correctActions: number;
  wrongActions: number;
  turnCorrectActions: number;
  turnWrongActions: number;
  turnHintsUsed: number;
  retryingAfterComplete: boolean;
  retryElapsedSeconds: number;
}

function createTaskSession(): TaskSessionState {
  const now = new Date().toISOString();
  return {
    startedAt: now,
    turnStartedAt: now,
    lastCheckedAt: null,
    activeHintLevel: 0,
    openedHintLevels: [],
    stepHintCount: 0,
    correctActions: 0,
    wrongActions: 0,
    turnCorrectActions: 0,
    turnWrongActions: 0,
    turnHintsUsed: 0,
    retryingAfterComplete: false,
    retryElapsedSeconds: 0,
  };
}

export const ReviewHk2PracticeView: React.FC<{
  workspace: ReviewHk2WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: ReviewHk2WorkspaceState) => ReviewHk2WorkspaceState
  ) => void;
  taskProgress: Record<string, TaskProgress>;
  onUpdateTaskProgress: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onRecordAttempt?: (payload: AttemptRecordPayload) => void;
  sessionRecords: PracticeAttemptRecord[];
  onViewResults: () => void;
  onGoToSelfCheck: () => void;
  initialTaskId?: string;
}> = ({
  workspace,
  onUpdateWorkspace,
  taskProgress,
  onUpdateTaskProgress,
  onRecordAttempt,
  sessionRecords,
  onViewResults,
  onGoToSelfCheck,
  initialTaskId,
}) => {
  const resolveValidTaskId = (
    raw?: string
  ): 'task-1' | 'task-2' | 'task-3' =>
    raw === 'task-2' || raw === 'task-3' ? raw : 'task-1';

  const [activeTaskId, setActiveTaskId] = useState<
    'task-1' | 'task-2' | 'task-3'
  >(() => resolveValidTaskId(initialTaskId));

  useEffect(() => {
    if (initialTaskId) {
      setActiveTaskId(resolveValidTaskId(initialTaskId));
    }
  }, [initialTaskId]);
  const [sessions, setSessions] = useState<Record<string, TaskSessionState>>(
    () => ({
      'task-1': createTaskSession(),
      'task-2': createTaskSession(),
      'task-3': createTaskSession(),
    })
  );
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

  const activeTask = useMemo(
    () =>
      REVIEW_HK2_TASKS.find((t) => t.id === activeTaskId) ||
      REVIEW_HK2_TASKS[0],
    [activeTaskId]
  );

  const currentProgress = taskProgress[activeTask.id];
  const currentSession = sessions[activeTask.id] || createTaskSession();

  function updateSession(
    taskId: string,
    updater: (prev: TaskSessionState) => TaskSessionState
  ) {
    setSessions((prev) => ({
      ...prev,
      [taskId]: updater(prev[taskId] || createTaskSession()),
    }));
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (currentProgress?.completed && !currentSession.retryingAfterComplete) {
        return;
      }
      if (currentProgress?.completed && currentSession.retryingAfterComplete) {
        updateSession(activeTask.id, (prev) => ({
          ...prev,
          retryElapsedSeconds: prev.retryElapsedSeconds + 1,
        }));
      } else {
        onUpdateTaskProgress(activeTask.id, (prev) => ({
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [
    activeTask.id,
    currentProgress?.completed,
    currentSession.retryingAfterComplete,
    onUpdateTaskProgress,
  ]);

  function recordInteraction(isPositive: boolean) {
    updateSession(activeTask.id, (prev) => ({
      ...prev,
      correctActions: isPositive ? prev.correctActions + 1 : prev.correctActions,
      wrongActions: isPositive ? prev.wrongActions : prev.wrongActions + 1,
      turnCorrectActions: isPositive
        ? prev.turnCorrectActions + 1
        : prev.turnCorrectActions,
      turnWrongActions: isPositive
        ? prev.turnWrongActions
        : prev.turnWrongActions + 1,
    }));
    onUpdateTaskProgress(activeTask.id, (prev) => ({
      ...prev,
      correctActions: (prev.correctActions || 0) + (isPositive ? 1 : 0),
      wrongActions: (prev.wrongActions || 0) + (isPositive ? 0 : 1),
    }));
  }

  function handleSelectTask(taskId: 'task-1' | 'task-2' | 'task-3') {
    setActiveTaskId(taskId);
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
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
    const maxSteps = activeTask.validate(workspace).steps.length;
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

    const nextAttempts = (currentProgress?.attempts || 0) + 1;
    const durationSnapshot =
      currentProgress?.completed && currentSession.retryingAfterComplete
        ? Math.max(currentSession.retryElapsedSeconds || 0, wallElapsedSeconds)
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'on-tap-hk2'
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
        lessonId: 'on-tap-hk2',
        taskId: activeTask.id,
        criteriaVersion: REVIEW_HK2_CRITERIA_VERSION,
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
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
    const now = new Date().toISOString();
    updateSession(activeTask.id, (prev) => ({
      ...prev,
      turnStartedAt: now,
      activeHintLevel: 0,
      turnCorrectActions: 0,
      turnWrongActions: 0,
      turnHintsUsed: 0,
      retryingAfterComplete: Boolean(currentProgress?.completed),
      retryElapsedSeconds: 0,
    }));

    onUpdateWorkspace((prev) => {
      if (activeTask.id === 'task-1') {
        return {
          ...prev,
          task1Blocks: createInitialHk2Task1Blocks(),
          task1Ran: false,
        };
      }
      if (activeTask.id === 'task-2') {
        return {
          ...prev,
          task2Blocks: createInitialHk2Task2Blocks(),
          task2Vars: ['Điểm1', 'Điểm2', 'Tổng điểm'],
          task2Ran: false,
        };
      }
      return {
        ...prev,
        task3Blocks: createInitialHk2Task3Blocks(),
        task3Vars: ['Điểm'],
        task3ProductTitle: 'NgayHoiTinHoc_OnTapHK2',
        task3Ran: false,
        task3Exported: false,
      };
    });
  }

  const liveSteps = useMemo(
    () => activeTask.validate(workspace).steps,
    [activeTask, workspace]
  );
  const level3Steps = liveSteps
    .slice(0, Math.max(1, currentSession.stepHintCount))
    .map((s) => s.hintStep);

  const robotMood: RobotMood = validationResult
    ? validationResult.passed
      ? 'celebrate'
      : 'thinking'
    : 'happy';

  const completedTasksCount = REVIEW_HK2_TASKS.filter(
    (t) => taskProgress[t.id]?.completed
  ).length;
  const sessionRunsForTask = sessionRecords.filter(
    (r) => r.lessonId === 'on-tap-hk2' && r.taskId === activeTask.id
  ).length;

  const nextTask = REVIEW_HK2_TASKS.find(
    (t) => t.number === activeTask.number + 1
  );

  const nextActionSlot = validationResult?.passed ? (
    nextTask ? (
      <button
        type="button"
        onClick={() => handleSelectTask(nextTask.id)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm"
      >
        Sang Nhiệm vụ {nextTask.number}
        <ArrowRight className="w-4 h-4" />
      </button>
    ) : (
      <button
        type="button"
        onClick={onGoToSelfCheck}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-xs md:text-sm"
      >
        Sang Bước 4: Tự đánh giá HK II
        <ArrowRight className="w-4 h-4" />
      </button>
    )
  ) : undefined;

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base md:text-lg font-extrabold text-slate-900">
              Thực hành lập trình tổng hợp Học kỳ II (3 nhiệm vụ Scratch)
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              Tái sử dụng môi trường lập trình trực quan mô phỏng Scratch của Bài 10–16 để hoàn thành 3 thử thách tổng hợp.
            </p>
          </div>
          <span className="px-3 py-1 rounded-xl bg-violet-50 border border-violet-200 text-xs font-extrabold text-violet-800">
            Hoàn thành: {completedTasksCount}/3 nhiệm vụ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {REVIEW_HK2_TASKS.map((t) => {
            const isSelected = t.id === activeTask.id;
            const prog = taskProgress[t.id];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTask(t.id)}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'border-violet-600 bg-violet-50/80 shadow-xs'
                    : prog?.completed
                    ? 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-400'
                    : 'border-slate-200 bg-slate-50/50 hover:border-violet-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-extrabold text-violet-700">
                    Nhiệm vụ {t.number} • {t.difficultyLabel}
                  </span>
                  {prog?.completed && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                </div>
                <div className="text-xs md:text-sm font-extrabold text-slate-900 leading-snug">
                  {t.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <PracticeTaskTemplate
        taskTitle={`Nhiệm vụ ${activeTask.number}: ${activeTask.title}`}
        difficultyLabel={activeTask.difficultyLabel}
        isCompleted={Boolean(currentProgress?.completed)}
        goalSummary={activeTask.shortDesc}
        objectives={activeTask.successCriteria}
        guideText={activeTask.instructions.join(' ')}
        startedAtLabel={formatDateTimeVN(currentSession.startedAt)}
        elapsedSeconds={
          currentProgress?.completed && currentSession.retryingAfterComplete
            ? currentSession.retryElapsedSeconds
            : currentProgress?.elapsedSeconds || 0
        }
        attemptsCount={currentProgress?.attempts || 0}
        hintsUsedCount={currentProgress?.hintsUsed || 0}
        correctActionsCount={currentProgress?.correctActions || 0}
        wrongActionsCount={currentProgress?.wrongActions || 0}
        onReset={handleResetTask}
        onCheckResult={handleCheckResult}
        validationResult={validationResult}
        nextActionSlot={nextActionSlot}
        hintLevels={activeTask.hints}
        activeHintLevel={currentSession.activeHintLevel}
        openedHintLevels={currentSession.openedHintLevels}
        onSelectHintLevel={handleSelectHintLevel}
        level3Steps={level3Steps}
        level3TotalSteps={liveSteps.length}
        onRevealMoreLevel3Steps={handleRevealMoreStepHints}
        robotMood={robotMood}
        onViewResults={onViewResults}
        sessionRunsCount={sessionRunsForTask}
        pedagogicalFeedback={pedagogicalFeedback}
        lastRecordedMeta={lastRecordedMeta}
      >
        {activeTask.id === 'task-1' && (
          <MiniScratchStudio
            blocks={workspace.task1Blocks}
            onChangeBlocks={(nextBlocks) => {
              recordInteraction(true);
              onUpdateWorkspace((prev) => ({
                ...prev,
                task1Blocks: nextBlocks,
              }));
            }}
            stageConfig={HK2_TASK1_STAGE}
            allowedBlockTypes={HK2_TASK1_ALLOWED_BLOCKS}
            sayPresets={[
              'Xin chào! Bít Bốp vẽ hình vuông nhé!',
              'Hoàn thành hình vuông rồi!',
            ]}
            programTitle="Ôn tập HK II – NV1: Tuần tự & Lặp vẽ hình vuông"
            onProgramExecuted={() =>
              onUpdateWorkspace((prev) => ({ ...prev, task1Ran: true }))
            }
          />
        )}

        {activeTask.id === 'task-2' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-violet-50 border border-violet-200 px-4 py-3 text-xs md:text-sm text-violet-900">
              <strong>Lưu ý kiểm thử 2 trường hợp:</strong> Sân khấu khởi tạo sẵn <code>Điểm1 = 9</code>, <code>Điểm2 = 8</code>, <code>Tổng điểm = 0</code>. Khi bấm <strong>Kiểm tra kết quả</strong>, hệ thống tự động chạy thử cả bộ điểm cao (9 + 8 = 17) và bộ điểm thấp (6 + 7 = 13) để kiểm tra cả hai nhánh Đúng và Sai!
            </div>
            <MiniScratchStudio
              blocks={workspace.task2Blocks}
              onChangeBlocks={(nextBlocks) => {
                recordInteraction(true);
                onUpdateWorkspace((prev) => ({
                  ...prev,
                  task2Blocks: nextBlocks,
                }));
              }}
              stageConfig={HK2_TASK2_STAGE}
              allowedBlockTypes={HK2_TASK2_ALLOWED_BLOCKS}
              sayPresets={[
                'Bắt đầu tính tổng điểm Học kỳ II!',
                'Xuất sắc! Em đạt huy hiệu Vàng!',
                'Cố gắng thêm một chút nữa nhé!',
              ]}
              programTitle="Ôn tập HK II – NV2: Biến, Biểu thức & Rẽ nhánh"
              enableVariables={true}
              variablesList={workspace.task2Vars}
              onChangeVariablesList={(nextVars) =>
                onUpdateWorkspace((prev) => ({ ...prev, task2Vars: nextVars }))
              }
              suggestedVariableNames={['Điểm1', 'Điểm2', 'Tổng điểm']}
              allowCompareCondition={true}
              defaultConditionKind="compare"
              onProgramExecuted={() =>
                onUpdateWorkspace((prev) => ({ ...prev, task2Ran: true }))
              }
            />
          </div>
        )}

        {activeTask.id === 'task-3' && (
          <div className="space-y-3">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
              <div className="flex-1">
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  Tên sản phẩm lập trình của em (khi xuất tệp .json / .svg):
                </label>
                <input
                  type="text"
                  value={workspace.task3ProductTitle}
                  onChange={(e) =>
                    onUpdateWorkspace((prev) => ({
                      ...prev,
                      task3ProductTitle: e.target.value,
                    }))
                  }
                  placeholder="Ví dụ: NgayHoiTinHoc_OnTapHK2"
                  className="w-full sm:max-w-md px-3 py-1.5 rounded-xl border border-slate-300 text-xs md:text-sm font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span
                  className={`px-2.5 py-1 rounded-lg border ${
                    workspace.task3Ran
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-white text-slate-500 border-slate-200'
                  }`}
                >
                  {workspace.task3Ran ? '✓ Đã chạy thử' : '○ Chưa chạy thử'}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-lg border ${
                    workspace.task3Exported
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-white text-slate-500 border-slate-200'
                  }`}
                >
                  {workspace.task3Exported
                    ? '✓ Đã lưu sản phẩm'
                    : '○ Chưa lưu (.json/.svg)'}
                </span>
              </div>
            </div>

            <MiniScratchStudio
              blocks={workspace.task3Blocks}
              onChangeBlocks={(nextBlocks) => {
                recordInteraction(true);
                onUpdateWorkspace((prev) => ({
                  ...prev,
                  task3Blocks: nextBlocks,
                }));
              }}
              stageConfig={HK2_TASK3_STAGE}
              allowedBlockTypes={HK2_TASK3_ALLOWED_BLOCKS}
              sayPresets={[
                'Chào mừng Ngày hội Tin học trường em!',
                'Đã tới trạm Bảng tin rồi!',
                'Tới Cột cờ – Hoàn thành thử thách!',
              ]}
              programTitle="Ôn tập HK II – NV3: Sản phẩm Ngày hội Tin học"
              enableVariables={true}
              variablesList={workspace.task3Vars}
              onChangeVariablesList={(nextVars) =>
                onUpdateWorkspace((prev) => ({ ...prev, task3Vars: nextVars }))
              }
              suggestedVariableNames={['Điểm', 'Số bước', 'Sao']}
              allowedSensors={['touching_flag']}
              allowCompareCondition={true}
              defaultConditionKind="sensor"
              enableProductExport={true}
              productTitle={
                workspace.task3ProductTitle.trim() || 'NgayHoiTinHoc_OnTapHK2'
              }
              onProgramExecuted={() =>
                onUpdateWorkspace((prev) => ({ ...prev, task3Ran: true }))
              }
              onProductExported={() =>
                onUpdateWorkspace((prev) => ({ ...prev, task3Exported: true }))
              }
            />
          </div>
        )}
      </PracticeTaskTemplate>
    </div>
  );
};
