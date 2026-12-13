import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Play,
  Repeat,
  Sparkles,
} from 'lucide-react';
import {
  LESSON_11_COUNT_QUIZ,
  LESSON_11_CRITERIA_VERSION,
  LESSON_11_EXPLORE_CONCEPTS,
  LESSON_11_IDENTIFY_ITEMS,
  LESSON_11_TASKS,
  Lesson11WorkspaceState,
  createInitialLesson11Task1Blocks,
  createInitialLesson11Task2Blocks,
  createInitialLesson11Task3Blocks,
} from '../data/lesson11';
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
// BƯỚC 1: KHÁM PHÁ BÀI 11 – CẤU TRÚC LẶP
// =========================================================================
export const Lesson11ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [compareRuns, setCompareRuns] = useState<number>(4);
  const [animStep, setAnimStep] = useState<number>(0);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="guide" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 1: Khám phá — Cấu trúc lặp với số lần xác định
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Nhận biết hành động lặp lại và so sánh sự gọn gàng khi dùng khối Lặp lại [n] lần.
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

        {/* 3 thẻ kiến thức cốt lõi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LESSON_11_EXPLORE_CONCEPTS.map((c) => (
            <div
              key={c.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-orange-700 font-extrabold text-sm">
                <Repeat size={17} />
                <span>{c.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {c.summary}
              </p>
              <div className="bg-white border border-orange-200 rounded-xl px-3 py-2 text-xs text-orange-950 font-semibold">
                {c.example}
              </div>
            </div>
          ))}
        </div>

        {/* So sánh trực quan 2 chương trình: Viết dài vs Dùng khối Lặp */}
        <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                So sánh trực tiếp: Không dùng lệnh lặp vs Dùng khối Lặp lại
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                Thử đổi số lần thực hiện để thấy sự khác biệt về số khối lệnh giữa 2 cách!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700">
                Số lần lặp:
              </span>
              {[3, 4, 5, 6].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setCompareRuns(n);
                    setAnimStep(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    compareRuns === n
                      ? 'bg-orange-600 text-white'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  {n} lần
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Cách 1: Viết tay dài dòng */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-rose-700">
                  Cách 1: Ghép tay nhiều lệnh giống nhau
                </span>
                <span className="text-rose-700 tabular-nums">
                  Tốn {compareRuns * 2} khối
                </span>
              </div>
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                {Array.from({ length: compareRuns }).map((_, i) => (
                  <div
                    key={i}
                    className={`space-y-1 p-1.5 rounded-xl ${
                      animStep === i + 1
                        ? 'bg-amber-100 ring-2 ring-amber-400'
                        : ''
                    }`}
                  >
                    <div className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                      Di chuyển 50 bước (lần {i + 1})
                    </div>
                    <div className="px-2.5 py-1 rounded-lg bg-fuchsia-600 text-white text-xs font-bold">
                      Phát âm thanh "Vỗ tay" (lần {i + 1})
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cách 2: Dùng khối Lặp lại */}
            <div className="bg-white border-2 border-emerald-300 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-emerald-700">
                    Cách 2: Dùng cấu trúc Lặp lại
                  </span>
                  <span className="text-emerald-700 tabular-nums">
                    Chỉ tốn 3 khối!
                  </span>
                </div>

                <div className="bg-orange-50 border-2 border-orange-400 rounded-2xl p-3 space-y-2">
                  <div className="px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-extrabold">
                    Lặp lại {compareRuns} lần
                  </div>
                  <div className="ml-4 pl-3 border-l-4 border-orange-400 space-y-1.5">
                    <div className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold">
                      Di chuyển 50 bước
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-fuchsia-600 text-white text-xs font-bold">
                      Phát âm thanh "Vỗ tay"
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-orange-500 text-white text-[11px] font-bold inline-block">
                    ↺ Hết 1 vòng lặp
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5 text-xs text-emerald-950">
                <span className="font-bold">
                  Tổng quãng đường cả 2 cách: {compareRuns * 50} bước (
                  {animStep > 0 ? `đang ở lượt ${animStep}/${compareRuns}` : 'kết quả như nhau'})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setAnimStep((prev) => (prev >= compareRuns ? 1 : prev + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 cursor-pointer"
                >
                  <Play size={12} />
                  <span>Đếm từng vòng</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />
      </div>
    </div>
  );
};

// =========================================================================
// BƯỚC 2: LUYỆN TẬP BÀI 11 (TRÒ CHƠI CỦNG CỐ)
// =========================================================================
export const Lesson11GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [identifyPicks, setIdentifyPicks] = useState<Record<string, boolean>>(
    {}
  );
  const [countAnswers, setCountAnswers] = useState<Record<string, number>>({});

  const idCorrectCount = LESSON_11_IDENTIFY_ITEMS.filter(
    (item) => identifyPicks[item.id] === item.isRepetitive
  ).length;
  const quizCorrectCount = LESSON_11_COUNT_QUIZ.filter(
    (item) => countAnswers[item.id] === item.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Trò chơi 1: Nhận diện hành động lặp lại */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-orange-700">
              Trò chơi 1 · Nhận biết hành động lặp lại
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Tình huống nào nên dùng khối lệnh Lặp lại? ({idCorrectCount}/
              {LESSON_11_IDENTIFY_ITEMS.length} đúng)
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {LESSON_11_IDENTIFY_ITEMS.map((item) => {
            const picked = identifyPicks[item.id];
            const answered = typeof picked === 'boolean';
            const correct = answered && picked === item.isRepetitive;
            return (
              <div
                key={item.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <p className="text-sm font-bold text-slate-900 leading-snug">
                  {item.statement}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setIdentifyPicks((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                      picked === true
                        ? item.isRepetitive
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : 'bg-rose-600 border-rose-700 text-white'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-orange-50'
                    }`}
                  >
                    Nên dùng lệnh Lặp
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIdentifyPicks((prev) => ({
                        ...prev,
                        [item.id]: false,
                      }))
                    }
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                      picked === false
                        ? !item.isRepetitive
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : 'bg-rose-600 border-rose-700 text-white'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-blue-50'
                    }`}
                  >
                    Chỉ làm 1 lần (Tuần tự)
                  </button>
                </div>
                {answered && (
                  <div
                    className={`text-xs font-semibold px-3 py-2 rounded-xl ${
                      correct
                        ? 'bg-emerald-100 text-emerald-950'
                        : 'bg-amber-100 text-amber-950'
                    }`}
                  >
                    {correct ? 'Chính xác! ' : 'Xem lại nhé: '}
                    {item.reason}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Trò chơi 2: Đếm kết quả vòng lặp & So sánh rút gọn */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-blue-700">
              Trò chơi 2 · Đếm bước lặp & So sánh rút gọn chương trình
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Đúng {quizCorrectCount}/{LESSON_11_COUNT_QUIZ.length} câu hỏi
            </h2>
          </div>
          <Sparkles size={20} className="text-amber-500" />
        </div>

        <div className="space-y-4">
          {LESSON_11_COUNT_QUIZ.map((q, idx) => {
            const chosen = countAnswers[q.id];
            const answered = typeof chosen === 'number';
            return (
              <div
                key={q.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="bg-white border border-orange-200 rounded-xl p-3 font-mono text-xs text-slate-800 space-y-1">
                  {q.codeLines.map((line) => (
                    <div key={line} className="font-bold">
                      {line}
                    </div>
                  ))}
                </div>
                <div className="text-sm font-extrabold text-slate-900">
                  Câu {idx + 1}: {q.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setCountAnswers((prev) => ({
                            ...prev,
                            [q.id]: optIdx,
                          }))
                        }
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
                          !answered
                            ? 'bg-white border-slate-200 hover:border-blue-400 text-slate-800'
                            : isPicked && isCorrect
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                            : isPicked && !isCorrect
                            ? 'bg-rose-50 border-rose-400 text-rose-950'
                            : isCorrect
                            ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-500'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`text-xs font-semibold px-3 py-2 rounded-xl ${
                      chosen === q.correctIndex
                        ? 'bg-emerald-100 text-emerald-950'
                        : 'bg-amber-100 text-amber-950'
                    }`}
                  >
                    {chosen === q.correctIndex ? 'Chính xác! ' : 'Giải thích: '}
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onGoToTasks}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-extrabold hover:bg-blue-700 cursor-pointer"
          >
            <span>Sang Bước 3: Thực hành lập trình với khối Lặp lại</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// BƯỚC 3: THỰC HÀNH BÀI 11 (3 NHIỆM VỤ LẬP TRÌNH CẤU TRÚC LẶP)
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

export interface Lesson11PracticeViewProps {
  workspace: Lesson11WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson11WorkspaceState) => Lesson11WorkspaceState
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

export const Lesson11PracticeView: React.FC<Lesson11PracticeViewProps> = ({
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
    const idx = LESSON_11_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_11_TASKS[activeTaskIndex];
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
    const nextWorkspace: Lesson11WorkspaceState =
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-11'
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
        lessonId: 'bai-11',
        taskId: activeTask.id,
        criteriaVersion: LESSON_11_CRITERIA_VERSION,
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
        return { ...prev, task1Blocks: createInitialLesson11Task1Blocks() };
      }
      if (activeTask.id === 'task-2') {
        return { ...prev, task2Blocks: createInitialLesson11Task2Blocks() };
      }
      return { ...prev, task3Blocks: createInitialLesson11Task3Blocks() };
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

  const lesson11SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-11'
  ).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_11_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson11SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_11_TASKS.length - 1 ? (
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
              <span>Sang Bước 4: Tự đánh giá & 5 câu hỏi củng cố</span>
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
          sayPresets={activeTask.sayPresets}
          onProgramExecuted={() =>
            onUpdateWorkspace((prev) => ({
              ...prev,
              executedTasks: { ...prev.executedTasks, [activeTask.id]: true },
            }))
          }
          programTitle="Chương trình sử dụng cấu trúc lặp"
        />
      </PracticeTaskTemplate>
    </div>
  );
};
