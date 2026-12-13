import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  Compass,
  PenTool,
  Sparkles,
} from 'lucide-react';
import {
  LESSON_12_CRITERIA_VERSION,
  LESSON_12_DEBUG_QUIZ,
  LESSON_12_POLYGON_FORMULAS,
  LESSON_12_TASKS,
  Lesson12WorkspaceState,
  createInitialLesson12Task1Blocks,
  createInitialLesson12Task2Blocks,
  createInitialLesson12Task3Blocks,
} from '../data/lesson12';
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

function buildRegularPolygonSvgPoints(
  sides: number,
  cx: number,
  cy: number,
  radius: number
): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i += 1) {
    const theta = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    const px = cx + Math.cos(theta) * radius;
    const py = cy + Math.sin(theta) * radius;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  return pts.join(' ');
}

// =========================================================================
// BƯỚC 1: KHÁM PHÁ BÀI 12 – THỰC HÀNH SỬ DỤNG LỆNH LẶP
// =========================================================================
export const Lesson12ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [selectedShapeId, setSelectedShapeId] = useState<string>('square');
  const activeShape =
    LESSON_12_POLYGON_FORMULAS.find((s) => s.id === selectedShapeId) ||
    LESSON_12_POLYGON_FORMULAS[1];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="guide" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 1: Khám phá — Vẽ hình bằng lệnh lặp & Bút vẽ
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Kết hợp nhóm lệnh Bút vẽ, Di chuyển, Xoay và Lặp lại để nhân vật tự vẽ hình học đều khép kín.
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

        {/* 3 thẻ ghi nhớ vàng */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm">
              <PenTool size={16} />
              <span>1. Bật Bút vẽ trước vòng lặp</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Muốn nhân vật để lại nét vẽ khi di chuyển, cần ghép <strong>Chọn màu bút</strong> và <strong>Đặt bút vẽ</strong> phía trên khối Lặp lại.
            </p>
          </div>
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-blue-800 font-extrabold text-sm">
              <Compass size={16} />
              <span>2. Quy tắc vàng vẽ đa giác đều</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Số lần lặp = <strong>Số cạnh</strong>; Góc xoay mỗi đỉnh ={' '}
              <strong>360° ÷ Số cạnh</strong> để hình khép kín đẹp mắt.
            </p>
          </div>
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-800 font-extrabold text-sm">
              <Bug size={16} />
              <span>3. Mẹo tự sửa lỗi vòng lặp</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Không thấy nét → kiểm tra <strong>Đặt bút vẽ</strong>. Hình bị hở → kiểm tra <strong>Số lần lặp</strong>. Hình méo → kiểm tra <strong>Góc xoay</strong>.
            </p>
          </div>
        </div>

        {/* Máy tính góc xoay đa giác đều tương tác */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Bảng tương tác: Chọn hình muốn vẽ để xem công thức lặp
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Nhấp từng hình bên dưới để quan sát số lần lặp và góc xoay tương ứng.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {LESSON_12_POLYGON_FORMULAS.map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => setSelectedShapeId(sh.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                    selectedShapeId === sh.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-slate-300 text-slate-800 hover:bg-blue-50'
                  }`}
                >
                  {sh.name} ({sh.sides} cạnh)
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 220 170"
                className="w-52 h-40"
                role="img"
                aria-label={`Minh họa ${activeShape.name}`}
              >
                <polygon
                  points={buildRegularPolygonSvgPoints(
                    activeShape.sides,
                    110,
                    86,
                    58
                  )}
                  fill="#DBEAFE"
                  stroke="#2563EB"
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
                <text
                  x={110}
                  y={90}
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight="800"
                  fill="#1E3A8A"
                >
                  {activeShape.sides} cạnh · {activeShape.angle}°
                </text>
              </svg>
              <div className="text-xs font-extrabold text-blue-800">
                Công thức: {activeShape.formula}
              </div>
            </div>

            <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
              <div className="text-sm font-extrabold text-slate-900">
                Mẫu khối lệnh vẽ {activeShape.name}:
              </div>
              <div className="space-y-1.5">
                <div className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold inline-block">
                  Đặt bút vẽ
                </div>
                <div className="bg-orange-50 border-2 border-orange-400 rounded-xl p-2.5 space-y-1.5">
                  <div className="px-3 py-1 rounded-lg bg-orange-500 text-white text-xs font-extrabold">
                    Lặp lại {activeShape.sides} lần
                  </div>
                  <div className="ml-4 pl-3 border-l-4 border-orange-400 space-y-1">
                    <div className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                      Di chuyển {activeShape.steps} bước
                    </div>
                    <div className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                      Xoay phải ↻ {activeShape.angle}°
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 font-semibold pt-1">
                {activeShape.summary}
              </p>
            </div>
          </div>
        </div>

        <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />
      </div>
    </div>
  );
};

// =========================================================================
// BƯỚC 2: LUYỆN TẬP BÀI 12 (TRÒ CHƠI TÍNH GÓC & BẮT LỖI LẶP)
// =========================================================================
export const Lesson12GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [anglePicks, setAnglePicks] = useState<Record<string, number>>({});
  const [debugAnswers, setDebugAnswers] = useState<Record<string, number>>({});

  const angleQuestions = [
    { id: 'a1', shape: 'Hình tam giác đều (3 cạnh)', correct: 120 },
    { id: 'a2', shape: 'Hình vuông (4 cạnh)', correct: 90 },
    { id: 'a3', shape: 'Hình lục giác đều (6 cạnh)', correct: 60 },
  ];

  const angleCorrectCount = angleQuestions.filter(
    (q) => anglePicks[q.id] === q.correct
  ).length;
  const debugCorrectCount = LESSON_12_DEBUG_QUIZ.filter(
    (q) => debugAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Trò chơi 1: Chọn đúng góc xoay */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div>
          <div className="text-xs font-bold text-emerald-700">
            Trò chơi 1 · Thử tài tính góc xoay (360° ÷ số cạnh)
          </div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Chọn đúng góc xoay cho từng hình ({angleCorrectCount}/
            {angleQuestions.length} đúng)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {angleQuestions.map((q) => {
            const picked = anglePicks[q.id];
            return (
              <div
                key={q.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="text-sm font-extrabold text-slate-900">
                  {q.shape}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[60, 72, 90, 120].map((deg) => {
                    const isPicked = picked === deg;
                    const isCorrect = deg === q.correct;
                    return (
                      <button
                        key={deg}
                        type="button"
                        onClick={() =>
                          setAnglePicks((prev) => ({ ...prev, [q.id]: deg }))
                        }
                        className={`py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${
                          !picked
                            ? 'bg-white border-slate-300 text-slate-800 hover:bg-blue-50'
                            : isPicked && isCorrect
                            ? 'bg-emerald-600 border-emerald-700 text-white'
                            : isPicked && !isCorrect
                            ? 'bg-rose-600 border-rose-700 text-white'
                            : isCorrect
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-400'
                        }`}
                      >
                        Xoay {deg}°
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <div
                    className={`text-xs font-bold ${
                      picked === q.correct
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {picked === q.correct
                      ? `Chính xác! Đúng góc ${q.correct}°.`
                      : `Chưa đúng — đáp án là ${q.correct}°.`}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Trò chơi 2: Bắt lỗi chương trình lặp vẽ hình */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-rose-700">
              Trò chơi 2 · Thám tử bắt lỗi chương trình sử dụng lệnh lặp
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Phát hiện lỗi đúng {debugCorrectCount}/{LESSON_12_DEBUG_QUIZ.length} chương trình
            </h2>
          </div>
          <Sparkles size={20} className="text-amber-500" />
        </div>

        <div className="space-y-4">
          {LESSON_12_DEBUG_QUIZ.map((q, idx) => {
            const chosen = debugAnswers[q.id];
            const answered = typeof chosen === 'number';
            return (
              <div
                key={q.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-64 shrink-0 bg-white border border-rose-200 rounded-xl p-3 space-y-1">
                    <div className="text-[11px] font-extrabold text-blue-700">
                      Mục tiêu: {q.goal}
                    </div>
                    {q.buggyCode.map((line) => (
                      <div
                        key={line}
                        className="font-mono text-xs font-bold text-slate-800"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                  <div className="flex-1 space-y-2.5">
                    <div className="text-sm font-extrabold text-slate-900">
                      Tình huống {idx + 1}: {q.question}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setDebugAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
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
                        {chosen === q.correctIndex ? 'Chính xác! ' : 'Gợi ý: '}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                </div>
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
            <span>Sang Bước 3: Thực hành vẽ hình & Sửa lỗi vòng lặp</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// BƯỚC 3: THỰC HÀNH BÀI 12 (3 NHIỆM VỤ VẼ HÌNH & SỬA LỖI LẶP)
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

export interface Lesson12PracticeViewProps {
  workspace: Lesson12WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson12WorkspaceState) => Lesson12WorkspaceState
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

export const Lesson12PracticeView: React.FC<Lesson12PracticeViewProps> = ({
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
    const idx = LESSON_12_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_12_TASKS[activeTaskIndex];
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
    const nextWorkspace: Lesson12WorkspaceState =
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-12'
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
        lessonId: 'bai-12',
        taskId: activeTask.id,
        criteriaVersion: LESSON_12_CRITERIA_VERSION,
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
        return { ...prev, task1Blocks: createInitialLesson12Task1Blocks() };
      }
      if (activeTask.id === 'task-2') {
        return { ...prev, task2Blocks: createInitialLesson12Task2Blocks() };
      }
      return { ...prev, task3Blocks: createInitialLesson12Task3Blocks() };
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

  const lesson12SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-12'
  ).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_12_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson12SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_12_TASKS.length - 1 ? (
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
          programTitle="Chương trình vẽ hình bằng lệnh lặp"
        />
      </PracticeTaskTemplate>
    </div>
  );
};
