import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CloudRain,
  GitBranch,
  HelpCircle,
  Sparkles,
  Sun,
  TrafficCone,
} from 'lucide-react';
import {
  LESSON_13_BRANCH_CHOICE_GAME,
  LESSON_13_CRITERIA_VERSION,
  LESSON_13_TASKS,
  LESSON_13_TRUE_FALSE_GAME,
  Lesson13WorkspaceState,
  createInitialLesson13Task1Blocks,
  createInitialLesson13Task2Blocks,
  createInitialLesson13Task3Blocks,
} from '../data/lesson13';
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
// BƯỚC 1: KHÁM PHÁ BÀI 13 – CẤU TRÚC RẼ NHÁNH
// =========================================================================
export const Lesson13ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [demoRain, setDemoRain] = useState(true);
  const [demoRedLight, setDemoRedLight] = useState(true);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="guide" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 1: Khám phá — Cấu trúc rẽ nhánh (Điều kiện Đúng – Sai)
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Trong cuộc sống và lập trình, nhiều việc chỉ được thực hiện khi một điều kiện thỏa mãn (Đúng) hoặc chọn cách làm khác khi điều kiện Sai.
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sky-900 font-extrabold text-sm">
                <GitBranch size={16} />
                <span>1. Rẽ nhánh dạng thiếu: NẾU ... THÌ</span>
              </div>
              <button
                type="button"
                onClick={() => setDemoRain((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
                  demoRain
                    ? 'bg-sky-600 text-white border-sky-700'
                    : 'bg-amber-400 text-slate-900 border-amber-500'
                }`}
              >
                {demoRain ? <CloudRain size={14} /> : <Sun size={14} />}
                <span>{demoRain ? 'Đang mưa (Đúng)' : 'Trời nắng (Sai)'}</span>
              </button>
            </div>

            <div className="bg-white border border-sky-200 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500 text-white font-bold">
                <span>Nếu</span>
                <span className="px-2 py-0.5 rounded bg-emerald-600">Trời đang mưa</span>
                <span>thì</span>
              </div>
              <div
                className={`ml-5 px-3 py-2 rounded-lg border font-bold transition-all ${
                  demoRain
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-200'
                    : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                }`}
              >
                Nói: &ldquo;Trời mưa rồi, mang áo mưa nhé!&rdquo;
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              {demoRain ? (
                <>
                  Điều kiện <strong className="text-emerald-700">ĐÚNG</strong> → Máy tính thực hiện lệnh trong nhánh <strong>Thì</strong>.
                </>
              ) : (
                <>
                  Điều kiện <strong className="text-rose-700">SAI</strong> → Máy tính <strong>bỏ qua</strong> nhánh Thì và không nói gì thêm.
                </>
              )}
            </p>
          </div>

          <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-sm">
                <TrafficCone size={16} />
                <span>2. Rẽ nhánh dạng đủ: NẾU ... THÌ ... NẾU KHÔNG</span>
              </div>
              <button
                type="button"
                onClick={() => setDemoRedLight((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
                  demoRedLight
                    ? 'bg-rose-600 text-white border-rose-700'
                    : 'bg-emerald-600 text-white border-emerald-700'
                }`}
              >
                <span>{demoRedLight ? 'Đèn ĐỎ (Đúng)' : 'Đèn XANH (Sai)'}</span>
              </button>
            </div>

            <div className="bg-white border border-indigo-200 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500 text-white font-bold">
                <span>Nếu</span>
                <span className="px-2 py-0.5 rounded bg-emerald-600">Đèn giao thông ĐỎ</span>
                <span>thì</span>
              </div>
              <div
                className={`ml-5 px-3 py-2 rounded-lg border font-bold transition-all ${
                  demoRedLight
                    ? 'bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-200'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                Nói: &ldquo;Đèn đỏ! Dừng lại!&rdquo;
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-600 text-white font-bold">
                <span>Nếu không</span>
              </div>
              <div
                className={`ml-5 px-3 py-2 rounded-lg border font-bold transition-all ${
                  !demoRedLight
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-200'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                Di chuyển 100 bước &bull; Nói: &ldquo;Đèn xanh, đi qua đường!&rdquo;
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              {demoRedLight ? (
                <>
                  Điều kiện <strong className="text-emerald-700">ĐÚNG</strong> → Chạy nhánh <strong>Thì</strong> (Dừng lại), bỏ qua nhánh Nếu không.
                </>
              ) : (
                <>
                  Điều kiện <strong className="text-rose-700">SAI</strong> → Bỏ qua nhánh Thì, chạy nhánh <strong>Nếu không</strong> (Đi qua đường).
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />
    </div>
  );
};

// =========================================================================
// BƯỚC 2: LUYỆN TẬP BÀI 13 – NHẬN BIẾT ĐÚNG/SAI & CHỌN NHÁNH HÀNH ĐỘNG
// =========================================================================
export const Lesson13GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [bcAnswers, setBcAnswers] = useState<Record<string, number>>({});

  const tfCorrectCount = useMemo(
    () =>
      LESSON_13_TRUE_FALSE_GAME.filter(
        (item) => tfAnswers[item.id] === item.isConditionTrue
      ).length,
    [tfAnswers]
  );

  const bcCorrectCount = useMemo(
    () =>
      LESSON_13_BRANCH_CHOICE_GAME.filter(
        (item) => bcAnswers[item.id] === item.correctIndex
      ).length,
    [bcAnswers]
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="happy" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 2: Luyện tập — Nhận biết điều kiện Đúng / Sai &amp; Chọn nhánh
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Hoàn thành hai trò chơi ngắn để nắm chắc cách máy tính chọn nhánh hành động trước khi lập trình nhé!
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
              <span>Trò chơi 1: Điều kiện này ĐÚNG hay SAI?</span>
            </h3>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
              Đúng {tfCorrectCount}/{LESSON_13_TRUE_FALSE_GAME.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_13_TRUE_FALSE_GAME.map((item, idx) => {
              const picked = tfAnswers[item.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === item.isConditionTrue;
              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="text-xs font-bold text-indigo-700">
                    Tình huống {idx + 1}: {item.situation}
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 space-y-1">
                    <div>
                      Điều kiện kiểm tra:{' '}
                      <strong className="text-emerald-700">&lt;{item.conditionText}&gt;</strong>
                    </div>
                    <div>
                      Thực tế hiện tại: <strong>{item.factText}</strong>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {[
                      { val: true, label: 'Điều kiện ĐÚNG' },
                      { val: false, label: 'Điều kiện SAI' },
                    ].map((btn) => {
                      const active = picked === btn.val;
                      return (
                        <button
                          key={String(btn.val)}
                          type="button"
                          onClick={() =>
                            setTfAnswers((prev) => ({ ...prev, [item.id]: btn.val }))
                          }
                          className={`flex-1 px-3 py-2 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
                            active
                              ? btn.val === item.isConditionTrue
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-blue-50'
                          }`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div
                      className={`text-xs rounded-lg p-2.5 border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <div className="font-bold">
                        {isCorrect ? 'Chính xác!' : 'Chưa đúng rồi, xem lại nhé:'}{' '}
                        <span className="font-normal">{item.explanation}</span>
                      </div>
                      <div className="mt-1 font-semibold text-slate-700">
                        Hành động diễn ra: {item.resultingAction}
                      </div>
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
              <HelpCircle size={18} className="text-blue-600" />
              <span>Trò chơi 2: Chọn khối lệnh rẽ nhánh phù hợp</span>
            </h3>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              Đúng {bcCorrectCount}/{LESSON_13_BRANCH_CHOICE_GAME.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_13_BRANCH_CHOICE_GAME.map((item, idx) => {
              const picked = bcAnswers[item.id];
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5"
                >
                  <div className="text-xs sm:text-sm font-bold text-slate-900">
                    Câu {idx + 1}: {item.prompt}
                  </div>
                  <div className="space-y-1.5">
                    {item.options.map((opt, optIdx) => {
                      const active = picked === optIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setBcAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                          }
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                            active
                              ? optIdx === item.correctIndex
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50'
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
                      <strong>{isCorrect ? 'Đúng rồi!' : 'Gợi ý:'}</strong> {item.explanation}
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
// BƯỚC 3: THỰC HÀNH BÀI 13 – 3 NHIỆM VỤ SCRATCH RẼ NHÁNH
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

export interface Lesson13PracticeViewProps {
  workspace: Lesson13WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson13WorkspaceState) => Lesson13WorkspaceState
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

export const Lesson13PracticeView: React.FC<Lesson13PracticeViewProps> = ({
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
    const idx = LESSON_13_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_13_TASKS[activeTaskIndex];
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

  function handleChangeActiveBlocks(nextBlocks: ScratchBlock[]) {
    const prevEval = activeTask.validate(workspace);
    const nextWorkspace: Lesson13WorkspaceState =
      activeTask.id === 'task-1'
        ? { ...workspace, task1Blocks: nextBlocks }
        : activeTask.id === 'task-2'
        ? { ...workspace, task2Blocks: nextBlocks }
        : { ...workspace, task3Blocks: nextBlocks };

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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-13'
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
        lessonId: 'bai-13',
        taskId: activeTask.id,
        criteriaVersion: LESSON_13_CRITERIA_VERSION,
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
        return { ...prev, task1Blocks: createInitialLesson13Task1Blocks() };
      }
      if (activeTask.id === 'task-2') {
        return { ...prev, task2Blocks: createInitialLesson13Task2Blocks() };
      }
      return { ...prev, task3Blocks: createInitialLesson13Task3Blocks() };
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

  const lesson13SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-13'
  ).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_13_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson13SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_13_TASKS.length - 1 ? (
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
          allowedSensors={activeTask.allowedSensors}
          defaultConditionKind="sensor"
          sayPresets={activeTask.sayPresets}
          onProgramExecuted={() =>
            onUpdateWorkspace((prev) => ({
              ...prev,
              executedTasks: { ...prev.executedTasks, [activeTask.id]: true },
            }))
          }
          programTitle="Chương trình rẽ nhánh (Nếu ... thì)"
        />
      </PracticeTaskTemplate>
    </div>
  );
};
