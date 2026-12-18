import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ListOrdered,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  LESSON_10_CRITERIA_VERSION,
  LESSON_10_EXPLORE_CONCEPTS,
  LESSON_10_ORDER_SCENARIOS,
  LESSON_10_PREDICT_ITEMS,
  LESSON_10_TASKS,
  Lesson10WorkspaceState,
  createInitialLesson10Task1Blocks,
  createInitialLesson10Task2Blocks,
  createInitialLesson10Task3Blocks,
} from '../data/lesson10';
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
// BƯỚC 1: KHÁM PHÁ BÀI 10 – CẤU TRÚC TUẦN TỰ
// =========================================================================
export const Lesson10ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [demoMode, setDemoMode] = useState<'right' | 'wrong'>('right');
  const [demoStep, setDemoStep] = useState<number>(0);

  const demoSteps =
    demoMode === 'right'
      ? [
          {
            label: 'Bước 1: Di chuyển 100 bước tới Bảng lớp',
            desc: 'Mèo Bít đi thẳng từ đầu lớp đến đứng trước Bảng lớp.',
            catX: 'translate-x-28',
            bubble: '',
          },
          {
            label: 'Bước 2: Nói "Em chào cô ạ!"',
            desc: 'Đứng ngay trước bảng, Mèo Bít lễ phép chào cô giáo.',
            catX: 'translate-x-28',
            bubble: 'Em chào cô ạ!',
          },
          {
            label: 'Bước 3: Phát âm thanh "Vỗ tay"',
            desc: 'Cả lớp vỗ tay hoan nghênh đúng kịch bản!',
            catX: 'translate-x-28',
            bubble: '♪ Vỗ tay hoan nghênh!',
          },
        ]
      : [
          {
            label: 'Bước 1 (Sai thứ tự): Nói "Hoàn thành!"',
            desc: 'Mèo Bít mới đứng ở cửa đã vội nói "Hoàn thành!" khi chưa làm gì.',
            catX: 'translate-x-0',
            bubble: 'Hoàn thành! (Chưa đi mà?)',
          },
          {
            label: 'Bước 2 (Sai thứ tự): Xoay phải 90° trước khi đi',
            desc: 'Vì xoay sớm nên Mèo Bít quay mặt xuống đất thay vì đi tới bảng!',
            catX: 'translate-x-4 translate-y-4',
            bubble: 'Ôi đi nhầm hướng rồi!',
          },
          {
            label: 'Kết luận của Robot Bít Bốp',
            desc: 'Đổi thứ tự lệnh sẽ làm kết quả sai hoàn toàn. Luôn xếp lệnh theo đúng trình tự từ trên xuống!',
            catX: 'translate-x-4 translate-y-4',
            bubble: 'Cần xếp lại thứ tự!',
          },
        ];

  const activeDemo = demoSteps[demoStep] || demoSteps[0];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <RobotMascot mood="guide" size="sm" className="shrink-0" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Bước 1: Khám phá — Cấu trúc tuần tự trong lập trình
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Hiểu cách máy tính đọc và thực hiện từng khối lệnh lần lượt từ trên xuống dưới.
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
          {LESSON_10_EXPLORE_CONCEPTS.map((c) => (
            <div
              key={c.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-blue-700 font-extrabold text-sm">
                <ListOrdered size={17} />
                <span>{c.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {c.summary}
              </p>
              <div className="bg-white border border-blue-100 rounded-xl px-3 py-2 text-xs text-blue-900 font-semibold">
                {c.example}
              </div>
            </div>
          ))}
        </div>

        {/* Tình huống tương tác so sánh Đúng thứ tự vs Sai thứ tự */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Thử nghiệm trực quan: Điều gì xảy ra khi đổi thứ tự lệnh?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Chọn 1 trong 2 kịch bản rồi bấm từng bước để xem Mèo Bít thực hiện.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setDemoMode('right');
                  setDemoStep(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                  demoMode === 'right'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                Kịch bản A: Đúng thứ tự
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemoMode('wrong');
                  setDemoStep(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                  demoMode === 'wrong'
                    ? 'bg-rose-600 text-white'
                    : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                Kịch bản B: Sai thứ tự
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 space-y-2">
              {demoSteps.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => setDemoStep(idx)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                    demoStep === idx
                      ? demoMode === 'right'
                        ? 'bg-emerald-600 border-emerald-700 text-white'
                        : 'bg-rose-600 border-rose-700 text-white'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                  }`}
                >
                  {st.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDemoStep((prev) => (prev + 1) % demoSteps.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold hover:bg-blue-700 cursor-pointer"
              >
                <Play size={14} />
                <span>Chạy bước tiếp theo</span>
              </button>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="h-32 bg-gradient-to-b from-sky-50 to-amber-50 border border-slate-200 rounded-xl relative overflow-hidden flex items-center px-6">
                <div className="absolute right-6 top-1/2 -translate-y-1/2 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold border-2 border-amber-700">
                  Bảng lớp
                </div>
                <div
                  className={`transition-transform duration-500 flex flex-col items-center ${activeDemo.catX}`}
                >
                  {activeDemo.bubble && (
                    <div className="mb-1 px-2.5 py-1 rounded-xl bg-white border border-violet-400 text-[11px] font-bold text-violet-900 shadow-2xs whitespace-nowrap">
                      {activeDemo.bubble}
                    </div>
                  )}
                  <div className="w-11 h-11 rounded-full bg-orange-500 border-2 border-white shadow-xs flex items-center justify-center text-white font-extrabold text-xs">
                    Mèo
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-semibold">
                {activeDemo.desc}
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
// BƯỚC 2: LUYỆN TẬP BÀI 10 (TRÒ CHƠI CỦNG CỐ)
// =========================================================================
export const Lesson10GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const scenario = LESSON_10_ORDER_SCENARIOS[0];
  const [orderedSteps, setOrderedSteps] = useState<string[]>(
    scenario.scrambledOrder
  );
  const [orderChecked, setOrderChecked] = useState(false);

  const [predictAnswers, setPredictAnswers] = useState<Record<string, number>>(
    {}
  );

  const isOrderCorrect = orderedSteps.every(
    (s, i) => s === scenario.stepsInCorrectOrder[i]
  );

  function moveOrderItem(idx: number, delta: -1 | 1) {
    const next = idx + delta;
    if (next < 0 || next >= orderedSteps.length) return;
    const copy = [...orderedSteps];
    const [moved] = copy.splice(idx, 1);
    copy.splice(next, 0, moved);
    setOrderedSteps(copy);
    setOrderChecked(false);
  }

  const predictCorrectCount = LESSON_10_PREDICT_ITEMS.filter(
    (item) => predictAnswers[item.id] === item.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Trò chơi 1: Sắp xếp thứ tự tuần tự */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-violet-700">
              Trò chơi 1 · Sắp xếp kịch bản tuần tự
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {scenario.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderedSteps(scenario.scrambledOrder);
              setOrderChecked(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Xáo lại</span>
          </button>
        </div>

        <div className="space-y-2">
          {orderedSteps.map((step, idx) => {
            const correctHere =
              orderChecked && step === scenario.stepsInCorrectOrder[idx];
            return (
              <div
                key={step}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-2 text-sm font-bold ${
                  orderChecked
                    ? correctHere
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Lên trên"
                    disabled={idx === 0}
                    onClick={() => moveOrderItem(idx, -1)}
                    className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    aria-label="Xuống dưới"
                    disabled={idx === orderedSteps.length - 1}
                    onClick={() => moveOrderItem(idx, 1)}
                    className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setOrderChecked(true)}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-extrabold hover:bg-blue-700 cursor-pointer"
          >
            Kiểm tra thứ tự
          </button>
          {orderChecked && (
            <span
              className={`text-sm font-bold inline-flex items-center gap-1.5 ${
                isOrderCorrect ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {isOrderCorrect ? (
                <>
                  <CheckCircle2 size={17} />
                  <span>Chính xác! Các bước đã xếp đúng thứ tự tuần tự.</span>
                </>
              ) : (
                <>
                  <XCircle size={17} />
                  <span>
                    Còn bước chưa đúng vị trí (màu đỏ). Em hãy dùng mũi tên ↑ ↓ đổi lại nhé!
                  </span>
                </>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Trò chơi 2: Đoán hành động & Tìm lỗi thứ tự */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-blue-700">
              Trò chơi 2 · Đọc khối lệnh đoán kết quả & Bắt lỗi thứ tự
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Em đã trả lời đúng {predictCorrectCount}/{LESSON_10_PREDICT_ITEMS.length} tình huống
            </h2>
          </div>
          <Sparkles size={20} className="text-amber-500" />
        </div>

        <div className="space-y-4">
          {LESSON_10_PREDICT_ITEMS.map((item, idx) => {
            const chosen = predictAnswers[item.id];
            const answered = typeof chosen === 'number';
            return (
              <div
                key={item.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-64 shrink-0 bg-white border border-blue-200 rounded-xl p-3 space-y-1.5">
                    <div className="text-[11px] font-extrabold text-amber-700">
                      🚩 Khi bấm Cờ xanh:
                    </div>
                    {item.blocksPreview.map((line) => (
                      <div
                        key={line}
                        className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
                      >
                        {line}
                      </div>
                    ))}
                  </div>

                  <div className="flex-1 space-y-2.5">
                    <div className="text-sm font-extrabold text-slate-900">
                      Tình huống {idx + 1}: {item.question}
                    </div>
                    <div className="space-y-2">
                      {item.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrect = optIdx === item.correctIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setPredictAnswers((prev) => ({
                                ...prev,
                                [item.id]: optIdx,
                              }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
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
                          chosen === item.correctIndex
                            ? 'bg-emerald-100 text-emerald-950'
                            : 'bg-amber-100 text-amber-950'
                        }`}
                      >
                        {chosen === item.correctIndex ? 'Chính xác! ' : 'Gợi ý: '}
                        {item.explanation}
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
            <span>Sang Bước 3: Thực hành lập trình Scratch mô phỏng</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// BƯỚC 3: THỰC HÀNH BÀI 10 (3 NHIỆM VỤ LẬP TRÌNH TUẦN TỰ)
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

export interface Lesson10PracticeViewProps {
  workspace: Lesson10WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson10WorkspaceState) => Lesson10WorkspaceState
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

export const Lesson10PracticeView: React.FC<Lesson10PracticeViewProps> = ({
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
    const idx = LESSON_10_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_10_TASKS[activeTaskIndex];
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
    const nextWorkspace: Lesson10WorkspaceState =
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-10'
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
        lessonId: 'bai-10',
        taskId: activeTask.id,
        criteriaVersion: LESSON_10_CRITERIA_VERSION,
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
        return { ...prev, task1Blocks: createInitialLesson10Task1Blocks() };
      }
      if (activeTask.id === 'task-2') {
        return { ...prev, task2Blocks: createInitialLesson10Task2Blocks() };
      }
      return { ...prev, task3Blocks: createInitialLesson10Task3Blocks() };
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

  const lesson10SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-10'
  ).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_10_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson10SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_10_TASKS.length - 1 ? (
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
          programTitle="Chương trình tuần tự của em"
        />
      </PracticeTaskTemplate>
    </div>
  );
};
