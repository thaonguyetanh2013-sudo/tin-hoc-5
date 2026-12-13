import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Gamepad2,
  Laptop,
  Link2,
  RotateCcw,
} from 'lucide-react';
import { DocDocumentState } from '../data/lesson6';
import {
  LESSON_7_CLASSIFY_BUCKETS,
  LESSON_7_CLASSIFY_CARDS,
  LESSON_7_CRITERIA_VERSION,
  LESSON_7_EXPLORE_SITUATION,
  LESSON_7_EXPLORE_STEPS,
  LESSON_7_IMAGE_GALLERY,
  LESSON_7_MATCH_STEPS,
  LESSON_7_MATCH_USES,
  LESSON_7_PASTE_SNIPPETS,
  LESSON_7_REAL_PC_ACTIVITY,
  LESSON_7_SITUATION_QUIZ,
  LESSON_7_TASKS,
  Lesson7DocState,
  Lesson7ExploreStepId,
  Lesson7WorkspaceState,
  createInitialLesson7Task1Doc,
  createInitialLesson7Task2Doc,
  createInitialLesson7Task3Doc,
} from '../data/lesson7';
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
import { MiniWordEditor, MiniWordPasteSnippet } from './MiniWordEditor';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMascot, RobotMood } from './RobotMascot';

