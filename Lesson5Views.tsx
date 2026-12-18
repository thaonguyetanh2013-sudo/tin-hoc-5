import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Copyright,
  FileCheck2,
  FileWarning,
  Gamepad2,
  Laptop,
  Link2,
  Quote,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  LESSON_5_BEHAVIOR_BUCKETS,
  LESSON_5_BEHAVIOR_CARDS,
  LESSON_5_CONCEPT_CARDS,
  LESSON_5_CRITERIA_VERSION,
  LESSON_5_EXPLORE_SITUATION,
  LESSON_5_MATCH_ACTIONS,
  LESSON_5_MATCH_CASES,
  LESSON_5_REAL_PC_ACTIVITY,
  LESSON_5_SITUATION_QUIZ,
  LESSON_5_TASK1_ASSETS,
  LESSON_5_TASK2_ITEMS,
  LESSON_5_TASK3_ISSUES,
  LESSON_5_TASKS,
  Lesson5ConceptId,
  Lesson5WorkspaceState,
} from '../data/lesson5';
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
// BƯỚC 1: KHÁM PHÁ — BÀI 5 (BẢN QUYỀN NỘI DUNG THÔNG TIN)
// =====================================================================
export const Lesson5ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [selectedCardId, setSelectedCardId] =
    useState<Lesson5ConceptId>('what');
  const [visitedCards, setVisitedCards] = useState<Lesson5ConceptId[]>(['what']);
  const [situationChoice, setSituationChoice] = useState<string | null>(null);
  const [realPcChecked, setRealPcChecked] = useState<Record<number, boolean>>(
    {}
  );

  const selectedCard =
    LESSON_5_CONCEPT_CARDS.find((c) => c.id === selectedCardId) ||
    LESSON_5_CONCEPT_CARDS[0];

  const chosenSituation =
    LESSON_5_EXPLORE_SITUATION.choices.find((c) => c.id === situationChoice) ||
    null;

  function handleSelectCard(id: Lesson5ConceptId) {
    setSelectedCardId(id);
    setVisitedCards((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-6">
      {/* 1. 4 thẻ kiến thức bản quyền */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              1. Khám phá 4 điều cần nhớ về Bản quyền nội dung thông tin
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Bấm vào từng thẻ kiến thức để cùng Robot Bít Bốp tìm hiểu cách sử
              dụng hình ảnh, văn bản và phần mềm văn minh, hợp pháp nhé.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
            Đã khám phá {visitedCards.length}/{LESSON_5_CONCEPT_CARDS.length}{' '}
            thẻ
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LESSON_5_CONCEPT_CARDS.map((card) => {
            const active = card.id === selectedCardId;
            const visited = visitedCards.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectCard(card.id)}
                className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
                  active
                    ? 'bg-blue-600 border-blue-700 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-lg text-xs font-extrabold ${
                      active
                        ? 'bg-amber-400 text-slate-900'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {card.shortTag}
                  </span>
                  {visited && (
                    <CheckCircle2
                      size={15}
                      className={active ? 'text-amber-300' : 'text-emerald-600'}
                    />
                  )}
                </div>
                <div className="text-sm font-extrabold leading-snug">
                  {card.title}
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    active ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {card.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Robot Bít Bốp giải thích */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">
          <RobotMascot mood="guide" size="sm" />
          <div className="flex-1 space-y-3">
            <div className="text-base font-extrabold text-blue-950 flex items-center gap-2">
              <Copyright size={18} className="text-blue-700" />
              <span>{selectedCard.title}</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {selectedCard.robotExplain}
            </p>
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-blue-800">
                Ví dụ gần gũi lớp 5:
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
                {selectedCard.examples.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-amber-950">
              <strong>Ghi nhớ:</strong> {selectedCard.reminder}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tình huống khởi động */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-blue-800">
          <ShieldCheck size={20} />
          <h2 className="text-lg font-extrabold text-slate-900">
            2. {LESSON_5_EXPLORE_SITUATION.title}
          </h2>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
          {LESSON_5_EXPLORE_SITUATION.story}
        </p>
        <div className="text-sm font-bold text-slate-900">
          {LESSON_5_EXPLORE_SITUATION.question}
        </div>
        <div className="space-y-2.5">
          {LESSON_5_EXPLORE_SITUATION.choices.map((ch) => {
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

      {/* 4. Thực hành ghi nguồn trên máy tính thật */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Laptop size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              3. {LESSON_5_REAL_PC_ACTIVITY.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {LESSON_5_REAL_PC_ACTIVITY.subtitle}
            </p>
          </div>
        </div>
        <div className="space-y-2">
          {LESSON_5_REAL_PC_ACTIVITY.steps.map((step, idx) => {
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
            {LESSON_5_REAL_PC_ACTIVITY.note}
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
// BƯỚC 2: LUYỆN TẬP — BÀI 5 (3 TRÒ CHƠI TƯƠNG TÁC)
// =====================================================================
export const Lesson5GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [activeGame, setActiveGame] = useState<'match' | 'classify' | 'quiz'>(
    'match'
  );

  // Game 1: Ghép tình huống – cách ứng xử
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(
    LESSON_5_MATCH_CASES[0].id
  );
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [matchFeedback, setMatchFeedback] = useState<string | null>(null);

  // Game 2: Phân loại Tôn trọng / Vi phạm bản quyền
  const [cardBuckets, setCardBuckets] = useState<
    Record<string, 'respect' | 'violate'>
  >({});
  const [dragCardId, setDragCardId] = useState<string | null>(null);
  const [classifyChecked, setClassifyChecked] = useState(false);

  // Game 3: Tình huống
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const matchedCount = Object.keys(matchedPairs).length;
  const classifyCorrectCount = LESSON_5_BEHAVIOR_CARDS.filter(
    (c) => cardBuckets[c.id] === c.correctBucket
  ).length;
  const quizCorrectCount = LESSON_5_SITUATION_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  function handlePickAction(actionId: string) {
    if (!selectedCaseId) return;
    const c = LESSON_5_MATCH_CASES.find((x) => x.id === selectedCaseId);
    if (!c) return;
    if (c.targetActionId === actionId) {
      const next = { ...matchedPairs, [c.id]: actionId };
      setMatchedPairs(next);
      setMatchFeedback(`Chính xác! ${c.explanation}`);
      const nextCase = LESSON_5_MATCH_CASES.find((x) => !next[x.id]);
      setSelectedCaseId(nextCase ? nextCase.id : null);
    } else {
      setMatchFeedback(
        'Chưa khớp! Em đọc kĩ xem tài liệu đó là tự làm, của bạn, trong SGK hay cấm sao chép nhé.'
      );
    }
  }

  function assignCard(cardId: string, bucket: 'respect' | 'violate') {
    setCardBuckets((prev) => ({ ...prev, [cardId]: bucket }));
    setClassifyChecked(false);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            id: 'match' as const,
            title: 'Trò chơi 1: Ghép Tình huống – Ứng xử',
            stat: `${matchedCount}/${LESSON_5_MATCH_CASES.length} cặp`,
            icon: Link2,
          },
          {
            id: 'classify' as const,
            title: 'Trò chơi 2: Tôn trọng hay Vi phạm?',
            stat: `${Object.keys(cardBuckets).length}/${LESSON_5_BEHAVIOR_CARDS.length} thẻ`,
            icon: ShieldAlert,
          },
          {
            id: 'quiz' as const,
            title: 'Trò chơi 3: 4 Tình huống Bản quyền',
            stat: `${quizCorrectCount}/${LESSON_5_SITUATION_QUIZ.length} đúng`,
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
                Trò chơi 1: Ghép tình huống sử dụng tài liệu với cách ứng xử đúng
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Chọn 1 tình huống bên trái rồi bấm chọn cách ứng xử hợp pháp ở
                bên phải.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMatchedPairs({});
                setSelectedCaseId(LESSON_5_MATCH_CASES[0].id);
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
                Tình huống sử dụng tài liệu
              </div>
              {LESSON_5_MATCH_CASES.map((c) => {
                const isMatched = !!matchedPairs[c.id];
                const isSelected = selectedCaseId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : isSelected
                        ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span>{c.caseText}</span>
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
                Cách ứng xử tôn trọng bản quyền
              </div>
              {LESSON_5_MATCH_ACTIONS.map((a) => {
                const used = Object.values(matchedPairs).includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    disabled={used || !selectedCaseId}
                    onClick={() => handlePickAction(a.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors cursor-pointer ${
                      used
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                        : 'bg-amber-50/50 border-amber-300 text-slate-900 hover:bg-amber-100 font-semibold disabled:opacity-50'
                    }`}
                  >
                    {a.label}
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
                Trò chơi 2: Kéo thả / Phân loại hành vi Tôn trọng hay Vi phạm bản
                quyền
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Kéo thẻ thả vào khung phù hợp hoặc bấm trực tiếp nút chọn nhóm
                bên phải mỗi thẻ.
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
            {LESSON_5_BEHAVIOR_CARDS.filter((c) => !cardBuckets[c.id]).map(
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
                      onClick={() => assignCard(card.id, 'respect')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      Tôn trọng
                    </button>
                    <button
                      type="button"
                      onClick={() => assignCard(card.id, 'violate')}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
                    >
                      Vi phạm
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSON_5_BEHAVIOR_BUCKETS.map((bucket) => {
              const items = LESSON_5_BEHAVIOR_CARDS.filter(
                (c) => cardBuckets[c.id] === bucket.id
              );
              const isRespect = bucket.id === 'respect';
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
                    isRespect
                      ? 'bg-emerald-50/50 border-emerald-300'
                      : 'bg-rose-50/50 border-rose-300'
                  }`}
                >
                  <div>
                    <div
                      className={`text-sm font-extrabold ${
                        isRespect ? 'text-emerald-900' : 'text-rose-900'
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
                Object.keys(cardBuckets).length < LESSON_5_BEHAVIOR_CARDS.length
              }
              className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-900 text-sm font-extrabold hover:bg-amber-300 disabled:opacity-45 cursor-pointer"
            >
              Kiểm tra phân loại ({Object.keys(cardBuckets).length}/
              {LESSON_5_BEHAVIOR_CARDS.length})
            </button>
            {classifyChecked && (
              <span className="text-sm font-bold text-blue-800">
                Kết quả: Đúng {classifyCorrectCount}/
                {LESSON_5_BEHAVIOR_CARDS.length} thẻ hành vi!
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
              Trò chơi 3: Xử lí 4 tình huống bản quyền quen thuộc
            </h2>
            <span className="text-xs font-bold text-emerald-700 tabular-nums">
              Đúng {quizCorrectCount}/{LESSON_5_SITUATION_QUIZ.length}
            </span>
          </div>
          <div className="space-y-4">
            {LESSON_5_SITUATION_QUIZ.map((q) => {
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
          <span>Sang Bước 3: Thực hành 3 nhiệm vụ</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

// =====================================================================
// BƯỚC 3: THỰC HÀNH — BÀI 5 (XƯỞNG KIỂM DUYỆT & TRÍCH DẪN BẢN QUYỀN)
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

export interface Lesson5PracticeViewProps {
  workspace: Lesson5WorkspaceState;
  onUpdateWorkspace: (
    updater: (prev: Lesson5WorkspaceState) => Lesson5WorkspaceState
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

export const Lesson5PracticeView: React.FC<Lesson5PracticeViewProps> = ({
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
    const idx = LESSON_5_TASKS.findIndex((t) => t.id === initialTaskId);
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

  const activeTask = LESSON_5_TASKS[activeTaskIndex];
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
    updater: (prev: Lesson5WorkspaceState) => Lesson5WorkspaceState,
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
      (r) => r.taskId === activeTask.id && r.lessonId === 'bai-5'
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
        lessonId: 'bai-5',
        taskId: activeTask.id,
        criteriaVersion: LESSON_5_CRITERIA_VERSION,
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
      if (activeTask.id === 'task-1') return { ...prev, task1Decisions: {} };
      if (activeTask.id === 'task-2') return { ...prev, task2Citations: {} };
      return { ...prev, task3Fixes: {}, task3PledgeChecked: false };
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

  const approvedTask1Assets = LESSON_5_TASK1_ASSETS.filter(
    (a) => workspace.task1Decisions[a.id] === 'approve'
  );

  const lesson5SessionRunsCount = sessionRecords.filter(
    (r) => r.lessonId === 'bai-5'
  ).length;

  return (
    <div className="space-y-5">
      {/* 3 thẻ chọn nhiệm vụ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LESSON_5_TASKS.map((t, idx) => {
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
        sessionRunsCount={lesson5SessionRunsCount}
        nextActionSlot={
          activeTaskIndex < LESSON_5_TASKS.length - 1 ? (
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
        {/* ================= NHIỆM VỤ 1: KIỂM DUYỆT 4 TÀI NGUYÊN SLIDE ================= */}
        {activeTask.id === 'task-1' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {LESSON_5_TASK1_ASSETS.map((asset) => {
                const picked = workspace.task1Decisions[asset.id];
                return (
                  <div
                    key={asset.id}
                    className={`rounded-2xl border-2 p-4 space-y-3 transition-colors ${
                      picked === 'approve'
                        ? 'bg-emerald-50/70 border-emerald-400'
                        : picked === 'reject'
                        ? 'bg-rose-50/70 border-rose-300'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                        {asset.typeLabel}
                      </span>
                      {picked && (
                        <span
                          className={`text-[11px] font-extrabold ${
                            picked === 'approve'
                              ? 'text-emerald-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {picked === 'approve'
                            ? '✓ Đã đưa vào bài'
                            : '✕ Đã loại bỏ'}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {asset.title}
                    </div>
                    <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-xl p-2.5 leading-relaxed">
                      <strong>Giấy phép / Nguồn gốc:</strong>{' '}
                      {asset.licenseText}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction(
                            (prev) => ({
                              ...prev,
                              task1Decisions: {
                                ...prev.task1Decisions,
                                [asset.id]: 'approve',
                              },
                            }),
                            asset.expectedDecision === 'approve'
                          )
                        }
                        className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                          picked === 'approve'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-50'
                        }`}
                      >
                        <FileCheck2 size={14} />
                        <span>Đưa vào bài</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          applyWorkspaceAction(
                            (prev) => ({
                              ...prev,
                              task1Decisions: {
                                ...prev.task1Decisions,
                                [asset.id]: 'reject',
                              },
                            }),
                            asset.expectedDecision === 'reject'
                          )
                        }
                        className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                          picked === 'reject'
                            ? 'bg-rose-600 text-white'
                            : 'bg-white border border-rose-300 text-rose-800 hover:bg-rose-50'
                        }`}
                      >
                        <XCircle size={14} />
                        <span>Loại bỏ</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bản xem trước Slide mô phỏng */}
            <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/50 p-4 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wide text-blue-800">
                Xem trước trang trình chiếu "Quê hương em" (
                {approvedTask1Assets.length} tài nguyên được đưa vào)
              </div>
              {approvedTask1Assets.length === 0 ? (
                <p className="text-xs text-slate-600">
                  Chưa có tài nguyên nào được chọn đưa vào trang trình chiếu. Em
                  hãy kiểm duyệt các thẻ ở trên nhé!
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {approvedTask1Assets.map((a) => (
                    <div
                      key={a.id}
                      className="bg-white border border-blue-200 rounded-xl p-3 text-xs text-slate-800 font-semibold"
                    >
                      {a.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= NHIỆM VỤ 2: GẮN DÒNG TRÍCH DẪN NGUỒN ================= */}
        {activeTask.id === 'task-2' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            {LESSON_5_TASK2_ITEMS.map((item) => {
              const picked = workspace.task2Citations[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                    <Quote size={16} className="text-blue-600" />
                    <span>{item.resourceTitle}</span>
                  </div>
                  <div className="bg-white border border-blue-200 rounded-xl p-3 text-xs sm:text-sm text-blue-950">
                    {item.rawInfo}
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-600">
                      Chọn dòng ghi nguồn chuẩn để gắn dưới tài liệu:
                    </div>
                    {item.options.map((opt) => {
                      const active = picked === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            applyWorkspaceAction(
                              (prev) => ({
                                ...prev,
                                task2Citations: {
                                  ...prev.task2Citations,
                                  [item.id]: opt,
                                },
                              }),
                              opt === item.correctOption
                            )
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-600 border-blue-700 text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <div className="text-xs italic text-slate-600 bg-white border border-slate-200 rounded-lg px-3 py-2">
                      Xem trước chú thích trên báo tường:{' '}
                      <strong className="not-italic text-slate-900">
                        {picked}
                      </strong>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ================= NHIỆM VỤ 3: SỬA 3 LỖI BẢN QUYỀN + CAM KẾT ================= */}
        {activeTask.id === 'task-3' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            {LESSON_5_TASK3_ISSUES.map((issue) => {
              const pickedId = workspace.task3Fixes[issue.id];
              return (
                <div
                  key={issue.id}
                  className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm font-extrabold text-amber-950">
                    <FileWarning size={17} className="text-amber-600" />
                    <span>{issue.draftIssueTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 bg-white border border-amber-200 rounded-xl p-3">
                    <strong>Hiện trạng bản thảo:</strong> {issue.draftSnippet}
                  </p>
                  <div className="space-y-2">
                    {issue.options.map((opt) => {
                      const active = pickedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            applyWorkspaceAction(
                              (prev) => ({
                                ...prev,
                                task3Fixes: {
                                  ...prev.task3Fixes,
                                  [issue.id]: opt.id,
                                },
                              }),
                              opt.isCorrect
                            )
                          }
                          className={`w-full text-left px-3.5 py-3 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-emerald-600 border-emerald-700 text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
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

            {/* Cam kết công dân số */}
            <label
              className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors ${
                workspace.task3PledgeChecked
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'bg-blue-50/70 border-blue-200 text-slate-800 hover:border-blue-400'
              }`}
            >
              <input
                type="checkbox"
                checked={workspace.task3PledgeChecked}
                onChange={(e) =>
                  applyWorkspaceAction(
                    (prev) => ({
                      ...prev,
                      task3PledgeChecked: e.target.checked,
                    }),
                    e.target.checked
                  )
                }
                className="mt-1 w-5 h-5 rounded accent-emerald-600 cursor-pointer shrink-0"
              />
              <div className="text-xs sm:text-sm leading-relaxed">
                <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Award size={16} className="text-amber-600" />
                  <span>Cam kết công dân số tôn trọng bản quyền</span>
                </div>
                <p className="mt-0.5 text-slate-700">
                  Em cam kết không sao chép bài của người khác làm bài của mình,
                  luôn ghi nguồn trích dẫn trung thực và chỉ sử dụng hình ảnh,
                  phần mềm hợp pháp.
                </p>
              </div>
            </label>
          </div>
        )}
      </PracticeTaskTemplate>
    </div>
  );
};
