import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  FileText,
  Globe,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  LESSON_2_CRITERIA_VERSION,
  LESSON_2_TASK1_LARGEST_PLANETS,
  LESSON_2_TASK1_PLANET_COUNTS,
  LESSON_2_TASK1_QUICK_KEYWORDS,
  LESSON_2_TASK2_HALONG_YEARS,
  LESSON_2_TASK2_PROVINCES,
  LESSON_2_TASK2_QTG_YEARS,
  LESSON_2_TASK3_DEADLINES,
  LESSON_2_TASK3_PAPER_SIZES,
  LESSON_2_TASK3_SAFE_RULES,
  LESSON_2_TASKS,
  Lesson2WorkspaceState,
  SIM_WEB_ARTICLES,
  SIM_WEB_CATEGORIES,
  SimWebArticle,
  SimWebCategoryId,
  normalizeSearchText,
  searchSimWebArticles,
} from '../data/lesson2';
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

interface SimulatedWebsiteBrowserProps {
  addressPath: string;
  category: SimWebCategoryId;
  showCategoryMenu: boolean;
  searchInput: string;
  submittedQuery: string;
  includeDistractors?: boolean;
  quickKeywords?: string[];
  activeArticleId: string | null;
  openedArticleIds: string[];
  enableSaveSource?: boolean;
  savedSourceIds?: string[];
  onChangeSearchInput: (val: string) => void;
  onSubmitSearch: (query: string) => void;
  onSelectCategory?: (cat: SimWebCategoryId) => void;
  onOpenArticle: (article: SimWebArticle) => void;
  onCloseArticle: () => void;
  onToggleSaveSource?: (article: SimWebArticle) => void;
}

