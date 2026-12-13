import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  LESSON_15_ARITHMETIC_GAME,
  LESSON_15_COMPARE_GAME,
  LESSON_15_CRITERIA_VERSION,
  LESSON_15_TASKS,
  Lesson15WorkspaceState,
  createInitialLesson15Task1Blocks,
  createInitialLesson15Task2Blocks,
  createInitialLesson15Task3Blocks,
} from '../data/lesson15';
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
import {
  ScratchArithmeticOp,
  ScratchBlock,
  ScratchCompareOp,
} from '../utils/scratchEngine';
import { AttemptRecordPayload } from './LessonChallengeView';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { MiniScratchStudio } from './MiniScratchStudio';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMascot, RobotMood } from './RobotMascot';

// =========================================================================
// BƯỚC 1: KHÁM PHÁ BÀI 15 – SỬ DỤNG BIỂU THỨC TRONG CHƯƠNG TRÌNH
// =========================================================================
export const Lesson15ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [arithA, setArithA] = useState(12);
  const [arithB, setArithB] = useState(4);
  const [arithOp, setArithOp] = useState<ScratchArithmeticOp>('+');

  const [cmpLeft, setCmpLeft] = useState(9);
  const [cmpRight, setCmpRight] = useState(8);
  const [cmpOp, setCmpOp] = useState<ScratchCompareOp>('>=');

  const arithResult = useMemo(() => {
    if (arithOp === '+') return arithA + arithB;
    if (arithOp === '-') return arithA - arithB;
    if (arithOp === '*') return arithA * arithB;
    return arithB === 0 ? 0 : Math.round((arithA / arithB) * 100) / 100;
  }, [arithA, arithB, arithOp]);

  const cmpResult = useMemo(() => {
    if (cmpOp === '>') return cmpLeft > cmpRight;
    if (cmpOp === '>=') return cmpLeft >= cmpRight;
    if (cmpOp === '<') return cmpLeft < cmpRight;
    if (cmpOp === '<=') return cmpLeft <= cmpRight;
    return cmpLeft === cmpRight;
  }, [cmpLeft, cmpRight, cmpOp]);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="guide" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 1: Khám phá — Biểu thức số học &amp; Biểu thức so sánh
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Trong Scratch, nhóm <strong>Các phép toán</strong> giúp máy tính tự động tính toán con số và so sánh giá trị để quyết định rẽ nhánh.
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
          <div className="bg-lime-50/70 border border-lime-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-lime-900 font-extrabold text-sm">
              <Calculator size={16} />
              <span>1. Biểu thức số học (+, −, ×, ÷) → Trả về MỘT SỐ</span>
            </div>
            <div className="bg-white border border-lime-200 rounded-xl p-4 flex flex-wrap items-center justify-center gap-2">
              <input
                type="number"
                value={arithA}
                onChange={(e) => setArithA(Number(e.target.value) || 0)}
                className="w-16 text-center px-2 py-1.5 rounded-lg border border-slate-300 text-sm font-extrabold text-slate-800"
                aria-label="Số thứ nhất"
              />
              <div className="flex items-center gap-1">
                {(['+', '-', '*', '/'] as ScratchArithmeticOp[]).map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => setArithOp(op)}
                    className={`w-8 h-8 rounded-lg text-sm font-black border cursor-pointer ${
                      arithOp === op
                        ? 'bg-lime-600 text-white border-lime-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-lime-100'
                    }`}
                  >
                    {op === '*' ? '×' : op === '/' ? '÷' : op === '-' ? '−' : '+'}
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={arithB}
                onChange={(e) => setArithB(Number(e.target.value) || 0)}
                className="w-16 text-center px-2 py-1.5 rounded-lg border border-slate-300 text-sm font-extrabold text-slate-800"
                aria-label="Số thứ hai"
              />
              <span className="text-lg font-black text-slate-500">=</span>
              <span className="px-3.5 py-1.5 rounded-xl bg-lime-600 text-white text-base font-black tabular-nums">
                {arithResult}
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Có thể thay số bằng <strong>tên biến</strong> (ví dụ: <code>Vòng 1 + Vòng 2</code>) để chương trình tự cộng lại mỗi khi điểm số thay đổi!
            </p>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
              <Scale size={16} />
              <span>2. Biểu thức so sánh (&gt;, ≥, &lt;, ≤, =) → ĐÚNG hoặc SAI</span>
            </div>
            <div className="bg-white border border-emerald-200 rounded-xl p-4 flex flex-wrap items-center justify-center gap-2">
              <input
                type="number"
                value={cmpLeft}
                onChange={(e) => setCmpLeft(Number(e.target.value) || 0)}
                className="w-16 text-center px-2 py-1.5 rounded-lg border border-slate-300 text-sm font-extrabold text-slate-800"
                aria-label="Vế trái so sánh"
              />
              <div className="flex items-center gap-1">
                {(['>', '>=', '<', '<=', '='] as ScratchCompareOp[]).map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => setCmpOp(op)}
                    className={`px-2 h-8 rounded-lg text-xs font-black border cursor-pointer ${
                      cmpOp === op
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-emerald-100'
                    }`}
                  >
                    {op === '>=' ? '≥' : op === '<=' ? '≤' : op}
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={cmpRight}
                onChange={(e) => setCmpRight(Number(e.target.value) || 0)}
                className="w-16 text-center px-2 py-1.5 rounded-lg border border-slate-300 text-sm font-extrabold text-slate-800"
                aria-label="Vế phải so sánh"
              />
              <span className="text-lg font-black text-slate-500">→</span>
              <span
                className={`px-3.5 py-1.5 rounded-xl text-sm font-black ${
                  cmpResult
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {cmpResult ? 'ĐÚNG' : 'SAI'}
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Biểu thức so sánh thường được đặt vào ô điều kiện của khối <strong>Nếu ... thì ... Nếu không</strong> (ví dụ: <code>Nếu &lt;Điểm ≥ 8&gt; thì ...</code>).
            </p>
          </div>
        </div>
      </div>

      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />
    </div>
  );
};

// =========================================================================
// BƯỚC 2: LUYỆN TẬP BÀI 15 – TÍNH BIỂU THỨC SỐ HỌC & ĐOÁN SO SÁNH
// =========================================================================
export const Lesson15GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [arithAnswers, setArithAnswers] = useState<Record<string, number>>({});
  const [cmpAnswers, setCmpAnswers] = useState<Record<string, boolean>>({});

  const arithScore = useMemo(
    () =>
      LESSON_15_ARITHMETIC_GAME.filter(
        (item) => arithAnswers[item.id] === item.correctIndex
      ).length,
    [arithAnswers]
  );

  const cmpScore = useMemo(
    () =>
      LESSON_15_COMPARE_GAME.filter((item) => cmpAnswers[item.id] === item.isTrue)
        .length,
    [cmpAnswers]
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="happy" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 2: Luyện tập — Dự đoán kết quả biểu thức
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Rèn luyện tính nhanh biểu thức số học và xác định Đúng/Sai của biểu thức so sánh trước khi lập trình!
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
              <Sparkles size={18} className="text-lime-600" />
              <span>Trò chơi 1: Tính nhanh giá trị biểu thức số học</span>
            </h3>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-lime-50 text-lime-800 border border-lime-200">
              Đúng {arithScore}/{LESSON_15_ARITHMETIC_GAME.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_15_ARITHMETIC_GAME.map((item) => {
              const picked = arithAnswers[item.id];
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5"
                >
                  <div className="text-xs text-slate-500 font-semibold">
                    {item.contextText}
                  </div>
                  <div className="inline-block px-3.5 py-1.5 rounded-lg bg-lime-600 text-white text-sm font-black">
                    {item.expressionText} = ?
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {item.options.map((opt, idx) => {
                      const active = picked === idx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setArithAnswers((prev) => ({ ...prev, [item.id]: idx }))
                          }
                          className={`py-2 rounded-lg text-xs font-extrabold border cursor-pointer ${
                            active
                              ? idx === item.correctIndex
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-800 border-slate-300 hover:bg-lime-50'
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
                      <strong>{isCorrect ? 'Chính xác!' : 'Gợi ý:'}</strong>{' '}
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
              <Scale size={18} className="text-emerald-600" />
              <span>Trò chơi 2: Biểu thức so sánh này ĐÚNG hay SAI?</span>
            </h3>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              Đúng {cmpScore}/{LESSON_15_COMPARE_GAME.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_15_COMPARE_GAME.map((item) => {
              const picked = cmpAnswers[item.id];
              const isCorrect = picked === item.isTrue;
              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5"
                >
                  <div className="text-xs font-semibold text-slate-600">
                    {item.contextText}
                  </div>
                  <div className="inline-block px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-sm font-black">
                    &lt;{item.expressionText}&gt;
                  </div>
                  <div className="flex items-center gap-2">
                    {[
                      { val: true, label: 'ĐÚNG' },
                      { val: false, label: 'SAI' },
                    ].map((btn) => {
                      const active = picked === btn.val;
                      return (
                        <button
                          key={String(btn.val)}
                          type="button"
                          onClick={() =>
                            setCmpAnswers((prev) => ({ ...prev, [item.id]: btn.val }))
                          }
                          className={`flex-1 py-2 rounded-lg text-xs font-extrabold border cursor-pointer ${
                            active
                              ? btn.val === item.isTrue
                                ? 'bg-emerald-600 text-white border-emerald-700'
                                : 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-800 border-slate-300 hover:bg-emerald-50'
                          }`}
                        >
                          {btn.label}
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
                      <strong>{isCorrect ? 'Chuẩn rồi!' : 'Chú ý:'}</strong>{' '}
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
// BƯỚC 3: THỰC HÀNH BÀI 15 – 3 NHIỆM VỤ BIỂU THỨC TRÊN SCRATCH MÔ PHỎNG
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

export interface Lesson15PracticeViewProps {
  workspace: Lesson15WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson15WorkspaceState) => Lesson15WorkspaceState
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

export const Lesson15PracticeView: React.FC<Lesson15PracticeViewProps> = ({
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
    const idx = LESSON_15_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_15_TASKS[activeTaskIndex];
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

  function applyWorkspaceUpdate(nextWorkspace: Lesson15WorkspaceState) {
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
    const nextWorkspace: Lesson15WorkspaceState =
      activeTask.id === 'task-1'
        ? { ...workspace, task1Blocks: nextBlocks }
        : activeTask.id === 'task-2'
        ? { ...workspace, task2Blocks: nextBlocks }
        : { ...workspace, task3Blocks: nextBlocks };
    applyWorkspaceUpdate(nextWorkspace);
  }

  function handleChangeActiveVars(nextVars: string[]) {
    const nextWorkspace: Lesson15WorkspaceState =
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-15'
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
        lessonId: 'bai-15',
        taskId: activeTask.id,
        criteriaVersion: LESSON_15_CRITERIA_VERSION,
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
          task1Blocks: createInitialLesson15Task1Blocks(),
          task1Vars: ['A', 'B', 'Tổng'],
        };
      }
      if (activeTask.id === 'task-2') {
        return {
          ...prev,
          task2Blocks: createInitialLesson15Task2Blocks(),
          task2Vars: ['Điểm'],
        };
      }
      return {
        ...prev,
        task3Blocks: createInitialLesson15Task3Blocks(),
        task3Vars: ['Vòng 1', 'Vòng 2', 'Tổng'],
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

  const lesson15SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-15'
  ).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_15_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson15SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_15_TASKS.length - 1 ? (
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
          allowCompareCondition
          defaultConditionKind="compare"
          sayPresets={activeTask.sayPresets}
          onProgramExecuted={() =>
            onUpdateWorkspace((prev) => ({
              ...prev,
              executedTasks: { ...prev.executedTasks, [activeTask.id]: true },
            }))
          }
          programTitle="Chương trình sử dụng biểu thức"
        />
      </PracticeTaskTemplate>
    </div>
  );
};
