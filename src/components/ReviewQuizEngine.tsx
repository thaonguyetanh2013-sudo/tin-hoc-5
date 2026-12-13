import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { RobotMascot } from './RobotMascot';

export type ReviewQuestionType =
  | 'mcq'
  | 'true-false'
  | 'matching'
  | 'ordering'
  | 'scenario';

export interface ReviewMatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface ReviewOrderingItem {
  id: string;
  text: string;
}

export interface ReviewBankQuestion {
  id: string;
  type: ReviewQuestionType;
  topicGroup: string;
  relatedLessonId: string;
  relatedLessonLabel: string;
  relatedSkillKey: string;
  prompt: string;
  codeSnippet?: string[];
  // Dành cho mcq, true-false, scenario
  options?: string[];
  correctIndex?: number;
  // Dành cho matching
  pairs?: ReviewMatchingPair[];
  // Dành cho ordering
  orderItems?: ReviewOrderingItem[];
  correctOrderIds?: string[];
  explanation: string;
}

export interface ReviewQuizAttemptSummary {
  totalInRound: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  wrongLessonIds: string[];
  wrongSkillKeys: string[];
  wrongDetails: {
    questionId: string;
    prompt: string;
    relatedLessonId: string;
    relatedLessonLabel: string;
    relatedSkillKey: string;
  }[];
  roundNumber: number;
}

const QUESTION_TYPE_LABELS: Record<ReviewQuestionType, string> = {
  mcq: 'Trắc nghiệm',
  'true-false': 'Đúng / Sai',
  matching: 'Ghép nối',
  ordering: 'Sắp xếp',
  scenario: 'Tình huống',
};

const QUESTION_TYPE_BADGE_CLASSES: Record<ReviewQuestionType, string> = {
  mcq: 'bg-blue-50 text-blue-800 border-blue-200',
  'true-false': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  matching: 'bg-violet-50 text-violet-800 border-violet-200',
  ordering: 'bg-amber-50 text-amber-900 border-amber-200',
  scenario: 'bg-rose-50 text-rose-800 border-rose-200',
};

/**
 * Chọn ra count câu hỏi (mặc định 15) có phân bố đều theo từng nhóm kiến thức (topicGroup)
 * và đa dạng hình thức câu hỏi, ưu tiên các câu chưa làm ở lượt trước.
 */
export function pickBalancedReviewQuestions(
  bank: ReviewBankQuestion[],
  count: number = 15,
  previousIds: string[] = [],
  seedOffset: number = 0
): ReviewBankQuestion[] {
  if (bank.length <= count) return [...bank];

  const prevSet = new Set(previousIds);
  const groups = new Map<string, ReviewBankQuestion[]>();

  for (const q of bank) {
    const arr = groups.get(q.topicGroup) || [];
    arr.push(q);
    groups.set(q.topicGroup, arr);
  }

  // Xáo trộn nhẹ có kiểm soát để mỗi lượt đổi bộ câu nhưng vẫn ưu tiên câu chưa gặp
  const sortWithPriority = (list: ReviewBankQuestion[], offset: number) => {
    return list
      .map((item, idx) => ({
        item,
        seen: prevSet.has(item.id) ? 1 : 0,
        weight: ((idx * 7 + offset * 13 + item.id.charCodeAt(item.id.length - 1)) % 29),
      }))
      .sort((a, b) => (a.seen !== b.seen ? a.seen - b.seen : a.weight - b.weight))
      .map((entry) => entry.item);
  };

  const groupKeys = Array.from(groups.keys());
  const orderedGroups = groupKeys.map((k, gi) =>
    sortWithPriority(groups.get(k) || [], seedOffset + gi)
  );

  const selected: ReviewBankQuestion[] = [];
  const selectedIds = new Set<string>();

  // Vòng 1: lấy lần lượt mỗi nhóm kiến thức 1 câu (round-robin) cho tới khi đủ count
  let depth = 0;
  while (selected.length < count && depth < 12) {
    let addedInPass = false;
    for (let gi = 0; gi < orderedGroups.length; gi += 1) {
      if (selected.length >= count) break;
      const bucket = orderedGroups[(gi + seedOffset) % orderedGroups.length];
      if (depth < bucket.length) {
        const candidate = bucket[depth];
        if (!selectedIds.has(candidate.id)) {
          selected.push(candidate);
          selectedIds.add(candidate.id);
          addedInPass = true;
        }
      }
    }
    if (!addedInPass) break;
    depth += 1;
  }

  // Đảm bảo có đủ các dạng câu hỏi nếu trong ngân hàng có sẵn
  const typesPresent = new Set(selected.map((q) => q.type));
  const allBankTypes = Array.from(new Set(bank.map((q) => q.type)));
  for (const missingType of allBankTypes) {
    if (typesPresent.has(missingType)) continue;
    const replacement = bank.find(
      (q) => q.type === missingType && !selectedIds.has(q.id)
    );
    if (replacement && selected.length > 0) {
      // Thay thế 1 câu thuộc dạng xuất hiện nhiều nhất
      const typeCounts = new Map<ReviewQuestionType, number>();
      selected.forEach((q) =>
        typeCounts.set(q.type, (typeCounts.get(q.type) || 0) + 1)
      );
      let replaceIdx = selected.length - 1;
      for (let i = selected.length - 1; i >= 0; i -= 1) {
        if ((typeCounts.get(selected[i].type) || 0) > 1) {
          replaceIdx = i;
          break;
        }
      }
      selectedIds.delete(selected[replaceIdx].id);
      selected[replaceIdx] = replacement;
      selectedIds.add(replacement.id);
      typesPresent.add(missingType);
    }
  }

  return selected;
}