const SimulatedWebsiteBrowser: React.FC<SimulatedWebsiteBrowserProps> = ({
  addressPath,
  category,
  showCategoryMenu,
  searchInput,
  submittedQuery,
  includeDistractors = false,
  quickKeywords = [],
  activeArticleId,
  openedArticleIds,
  enableSaveSource = false,
  savedSourceIds = [],
  onChangeSearchInput,
  onSubmitSearch,
  onSelectCategory,
  onOpenArticle,
  onCloseArticle,
  onToggleSaveSource,
}) => {
  const articles = useMemo(
    () => searchSimWebArticles(submittedQuery, category, includeDistractors),
    [submittedQuery, category, includeDistractors]
  );

  const activeArticle = useMemo(
    () => SIM_WEB_ARTICLES.find((a) => a.id === activeArticleId) || null,
    [activeArticleId]
  );

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmitSearch(searchInput);
  }

  return (
    <div className="rounded-2xl border-2 border-slate-300 bg-white overflow-hidden shadow-xs">
      {/* Thanh địa chỉ trình duyệt mô phỏng */}
      <div className="bg-slate-200 px-3 py-2 flex items-center gap-2 border-b border-slate-300">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
        </div>
        <div className="flex-1 bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-700 flex items-center gap-1.5 truncate">
          <Globe size={13} className="text-blue-600 shrink-0" />
          <span className="truncate">
            https://thieunhi-khoahoc.edu.vn{addressPath}
          </span>
        </div>
        <span className="text-[11px] font-bold text-slate-600 hidden sm:inline">
          Website mô phỏng
        </span>
      </div>

      {/* Header website + Ô tìm kiếm */}
      <div className="bg-blue-700 text-white px-4 py-3.5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="text-base font-extrabold tracking-tight">
              Cổng thông tin Thiếu nhi & Khoa học vui
            </div>
            <div className="text-[11px] text-blue-100">
              Thư viện trực tuyến học tập dành cho học sinh lớp 5
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-1.5 w-full sm:w-auto sm:min-w-[290px]"
          >
            <div className="relative flex-1">
              <Search
                size={15}
                className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => onChangeSearchInput(e.target.value)}
                placeholder="Nhập từ khóa tìm kiếm..."
                aria-label="Ô tìm kiếm trên website mô phỏng"
                className="w-full pl-8 pr-7 py-2 rounded-xl bg-white text-slate-900 text-xs sm:text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeSearchInput('');
                    onSubmitSearch('');
                  }}
                  aria-label="Xóa từ khóa"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-amber-400 text-slate-900 text-xs sm:text-sm font-extrabold hover:bg-amber-300 transition-colors shrink-0 cursor-pointer"
            >
              Tìm kiếm
            </button>
          </form>
        </div>

        {/* Gợi ý nhanh từ khóa (nếu có) */}
        {quickKeywords.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-blue-100 font-semibold">
              Gợi ý bấm nhanh từ khóa:
            </span>
            {quickKeywords.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => {
                  onChangeSearchInput(kw);
                  onSubmitSearch(kw);
                }}
                className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 border border-blue-400/60 text-white font-semibold transition-colors cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bảng chọn danh mục */}
      {showCategoryMenu && onSelectCategory && (
        <div
          className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex flex-wrap items-center gap-1.5"
          role="navigation"
          aria-label="Bảng chọn danh mục website"
        >
          {SIM_WEB_CATEGORIES.map((cat) => {
            const active = category === cat.id && !activeArticle;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Vùng hiển thị bài viết hoặc danh sách kết quả */}
      <div className="p-4 bg-slate-50/60 min-h-[290px]">
        {activeArticle ? (
          <article className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <button
                type="button"
                onClick={onCloseArticle}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-800 text-xs font-bold hover:bg-slate-100 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Quay lại danh sách kết quả</span>
              </button>

              {enableSaveSource && onToggleSaveSource && (
                <button
                  type="button"
                  onClick={() => onToggleSaveSource(activeArticle)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    savedSourceIds.includes(activeArticle.id)
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-amber-100 border border-amber-300 text-amber-950 hover:bg-amber-200'
                  }`}
                >
                  {savedSourceIds.includes(activeArticle.id) ? (
                    <>
                      <BookmarkCheck size={14} />
                      <span>Đã lưu nguồn tin cậy (Bấm để bỏ)</span>
                    </>
                  ) : (
                    <>
                      <Bookmark size={14} />
                      <span>Lưu làm nguồn tin cậy</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {activeArticle.isDistractor && (
              <div className="bg-rose-50 border border-rose-300 rounded-xl p-3 flex items-start gap-2 text-xs text-rose-900">
                <AlertTriangle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Chú ý:</strong> Mục này được gắn nhãn{' '}
                  <strong>{activeArticle.distractorTag}</strong> — không phải bài viết học tập chính thống!
                </span>
              </div>
            )}

            <div>
              <div className="text-xs font-bold text-blue-700">
                Chuyên mục: {activeArticle.categoryLabel}
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                {activeArticle.title}
              </h3>
              <div className="text-xs text-slate-500 mt-1">
                Nguồn: <strong>{activeArticle.authorSource}</strong> · Ngày đăng:{' '}
                {activeArticle.publishedDate}
              </div>
            </div>

            <div className="space-y-2.5 text-sm text-slate-800 leading-relaxed">
              {activeArticle.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-blue-900">
                Thông tin nổi bật trong bài:
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-800">
                {activeArticle.keyFacts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-700 font-bold">•</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div>
                {submittedQuery ? (
                  <span>
                    Kết quả tìm kiếm cho từ khóa{' '}
                    <strong className="text-slate-900">
                      "{submittedQuery}"
                    </strong>
                    : tìm thấy <strong>{articles.length}</strong> bài viết
                  </span>
                ) : (
                  <span>
                    Đang xem:{' '}
                    <strong className="text-slate-900">
                      {SIM_WEB_CATEGORIES.find((c) => c.id === category)?.label ||
                        'Trang chủ'}
                    </strong>{' '}
                    ({articles.length} mục)
                  </span>
                )}
              </div>
              {submittedQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeSearchInput('');
                    onSubmitSearch('');
                  }}
                  className="text-blue-700 font-bold hover:underline cursor-pointer"
                >
                  Xóa lọc tìm kiếm
                </button>
              )}
            </div>

            {articles.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-2">
                <div className="text-sm font-bold text-slate-800">
                  Không tìm thấy bài viết nào khớp với từ khóa "{submittedQuery}"
                </div>
                <p className="text-xs text-slate-600">
                  Mẹo của Robot Bít Bốp: Em hãy thử nhập từ khóa ngắn gọn hơn gồm 2–3 từ chính (ví dụ: "Hệ Mặt Trời", "Vịnh Hạ Long", "báo tường").
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {articles.map((art) => {
                  const hasOpened = openedArticleIds.includes(art.id);
                  const isSaved = savedSourceIds.includes(art.id);
                  return (
                    <div
                      key={art.id}
                      className={`rounded-xl border p-3.5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        art.isDistractor
                          ? 'bg-amber-50/70 border-amber-300'
                          : 'bg-white border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                          <span
                            className={
                              art.isDistractor
                                ? 'px-2 py-0.5 rounded bg-rose-100 text-rose-800'
                                : 'text-blue-700'
                            }
                          >
                            {art.isDistractor
                              ? art.distractorTag
                              : art.categoryLabel}
                          </span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-500 font-medium">
                            {art.authorSource}
                          </span>
                          {hasOpened && !art.isDistractor && (
                            <span className="text-emerald-700 inline-flex items-center gap-0.5">
                              <CheckCircle2 size={12} /> Đã đọc
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-extrabold text-slate-900">
                          {art.title}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2">
                          {art.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {enableSaveSource && onToggleSaveSource && (
                          <button
                            type="button"
                            onClick={() => onToggleSaveSource(art)}
                            className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                              isSaved
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-amber-50'
                            }`}
                          >
                            {isSaved ? (
                              <BookmarkCheck size={14} />
                            ) : (
                              <Bookmark size={14} />
                            )}
                            <span>{isSaved ? 'Đã lưu' : 'Lưu nguồn'}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpenArticle(art)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          <FileText size={13} />
                          <span>Đọc bài viết</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface Lesson2PracticeViewProps {
  workspace: Lesson2WorkspaceState;
  taskProgress: Record<string, TaskProgress>;
  sessionRecords?: PracticeAttemptRecord[];
  onUpdateWorkspace: (
    updater: (prev: Lesson2WorkspaceState) => Lesson2WorkspaceState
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

export const Lesson2PracticeView: React.FC<Lesson2PracticeViewProps> = ({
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
      LESSON_2_TASKS.find((t) => t.id === activeTaskId) || LESSON_2_TASKS[0],
    [activeTaskId]
  );

  const currentProgress = taskProgress[activeTask.id];
  const currentSession =
    sessionsByTask[activeTask.id] || createFreshSession();

  // Bộ đếm thời gian từng giây giống Bài 1 & Bài 4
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
    computeNext: (prev: Lesson2WorkspaceState) => Lesson2WorkspaceState,
    explicitIsCorrect?: boolean,
    trackAction = true
  ) {
    const prevEval = activeTask.validate(workspace);
    const nextWorkspace = computeNext(workspace);
    onUpdateWorkspace(() => nextWorkspace);

    if (!trackAction) return;

    const nextEval = activeTask.validate(nextWorkspace);
    const prevPassed = prevEval.steps.filter((s) => s.done).length;
    const nextPassed = nextEval.steps.filter((s) => s.done).length;

    const isPositiveAction =
      typeof explicitIsCorrect === 'boolean'
        ? explicitIsCorrect
        : nextPassed >= prevPassed;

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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-2'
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
        lessonId: 'bai-2',
        taskId: activeTask.id,
        criteriaVersion: LESSON_2_CRITERIA_VERSION,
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
          task1SearchInput: '',
          task1SubmittedQuery: '',
          task1SearchedQueries: [],
          task1OpenedArticleIds: [],
          task1ActiveArticleId: null,
          task1PlanetCountAnswer: '',
          task1LargestPlanetAnswer: '',
        };
      }
      if (activeTask.id === 'task-2') {
        return {
          ...prev,
          task2Category: 'all',
          task2SearchInput: '',
          task2SubmittedQuery: '',
          task2VisitedCategories: ['all'],
          task2OpenedArticleIds: [],
          task2ActiveArticleId: null,
          task2HaLongProvince: '',
          task2HaLongYear: '',
          task2QuocTuGiamYear: '',
        };
      }
      return {
        ...prev,
        task3Category: 'all',
        task3SearchInput: '',
        task3SubmittedQuery: '',
        task3OpenedArticleIds: [],
        task3ActiveArticleId: null,
        task3SavedSourceIds: [],
        task3DeadlineAnswer: '',
        task3PaperSizeAnswer: '',
        task3SafeRuleAnswer: '',
      };
    });
    setValidationResult(null);
    setPedagogicalFeedback(null);
    setLastRecordedMeta(null);
    updateSession(activeTask.id, () =>
      createFreshSession(Boolean(currentProgress?.completed))
    );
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

  const currentTaskIndex = LESSON_2_TASKS.findIndex(
    (t) => t.id === activeTask.id
  );
  const nextTask =
    currentTaskIndex >= 0 && currentTaskIndex < LESSON_2_TASKS.length - 1
      ? LESSON_2_TASKS[currentTaskIndex + 1]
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
      {/* Thanh chọn 3 nhiệm vụ Bài 2 */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
        role="tablist"
        aria-label="Chọn nhiệm vụ thực hành Bài 2"
      >
        {LESSON_2_TASKS.map((task) => {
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

      {/* Khu vực thực hành dùng chung PracticeTaskTemplate */}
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
        {/* NHIỆM VỤ 1: Dùng ô tìm kiếm tìm thông tin Hệ Mặt Trời */}
        {activeTask.id === 'task-1' && (
          <div className="space-y-4">
            <SimulatedWebsiteBrowser
              addressPath={
                workspace.task1ActiveArticleId
                  ? `/bai-viet/${workspace.task1ActiveArticleId}`
                  : workspace.task1SubmittedQuery
                  ? `/tim-kiem?q=${encodeURIComponent(
                      workspace.task1SubmittedQuery
                    )}`
                  : ''
              }
              category="all"
              showCategoryMenu={false}
              searchInput={workspace.task1SearchInput}
              submittedQuery={workspace.task1SubmittedQuery}
              quickKeywords={LESSON_2_TASK1_QUICK_KEYWORDS}
              activeArticleId={workspace.task1ActiveArticleId}
              openedArticleIds={workspace.task1OpenedArticleIds}
              onChangeSearchInput={(val) =>
                applyWorkspaceChange(
                  (prev) => ({ ...prev, task1SearchInput: val }),
                  undefined,
                  false
                )
              }
              onSubmitSearch={(query) => {
                const trimmed = query.trim();
                const norm = normalizeSearchText(trimmed);
                const isRelevant =
                  norm.includes('mat troi') ||
                  norm.includes('hanh tinh') ||
                  norm.includes('sao moc');
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task1SubmittedQuery: trimmed,
                    task1ActiveArticleId: null,
                    task1SearchedQueries:
                      trimmed && !prev.task1SearchedQueries.includes(trimmed)
                        ? [...prev.task1SearchedQueries, trimmed]
                        : prev.task1SearchedQueries,
                  }),
                  trimmed ? isRelevant : true,
                  Boolean(trimmed)
                );
              }}
              onOpenArticle={(art) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task1ActiveArticleId: art.id,
                    task1OpenedArticleIds: prev.task1OpenedArticleIds.includes(
                      art.id
                    )
                      ? prev.task1OpenedArticleIds
                      : [...prev.task1OpenedArticleIds, art.id],
                  }),
                  art.id === 'art-he-mat-troi'
                )
              }
              onCloseArticle={() =>
                applyWorkspaceChange(
                  (prev) => ({ ...prev, task1ActiveArticleId: null }),
                  undefined,
                  false
                )
              }
            />

            {/* Phiếu ghi chép kết quả Nhiệm vụ 1 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="text-sm font-extrabold text-slate-900">
                Phiếu thu thập thông tin — Nhiệm vụ 1
              </div>

              <div className="space-y-2">
                <div className="text-xs sm:text-sm font-bold text-slate-800">
                  1. Theo bài viết em tìm được, Hệ Mặt Trời có tất cả bao nhiêu hành tinh?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {LESSON_2_TASK1_PLANET_COUNTS.map((opt) => {
                    const picked = workspace.task1PlanetCountAnswer === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          applyWorkspaceChange(
                            (prev) => ({
                              ...prev,
                              task1PlanetCountAnswer: opt,
                            }),
                            opt === '8 hành tinh'
                          )
                        }
                        className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          picked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs sm:text-sm font-bold text-slate-800">
                  2. Hành tinh nào có kích thước lớn nhất trong Hệ Mặt Trời?
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LESSON_2_TASK1_LARGEST_PLANETS.map((opt) => {
                    const picked = workspace.task1LargestPlanetAnswer === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          applyWorkspaceChange(
                            (prev) => ({
                              ...prev,
                              task1LargestPlanetAnswer: opt,
                            }),
                            opt === 'Sao Mộc'
                          )
                        }
                        className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          picked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* NHIỆM VỤ 2: Kết hợp bảng chọn danh mục & khai thác 2 bài Lịch sử - Địa lí */}
        {activeTask.id === 'task-2' && (
          <div className="space-y-4">
            <SimulatedWebsiteBrowser
              addressPath={
                workspace.task2ActiveArticleId
                  ? `/lich-su/${workspace.task2ActiveArticleId}`
                  : workspace.task2Category !== 'all'
                  ? `/danh-muc/${workspace.task2Category}`
                  : ''
              }
              category={workspace.task2Category}
              showCategoryMenu
              searchInput={workspace.task2SearchInput}
              submittedQuery={workspace.task2SubmittedQuery}
              activeArticleId={workspace.task2ActiveArticleId}
              openedArticleIds={workspace.task2OpenedArticleIds}
              onChangeSearchInput={(val) =>
                applyWorkspaceChange(
                  (prev) => ({ ...prev, task2SearchInput: val }),
                  undefined,
                  false
                )
              }
              onSubmitSearch={(query) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task2SubmittedQuery: query.trim(),
                    task2ActiveArticleId: null,
                  }),
                  true,
                  Boolean(query.trim())
                )
              }
              onSelectCategory={(cat) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task2Category: cat,
                    task2SubmittedQuery: '',
                    task2SearchInput: '',
                    task2ActiveArticleId: null,
                    task2VisitedCategories: prev.task2VisitedCategories.includes(
                      cat
                    )
                      ? prev.task2VisitedCategories
                      : [...prev.task2VisitedCategories, cat],
                  }),
                  cat === 'lich-su'
                )
              }
              onOpenArticle={(art) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task2ActiveArticleId: art.id,
                    task2OpenedArticleIds: prev.task2OpenedArticleIds.includes(
                      art.id
                    )
                      ? prev.task2OpenedArticleIds
                      : [...prev.task2OpenedArticleIds, art.id],
                  }),
                  art.id === 'art-vinh-ha-long' || art.id === 'art-van-mieu'
                )
              }
              onCloseArticle={() =>
                applyWorkspaceChange(
                  (prev) => ({ ...prev, task2ActiveArticleId: null }),
                  undefined,
                  false
                )
              }
            />

            {/* Phiếu ghi chép kết quả Nhiệm vụ 2 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="text-sm font-extrabold text-slate-900">
                Phiếu tổng hợp thông tin Lịch sử – Địa lí (Nhiệm vụ 2)
              </div>

              <div className="space-y-2">
                <div className="text-xs sm:text-sm font-bold text-slate-800">
                  1. Vịnh Hạ Long thuộc tỉnh nào của nước ta?
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LESSON_2_TASK2_PROVINCES.map((opt) => {
                    const picked = workspace.task2HaLongProvince === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          applyWorkspaceChange(
                            (prev) => ({ ...prev, task2HaLongProvince: opt }),
                            opt === 'Quảng Ninh'
                          )
                        }
                        className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          picked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs sm:text-sm font-bold text-slate-800">
                    2. Vịnh Hạ Long được UNESCO công nhận lần đầu năm nào?
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {LESSON_2_TASK2_HALONG_YEARS.map((opt) => {
                      const picked = workspace.task2HaLongYear === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            applyWorkspaceChange(
                              (prev) => ({ ...prev, task2HaLongYear: opt }),
                              opt === '1994'
                            )
                          }
                          className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                            picked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs sm:text-sm font-bold text-slate-800">
                    3. Quốc Tử Giám được thành lập vào năm nào?
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {LESSON_2_TASK2_QTG_YEARS.map((opt) => {
                      const picked = workspace.task2QuocTuGiamYear === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            applyWorkspaceChange(
                              (prev) => ({ ...prev, task2QuocTuGiamYear: opt }),
                              opt === '1076'
                            )
                          }
                          className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                            picked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* NHIỆM VỤ 3: Tìm kiếm thông tin chính thống & lọc bỏ quảng cáo/tin đồn */}
        {activeTask.id === 'task-3' && (
          <div className="space-y-4">
            <SimulatedWebsiteBrowser
              addressPath={
                workspace.task3ActiveArticleId
                  ? `/bai-viet/${workspace.task3ActiveArticleId}`
                  : workspace.task3Category !== 'all'
                  ? `/danh-muc/${workspace.task3Category}`
                  : ''
              }
              category={workspace.task3Category}
              showCategoryMenu
              includeDistractors
              searchInput={workspace.task3SearchInput}
              submittedQuery={workspace.task3SubmittedQuery}
              activeArticleId={workspace.task3ActiveArticleId}
              openedArticleIds={workspace.task3OpenedArticleIds}
              enableSaveSource
              savedSourceIds={workspace.task3SavedSourceIds}
              onChangeSearchInput={(val) =>
                applyWorkspaceChange(
                  (prev) => ({ ...prev, task3SearchInput: val }),
                  undefined,
                  false
                )
              }
              onSubmitSearch={(query) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task3SubmittedQuery: query.trim(),
                    task3ActiveArticleId: null,
                  }),
                  true,
                  Boolean(query.trim())
                )
              }
              onSelectCategory={(cat) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task3Category: cat,
                    task3SubmittedQuery: '',
                    task3SearchInput: '',
                    task3ActiveArticleId: null,
                  }),
                  cat === 'doi-vien' || cat === 'an-toan' || cat === 'all'
                )
              }
              onOpenArticle={(art) =>
                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task3ActiveArticleId: art.id,
                    task3OpenedArticleIds: prev.task3OpenedArticleIds.includes(
                      art.id
                    )
                      ? prev.task3OpenedArticleIds
                      : [...prev.task3OpenedArticleIds, art.id],
                  }),
                  !art.isDistractor
                )
              }
              onCloseArticle={() =>
                applyWorkspaceChange(
                  (prev) => ({ ...prev, task3ActiveArticleId: null }),
                  undefined,
                  false
                )
              }
              onToggleSaveSource={(art) => {
                const alreadySaved = workspace.task3SavedSourceIds.includes(
                  art.id
                );
                const isTargetReliable =
                  art.id === 'art-bao-tuong-20-11' ||
                  art.id === 'art-an-toan-internet';
                const goodAction = alreadySaved
                  ? Boolean(art.isDistractor) || !isTargetReliable
                  : isTargetReliable;

                applyWorkspaceChange(
                  (prev) => ({
                    ...prev,
                    task3SavedSourceIds: alreadySaved
                      ? prev.task3SavedSourceIds.filter((id) => id !== art.id)
                      : [...prev.task3SavedSourceIds, art.id],
                  }),
                  goodAction
                );
              }}
            />

            {/* Danh sách nguồn đã lưu + Phiếu tổng hợp Nhiệm vụ 3 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <ShieldCheck size={18} className="text-violet-700" />
                  <span>
                    Phiếu báo cáo Báo tường 20/11 & Nguồn tin cậy (Nhiệm vụ 3)
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-600">
                  Nguồn đã lưu: {workspace.task3SavedSourceIds.length}
                </span>
              </div>

              {/* Hiển thị các nguồn học sinh đã lưu */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
                <div className="text-xs font-bold text-slate-700">
                  Danh sách nguồn em đã bấm "Lưu làm nguồn tin cậy":
                </div>
                {workspace.task3SavedSourceIds.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Chưa có nguồn nào được lưu. Em hãy tìm và bấm "Lưu nguồn" trên 2 bài viết chính thống (Báo tường 20/11 và 5 quy tắc giữ an toàn Internet).
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {workspace.task3SavedSourceIds.map((id) => {
                      const art = SIM_WEB_ARTICLES.find((a) => a.id === id);
                      if (!art) return null;
                      return (
                        <span
                          key={id}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${
                            art.isDistractor
                              ? 'bg-rose-50 border-rose-300 text-rose-900'
                              : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          }`}
                        >
                          <span className="truncate max-w-[240px]">
                            {art.title}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              applyWorkspaceChange(
                                (prev) => ({
                                  ...prev,
                                  task3SavedSourceIds:
                                    prev.task3SavedSourceIds.filter(
                                      (sid) => sid !== id
                                    ),
                                }),
                                Boolean(art.isDistractor)
                              )
                            }
                            aria-label={`Bỏ lưu ${art.title}`}
                            className="hover:text-rose-700 cursor-pointer"
                          >
                            <X size={13} />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2 câu hỏi thông tin báo tường */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs sm:text-sm font-bold text-slate-800">
                    1. Hạn nộp báo tường cấp trường là ngày nào?
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {LESSON_2_TASK3_DEADLINES.map((opt) => {
                      const picked = workspace.task3DeadlineAnswer === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            applyWorkspaceChange(
                              (prev) => ({ ...prev, task3DeadlineAnswer: opt }),
                              opt === 'Ngày 15/11'
                            )
                          }
                          className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                            picked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs sm:text-sm font-bold text-slate-800">
                    2. Kích thước tờ báo tường quy định là khổ nào?
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {LESSON_2_TASK3_PAPER_SIZES.map((opt) => {
                      const picked = workspace.task3PaperSizeAnswer === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            applyWorkspaceChange(
                              (prev) => ({
                                ...prev,
                                task3PaperSizeAnswer: opt,
                              }),
                              opt === 'Khổ A0'
                            )
                          }
                          className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                            picked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Nguyên tắc an toàn */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-xs sm:text-sm font-bold text-slate-800">
                  3. Chọn nguyên tắc đúng khi thấy quảng cáo trúng thưởng hoặc tin đồn chưa kiểm chứng trên website:
                </div>
                <div className="space-y-2">
                  {LESSON_2_TASK3_SAFE_RULES.map((rule) => {
                    const selected = workspace.task3SafeRuleAnswer === rule.id;
                    return (
                      <button
                        key={rule.id}
                        type="button"
                        onClick={() =>
                          applyWorkspaceChange(
                            (prev) => ({
                              ...prev,
                              task3SafeRuleAnswer: rule.id,
                            }),
                            rule.isCorrect
                          )
                        }
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-3 ${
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
                        <span>{rule.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </PracticeTaskTemplate>
    </div>
  );
};