// =====================================================================
// BƯỚC 1: KHÁM PHÁ — BÀI 7 (THỰC HÀNH SOẠN THẢO VĂN BẢN)
// =====================================================================
export const Lesson7ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [activeStepId, setActiveStepId] =
    useState<Lesson7ExploreStepId>('plan');
  const [visitedSteps, setVisitedSteps] = useState<Lesson7ExploreStepId[]>([
    'plan',
  ]);
  const [situationChoice, setSituationChoice] = useState<string | null>(null);
  const [realPcChecked, setRealPcChecked] = useState<Record<number, boolean>>(
    {}
  );

  const selectedStep =
    LESSON_7_EXPLORE_STEPS.find((s) => s.id === activeStepId) ||
    LESSON_7_EXPLORE_STEPS[0];

  const chosenSituation =
    LESSON_7_EXPLORE_SITUATION.choices.find((c) => c.id === situationChoice) ||
    null;

  function handleSelectStep(id: Lesson7ExploreStepId) {
    setActiveStepId(id);
    setVisitedSteps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-6">
      {/* 1. Quy trình 5 bước tạo sản phẩm văn bản hoàn chỉnh */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              1. Khám phá quy trình 5 bước tạo sản phẩm văn bản hoàn chỉnh
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Bấm lần lượt từng bước để cùng Robot Bít Bốp nắm chắc cách tạo
              Thiệp mời, Bản tin và Bảng nội quy gọn đẹp.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
            Đã khám phá {visitedSteps.length}/{LESSON_7_EXPLORE_STEPS.length}{' '}
            bước
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {LESSON_7_EXPLORE_STEPS.map((st) => {
            const active = st.id === activeStepId;
            const visited = visitedSteps.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleSelectStep(st.id)}
                className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                  active
                    ? 'bg-blue-600 border-blue-700 text-white shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-extrabold uppercase ${
                      active ? 'text-amber-300' : 'text-blue-700'
                    }`}
                  >
                    {st.order}
                  </span>
                  {visited && (
                    <CheckCircle2
                      size={14}
                      className={
                        active
                          ? 'text-amber-300 shrink-0'
                          : 'text-emerald-600 shrink-0'
                      }
                    />
                  )}
                </div>
                <span className="leading-snug">{st.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Giải thích của Bít Bốp */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">
          <RobotMascot mood="guide" size="sm" />
          <div className="flex-1 space-y-2.5">
            <div className="text-base font-extrabold text-blue-950">
              {selectedStep.order}: {selectedStep.title}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {selectedStep.summary}
            </p>
            <p className="text-sm text-slate-800 leading-relaxed bg-white border border-blue-100 rounded-xl p-3">
              <strong>Bít Bốp gợi ý:</strong> {selectedStep.robotExplain}
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-amber-950">
              <strong>Mẹo thực hành:</strong> {selectedStep.tip}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tình huống khởi động */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          2. {LESSON_7_EXPLORE_SITUATION.title}
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
          {LESSON_7_EXPLORE_SITUATION.story}
        </p>
        <div className="text-sm font-bold text-slate-900">
          {LESSON_7_EXPLORE_SITUATION.question}
        </div>
        <div className="space-y-2.5">
          {LESSON_7_EXPLORE_SITUATION.choices.map((ch) => {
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
        {chosenSituation && (
          <div
            className={`rounded-xl p-3.5 text-xs sm:text-sm border ${
              chosenSituation.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <strong>Robot Bít Bốp nhận xét:</strong> {chosenSituation.feedback}
          </div>
        )}
      </section>

      {/* 3. Video tự học & Mã QR */}
      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />

      {/* 4. Thực hành trên máy tính thật */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Laptop size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              3. {LESSON_7_REAL_PC_ACTIVITY.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {LESSON_7_REAL_PC_ACTIVITY.subtitle}
            </p>
          </div>
        </div>
        <div className="space-y-2">
          {LESSON_7_REAL_PC_ACTIVITY.steps.map((step, idx) => {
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
            {LESSON_7_REAL_PC_ACTIVITY.note}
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
// BƯỚC 2: LUYỆN TẬP — BÀI 7 (3 TRÒ CHƠI TƯƠNG TÁC)
// =====================================================================
export const Lesson7GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [activeGame, setActiveGame] = useState<'match' | 'classify' | 'quiz'>(
    'match'
  );

  // Game 1
  const [selectedStepId, setSelectedStepId] = useState<string | null>(
    LESSON_7_MATCH_STEPS[0].id
  );
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [matchFeedback, setMatchFeedback] = useState<string | null>(null);

  // Game 2
  const [cardBuckets, setCardBuckets] = useState<
    Record<string, 'good-practice' | 'need-fix'>
  >({});
  const [dragCardId, setDragCardId] = useState<string | null>(null);
  const [classifyChecked, setClassifyChecked] = useState(false);

  // Game 3
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const matchedCount = Object.keys(matchedPairs).length;
  const classifyCorrectCount = LESSON_7_CLASSIFY_CARDS.filter(
    (c) => cardBuckets[c.id] === c.correctBucket
  ).length;
  const quizCorrectCount = LESSON_7_SITUATION_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  function handlePickUse(useId: string) {
    if (!selectedStepId) return;
    const st = LESSON_7_MATCH_STEPS.find((x) => x.id === selectedStepId);
    if (!st) return;
    if (st.targetUseId === useId) {
      const next = { ...matchedPairs, [st.id]: useId };
      setMatchedPairs(next);
      setMatchFeedback(`Chính xác! ${st.explanation}`);
      const nextItem = LESSON_7_MATCH_STEPS.find((x) => !next[x.id]);
      setSelectedStepId(nextItem ? nextItem.id : null);
    } else {
      setMatchFeedback(
        'Chưa khớp rồi! Em đọc kĩ tên thao tác và công dụng tương ứng nhé.'
      );
    }
  }

  function assignCard(cardId: string, bucket: 'good-practice' | 'need-fix') {
    setCardBuckets((prev) => ({ ...prev, [cardId]: bucket }));
    setClassifyChecked(false);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            id: 'match' as const,
            title: 'Trò chơi 1: Ghép Thao tác – Công dụng',
            stat: `${matchedCount}/${LESSON_7_MATCH_STEPS.length} cặp`,
            icon: Link2,
          },
          {
            id: 'classify' as const,
            title: 'Trò chơi 2: Nên làm hay Cần sửa?',
            stat: `${Object.keys(cardBuckets).length}/${LESSON_7_CLASSIFY_CARDS.length} thẻ`,
            icon: FileText,
          },
          {
            id: 'quiz' as const,
            title: 'Trò chơi 3: 4 Tình huống Sản phẩm văn bản',
            stat: `${quizCorrectCount}/${LESSON_7_SITUATION_QUIZ.length} đúng`,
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

      {/* Game 1 */}
      {activeGame === 'match' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Trò chơi 1: Ghép thao tác soạn thảo với công dụng tương ứng
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Chọn 1 thao tác bên trái rồi bấm chọn công dụng phù hợp ở bên
                phải.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMatchedPairs({});
                setSelectedStepId(LESSON_7_MATCH_STEPS[0].id);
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
                Thao tác tạo sản phẩm văn bản
              </div>
              {LESSON_7_MATCH_STEPS.map((st) => {
                const isMatched = !!matchedPairs[st.id];
                const isSelected = selectedStepId === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => setSelectedStepId(st.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : isSelected
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>{st.stepLabel}</span>
                      {isMatched && (
                        <CheckCircle2
                          size={16}
                          className="text-emerald-600 shrink-0"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Công dụng thực tế
              </div>
              {LESSON_7_MATCH_USES.map((u) => {
                const used = Object.values(matchedPairs).includes(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    disabled={used || !selectedStepId}
                    onClick={() => handlePickUse(u.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors cursor-pointer ${
                      used
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                        : 'bg-amber-50/50 border-amber-300 text-slate-900 hover:bg-amber-100 font-semibold disabled:opacity-50'
                    }`}
                  >
                    {u.label}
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

      {/* Game 2 */}
      {activeGame === 'classify' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Trò chơi 2: Phân loại Cách làm văn bản chuẩn hay Cần sửa
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Kéo thả thẻ vào khung phù hợp hoặc bấm chọn trực tiếp nhóm trên
                từng thẻ.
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

          <div className="space-y-2.5">
            {LESSON_7_CLASSIFY_CARDS.filter((c) => !cardBuckets[c.id]).map(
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
                      onClick={() => assignCard(card.id, 'good-practice')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      Cách làm chuẩn
                    </button>
                    <button
                      type="button"
                      onClick={() => assignCard(card.id, 'need-fix')}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
                    >
                      Lỗi cần sửa
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_7_CLASSIFY_BUCKETS.map((bucket) => {
              const items = LESSON_7_CLASSIFY_CARDS.filter(
                (c) => cardBuckets[c.id] === bucket.id
              );
              const isGood = bucket.id === 'good-practice';
              return (
                <div
                  key={bucket.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragCardId) {
                      assignCard(dragCardId, bucket.id);
                      setDragCardId(null);
                    }
                  }}
                  className={`rounded-2xl border-2 border-dashed p-4 space-y-3 min-h-[160px] ${
                    isGood
                      ? 'bg-emerald-50/50 border-emerald-300'
                      : 'bg-rose-50/50 border-rose-300'
                  }`}
                >
                  <div>
                    <div
                      className={`text-sm font-extrabold ${
                        isGood ? 'text-emerald-900' : 'text-rose-900'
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
                Object.keys(cardBuckets).length < LESSON_7_CLASSIFY_CARDS.length
              }
              className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-900 text-sm font-extrabold hover:bg-amber-300 disabled:opacity-45 cursor-pointer"
            >
              Kiểm tra phân loại ({Object.keys(cardBuckets).length}/
              {LESSON_7_CLASSIFY_CARDS.length})
            </button>
            {classifyChecked && (
              <span className="text-sm font-bold text-blue-800">
                Kết quả: Đúng {classifyCorrectCount}/
                {LESSON_7_CLASSIFY_CARDS.length} thẻ!
              </span>
            )}
          </div>
        </section>
      )}

      {/* Game 3 */}
      {activeGame === 'quiz' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">
              Trò chơi 3: 4 tình huống hoàn thiện sản phẩm văn bản
            </h2>
            <span className="text-xs font-bold text-emerald-700 tabular-nums">
              Đúng {quizCorrectCount}/{LESSON_7_SITUATION_QUIZ.length}
            </span>
          </div>
          <div className="space-y-4">
            {LESSON_7_SITUATION_QUIZ.map((q) => {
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
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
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

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onGoToTasks}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-900 text-sm font-extrabold hover:bg-amber-300 transition-colors cursor-pointer"
        >
          <span>Sang Bước 3: Thực hành tạo sản phẩm văn bản</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

// =====================================================================
// BƯỚC 3: THỰC HÀNH — BÀI 7 (TÁI SỬ DỤNG MINI WORD EDITOR CỦA BÀI 6)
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

export interface Lesson7PracticeViewProps {
  workspace: Lesson7WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson7WorkspaceState) => Lesson7WorkspaceState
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

export const Lesson7PracticeView: React.FC<Lesson7PracticeViewProps> = ({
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
    const idx = LESSON_7_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_7_TASKS[activeTaskIndex];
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

  function mutateActiveDoc(
    docUpdater: (prev: Lesson7DocState) => Lesson7DocState,
    trackAction = true
  ) {
    const prevEval = activeTask.validate(workspace);
    const nextWorkspace: Lesson7WorkspaceState =
      activeTask.id === 'task-1'
        ? { ...workspace, task1Doc: docUpdater(workspace.task1Doc) }
        : activeTask.id === 'task-2'
        ? { ...workspace, task2Doc: docUpdater(workspace.task2Doc) }
        : { ...workspace, task3Doc: docUpdater(workspace.task3Doc) };

    onUpdateWorkspace(() => nextWorkspace);
    setValidationResult(null);
    setPedagogicalFeedback(null);

    if (!trackAction) return;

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

  function handleChangeStyleDoc(
    updater: (prev: DocDocumentState) => DocDocumentState
  ) {
    mutateActiveDoc((prev) => ({
      ...prev,
      ...updater(prev),
      saved: false,
    }));
  }

  function handlePasteSnippet(snippet: MiniWordPasteSnippet) {
    mutateActiveDoc((prev) => {
      const alreadyHas = prev.docBodyText.includes(snippet.text);
      const nextBody = alreadyHas
        ? prev.docBodyText
        : `${prev.docBodyText.trimEnd()}\n${snippet.text}`;
      const nextIds = prev.pastedSnippetIds.includes(snippet.id)
        ? prev.pastedSnippetIds
        : [...prev.pastedSnippetIds, snippet.id];
      return {
        ...prev,
        docBodyText: nextBody,
        pastedSnippetIds: nextIds,
        saved: false,
      };
    });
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-7'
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
        lessonId: 'bai-7',
        taskId: activeTask.id,
        criteriaVersion: LESSON_7_CRITERIA_VERSION,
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
        return { ...prev, task1Doc: createInitialLesson7Task1Doc() };
      }
      if (activeTask.id === 'task-2') {
        return { ...prev, task2Doc: createInitialLesson7Task2Doc() };
      }
      return { ...prev, task3Doc: createInitialLesson7Task3Doc() };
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

  const activeDoc =
    activeTask.id === 'task-1'
      ? workspace.task1Doc
      : activeTask.id === 'task-2'
      ? workspace.task2Doc
      : workspace.task3Doc;

  const activeSnippets = LESSON_7_PASTE_SNIPPETS[activeTask.id] || [];

  const lesson7SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-7'
  ).length;

  return (
    <div className="space-y-5">
      {/* 3 thẻ chuyển nhiệm vụ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_7_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson7SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_7_TASKS.length - 1 ? (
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
        <MiniWordEditor
          key={activeTask.id}
          windowTitle="Trình soạn thảo văn bản mô phỏng — Bài 7 (Tái sử dụng Bài 6)"
          doc={activeDoc}
          content={{
            docTitle: activeDoc.docTitleText,
            docParagraphs: activeDoc.docBodyText.split('\n'),
            docFooter: activeDoc.docFooterText,
            imageLabel: activeDoc.imageLabel,
            imageTheme: activeDoc.imageTheme,
          }}
          allowImageTools={true}
          onChangeDoc={handleChangeStyleDoc}
          editableText={{
            title: activeDoc.docTitleText,
            body: activeDoc.docBodyText,
            footer: activeDoc.docFooterText,
            onChangeTitle: (value) =>
              mutateActiveDoc(
                (prev) => ({ ...prev, docTitleText: value, saved: false }),
                false
              ),
            onChangeBody: (value) =>
              mutateActiveDoc(
                (prev) => ({ ...prev, docBodyText: value, saved: false }),
                false
              ),
            onChangeFooter: (value) =>
              mutateActiveDoc(
                (prev) => ({ ...prev, docFooterText: value, saved: false }),
                false
              ),
          }}
          bulletList={{
            enabled: activeDoc.bulletListEnabled,
            onToggle: () =>
              mutateActiveDoc((prev) => ({
                ...prev,
                bulletListEnabled: !prev.bulletListEnabled,
                saved: false,
              })),
          }}
          imageGallery={{
            items: LESSON_7_IMAGE_GALLERY,
            selectedTheme: activeDoc.imageTheme,
            onSelectTheme: (theme, label) =>
              mutateActiveDoc((prev) => ({
                ...prev,
                imageTheme: theme,
                imageLabel: label,
                imageInserted: true,
                saved: false,
              })),
          }}
          pasteSnippets={
            activeSnippets.length > 0
              ? {
                  items: activeSnippets,
                  pastedIds: activeDoc.pastedSnippetIds,
                  onPasteSnippet: handlePasteSnippet,
                }
              : undefined
          }
          fileSave={{
            fileName: activeDoc.fileName,
            saved: activeDoc.saved,
            onChangeFileName: (name) =>
              mutateActiveDoc(
                (prev) => ({ ...prev, fileName: name, saved: false }),
                false
              ),
            onSave: () =>
              mutateActiveDoc((prev) => ({ ...prev, saved: true })),
          }}
        />
      </PracticeTaskTemplate>
    </div>
  );
};