function getInitialScrambledOrder(q: ReviewBankQuestion): string[] {
  const items = q.orderItems || [];
  const ids = items.map((it) => it.id);
  if (ids.length <= 1) return ids;
  const correct = q.correctOrderIds || ids;
  // Đảo thứ tự cố định sao cho khác đáp án đúng ngay lúc mở câu
  const rotated = [...ids.slice(1), ids[0]];
  const sameAsCorrect = rotated.every((id, idx) => id === correct[idx]);
  if (sameAsCorrect && rotated.length >= 2) {
    const swapped = [...rotated];
    const tmp = swapped[0];
    swapped[0] = swapped[1];
    swapped[1] = tmp;
    return swapped;
  }
  return rotated;
}

export interface ReviewQuizEngineProps {
  title: string;
  subtitle: string;
  questionBank: ReviewBankQuestion[];
  roundSize?: number;
  onGoToTasks: () => void;
  onOpenLesson?: (lessonId: string) => void;
  onSummaryChange?: (summary: ReviewQuizAttemptSummary) => void;
}

interface QuestionSubmission {
  isCorrect: boolean;
  pickedIndex?: number;
  matchedMap?: Record<string, string>;
  orderIds?: string[];
}

export const ReviewQuizEngine: React.FC<ReviewQuizEngineProps> = ({
  title,
  subtitle,
  questionBank,
  roundSize = 15,
  onGoToTasks,
  onOpenLesson,
  onSummaryChange,
}) => {
  const [roundNumber, setRoundNumber] = useState(1);
  const [roundQuestions, setRoundQuestions] = useState<ReviewBankQuestion[]>(
    () => pickBalancedReviewQuestions(questionBank, roundSize, [], 0)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [submissions, setSubmissions] = useState<
    Record<string, QuestionSubmission>
  >({});

  // Trạng thái thao tác cho câu matching / ordering trước khi bấm "Kiểm tra câu này"
  const [draftMatches, setDraftMatches] = useState<
    Record<string, Record<string, string>>
  >({});
  const [draftOrders, setDraftOrders] = useState<Record<string, string[]>>({});

  const currentQuestion = roundQuestions[activeIndex] || roundQuestions[0];
  const currentSubmission = currentQuestion
    ? submissions[currentQuestion.id]
    : undefined;

  const summary = useMemo<ReviewQuizAttemptSummary>(() => {
    const answeredIds = Object.keys(submissions);
    const correctCount = answeredIds.filter(
      (id) => submissions[id]?.isCorrect
    ).length;
    const wrongDetails: ReviewQuizAttemptSummary['wrongDetails'] = [];
    const wrongLessonSet = new Set<string>();
    const wrongSkillSet = new Set<string>();

    for (const q of roundQuestions) {
      const sub = submissions[q.id];
      if (sub && !sub.isCorrect) {
        wrongLessonSet.add(q.relatedLessonId);
        wrongSkillSet.add(q.relatedSkillKey);
        wrongDetails.push({
          questionId: q.id,
          prompt: q.prompt,
          relatedLessonId: q.relatedLessonId,
          relatedLessonLabel: q.relatedLessonLabel,
          relatedSkillKey: q.relatedSkillKey,
        });
      }
    }

    return {
      totalInRound: roundQuestions.length,
      answeredCount: answeredIds.length,
      correctCount,
      wrongCount: wrongDetails.length,
      wrongLessonIds: Array.from(wrongLessonSet),
      wrongSkillKeys: Array.from(wrongSkillSet),
      wrongDetails,
      roundNumber,
    };
  }, [roundQuestions, submissions, roundNumber]);

  const emitSummary = (
    nextSubs: Record<string, QuestionSubmission>,
    questions: ReviewBankQuestion[],
    nextRound: number
  ) => {
    if (!onSummaryChange) return;
    const answeredIds = Object.keys(nextSubs);
    const correctCount = answeredIds.filter(
      (id) => nextSubs[id]?.isCorrect
    ).length;
    const wrongDetails: ReviewQuizAttemptSummary['wrongDetails'] = [];
    const wrongLessonSet = new Set<string>();
    const wrongSkillSet = new Set<string>();

    for (const q of questions) {
      const sub = nextSubs[q.id];
      if (sub && !sub.isCorrect) {
        wrongLessonSet.add(q.relatedLessonId);
        wrongSkillSet.add(q.relatedSkillKey);
        wrongDetails.push({
          questionId: q.id,
          prompt: q.prompt,
          relatedLessonId: q.relatedLessonId,
          relatedLessonLabel: q.relatedLessonLabel,
          relatedSkillKey: q.relatedSkillKey,
        });
      }
    }

    onSummaryChange({
      totalInRound: questions.length,
      answeredCount: answeredIds.length,
      correctCount,
      wrongCount: wrongDetails.length,
      wrongLessonIds: Array.from(wrongLessonSet),
      wrongSkillKeys: Array.from(wrongSkillSet),
      wrongDetails,
      roundNumber: nextRound,
    });
  };

  function handlePickOption(q: ReviewBankQuestion, optionIndex: number) {
    if (submissions[q.id]) return;
    const isCorrect = optionIndex === q.correctIndex;
    const nextSubs = {
      ...submissions,
      [q.id]: { isCorrect, pickedIndex: optionIndex },
    };
    setSubmissions(nextSubs);
    emitSummary(nextSubs, roundQuestions, roundNumber);
  }

  function handleChangeMatch(qId: string, leftId: string, rightText: string) {
    if (submissions[qId]) return;
    setDraftMatches((prev) => ({
      ...prev,
      [qId]: {
        ...(prev[qId] || {}),
        [leftId]: rightText,
      },
    }));
  }

  function handleSubmitMatching(q: ReviewBankQuestion) {
    if (submissions[q.id] || !q.pairs) return;
    const currentMap = draftMatches[q.id] || {};
    const isCorrect = q.pairs.every((p) => currentMap[p.id] === p.right);
    const nextSubs = {
      ...submissions,
      [q.id]: { isCorrect, matchedMap: { ...currentMap } },
    };
    setSubmissions(nextSubs);
    emitSummary(nextSubs, roundQuestions, roundNumber);
  }

  function getOrderForQuestion(q: ReviewBankQuestion): string[] {
    if (draftOrders[q.id]) return draftOrders[q.id];
    return getInitialScrambledOrder(q);
  }

  function handleMoveOrderItem(
    q: ReviewBankQuestion,
    idx: number,
    delta: -1 | 1
  ) {
    if (submissions[q.id]) return;
    const current = [...getOrderForQuestion(q)];
    const target = idx + delta;
    if (target < 0 || target >= current.length) return;
    const tmp = current[idx];
    current[idx] = current[target];
    current[target] = tmp;
    setDraftOrders((prev) => ({ ...prev, [q.id]: current }));
  }

  function handleSubmitOrdering(q: ReviewBankQuestion) {
    if (submissions[q.id] || !q.correctOrderIds) return;
    const current = getOrderForQuestion(q);
    const isCorrect =
      current.length === q.correctOrderIds.length &&
      current.every((id, idx) => id === q.correctOrderIds![idx]);
    const nextSubs = {
      ...submissions,
      [q.id]: { isCorrect, orderIds: current },
    };
    setSubmissions(nextSubs);
    emitSummary(nextSubs, roundQuestions, roundNumber);
  }

  function handleStartNewRound() {
    const nextRound = roundNumber + 1;
    const prevIds = roundQuestions.map((q) => q.id);
    const nextSet = pickBalancedReviewQuestions(
      questionBank,
      roundSize,
      prevIds,
      nextRound
    );
    setRoundNumber(nextRound);
    setRoundQuestions(nextSet);
    setActiveIndex(0);
    setSubmissions({});
    setDraftMatches({});
    setDraftOrders({});
    emitSummary({}, nextSet, nextRound);
  }

  const allCompleted = summary.answeredCount === summary.totalInRound;

  const rightOptionsForCurrentMatching = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'matching' || !currentQuestion.pairs) {
      return [];
    }
    // Xáo trộn cố định danh sách vế phải để không nằm thẳng hàng 1-1 với vế trái
    const rights = currentQuestion.pairs.map((p) => p.right);
    if (rights.length >= 2) {
      return [...rights.slice(1), rights[0]];
    }
    return rights;
  }, [currentQuestion]);

  return (
    <div className="space-y-6">
      {/* Đầu trang Luyện tập */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-3.5">
            <RobotMascot
              mood={
                allCompleted
                  ? summary.correctCount >= Math.ceil(summary.totalInRound * 0.8)
                    ? 'celebrate'
                    : 'guide'
                  : 'happy'
              }
              size="sm"
              className="shrink-0"
            />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleStartNewRound}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-indigo-300 bg-indigo-50 text-indigo-900 text-sm font-bold hover:bg-indigo-100 cursor-pointer"
            >
              <RefreshCw size={15} />
              <span>Luyện lượt mới ({roundSize} câu)</span>
            </button>

            <button
              type="button"
              onClick={onGoToTasks}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer"
            >
              <span>Sang Bước 3: Thực hành tổng hợp</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Thanh tiến độ & phân bố câu hỏi */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-slate-500">
              Ngân hàng câu hỏi
            </div>
            <div className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
              {questionBank.length} câu · Lượt {roundNumber}
            </div>
          </div>
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-blue-700">
              Đã trả lời
            </div>
            <div className="text-lg font-extrabold text-blue-900 tabular-nums mt-0.5">
              {summary.answeredCount}/{summary.totalInRound} câu
            </div>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-emerald-700">
              Trả lời đúng
            </div>
            <div className="text-lg font-extrabold text-emerald-800 tabular-nums mt-0.5">
              {summary.correctCount} câu
            </div>
          </div>
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-amber-800">
              Cần xem lại
            </div>
            <div className="text-lg font-extrabold text-amber-900 tabular-nums mt-0.5">
              {summary.wrongCount} câu
            </div>
          </div>
        </div>

        {/* Lưới chọn nhanh 15 câu */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {roundQuestions.map((q, idx) => {
            const sub = submissions[q.id];
            const isCurrent = idx === activeIndex;
            let pillClass =
              'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
            if (sub?.isCorrect) {
              pillClass = 'bg-emerald-50 border-emerald-400 text-emerald-800';
            } else if (sub && !sub.isCorrect) {
              pillClass = 'bg-rose-50 border-rose-400 text-rose-800';
            }
            if (isCurrent) {
              pillClass = `${pillClass} ring-2 ring-blue-600 ring-offset-1 font-extrabold`;
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-9 h-9 rounded-xl border text-xs font-bold tabular-nums transition-all cursor-pointer ${pillClass}`}
                title={`Câu ${idx + 1} (${QUESTION_TYPE_LABELS[q.type]} · ${q.relatedLessonLabel})`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Khung câu hỏi đang làm */}
      {currentQuestion && (
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-extrabold tabular-nums">
                Câu {activeIndex + 1} / {roundQuestions.length}
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
                  QUESTION_TYPE_BADGE_CLASSES[currentQuestion.type]
                }`}
              >
                {QUESTION_TYPE_LABELS[currentQuestion.type]}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                {currentQuestion.relatedLessonLabel}
              </span>
            </div>

            {onOpenLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(currentQuestion.relatedLessonId)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
              >
                <BookOpen size={14} />
                <span>Mở lại {currentQuestion.relatedLessonLabel}</span>
              </button>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-relaxed">
            {currentQuestion.prompt}
          </h3>

          {currentQuestion.codeSnippet &&
            currentQuestion.codeSnippet.length > 0 && (
              <div className="bg-slate-900 text-amber-200 rounded-xl p-4 font-mono text-xs sm:text-sm space-y-1.5 border border-slate-700">
                <div className="text-[11px] font-sans font-bold text-slate-400 uppercase tracking-wide">
                  Đoạn lệnh mô phỏng
                </div>
                {currentQuestion.codeSnippet.map((line, i) => (
                  <div key={i} className="leading-relaxed">
                    {line}
                  </div>
                ))}
              </div>
            )}

          {/* Dạng 1, 2, 5: Trắc nghiệm / Đúng-Sai / Tình huống */}
          {(currentQuestion.type === 'mcq' ||
            currentQuestion.type === 'true-false' ||
            currentQuestion.type === 'scenario') &&
            currentQuestion.options && (
              <div
                className={
                  currentQuestion.type === 'true-false'
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
                    : 'space-y-2.5'
                }
              >
                {currentQuestion.options.map((opt, optIdx) => {
                  const answered = Boolean(currentSubmission);
                  const isPicked = currentSubmission?.pickedIndex === optIdx;
                  const isRight = optIdx === currentQuestion.correctIndex;

                  let btnClass =
                    'bg-white border-slate-200 text-slate-800 hover:bg-blue-50/50 hover:border-blue-300';
                  if (answered) {
                    if (isRight) {
                      btnClass =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                    } else if (isPicked && !isRight) {
                      btnClass =
                        'bg-rose-50 border-rose-400 text-rose-950 font-bold';
                    } else {
                      btnClass = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePickOption(currentQuestion, optIdx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm transition-all flex items-center justify-between gap-3 ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnClass}`}
                    >
                      <span className="leading-snug">{opt}</span>
                      {answered && isRight && (
                        <CheckCircle2
                          size={18}
                          className="text-emerald-600 shrink-0"
                        />
                      )}
                      {answered && isPicked && !isRight && (
                        <XCircle
                          size={18}
                          className="text-rose-600 shrink-0"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

          {/* Dạng 3: Ghép nối */}
          {currentQuestion.type === 'matching' && currentQuestion.pairs && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-600">
                Hãy chọn ý tương ứng ở cột bên phải cho từng mục ở cột bên trái, sau đó bấm <strong>Kiểm tra ghép nối</strong>.
              </p>
              <div className="space-y-2.5">
                {currentQuestion.pairs.map((pair) => {
                  const chosen =
                    currentSubmission?.matchedMap?.[pair.id] ??
                    draftMatches[currentQuestion.id]?.[pair.id] ??
                    '';
                  const answered = Boolean(currentSubmission);
                  const pairRight = answered && chosen === pair.right;

                  return (
                    <div
                      key={pair.id}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center p-3 rounded-xl border ${
                        answered
                          ? pairRight
                            ? 'bg-emerald-50/70 border-emerald-300'
                            : 'bg-rose-50/70 border-rose-300'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="md:col-span-5 text-sm font-bold text-slate-900">
                        {pair.left}
                      </div>
                      <div className="md:col-span-7">
                        <select
                          aria-label={`Ghép nối cho ${pair.left}`}
                          disabled={answered}
                          value={chosen}
                          onChange={(e) =>
                            handleChangeMatch(
                              currentQuestion.id,
                              pair.id,
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                        >
                          <option value="">-- Chọn ý tương ứng --</option>
                          {rightOptionsForCurrentMatching.map((rText, ri) => (
                            <option key={ri} value={rText}>
                              {rText}
                            </option>
                          ))}
                        </select>
                        {answered && !pairRight && (
                          <div className="text-xs font-semibold text-emerald-800 mt-1">
                            Đáp án đúng: {pair.right}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {!currentSubmission && (
                <button
                  type="button"
                  disabled={
                    !currentQuestion.pairs.every(
                      (p) =>
                        Boolean(draftMatches[currentQuestion.id]?.[p.id])
                    )
                  }
                  onClick={() => handleSubmitMatching(currentQuestion)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-extrabold hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <CheckCircle2 size={16} />
                  <span>Kiểm tra ghép nối</span>
                </button>
              )}
            </div>
          )}

          {/* Dạng 4: Sắp xếp thứ tự */}
          {currentQuestion.type === 'ordering' &&
            currentQuestion.orderItems && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-600">
                  Dùng nút mũi tên <strong>Lên / Xuống</strong> để sắp xếp các bước hoặc khối lệnh theo đúng thứ tự từ trên xuống dưới, rồi bấm <strong>Kiểm tra thứ tự</strong>.
                </p>

                <div className="space-y-2">
                  {(
                    currentSubmission?.orderIds ||
                    getOrderForQuestion(currentQuestion)
                  ).map((itemId, idx, arr) => {
                    const itemObj = currentQuestion.orderItems!.find(
                      (it) => it.id === itemId
                    );
                    if (!itemObj) return null;
                    const answered = Boolean(currentSubmission);
                    const posCorrect =
                      answered &&
                      currentQuestion.correctOrderIds?.[idx] === itemId;

                    return (
                      <div
                        key={itemId}
                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border ${
                          answered
                            ? posCorrect
                              ? 'bg-emerald-50 border-emerald-300'
                              : 'bg-rose-50 border-rose-300'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-white border border-slate-300 text-xs font-extrabold text-slate-800 flex items-center justify-center shrink-0 tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="text-sm font-semibold text-slate-900 leading-snug">
                            {itemObj.text}
                          </span>
                        </div>

                        {!answered && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                handleMoveOrderItem(currentQuestion, idx, -1)
                              }
                              className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                              aria-label="Chuyển lên"
                            >
                              <ArrowUp size={15} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === arr.length - 1}
                              onClick={() =>
                                handleMoveOrderItem(currentQuestion, idx, 1)
                              }
                              className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                              aria-label="Chuyển xuống"
                            >
                              <ArrowDown size={15} />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {currentSubmission &&
                  !currentSubmission.isCorrect &&
                  currentQuestion.correctOrderIds && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 space-y-1">
                      <div className="font-bold">Thứ tự đúng:</div>
                      {currentQuestion.correctOrderIds.map((cid, cIdx) => {
                        const obj = currentQuestion.orderItems?.find(
                          (it) => it.id === cid
                        );
                        return (
                          <div key={cid}>
                            {cIdx + 1}. {obj?.text}
                          </div>
                        );
                      })}
                    </div>
                  )}

                {!currentSubmission && (
                  <button
                    type="button"
                    onClick={() => handleSubmitOrdering(currentQuestion)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-sm font-extrabold hover:bg-amber-400 cursor-pointer"
                  >
                    <CheckCircle2 size={16} />
                    <span>Kiểm tra thứ tự</span>
                  </button>
                )}
              </div>
            )}

          {/* Giải thích đáp án sau khi trả lời */}
          {currentSubmission && (
            <div
              className={`rounded-xl border p-4 text-sm space-y-2 ${
                currentSubmission.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <CircleHelp size={18} className="shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold">
                    {currentSubmission.isCorrect
                      ? 'Chính xác! Robot Bít Bốp khen em!'
                      : 'Chưa chính xác — cùng xem lời giải thích nhé:'}
                  </div>
                  <p className="mt-1 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>

              {!currentSubmission.isCorrect && onOpenLesson && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLesson(currentQuestion.relatedLessonId)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-950 text-xs font-bold hover:bg-amber-100 cursor-pointer"
                  >
                    <BookOpen size={13} />
                    <span>
                      Ôn lại kiến thức ở {currentQuestion.relatedLessonLabel}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Điều hướng Câu trước / Câu tiếp */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-bold hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              ← Câu trước
            </button>

            {activeIndex < roundQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((i) =>
                    Math.min(roundQuestions.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer"
              >
                <span>Câu tiếp theo</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoToTasks}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 cursor-pointer"
              >
                <Sparkles size={15} />
                <span>Chuyển sang Thực hành tổng hợp</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Tóm tắt khi hoàn thành đủ 15 câu */}
      {allCompleted && (
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-indigo-950">
                Hoàn thành lượt luyện tập {roundNumber}: Đúng{' '}
                {summary.correctCount}/{summary.totalInRound} câu!
              </h3>
              <p className="text-sm text-indigo-900 mt-0.5">
                {summary.wrongCount === 0
                  ? 'Em trả lời đúng toàn bộ 15 câu hỏi trong lượt này. Hãy tiếp tục làm Bước 3: Thực hành tổng hợp nhé!'
                  : `Em còn ${summary.wrongCount} câu chưa đúng. Kết quả đã tự động chuyển sang Bước 4 (Tự đánh giá) để gợi ý đúng bài học cần xem lại.`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartNewRound}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shrink-0 cursor-pointer"
            >
              <RefreshCw size={15} />
              <span>Làm lượt 15 câu mới</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
