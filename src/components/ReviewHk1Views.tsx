import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  FolderTree,
  Globe,
  Lightbulb,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  LessonPpctMeta,
  PracticeAttemptRecord,
  TaskProgress,
  ValidationResult,
} from '../types/curriculum';
import {
  HK1_TASK1_CITATIONS,
  HK1_TASK1_COPYRIGHT_CASES,
  HK1_TASK1_KEYWORDS,
  HK1_TASK1_SOURCES,
  REVIEW_HK1_CRITERIA_VERSION,
  REVIEW_HK1_MINDMAP_TOPICS,
  REVIEW_HK1_QUESTION_BANK,
  REVIEW_HK1_TASKS,
  ReviewHk1WorkspaceState,
  createInitialHk1GraphicsCanvas,
  createInitialHk1Task2Nodes,
  createInitialHk1WordDoc,
} from '../data/reviewHk1';
import { LESSON_7_IMAGE_GALLERY } from '../data/lesson7';
import { AttemptRecordPayload } from './LessonChallengeView';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import {
  ReviewQuizAttemptSummary,
  ReviewQuizEngine,
} from './ReviewQuizEngine';
import { FileTreeSimulator } from './FileTreeSimulator';
import { MiniWordEditor } from './MiniWordEditor';
import { MiniGraphicsStudio } from './MiniGraphicsStudio';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { RobotMascot, RobotMood } from './RobotMascot';
import {
  CheckPedagogicalFeedback,
  buildCheckPedagogicalFeedback,
} from '../utils/pedagogicalFeedback';
import { formatDateTimeVN } from '../utils/storage';

