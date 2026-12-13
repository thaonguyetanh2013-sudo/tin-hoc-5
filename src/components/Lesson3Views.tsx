import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Backpack,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  CloudRain,
  Compass,
  Gamepad2,
  Laptop,
  Link2,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  LESSON_3_CRITERIA_VERSION,
  LESSON_3_EXPLORE_SITUATION,
  LESSON_3_MATCH_NEEDS,
  LESSON_3_MATCH_PROBLEMS,
  LESSON_3_PROCESS_STEPS,
  LESSON_3_REAL_PC_ACTIVITY,
  LESSON_3_SITUATION_QUIZ,
  LESSON_3_SOURCE_BUCKETS,
  LESSON_3_SOURCE_CARDS,
  LESSON_3_TASK1_PACK_ITEMS,
  LESSON_3_TASK1_SOURCES,
  LESSON_3_TASK1_TICKETS,
  LESSON_3_TASK1_TIME_SLOTS,
  LESSON_3_TASK2_BUDGET_LIMIT,
  LESSON_3_TASK2_CATALOG,
  LESSON_3_TASK3_DECISIONS,
  LESSON_3_TASK3_INITIAL_ORDER,
  LESSON_3_TASK3_NEWS,
  LESSON_3_TASK3_STEPS,
  LESSON_3_TASKS,
  Lesson3StepId,
  Lesson3WorkspaceState,
} from '../data/lesson3';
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
import { AttemptRecordPayload } from './LessonChallengeView';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMascot, RobotMood } from './RobotMascot';

