import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Variable,
} from 'lucide-react';
import {
  LESSON_14_BLOCK_MATCH_GAME,
  LESSON_14_CRITERIA_VERSION,
  LESSON_14_TASKS,
  LESSON_14_TRACE_GAME,
  Lesson14WorkspaceState,
  createInitialLesson14Task1Blocks,
  createInitialLesson14Task2Blocks,
  createInitialLesson14Task3Blocks,
} from '../data/lesson14';
import {
  LessonPpctMeta,
  PracticeAttemptRecord,
  TaskProgress,
  ValidationResult,
} from '../types/curriculum';
import {
  CheckPedagogicalFeedback,
  buildCheckPedagogicalFeedback,
} from '../utils/pedagogicalFeedback';
import { ScratchBlock } from '../utils/scratchEngine';
import { AttemptRecordPayload } from './LessonChallengeView';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { MiniScratchStudio } from './MiniScratchStudio';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMascot, RobotMood } from './RobotMascot';

// =========================================================================
// BƯỚC 1: KHÁM PHÁ BÀI 14 – SỬ DỤNG BIẾN TRONG CHƯƠNG TRÌNH
// =========================================================================
export const Lesson14ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [boxScore, setBoxScore] = useState(0);
  const [boxLog, setBoxLog] = useState<string>('Khởi tạo: Đặt [Điểm] thành 0');

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="guide" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 1: Khám phá — Biến giống như một chiếc hộp lưu giá trị
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Mỗi biến có một <strong>tên gọi</strong> (nhãn dán ngoài hộp) và một <strong>giá trị</strong> bên trong có thể thay đổi khi chương trình chạy.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToPractice}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shrink-0 cursor-pointer"
          >
            <span>Sang Bước 2: Luyện tập</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 bg-amber-50/80 border-2 border-amber-300 rounded-2xl p-5 text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-extrabold">
              <Box size={14} />
              <span>Tên biến: Điểm</span>
            </div>
            <div className="mx-auto w-32 h-28 rounded-2xl bg-white border-4 border-amber-400 shadow-inner flex flex-col items-center justify-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase">
                Giá trị hiện tại
              </span>
              <span className="text-4xl font-black text-amber-600 tabular-nums">
                {boxScore}
              </span>
            </div>
            <div className="text-xs font-semibold text-amber-900 bg-white/90 border border-amber-200 rounded-lg px-3 py-2">
              Lệnh vừa chạy: {boxLog}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-sm font-extrabold text-slate-800">
              Thử bấm các khối lệnh Biến để xem chiếc hộp thay đổi thế nào nhé:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setBoxScore(0);
                  setBoxLog('Đặt [Điểm] thành 0 (xóa giá trị cũ, gán về 0)');
                }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-extrabold hover:bg-amber-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <RotateCcw size={14} />
                  Đặt [Điểm] thành 0
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/20">= 0</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBoxScore(10);
                  setBoxLog('Đặt [Điểm] thành 10 (thay giá trị mới là 10)');
                }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-extrabold hover:bg-amber-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Variable size={14} />
                  Đặt [Điểm] thành 10
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/20">= 10</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBoxScore((v) => v + 1);
                  setBoxLog('Thay đổi [Điểm] một lượng +1 (cộng thêm 1)');
                }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-extrabold hover:bg-orange-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Plus size={14} />
                  Thay đổi [Điểm] lượng 1
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/20">+1</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBoxScore((v) => v + 10);
                  setBoxLog('Thay đổi [Điểm] một lượng +10 (cộng thêm 10)');
                }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Plus size={14} />
                  Thay đổi [Điểm] lượng 10
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/20">+10</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setBoxScore((v) => v - 2);
                  setBoxLog('Thay đổi [Điểm] một lượng -2 (giảm đi 2)');
                }}
                className="sm:col-span-2 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold hover:bg-rose-700 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Minus size={14} />
                  Thay đổi [Điểm] một lượng -2
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/20">-2</span>
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-900 leading-relaxed">
              <strong>Ghi nhớ quan trọng:</strong> Khối <strong>Đặt [biến] thành ...</strong> thay thế hẳn giá trị cũ bằng giá trị mới (dùng để khởi tạo đầu trò chơi). Còn khối <strong>Thay đổi [biến] một lượng ...</strong> cộng thêm (hoặc trừ bớt) vào giá trị đang có!
            </div>
          </div>
        </div>
      </div>

      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />
    </div>
  );
};