// =====================================================================
// BƯỚC 1: KHÁM PHÁ – SƠ ĐỒ TƯ DUY TƯƠNG TÁC HỌC KỲ I (BÀI 1 – BÀI 9A)
// =====================================================================
export const ReviewHk1ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
  onOpenLesson?: (lessonId: string) => void;
}> = ({ lessonLabel, meta, onGoToPractice, onOpenLesson }) => {
  const [activeTopicId, setActiveTopicId] = useState<string>(
    REVIEW_HK1_MINDMAP_TOPICS[0].id
  );
  const [openedLessonIds, setOpenedLessonIds] = useState<string[]>(['bai-1']);

  const activeTopic =
    REVIEW_HK1_MINDMAP_TOPICS.find((t) => t.id === activeTopicId) ||
    REVIEW_HK1_MINDMAP_TOPICS[0];

  function handleSelectTopic(topicId: string) {
    setActiveTopicId(topicId);
    const found = REVIEW_HK1_MINDMAP_TOPICS.find((t) => t.id === topicId);
    if (found) {
      setOpenedLessonIds((prev) => {
        const next = new Set(prev);
        found.lessons.forEach((l) => next.add(l.lessonId));
        return Array.from(next);
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-50 via-blue-50 to-sky-50 border border-indigo-200 rounded-3xl p-5 flex flex-col md:flex-row items-center gap-5">
        <RobotMascot mood="happy" size="md" />
        <div className="flex-1 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            Hệ thống hóa kiến thức Học kỳ I (Bài 1 – Bài 9A)
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Sơ đồ tư duy 5 Chủ đề trọng tâm Học kỳ I
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Robot Bít Bốp gợi ý:</strong> Nhấn vào từng nhánh chủ đề bên dưới để điểm lại kiến thức cốt lõi từ Bài 1 đến Bài 9A. Nếu em muốn ôn kỹ lại bài nào, hãy bấm nút <strong>“Mở lại bài học”</strong> ngay trên thẻ bài đó!
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-5">
        <div className="flex flex-col items-center">
          <div className="px-5 py-2.5 rounded-2xl bg-indigo-700 text-white font-extrabold text-sm md:text-base shadow-sm text-center">
            ÔN TẬP HỌC KỲ I • TIN HỌC 5 (BÀI 1 – BÀI 9A)
          </div>
          <div className="w-0.5 h-5 bg-indigo-200" />
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {REVIEW_HK1_MINDMAP_TOPICS.map((topic) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className={`text-left p-3.5 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/80 shadow-sm'
                      : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border ${topic.badgeColor}`}
                    >
                      {topic.topicCode}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {topic.lessons.length} bài
                    </span>
                  </div>
                  <div className="font-extrabold text-xs md:text-sm text-slate-900 leading-snug">
                    {topic.topicName}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {topic.lessons.map((ls) => (
                      <span
                        key={ls.lessonId}
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                      >
                        {ls.lessonCode}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 md:p-5 space-y-4 ${activeTopic.accentBg}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                {activeTopic.topicCode}
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {activeTopic.topicName}
              </h3>
              <p className="text-sm text-slate-700 mt-0.5">
                {activeTopic.shortGoal}
              </p>
            </div>
            <div className="text-xs font-bold text-slate-600 bg-white/90 border border-slate-200 px-3 py-1.5 rounded-xl">
              Đã xem {openedLessonIds.length}/9 bài trong sơ đồ
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTopic.lessons.map((lesson) => (
              <div
                key={lesson.lessonId}
                className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div>
                    <span className="inline-block text-[11px] font-extrabold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 mr-1.5">
                      {lesson.lessonCode}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {lesson.weekLabel}
                    </span>
                    <h4 className="text-sm md:text-base font-extrabold text-slate-900 mt-1">
                      {lesson.title}
                    </h4>
                  </div>
                  <ul className="space-y-1.5 text-xs md:text-sm text-slate-700">
                    {lesson.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Mẹo ghi nhớ:</strong> {lesson.rememberTip}
                    </span>
                  </div>
                </div>

                {onOpenLesson && (
                  <div className="pt-2 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.lessonId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Mở lại {lesson.lessonCode}
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onGoToPractice}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-sm transition-colors"
        >
          Sang Bước 2: Luyện tập 15 câu hỏi tổng hợp
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// =====================================================================
// BƯỚC 2: LUYỆN TẬP TỔNG HỢP HK I (NGÂN HÀNG 30 CÂU, MỖI LƯỢT 15 CÂU)
// =====================================================================
export const ReviewHk1GamesView: React.FC<{
  onGoToTasks: () => void;
  onOpenLesson?: (lessonId: string) => void;
  onSummaryChange?: (summary: ReviewQuizAttemptSummary) => void;
}> = ({ onGoToTasks, onOpenLesson, onSummaryChange }) => {
  return (
    <ReviewQuizEngine
      title="Luyện tập tổng hợp Học kỳ I (Bài 1 – Bài 9A)"
      subtitle="Mỗi lượt gồm 15 câu hỏi được chọn cân đối từ ngân hàng 30 câu (Trắc nghiệm, Đúng/Sai, Ghép nối, Sắp xếp, Tình huống)."
      questionBank={REVIEW_HK1_QUESTION_BANK}
      roundSize={15}
      onGoToTasks={onGoToTasks}
      onOpenLesson={onOpenLesson}
      onSummaryChange={onSummaryChange}
    />
  );
};

// =====================================================================
// BƯỚC 3: THỰC HÀNH TỔNG HỢP HỌC KỲ I (3 NHIỆM VỤ)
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

export const ReviewHk1PracticeView: React.FC<{
  workspace: ReviewHk1WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: ReviewHk1WorkspaceState) => ReviewHk1WorkspaceState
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
      REVIEW_HK1_TASKS.find((t) => t.id === activeTaskId) ||
      REVIEW_HK1_TASKS[0],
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'on-tap-hk1'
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
        lessonId: 'on-tap-hk1',
        taskId: activeTask.id,
        criteriaVersion: REVIEW_HK1_CRITERIA_VERSION,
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
          task1KeywordId: '',
          task1SelectedSourceIds: [],
          task1CopyrightChoices: {},
          task1CitationId: '',
        };
      }
      if (activeTask.id === 'task-2') {
        return {
          ...prev,
          task2Nodes: createInitialHk1Task2Nodes(),
        };
      }
      if (prev.task3Mode === 'word') {
        return {
          ...prev,
          task3WordDoc: createInitialHk1WordDoc(),
          task3WordTitle: 'Góc học tập xanh – sạch – đẹp lớp 5',
          task3WordBody:
            'Bỏ rác đúng nơi quy định sau mỗi giờ ra chơi.\nKhóa vòi nước và tắt quạt điện khi rời khỏi lớp.',
          task3WordFooter:
            'Nhóm tuyên truyền lớp 5 – Trường Tiểu học Thuận Giao',
          task3WordBulletEnabled: false,
          task3WordImageTheme: 'green',
          task3WordImageLabel: 'Minh họa trường học xanh – sạch – đẹp',
          task3WordFileName: 'SanPham_HK1_TruongXanh.docx',
          task3WordSaved: false,
        };
      }
      return {
        ...prev,
        task3Canvas: createInitialHk1GraphicsCanvas(),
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

  const completedTasksCount = REVIEW_HK1_TASKS.filter(
    (t) => taskProgress[t.id]?.completed
  ).length;
  const sessionRunsForTask = sessionRecords.filter(
    (r) => r.lessonId === 'on-tap-hk1' && r.taskId === activeTask.id
  ).length;

  const nextTask = REVIEW_HK1_TASKS.find(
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
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs md:text-sm"
      >
        Sang Bước 4: Tự đánh giá HK I
        <ArrowRight className="w-4 h-4" />
      </button>
    )
  ) : undefined;

  const renderTask1Workspace = () => {
    const toggleSource = (sourceId: string) => {
      recordInteraction(true);
      onUpdateWorkspace((prev) => {
        const exists = prev.task1SelectedSourceIds.includes(sourceId);
        return {
          ...prev,
          task1SelectedSourceIds: exists
            ? prev.task1SelectedSourceIds.filter((id) => id !== sourceId)
            : [...prev.task1SelectedSourceIds, sourceId],
        };
      });
    };

    return (
      <div className="space-y-5">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <Search className="w-4 h-4 text-blue-600" />
            1. Chọn từ khóa tìm kiếm phù hợp nhất cho tờ rơi “Bảo vệ nguồn nước sạch ở trường học”
          </div>
          <div className="grid grid-cols-1 gap-2">
            {HK1_TASK1_KEYWORDS.map((kw) => {
              const selected = workspace.task1KeywordId === kw.id;
              return (
                <button
                  key={kw.id}
                  type="button"
                  onClick={() => {
                    recordInteraction(true);
                    onUpdateWorkspace((prev) => ({
                      ...prev,
                      task1KeywordId: kw.id,
                    }));
                  }}
                  className={`text-left px-3.5 py-2.5 rounded-xl border-2 text-xs md:text-sm font-semibold transition-all ${
                    selected
                      ? 'border-blue-600 bg-blue-50 text-blue-900'
                      : 'border-slate-200 bg-white hover:border-blue-300 text-slate-700'
                  }`}
                >
                  <span className="inline-block mr-2 font-extrabold">
                    {selected ? '●' : '○'}
                  </span>
                  “{kw.text}”
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Globe className="w-4 h-4 text-cyan-600" />
              2. Đánh dấu chọn đúng 2 nguồn tin đáng tin cậy
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
              Đang chọn: {workspace.task1SelectedSourceIds.length} nguồn
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {HK1_TASK1_SOURCES.map((src) => {
              const checked = workspace.task1SelectedSourceIds.includes(src.id);
              return (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => toggleSource(src.id)}
                  className={`text-left p-3.5 rounded-2xl border-2 transition-all space-y-1.5 ${
                    checked
                      ? 'border-cyan-600 bg-cyan-50/70'
                      : 'border-slate-200 bg-white hover:border-cyan-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-cyan-800 bg-cyan-100/80 px-2 py-0.5 rounded">
                      {src.domain}
                    </span>
                    <span
                      className={`text-xs font-extrabold px-2 py-0.5 rounded ${
                        checked
                          ? 'bg-cyan-600 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {checked ? '✓ Đã chọn' : 'Chọn'}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {src.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {src.snippet}
                  </p>
                  <div className="text-[11px] font-semibold text-slate-500 pt-1">
                    {src.authorNote}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-rose-600" />
            3. Phân loại 3 tình huống sử dụng nội dung số theo quy định bản quyền
          </div>
          <div className="space-y-2.5">
            {HK1_TASK1_COPYRIGHT_CASES.map((item, idx) => {
              const picked = workspace.task1CopyrightChoices[item.id];
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2"
                >
                  <div className="text-xs md:text-sm font-bold text-slate-800">
                    Tình huống {idx + 1}: {item.statement}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        {
                          id: 'allowed',
                          label: 'Được phép (tự tạo)',
                          activeCls:
                            'bg-emerald-600 text-white border-emerald-600',
                        },
                        {
                          id: 'need-credit',
                          label: 'Dùng học tập – cần ghi nguồn',
                          activeCls: 'bg-amber-600 text-white border-amber-600',
                        },
                        {
                          id: 'violation',
                          label: 'Vi phạm bản quyền',
                          activeCls: 'bg-rose-600 text-white border-rose-600',
                        },
                      ] as const
                    ).map((opt) => {
                      const isActive = picked === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            recordInteraction(true);
                            onUpdateWorkspace((prev) => ({
                              ...prev,
                              task1CopyrightChoices: {
                                ...prev.task1CopyrightChoices,
                                [item.id]: opt.id,
                              },
                            }));
                          }}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-extrabold transition-colors ${
                            isActive
                              ? opt.activeCls
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="text-sm font-extrabold text-slate-900">
            4. Chọn dòng chú thích ghi nguồn ảnh đúng quy định để đặt dưới hình minh họa:
          </div>
          <div className="space-y-2">
            {HK1_TASK1_CITATIONS.map((cit) => {
              const selected = workspace.task1CitationId === cit.id;
              return (
                <button
                  key={cit.id}
                  type="button"
                  onClick={() => {
                    recordInteraction(true);
                    onUpdateWorkspace((prev) => ({
                      ...prev,
                      task1CitationId: cit.id,
                    }));
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs md:text-sm font-semibold transition-all ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                      : 'border-slate-200 bg-white hover:border-indigo-300 text-slate-700'
                  }`}
                >
                  <span className="inline-block mr-2 font-extrabold">
                    {selected ? '●' : '○'}
                  </span>
                  {cit.text}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderTask2Workspace = () => (
    <div className="space-y-3">
      <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs md:text-sm text-amber-900 flex items-start gap-2.5">
        <FolderTree className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>Mục tiêu sắp xếp cây thư mục:</strong> Mở <code>OnTap_HK1</code> → tạo 2 thư mục con <code>VanBan</code> và <code>HinhAnh</code> → chuyển 2 tệp <code>.docx</code> vào <code>VanBan</code>, chuyển <code>Poster_NuocSach.png</code> vào <code>HinhAnh</code> → xóa <code>TapTin_Rac</code>.
        </div>
      </div>
      <FileTreeSimulator
        nodes={workspace.task2Nodes}
        onChangeNodes={(nextNodes) => {
          recordInteraction(true);
          onUpdateWorkspace((prev) => ({ ...prev, task2Nodes: nextNodes }));
        }}
        initialFolderId="hk1-root"
      />
    </div>
  );

  const renderTask3Workspace = () => (
    <div className="space-y-4">
      <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 space-y-3">
        <div className="text-xs md:text-sm font-extrabold text-indigo-900">
          Chọn 1 trong 2 loại sản phẩm em muốn thực hiện (hệ thống chấm điểm theo đúng chế độ em đang chọn):
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setValidationResult(null);
              onUpdateWorkspace((prev) => ({ ...prev, task3Mode: 'word' }));
            }}
            className={`p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
              workspace.task3Mode === 'word'
                ? 'border-blue-600 bg-white shadow-sm'
                : 'border-slate-200 bg-white/70 hover:border-blue-300'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-900">
                Chế độ A: Sản phẩm Văn bản
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Tái sử dụng Trình soạn thảo Bài 6–7: định dạng tiêu đề, gạch đầu dòng, chèn ảnh và lưu tệp .docx.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setValidationResult(null);
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3Mode: 'graphics',
              }));
            }}
            className={`p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
              workspace.task3Mode === 'graphics'
                ? 'border-emerald-600 bg-white shadow-sm'
                : 'border-slate-200 bg-white/70 hover:border-emerald-300'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-900">
                Chế độ B: Sản phẩm Đồ họa
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Tái sử dụng Xưởng vẽ Bài 8A–9A: vẽ ≥ 3 hình khối (≥ 2 loại), tô màu, chèn chữ thông điệp và lưu tệp.
              </div>
            </div>
          </button>
        </div>
      </div>

      {workspace.task3Mode === 'word' ? (
        <MiniWordEditor
          doc={workspace.task3WordDoc}
          content={{
            docTitle: workspace.task3WordTitle,
            docParagraphs: workspace.task3WordBody
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean),
            docFooter: workspace.task3WordFooter,
            imageLabel: workspace.task3WordImageLabel,
            imageTheme: workspace.task3WordImageTheme,
          }}
          windowTitle="Trình soạn thảo văn bản mô phỏng — Ôn tập Học kỳ I"
          allowImageTools={true}
          onChangeDoc={(updater) => {
            recordInteraction(true);
            onUpdateWorkspace((prev) => ({
              ...prev,
              task3WordDoc: updater(prev.task3WordDoc),
              task3WordSaved: false,
            }));
          }}
          editableText={{
            title: workspace.task3WordTitle,
            body: workspace.task3WordBody,
            footer: workspace.task3WordFooter,
            onChangeTitle: (val) =>
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordTitle: val,
                task3WordSaved: false,
              })),
            onChangeBody: (val) =>
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordBody: val,
                task3WordSaved: false,
              })),
            onChangeFooter: (val) =>
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordFooter: val,
                task3WordSaved: false,
              })),
          }}
          bulletList={{
            enabled: workspace.task3WordBulletEnabled,
            onToggle: () => {
              recordInteraction(true);
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordBulletEnabled: !prev.task3WordBulletEnabled,
                task3WordSaved: false,
              }));
            },
          }}
          imageGallery={{
            items: LESSON_7_IMAGE_GALLERY,
            selectedTheme: workspace.task3WordImageTheme,
            onSelectTheme: (theme, label) => {
              recordInteraction(true);
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordImageTheme: theme,
                task3WordImageLabel: label,
                task3WordSaved: false,
              }));
            },
          }}
          fileSave={{
            fileName: workspace.task3WordFileName,
            saved: workspace.task3WordSaved,
            onChangeFileName: (name) =>
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordFileName: name,
                task3WordSaved: false,
              })),
            onSave: () => {
              recordInteraction(true);
              onUpdateWorkspace((prev) => ({
                ...prev,
                task3WordSaved: true,
              }));
            },
          }}
        />
      ) : (
        <MiniGraphicsStudio
          canvas={workspace.task3Canvas}
          onChangeCanvas={(updater) => {
            recordInteraction(true);
            onUpdateWorkspace((prev) => ({
              ...prev,
              task3Canvas: updater(prev.task3Canvas),
            }));
          }}
          windowTitle="Xưởng vẽ Đồ họa mô phỏng — Ôn tập Học kỳ I"
          allowTextTool={true}
          allowDuplicate={true}
          allowExportSvg={true}
          allowFileSave={true}
          defaultTextPrompt="Yêu trường lớp em"
        />
      )}
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Thanh chọn 3 nhiệm vụ tổng hợp HK I */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base md:text-lg font-extrabold text-slate-900">
              Thực hành tổng hợp Học kỳ I (3 nhiệm vụ tăng dần mức độ)
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              Hoàn thành các nhiệm vụ trên môi trường mô phỏng và bấm “Kiểm tra kết quả” để lưu minh chứng tiến bộ.
            </p>
          </div>
          <span className="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-extrabold text-indigo-800">
            Hoàn thành: {completedTasksCount}/3 nhiệm vụ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {REVIEW_HK1_TASKS.map((t) => {
            const isSelected = t.id === activeTask.id;
            const prog = taskProgress[t.id];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTask(t.id)}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/80 shadow-xs'
                    : prog?.completed
                    ? 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-400'
                    : 'border-slate-200 bg-slate-50/50 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-extrabold text-indigo-700">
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
        {activeTask.id === 'task-1' && renderTask1Workspace()}
        {activeTask.id === 'task-2' && renderTask2Workspace()}
        {activeTask.id === 'task-3' && renderTask3Workspace()}
      </PracticeTaskTemplate>
    </div>
  );
};