// =====================================================================
// BƯỚC 1: KHÁM PHÁ — BÀI 3
// =====================================================================
export const Lesson3ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [activeStepId, setActiveStepId] = useState<Lesson3StepId>('step-1');
  const [visitedSteps, setVisitedSteps] = useState<Lesson3StepId[]>(['step-1']);
  const [situationChoice, setSituationChoice] = useState<string | null>(null);
  const [realPcChecked, setRealPcChecked] = useState<Record<number, boolean>>(
    {}
  );

  const selectedStep =
    LESSON_3_PROCESS_STEPS.find((s) => s.id === activeStepId) ||
    LESSON_3_PROCESS_STEPS[0];

  const chosenSituationObj =
    LESSON_3_EXPLORE_SITUATION.choices.find((c) => c.id === situationChoice) ||
    null;

  function handleSelectStep(id: Lesson3StepId) {
    setActiveStepId(id);
    setVisitedSteps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-6">
      {/* 1. Quy trình 4 bước giải quyết vấn đề bằng thông tin */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              1. Quy trình 4 bước tìm kiếm thông tin để giải quyết vấn đề
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Em hãy bấm lần lượt vào từng bước trên sơ đồ để nghe Robot Bít Bốp
              hướng dẫn cách áp dụng vào đời sống nhé.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
            Đã khám phá {visitedSteps.length}/{LESSON_3_PROCESS_STEPS.length}{' '}
            bước
          </span>
        </div>

        {/* Sơ đồ 4 bước tương tác */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LESSON_3_PROCESS_STEPS.map((step, index) => {
            const active = step.id === activeStepId;
            const visited = visitedSteps.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStep(step.id)}
                className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
                  active
                    ? 'bg-blue-600 border-blue-700 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${
                      active
                        ? 'bg-amber-400 text-slate-900'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {step.orderLabel}
                  </span>
                  {visited && (
                    <CheckCircle2
                      size={16}
                      className={active ? 'text-amber-300' : 'text-emerald-600'}
                    />
                  )}
                </div>
                <div className="text-sm font-extrabold leading-snug">
                  {step.title}
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    active ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {step.summary}
                </p>
                {index < LESSON_3_PROCESS_STEPS.length - 1 && (
                  <div
                    className={`text-[11px] font-bold pt-1 ${
                      active ? 'text-amber-200' : 'text-blue-600'
                    }`}
                  >
                    Tiếp theo → Bước {index + 2}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Chi tiết của bước đang chọn */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">
          <RobotMascot mood="guide" size="sm" />
          <div className="flex-1 space-y-2.5">
            <div className="text-base font-extrabold text-blue-950">
              {selectedStep.orderLabel}: {selectedStep.title}
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {selectedStep.robotExplain}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="bg-white border border-blue-200 rounded-xl p-3 text-xs sm:text-sm text-slate-800">
                <span className="font-bold text-blue-800 block mb-0.5">
                  Ví dụ thực tế:
                </span>
                {selectedStep.example}
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs sm:text-sm text-amber-950">
                <span className="font-bold text-amber-900 block mb-0.5">
                  Ghi nhớ nhanh:
                </span>
                {selectedStep.reminder}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tình huống khởi động */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-blue-800">
          <Compass size={20} />
          <h2 className="text-lg font-extrabold text-slate-900">
            2. {LESSON_3_EXPLORE_SITUATION.title}
          </h2>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
          {LESSON_3_EXPLORE_SITUATION.story}
        </p>
        <div className="text-sm font-bold text-slate-900">
          {LESSON_3_EXPLORE_SITUATION.question}
        </div>
        <div className="space-y-2.5">
          {LESSON_3_EXPLORE_SITUATION.choices.map((ch) => {
            const picked = situationChoice === ch.id;
            const style = !situationChoice
              ? 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-800'
              : picked
              ? ch.isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-400 text-rose-950 font-semibold'
              : ch.isCorrect
              ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900'
              : 'bg-slate-50 border-slate-200 text-slate-500';
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSituationChoice(ch.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition-colors cursor-pointer ${style}`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>
        {chosenSituationObj && (
          <div
            className={`rounded-xl p-3.5 text-xs sm:text-sm border ${
              chosenSituationObj.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <strong>Robot Bít Bốp nhận xét:</strong>{' '}
            {chosenSituationObj.feedback}
          </div>
        )}
      </section>

      {/* 3. Video tự học & Mã QR từ giáo viên */}
      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />

      {/* 4. Hoạt động kết nối thực tế */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Laptop size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              3. {LESSON_3_REAL_PC_ACTIVITY.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {LESSON_3_REAL_PC_ACTIVITY.subtitle}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {LESSON_3_REAL_PC_ACTIVITY.steps.map((step, idx) => {
            const done = !!realPcChecked[idx];
            return (
              <label
                key={idx}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                  done
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={(e) =>
                    setRealPcChecked((prev) => ({
                      ...prev,
                      [idx]: e.target.checked,
                    }))
                  }
                  className="mt-1 w-4 h-4 rounded accent-emerald-600 cursor-pointer"
                />
                <span className="text-sm leading-relaxed">
                  <strong>Bước {idx + 1}:</strong> {step}
                </span>
              </label>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-600">
            {LESSON_3_REAL_PC_ACTIVITY.note}
          </p>
          <button
            type="button"
            onClick={onGoToPractice}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-900 text-sm font-extrabold hover:bg-amber-300 transition-colors shrink-0 cursor-pointer"
          >
            <span>Sang Bước 2: Luyện tập</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

// =====================================================================
// BƯỚC 2: LUYỆN TẬP — BÀI 3 (3 TRÒ CHƠI TƯƠNG TÁC)
// =====================================================================
export const Lesson3GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [activeGame, setActiveGame] = useState<'match' | 'classify' | 'quiz'>(
    'match'
  );

  // Trò chơi 1: Ghép vấn đề – thông tin cần tìm
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(
    LESSON_3_MATCH_PROBLEMS[0].id
  );
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [matchFeedback, setMatchFeedback] = useState<string | null>(null);

  // Trò chơi 2: Phân loại nguồn tin cậy / thiếu tin cậy
  const [cardBuckets, setCardBuckets] = useState<
    Record<string, 'reliable' | 'unreliable'>
  >({});
  const [dragCardId, setDragCardId] = useState<string | null>(null);
  const [classifyChecked, setClassifyChecked] = useState(false);

  // Trò chơi 3: 4 tình huống thực tế
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const matchedCount = Object.keys(matchedPairs).length;
  const classifyCorrectCount = LESSON_3_SOURCE_CARDS.filter(
    (c) => cardBuckets[c.id] === c.correctBucket
  ).length;
  const quizCorrectCount = LESSON_3_SITUATION_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  function handlePickNeed(needId: string) {
    if (!selectedProblemId) return;
    const problem = LESSON_3_MATCH_PROBLEMS.find(
      (p) => p.id === selectedProblemId
    );
    if (!problem) return;

    if (problem.targetNeedId === needId) {
      const next = { ...matchedPairs, [problem.id]: needId };
      setMatchedPairs(next);
      setMatchFeedback(`Chính xác! ${problem.explanation}`);
      const nextRemaining = LESSON_3_MATCH_PROBLEMS.find((p) => !next[p.id]);
      setSelectedProblemId(nextRemaining ? nextRemaining.id : null);
    } else {
      setMatchFeedback(
        'Chưa khớp rồi! Em hãy đọc kĩ tình huống để xem cần tra cứu loại thông tin nào nhé.'
      );
    }
  }

  function assignSourceCard(cardId: string, bucket: 'reliable' | 'unreliable') {
    setCardBuckets((prev) => ({ ...prev, [cardId]: bucket }));
    setClassifyChecked(false);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            id: 'match' as const,
            title: 'Trò chơi 1: Ghép Vấn đề – Thông tin',
            stat: `${matchedCount}/${LESSON_3_MATCH_PROBLEMS.length} cặp`,
            icon: Link2,
          },
          {
            id: 'classify' as const,
            title: 'Trò chơi 2: Phân loại Nguồn tin',
            stat: `${Object.keys(cardBuckets).length}/${LESSON_3_SOURCE_CARDS.length} thẻ`,
            icon: ShieldCheck,
          },
          {
            id: 'quiz' as const,
            title: 'Trò chơi 3: 4 Tình huống thực tế',
            stat: `${quizCorrectCount}/${LESSON_3_SITUATION_QUIZ.length} đúng`,
            icon: Gamepad2,
          },
        ].map((g) => {
          const Icon = g.icon;
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGame(g.id)}
              className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                active
                  ? 'bg-blue-600 border-blue-700 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon
                  size={18}
                  className={active ? 'text-amber-300' : 'text-blue-600'}
                />
                <span
                  className={`text-xs font-bold tabular-nums ${
                    active ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {g.stat}
                </span>
              </div>
              <div className="text-sm font-extrabold mt-2">{g.title}</div>
            </button>
          );
        })}
      </div>

      {/* Trò chơi 1 */}
      {activeGame === 'match' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Trò chơi 1: Ghép mỗi vấn đề với thông tin cần tra cứu
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Bước 1: Chọn 1 vấn đề ở cột trái. Bước 2: Bấm chọn thông tin cần
                tìm tương ứng ở cột phải.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMatchedPairs({});
                setSelectedProblemId(LESSON_3_MATCH_PROBLEMS[0].id);
                setMatchFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Chơi lại</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Vấn đề cần giải quyết
              </div>
              {LESSON_3_MATCH_PROBLEMS.map((p) => {
                const isMatched = !!matchedPairs[p.id];
                const isSelected = selectedProblemId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => setSelectedProblemId(p.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : isSelected
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span>{p.problemText}</span>
                      {isMatched && (
                        <CheckCircle2
                          size={16}
                          className="text-emerald-600 shrink-0 mt-0.5"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Thông tin cần tìm
              </div>
              {LESSON_3_MATCH_NEEDS.map((n) => {
                const used = Object.values(matchedPairs).includes(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    disabled={used || !selectedProblemId}
                    onClick={() => handlePickNeed(n.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors cursor-pointer ${
                      used
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                        : 'bg-amber-50/50 border-amber-300 text-slate-900 hover:bg-amber-100 font-semibold disabled:opacity-50'
                    }`}
                  >
                    {n.label}
                  </button>
                );
              })}
            </div>
          </div>

          {matchFeedback && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-sm text-blue-950">
              <strong>Robot Bít Bốp:</strong> {matchFeedback}
            </div>
          )}
        </section>
      )}

      {/* Trò chơi 2: Kéo thả hoặc bấm phân loại nguồn */}
      {activeGame === 'classify' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Trò chơi 2: Phân loại nguồn thông tin tin cậy & thiếu tin cậy
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Em có thể kéo thả thẻ vào 2 khung bên dưới hoặc bấm trực tiếp
                nút chọn nhóm trên từng thẻ.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCardBuckets({});
                setClassifyChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Làm lại</span>
            </button>
          </div>

          {/* Thẻ chưa phân loại */}
          <div className="space-y-2.5">
            {LESSON_3_SOURCE_CARDS.filter((c) => !cardBuckets[c.id]).map(
              (card) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => setDragCardId(card.id)}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-grab"
                >
                  <span className="text-sm font-medium text-slate-800">
                    {card.text}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => assignSourceCard(card.id, 'reliable')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      Tin cậy
                    </button>
                    <button
                      type="button"
                      onClick={() => assignSourceCard(card.id, 'unreliable')}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
                    >
                      Thiếu tin cậy
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

          {/* 2 khung nhận */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_3_SOURCE_BUCKETS.map((bucket) => {
              const items = LESSON_3_SOURCE_CARDS.filter(
                (c) => cardBuckets[c.id] === bucket.id
              );
              const isRel = bucket.id === 'reliable';
              return (
                <div
                  key={bucket.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragCardId) {
                      assignSourceCard(dragCardId, bucket.id);
                      setDragCardId(null);
                    }
                  }}
                  className={`rounded-2xl border-2 border-dashed p-4 space-y-3 min-h-[160px] ${
                    isRel
                      ? 'bg-emerald-50/50 border-emerald-300'
                      : 'bg-rose-50/50 border-rose-300'
                  }`}
                >
                  <div>
                    <div
                      className={`text-sm font-extrabold ${
                        isRel ? 'text-emerald-900' : 'text-rose-900'
                      }`}
                    >
                      {bucket.title} ({items.length})
                    </div>
                    <div className="text-xs text-slate-600">{bucket.hint}</div>
                  </div>
                  <div className="space-y-2">
                    {items.map((item) => {
                      const right = item.correctBucket === bucket.id;
                      return (
                        <div
                          key={item.id}
                          className={`p-3 rounded-xl bg-white border text-xs sm:text-sm space-y-1 ${
                            classifyChecked
                              ? right
                                ? 'border-emerald-400'
                                : 'border-rose-400'
                              : 'border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-slate-800">{item.text}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setCardBuckets((prev) => {
                                  const cp = { ...prev };
                                  delete cp[item.id];
                                  return cp;
                                })
                              }
                              className="text-[11px] font-bold text-slate-500 hover:text-slate-900 shrink-0 cursor-pointer"
                            >
                              Bỏ ra
                            </button>
                          </div>
                          {classifyChecked && (
                            <p
                              className={`text-xs font-semibold ${
                                right ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {right ? 'Đúng! ' : 'Chưa đúng: '}
                              {item.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setClassifyChecked(true)}
              disabled={
                Object.keys(cardBuckets).length < LESSON_3_SOURCE_CARDS.length
              }
              className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-900 text-sm font-extrabold hover:bg-amber-300 disabled:opacity-45 cursor-pointer"
            >
              Kiểm tra phân loại ({Object.keys(cardBuckets).length}/
              {LESSON_3_SOURCE_CARDS.length})
            </button>
            {classifyChecked && (
              <span className="text-sm font-bold text-blue-800">
                Kết quả: Đúng {classifyCorrectCount}/
                {LESSON_3_SOURCE_CARDS.length} thẻ nguồn tin!
              </span>
            )}
          </div>
        </section>
      )}

      {/* Trò chơi 3: Tình huống */}
      {activeGame === 'quiz' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">
              Trò chơi 3: Giải quyết 4 tình huống thực tế
            </h2>
            <span className="text-xs font-bold text-emerald-700 tabular-nums">
              Đúng {quizCorrectCount}/{LESSON_3_SITUATION_QUIZ.length}
            </span>
          </div>
          <div className="space-y-4">
            {LESSON_3_SITUATION_QUIZ.map((q) => {
              const picked = quizAnswers[q.id];
              const answered = typeof picked === 'number';
              const isRight = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="text-sm font-bold text-slate-900">
                    {q.situation}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      let cls =
                        'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
                      if (answered) {
                        if (idx === q.correctIndex) {
                          cls =
                            'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        } else if (idx === picked) {
                          cls =
                            'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [q.id]: idx,
                            }))
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`text-xs rounded-xl p-3 border ${
                        isRight
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <strong>{isRight ? 'Chính xác! ' : 'Gợi ý: '}</strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Chuyển sang Bước 3 */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onGoToTasks}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-900 text-sm font-extrabold hover:bg-amber-300 transition-colors cursor-pointer"
        >
          <span>Sang Bước 3: Thực hành 3 nhiệm vụ</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

// =====================================================================
// BƯỚC 3: THỰC HÀNH — BÀI 3 (3 NHIỆM VỤ MÔ PHỎNG GIẢI QUYẾT VẤN ĐỀ)
// =====================================================================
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

export interface Lesson3PracticeViewProps {
  workspace: Lesson3WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson3WorkspaceState) => Lesson3WorkspaceState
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

export const Lesson3PracticeView: React.FC<Lesson3PracticeViewProps> = ({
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
    const idx = LESSON_3_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);

  const activeTask = LESSON_3_TASKS[activeTaskIndex];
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

  function applyWorkspaceAction(
    updater: (prev: Lesson3WorkspaceState) => Lesson3WorkspaceState,
    explicitPositive?: boolean
  ) {
    const prevEval = activeTask.validate(workspace);
    const nextWorkspace = updater(workspace);
    onUpdateWorkspace(() => nextWorkspace);
    setValidationResult(null);
    setPedagogicalFeedback(null);

    const nextEval = activeTask.validate(nextWorkspace);
    const prevPassed = prevEval.steps.filter((s) => s.done).length;
    const nextPassed = nextEval.steps.filter((s) => s.done).length;
    const isPositiveAction =
      typeof explicitPositive === 'boolean'
        ? explicitPositive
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-3'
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
        lessonId: 'bai-3',
        taskId: activeTask.id,
        criteriaVersion: LESSON_3_CRITERIA_VERSION,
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
          task1OpenedSourceIds: [],
          task1SelectedTimeSlot: '',
          task1TicketPriceAnswer: '',
          task1PackedItems: [],
        };
      }
      if (activeTask.id === 'task-2') {
        return {
          ...prev,
          task2OpenedPriceList: false,
          task2SelectedCatalogIds: [],
        };
      }
      return {
        ...prev,
        task3OpenedNewsIds: [],
        task3VerifiedNewsIds: [],
        task3StepOrder: [...LESSON_3_TASK3_INITIAL_ORDER],
        task3FinalDecision: '',
      };
    });
    setActiveSourceId(null);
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
    setActiveSourceId(null);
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

  const task2SelectedItems = useMemo(
    () =>
      LESSON_3_TASK2_CATALOG.filter((c) =>
        workspace.task2SelectedCatalogIds.includes(c.id)
      ),
    [workspace.task2SelectedCatalogIds]
  );
  const task2TotalCost = task2SelectedItems.reduce((s, i) => s + i.price, 0);
  const task2OverBudget = task2TotalCost > LESSON_3_TASK2_BUDGET_LIMIT;

  function moveStep(idx: number, direction: -1 | 1) {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= workspace.task3StepOrder.length) return;
    applyWorkspaceAction((prev) => {
      const next = [...prev.task3StepOrder];
      const temp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = temp;
      return { ...prev, task3StepOrder: next };
    });
  }

  const lesson3SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-3'
  ).length;

  return (
    <div className="space-y-5">
      {/* Thanh chuyển 3 nhiệm vụ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_3_TASKS.map((t, idx) => {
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
        hintLevels={activeTask.hintLevels}
        activeHintLevel={currentSession.activeHintLevel}
        openedHintLevels={currentSession.openedHintLevels}
        onSelectHintLevel={handleSelectHintLevel}
        level3Steps={level3Steps}
        level3TotalSteps={liveEval.steps.length}
        onRevealMoreLevel3Steps={handleRevealMoreStepHints}
        robotMood={robotMood}
        onViewResults={onGoToProgress}
        sessionRunsCount={lesson3SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_3_TASKS.length - 1 ? (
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
        {/* ================= NHIỆM VỤ 1 ================= */}
        {activeTask.id === 'task-1' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            {/* Kho tra cứu 3 nguồn */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <BookOpen size={17} className="text-blue-600" />
                  <span>1. Kho tra cứu thông tin (Bấm mở đọc cả 3 thẻ)</span>
                </div>
                <span className="text-xs font-bold text-blue-700 tabular-nums">
                  Đã mở {workspace.task1OpenedSourceIds.length}/
                  {LESSON_3_TASK1_SOURCES.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {LESSON_3_TASK1_SOURCES.map((src) => {
                  const opened = workspace.task1OpenedSourceIds.includes(src.id);
                  const isViewing = activeSourceId === src.id;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => {
                        setActiveSourceId(src.id);
                        if (!opened) {
                          applyWorkspaceAction(
                            (prev) => ({
                              ...prev,
                              task1OpenedSourceIds: [
                                ...prev.task1OpenedSourceIds,
                                src.id,
                              ],
                            }),
                            true
                          );
                        }
                      }}
                      className={`text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                        isViewing
                          ? 'bg-blue-600 border-blue-700 text-white'
                          : opened
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                            isViewing
                              ? 'bg-white/20 text-white'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {src.badge}
                        </span>
                        {opened && (
                          <CheckCircle2
                            size={15}
                            className={
                              isViewing ? 'text-amber-300' : 'text-emerald-600'
                            }
                          />
                        )}
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold leading-snug">
                        {src.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeSourceId && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-1.5">
                  {(() => {
                    const src = LESSON_3_TASK1_SOURCES.find(
                      (s) => s.id === activeSourceId
                    );
                    if (!src) return null;
                    return (
                      <>
                        <div className="text-sm font-extrabold text-blue-950">
                          Nội dung: {src.title}
                        </div>
                        <ul className="space-y-1 text-xs sm:text-sm text-slate-800 list-disc pl-5">
                          {src.facts.map((f, i) => (
                            <li key={i}>{f}</li>
                          ))}
                        </ul>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* Phiếu lập kế hoạch tham quan */}
            <div className="border-t border-slate-200 pt-4 space-y-4">
              <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <ClipboardCheck size={17} className="text-emerald-600" />
                <span>2. Phiếu lập kế hoạch tham quan của em</span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700">
                  Chọn khung giờ đi hợp lí (Bảo tàng mở cửa & trời khô ráo):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {LESSON_3_TASK1_TIME_SLOTS.map((slot) => {
                    const active = workspace.task1SelectedTimeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction(
                            (prev) => ({
                              ...prev,
                              task1SelectedTimeSlot: slot,
                            }),
                            slot === 'Sáng Thứ Bảy (08:00 – 11:00)'
                          )
                        }
                        className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-600 border-blue-700 text-white'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700">
                  Xác nhận mức giá vé học sinh tiểu học theo đoàn:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {LESSON_3_TASK1_TICKETS.map((tk) => {
                    const active = workspace.task1TicketPriceAnswer === tk;
                    return (
                      <button
                        key={tk}
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction(
                            (prev) => ({
                              ...prev,
                              task1TicketPriceAnswer: tk,
                            }),
                            tk === 'Miễn phí cho học sinh tiểu học'
                          )
                        }
                        className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-600 border-blue-700 text-white'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                        }`}
                      >
                        {tk}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Backpack size={15} className="text-amber-600" />
                  <span>
                    Xếp đồ vào Ba lô tham quan (Đã chọn{' '}
                    {workspace.task1PackedItems.length} món):
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {LESSON_3_TASK1_PACK_ITEMS.map((item) => {
                    const packed = workspace.task1PackedItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction(
                            (prev) => {
                              const exists = prev.task1PackedItems.includes(
                                item.id
                              );
                              return {
                                ...prev,
                                task1PackedItems: exists
                                  ? prev.task1PackedItems.filter(
                                      (x) => x !== item.id
                                    )
                                  : [...prev.task1PackedItems, item.id],
                              };
                            },
                            packed ? !item.required : item.required
                          )
                        }
                        className={`px-3.5 py-2.5 rounded-xl border-2 text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          packed
                            ? 'bg-emerald-600 border-emerald-700 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-300'
                        }`}
                      >
                        <span>{item.label}</span>
                        {packed && <CheckCircle2 size={15} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= NHIỆM VỤ 2 ================= */}
        {activeTask.id === 'task-2' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div>
                <div className="text-sm font-extrabold text-blue-950">
                  Ngân sách lớp: {LESSON_3_TASK2_BUDGET_LIMIT.toLocaleString('vi-VN')}đ
                </div>
                <div className="text-xs text-blue-800">
                  Cần mua đủ 3 nhóm: Sách đọc + Cây xanh + Kệ sách (không mua đồ
                  chơi).
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  applyWorkspaceAction(
                    (prev) => ({ ...prev, task2OpenedPriceList: true }),
                    true
                  )
                }
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer shrink-0 ${
                  workspace.task2OpenedPriceList
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-400 text-slate-900 hover:bg-amber-300'
                }`}
              >
                <Tag size={15} />
                <span>
                  {workspace.task2OpenedPriceList
                    ? 'Đã mở Bảng giá nhà sách & vườn cây'
                    : 'Mở Bảng giá nhà sách & vườn cây'}
                </span>
              </button>
            </div>

            {!workspace.task2OpenedPriceList ? (
              <div className="p-8 text-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-sm text-slate-600">
                Em hãy bấm nút{' '}
                <strong>"Mở Bảng giá nhà sách & vườn cây"</strong> ở trên để tra
                cứu giá từng món đồ trước khi lập dự trù nhé!
              </div>
            ) : (
              <>
                {/* Bảng chọn món đồ */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {LESSON_3_TASK2_CATALOG.map((item) => {
                    const selected = workspace.task2SelectedCatalogIds.includes(
                      item.id
                    );
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction((prev) => {
                            const exists = prev.task2SelectedCatalogIds.includes(
                              item.id
                            );
                            return {
                              ...prev,
                              task2SelectedCatalogIds: exists
                                ? prev.task2SelectedCatalogIds.filter(
                                    (x) => x !== item.id
                                  )
                                : [...prev.task2SelectedCatalogIds, item.id],
                            };
                          })
                        }
                        className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                          selected
                            ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-300'
                            : 'bg-white border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {item.categoryLabel}
                          </span>
                          <span className="text-sm font-extrabold text-blue-700 tabular-nums">
                            {item.price.toLocaleString('vi-VN')}đ
                          </span>
                        </div>
                        <div className="text-sm font-extrabold text-slate-900">
                          {item.name}
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-600">
                          <span>{item.note}</span>
                          <span
                            className={`font-bold ${
                              selected ? 'text-blue-700' : 'text-slate-400'
                            }`}
                          >
                            {selected ? '✓ Trong giỏ' : '+ Chọn'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Thanh tổng hợp giỏ dự trù */}
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    task2OverBudget
                      ? 'bg-rose-50 border-rose-300'
                      : task2TotalCost > 0
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                      <ShoppingCart size={17} />
                      <span>
                        Giỏ dự trù Góc sách xanh ({task2SelectedItems.length}{' '}
                        món)
                      </span>
                    </div>
                    <div
                      className={`text-base font-extrabold tabular-nums ${
                        task2OverBudget
                          ? 'text-rose-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      Tổng: {task2TotalCost.toLocaleString('vi-VN')}đ /{' '}
                      {LESSON_3_TASK2_BUDGET_LIMIT.toLocaleString('vi-VN')}đ
                    </div>
                  </div>
                  {task2OverBudget && (
                    <p className="text-xs font-bold text-rose-700 flex items-center gap-1.5">
                      <AlertTriangle size={14} />
                      <span>
                        Đang vượt ngân sách{' '}
                        {(
                          task2TotalCost - LESSON_3_TASK2_BUDGET_LIMIT
                        ).toLocaleString('vi-VN')}
                        đ! Em hãy bỏ món quá đắt hoặc không cần thiết nhé.
                      </span>
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* ================= NHIỆM VỤ 3 ================= */}
        {activeTask.id === 'task-3' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-6">
            {/* Phần 1: Lọc 2 nguồn chính thống */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <CloudRain size={17} className="text-blue-600" />
                  <span>
                    1. Đối chiếu 4 bản tin — Bấm chọn đúng 2 nguồn chính thống
                  </span>
                </div>
                <span className="text-xs font-bold text-blue-700 tabular-nums">
                  Đang chọn {workspace.task3VerifiedNewsIds.length} nguồn
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {LESSON_3_TASK3_NEWS.map((news) => {
                  const selected = workspace.task3VerifiedNewsIds.includes(
                    news.id
                  );
                  return (
                    <div
                      key={news.id}
                      className={`p-4 rounded-xl border-2 space-y-2 transition-colors ${
                        selected
                          ? 'bg-blue-50 border-blue-600'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="text-[11px] font-bold text-slate-500">
                        {news.source}
                      </div>
                      <div className="text-sm font-extrabold text-slate-900 leading-snug">
                        {news.title}
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {news.content}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction(
                            (prev) => {
                              const exists =
                                prev.task3VerifiedNewsIds.includes(news.id);
                              return {
                                ...prev,
                                task3OpenedNewsIds: prev.task3OpenedNewsIds.includes(
                                  news.id
                                )
                                  ? prev.task3OpenedNewsIds
                                  : [...prev.task3OpenedNewsIds, news.id],
                                task3VerifiedNewsIds: exists
                                  ? prev.task3VerifiedNewsIds.filter(
                                      (x) => x !== news.id
                                    )
                                  : [...prev.task3VerifiedNewsIds, news.id],
                              };
                            },
                            selected ? !news.isReliable : news.isReliable
                          )
                        }
                        className={`w-full py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-white border border-slate-300 text-slate-800 hover:bg-blue-50'
                        }`}
                      >
                        {selected
                          ? '✓ Đã chọn nguồn chính thống (Bấm để bỏ)'
                          : 'Chọn làm nguồn chính thống'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Phần 2: Sắp xếp 4 bước ứng phó */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles size={17} className="text-violet-600" />
                <span>
                  2. Sắp xếp 4 bước ứng phó mưa giông đúng trình tự (1 → 4)
                </span>
              </div>
              <div className="space-y-2">
                {workspace.task3StepOrder.map((stepId, idx) => {
                  const stepObj = LESSON_3_TASK3_STEPS.find(
                    (s) => s.id === stepId
                  );
                  if (!stepObj) return null;
                  return (
                    <div
                      key={stepId}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50"
                    >
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                        <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{stepObj.label.replace(/^\d+\.\s*/, '')}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveStep(idx, -1)}
                          aria-label="Đưa lên trên"
                          className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-blue-50 disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp size={15} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === workspace.task3StepOrder.length - 1}
                          onClick={() => moveStep(idx, 1)}
                          aria-label="Đưa xuống dưới"
                          className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-blue-50 disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Phần 3: Chọn quyết định hành động */}
            <div className="border-t border-slate-200 pt-4 space-y-2.5">
              <div className="text-sm font-extrabold text-slate-900">
                3. Chọn quyết định hành động chính xác và an toàn cho ngày mai:
              </div>
              <div className="space-y-2">
                {LESSON_3_TASK3_DECISIONS.map((dec) => {
                  const active = workspace.task3FinalDecision === dec.id;
                  return (
                    <button
                      key={dec.id}
                      type="button"
                      onClick={() =>
                        applyWorkspaceAction(
                          (prev) => ({ ...prev, task3FinalDecision: dec.id }),
                          dec.isCorrect
                        )
                      }
                      className={`w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                      }`}
                    >
                      {dec.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </PracticeTaskTemplate>
    </div>
  );
};