// =========================================================================
// BƯỚC 2: LUYỆN TẬP BÀI 14 – DỰ ĐOÁN GIÁ TRỊ BIẾN & CHỌN KHỐI LỆNH
// =========================================================================
export const Lesson14GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [traceAnswers, setTraceAnswers] = useState<Record<string, number>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, number>>({});

  const traceScore = useMemo(
    () =>
      LESSON_14_TRACE_GAME.filter(
        (item) => traceAnswers[item.id] === item.correctIndex
      ).length,
    [traceAnswers]
  );

  const matchScore = useMemo(
    () =>
      LESSON_14_BLOCK_MATCH_GAME.filter(
        (item) => matchAnswers[item.id] === item.correctIndex
      ).length,
    [matchAnswers]
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="happy" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 2: Luyện tập — Dự đoán sự thay đổi giá trị biến
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Đọc kỹ từng lệnh chạy từ trên xuống dưới để tính đúng giá trị lưu trong chiếc hộp biến nhé!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToTasks}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 shrink-0 cursor-pointer"
          >
            <span>Sang Bước 3: Thực hành (3 nhiệm vụ)</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles size={18} className="text-amber-500" />
              <span>Trò chơi 1: Giá trị cuối cùng của biến là bao nhiêu?</span>
            </h3>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
              Đúng {traceScore}/{LESSON_14_TRACE_GAME.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_14_TRACE_GAME.map((item, idx) => {
              const picked = traceAnswers[item.id];
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="text-xs font-extrabold text-amber-800">
                    Đoạn lệnh {idx + 1}:
                  </div>
                  <div className="bg-white border border-amber-200 rounded-lg p-2.5 space-y-1">
                    {item.stepsText.map((line) => (
                      <div
                        key={line}
                        className="text-xs font-mono font-bold text-slate-800 bg-amber-50/60 px-2 py-1 rounded"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-bold text-slate-800">{item.question}</div>
                  <div className="grid grid-cols-4 gap-2">
                    {item.options.map((opt, optIdx) => {
                      const active = picked === optIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setTraceAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                          }
                          className={`py-2 rounded-lg text-xs font-extrabold border cursor-pointer ${
                            active
                              ? optIdx === item.correctIndex
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-800 border-slate-300 hover:bg-amber-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <div
                      className={`text-xs rounded-lg p-2.5 border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <strong>{isCorrect ? 'Chính xác!' : 'Xem cách tính:'}</strong>{' '}
                      {item.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Variable size={18} className="text-orange-600" />
              <span>Trò chơi 2: Chọn đúng khối lệnh Biến theo yêu cầu</span>
            </h3>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              Đúng {matchScore}/{LESSON_14_BLOCK_MATCH_GAME.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LESSON_14_BLOCK_MATCH_GAME.map((item, idx) => {
              const picked = matchAnswers[item.id];
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5"
                >
                  <div className="text-xs font-bold text-slate-900">
                    Yêu cầu {idx + 1}: {item.need}
                  </div>
                  <div className="space-y-1.5">
                    {item.options.map((opt, optIdx) => {
                      const active = picked === optIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setMatchAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                          }
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                            active
                              ? optIdx === item.correctIndex
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <div
                      className={`text-xs rounded-lg p-2 border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      {item.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// BƯỚC 3: THỰC HÀNH BÀI 14 – 3 NHIỆM VỤ BIẾN SỐ TRÊN SCRATCH MÔ PHỎNG
// =========================================================================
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

export interface Lesson14PracticeViewProps {
  workspace: Lesson14WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson14WorkspaceState) => Lesson14WorkspaceState
  ) => void;
  taskProgress: Record<string, TaskProgress>;
  onUpdateTaskProgress: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onRecordAttempt?: (payload: AttemptRecordPayload) => void;
  onGoToSelfCheck: () => void;
  onGoToProgress?: () => void;
  sessionRecords?: PracticeAttemptRecord[];
  initialTaskId?: string;
}

export const Lesson14PracticeView: React.FC<Lesson14PracticeViewProps> = ({
  workspace,
  onUpdateWorkspace,
  taskProgress,
  onUpdateTaskProgress,
  onRecordAttempt,
  onGoToSelfCheck,
  onGoToProgress,
  sessionRecords = [],
  initialTaskId,
}) => {
  const [activeTaskIndex, setActiveTaskIndex] = useState(() => {
    const idx = LESSON_14_TASKS.findIndex((t) => t.id === initialTaskId);
    return idx >= 0 ? idx : 0;
  });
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

  const activeTask = LESSON_14_TASKS[activeTaskIndex];
  const currentProgress = taskProgress[activeTask.id];
  const currentSession =
    sessionsByTask[activeTask.id] || createFreshSession();

  function updateSession(
    taskId: string,
    updater: (prev: TaskRunSession) => TaskRunSession
  ) {
    setSessionsByTask((prev) => ({
      ...prev,
      [taskId]: updater(prev[taskId] || createFreshSession()),
    }));
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (currentProgress?.completed) {
        if (currentSession.retryingAfterComplete) {
          updateSession(activeTask.id, (prev) => ({
            ...prev,
            retryElapsedSeconds: (prev.retryElapsedSeconds || 0) + 1,
          }));
        }
        return;
      }
      onUpdateTaskProgress(activeTask.id, (prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [
    activeTask.id,
    currentProgress?.completed,
    currentSession.retryingAfterComplete,
    onUpdateTaskProgress,
  ]);

  function applyWorkspaceUpdate(nextWorkspace: Lesson14WorkspaceState) {
    const prevEval = activeTask.validate(workspace);
    onUpdateWorkspace(() => nextWorkspace);
    setValidationResult(null);
    setPedagogicalFeedback(null);

    const nextEval = activeTask.validate(nextWorkspace);
    const prevPassed = prevEval.steps.filter((s) => s.done).length;
    const nextPassed = nextEval.steps.filter((s) => s.done).length;
    const isPositiveAction = nextPassed >= prevPassed;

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

  function handleChangeActiveBlocks(nextBlocks: ScratchBlock[]) {
    const nextWorkspace: Lesson14WorkspaceState =
      activeTask.id === 'task-1'
        ? { ...workspace, task1Blocks: nextBlocks }
        : activeTask.id === 'task-2'
        ? { ...workspace, task2Blocks: nextBlocks }
        : { ...workspace, task3Blocks: nextBlocks };
    applyWorkspaceUpdate(nextWorkspace);
  }

  function handleChangeActiveVars(nextVars: string[]) {
    const nextWorkspace: Lesson14WorkspaceState =
      activeTask.id === 'task-1'
        ? { ...workspace, task1Vars: nextVars }
        : activeTask.id === 'task-2'
        ? { ...workspace, task2Vars: nextVars }
        : { ...workspace, task3Vars: nextVars };
    applyWorkspaceUpdate(nextWorkspace);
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-14'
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
        lessonId: 'bai-14',
        taskId: activeTask.id,
        criteriaVersion: LESSON_14_CRITERIA_VERSION,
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
        return {
          ...prev,
          task1Blocks: createInitialLesson14Task1Blocks(),
          task1Vars: [],
        };
      }
      if (activeTask.id === 'task-2') {
        return {
          ...prev,
          task2Blocks: createInitialLesson14Task2Blocks(),
          task2Vars: ['Số bước'],
        };
      }
      return {
        ...prev,
        task3Blocks: createInitialLesson14Task3Blocks(),
        task3Vars: ['Điểm'],
      };
    });
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
    updateSession(activeTask.id, () =>
      createFreshSession(Boolean(currentProgress?.completed))
    );
  }

  function handleSwitchTask(index: number) {
    setActiveTaskIndex(index);
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
  }

  const liveEval = useMemo(
    () => activeTask.validate(workspace),
    [activeTask, workspace]
  );

  const level3Steps = useMemo(() => {
    const allHints = liveEval.steps
      .map((s) => s.hintStep || s.label)
      .filter(Boolean);
    return allHints.slice(0, currentSession.stepHintCount);
  }, [liveEval.steps, currentSession.stepHintCount]);

  const robotMood: RobotMood = validationResult
    ? validationResult.passed
      ? 'celebrate'
      : 'thinking'
    : currentSession.activeHintLevel > 0
    ? 'guide'
    : 'happy';

  const displayElapsedSeconds =
    currentProgress?.completed && currentSession.retryingAfterComplete
      ? currentSession.retryElapsedSeconds || 0
      : currentProgress?.elapsedSeconds || 0;

  const activeBlocks =
    activeTask.id === 'task-1'
      ? workspace.task1Blocks
      : activeTask.id === 'task-2'
      ? workspace.task2Blocks
      : workspace.task3Blocks;

  const activeVars =
    activeTask.id === 'task-1'
      ? workspace.task1Vars
      : activeTask.id === 'task-2'
      ? workspace.task2Vars
      : workspace.task3Vars;

  const lesson14SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-14'
  ).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_14_TASKS.map((t, idx) => {
          const prog = taskProgress[t.id];
          const active = idx === activeTaskIndex;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSwitchTask(idx)}
              className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                active
                  ? 'bg-blue-600 border-blue-700 text-white shadow-sm'
                  : prog?.completed
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:border-emerald-400'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className={active ? 'text-amber-300' : 'text-violet-700'}>
                  {t.difficultyLabel}
                </span>
                {prog?.completed && (
                  <span
                    className={`inline-flex items-center gap-1 ${
                      active ? 'text-emerald-200' : 'text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 size={14} />
                    <span>Xong</span>
                  </span>
                )}
              </div>
              <div className="text-sm font-extrabold mt-1 leading-snug">
                {t.title}
              </div>
            </button>
          );
        })}
      </div>

      <PracticeTaskTemplate
        taskTitle={activeTask.title}
        difficultyLabel={activeTask.difficultyLabel}
        isCompleted={Boolean(currentProgress?.completed)}
        goalSummary={activeTask.story}
        objectives={activeTask.objectives}
        guideText={activeTask.guideText}
        startedAtLabel={currentSession.startedAt}
        elapsedSeconds={displayElapsedSeconds}
        attemptsCount={currentProgress?.attempts || 0}
        hintsUsedCount={currentProgress?.hintsUsed || 0}
        correctActionsCount={currentSession.correctActions}
        wrongActionsCount={currentSession.wrongActions}
        onReset={handleResetTask}
        onCheckResult={handleCheckResult}
        validationResult={validationResult}
        pedagogicalFeedback={pedagogicalFeedback}
        lastRecordedMeta={lastRecordedMeta}
        hintLevels={{
          level1: activeTask.hintLevels.level1Direction,
          level2: activeTask.hintLevels.level2Focused,
          level3: `Robot Bít Bốp hướng dẫn từng bước ${activeTask.title}:`,
        }}
        activeHintLevel={currentSession.activeHintLevel}
        openedHintLevels={currentSession.openedHintLevels}
        onSelectHintLevel={handleSelectHintLevel}
        level3Steps={level3Steps}
        level3TotalSteps={liveEval.steps.length}
        onRevealMoreLevel3Steps={handleRevealMoreStepHints}
        robotMood={robotMood}
        onViewResults={onGoToProgress}
        sessionRunsCount={lesson14SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_14_TASKS.length - 1 ? (
            <button
              type="button"
              onClick={() => handleSwitchTask(activeTaskIndex + 1)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-extrabold hover:bg-blue-700 cursor-pointer"
            >
              <span>Sang Nhiệm vụ {activeTaskIndex + 2}</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoToSelfCheck}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-extrabold hover:bg-emerald-700 cursor-pointer"
            >
              <span>Sang Bước 4: Tự đánh giá &amp; 5 câu hỏi củng cố</span>
              <ArrowRight size={16} />
            </button>
          )
        }
      >
        <MiniScratchStudio
          key={activeTask.id}
          blocks={activeBlocks}
          onChangeBlocks={handleChangeActiveBlocks}
          stageConfig={activeTask.stageConfig}
          allowedBlockTypes={activeTask.allowedBlockTypes}
          enableVariables
          variablesList={activeVars}
          onChangeVariablesList={handleChangeActiveVars}
          suggestedVariableNames={activeTask.suggestedVariableNames}
          onProgramExecuted={() =>
            onUpdateWorkspace((prev) => ({
              ...prev,
              executedTasks: { ...prev.executedTasks, [activeTask.id]: true },
            }))
          }
          programTitle="Chương trình sử dụng biến số"
        />
      </PracticeTaskTemplate>
    </div>
  );
};
