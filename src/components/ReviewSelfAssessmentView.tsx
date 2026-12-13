import React, { useMemo } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Clock,
  Compass,
  Wrench,
} from 'lucide-react';
import {
  LessonTab,
  PracticeAttemptRecord,
  QuizQuestion,
  SelfAssessmentState,
} from '../types/curriculum';
import { getStudentProgressProfile } from '../utils/progressTracking';
import { ReviewQuizAttemptSummary } from './ReviewQuizEngine';
import { RobotMascot } from './RobotMascot';

export interface ReviewSelfCheckSkillItem {
  id: string;
  skillKey: string;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
  relatedLessonId: string;
  relatedLessonLabel: string;
}

export interface ReviewSelfQuizQuestionItem extends QuizQuestion {
  relatedSkillKey: string;
  reviewTab: LessonTab;
  reviewLabel: string;
  relatedLessonId: string;
  relatedLessonLabel: string;
}

export interface ReviewSelfAssessmentViewProps {
  lessonId: string;
  lessonShortLabel: string;
  lessonTitle: string;
  skills: ReviewSelfCheckSkillItem[];
  quiz: ReviewSelfQuizQuestionItem[];
  reflectionPlaceholder: string;
  value: SelfAssessmentState;
  onChange: (next: SelfAssessmentState) => void;
  sessionRecords: PracticeAttemptRecord[];
  activeStudentId: string;
  practiceQuizSummary?: ReviewQuizAttemptSummary | null;
  onNavigateTab: (tab: LessonTab) => void;
  onOpenLesson?: (lessonId: string) => void;
  onGoToProgress: () => void;
}

export const ReviewSelfAssessmentView: React.FC<
  ReviewSelfAssessmentViewProps
> = ({
  lessonId,
  lessonShortLabel,
  lessonTitle,
  skills,
  quiz,
  reflectionPlaceholder,
  value,
  onChange,
  sessionRecords,
  activeStudentId,
  practiceQuizSummary,
  onNavigateTab,
  onOpenLesson,
  onGoToProgress,
}) => {
  const progressProfile = useMemo(
    () =>
      getStudentProgressProfile(
        activeStudentId || 'active-session',
        sessionRecords,
        lessonId
      ),
    [sessionRecords, activeStudentId, lessonId]
  );

  const answeredCount = Object.keys(value.quizAnswers).length;
  const correctCount = quiz.filter(
    (q) => value.quizAnswers[q.id] === q.correctIndex
  ).length;
  const checkedSkillsCount = Object.keys(value.skills).length;

  const hasPracticeData = progressProfile.totalRuns > 0;
  const hasQuizPracticeData = Boolean(
    practiceQuizSummary && practiceQuizSummary.answeredCount > 0
  );
  const hasAnyEvidence =
    hasPracticeData ||
    hasQuizPracticeData ||
    answeredCount > 0 ||
    checkedSkillsCount > 0;

  function setSkillRating(
    skillId: string,
    rating: 'need-help' | 'practicing' | 'mastered'
  ) {
    onChange({
      ...value,
      skills: { ...value.skills, [skillId]: rating },
      updatedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }

  function setQuizAnswer(questionId: string, optionIdx: number) {
    onChange({
      ...value,
      quizAnswers: { ...value.quizAnswers, [questionId]: optionIdx },
      updatedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }

  // Phân loại rõ 3 nhóm: Đã đạt / Đã làm nhưng chưa đạt / Chưa thực hiện (không suy diễn khi thiếu dữ liệu)
  const analysis = useMemo(() => {
    const achieved: {
      label: string;
      source: string;
      relatedLessonId: string;
      relatedLessonLabel: string;
    }[] = [];

    const needsImprovement: {
      label: string;
      reason: string;
      reviewTab: LessonTab;
      reviewLabel: string;
      relatedLessonId: string;
      relatedLessonLabel: string;
    }[] = [];

    const notPracticedYet: {
      label: string;
      relatedLessonId: string;
      relatedLessonLabel: string;
      reviewTab: LessonTab;
      reviewLabel: string;
    }[] = [];

    const wrongSkillsFromRound = new Set(
      practiceQuizSummary?.wrongSkillKeys || []
    );

    for (const sk of skills) {
      const rating = value.skills[sk.id];
      const achievedEntry = progressProfile.achievedSkills.find(
        (s) => s.key === sk.skillKey
      );
      const practiceEntry = progressProfile.skillsToPractice.find(
        (s) => s.key === sk.skillKey
      );
      const hadWrongInQuiz = wrongSkillsFromRound.has(sk.skillKey);

      if (rating === 'need-help' || rating === 'practicing') {
        needsImprovement.push({
          label: sk.statement,
          reason:
            rating === 'need-help'
              ? 'Em tự đánh giá: Cần cô hướng dẫn thêm'
              : 'Em tự đánh giá: Còn cần xem gợi ý',
          reviewTab: sk.reviewTab,
          reviewLabel: sk.reviewLabel,
          relatedLessonId: sk.relatedLessonId,
          relatedLessonLabel: sk.relatedLessonLabel,
        });
      } else if (practiceEntry?.status === 'needs-improvement') {
        needsImprovement.push({
          label: sk.statement,
          reason: `Thực hành tổng hợp chưa đạt: ${practiceEntry.reason}`,
          reviewTab: sk.reviewTab,
          reviewLabel: sk.reviewLabel,
          relatedLessonId: sk.relatedLessonId,
          relatedLessonLabel: sk.relatedLessonLabel,
        });
      } else if (hadWrongInQuiz) {
        needsImprovement.push({
          label: sk.statement,
          reason: 'Có câu trả lời chưa đúng ở Bước 2 (Trò chơi củng cố 15 câu).',
          reviewTab: 'practice',
          reviewLabel: 'Luyện tập 15 câu',
          relatedLessonId: sk.relatedLessonId,
          relatedLessonLabel: sk.relatedLessonLabel,
        });
      } else if (achievedEntry || rating === 'mastered') {
        achieved.push({
          label: sk.statement,
          source: achievedEntry
            ? `Đạt qua Thực hành tổng hợp (${achievedEntry.passedCount} lượt)`
            : 'Em tự đánh giá: Tự tin làm được',
          relatedLessonId: sk.relatedLessonId,
          relatedLessonLabel: sk.relatedLessonLabel,
        });
      } else {
        notPracticedYet.push({
          label: sk.statement,
          relatedLessonId: sk.relatedLessonId,
          relatedLessonLabel: sk.relatedLessonLabel,
          reviewTab: sk.reviewTab,
          reviewLabel: sk.reviewLabel,
        });
      }
    }

    // Câu sai ở 5 câu trắc nghiệm nhanh Bước 4
    for (const q of quiz) {
      const picked = value.quizAnswers[q.id];
      if (typeof picked === 'number' && picked !== q.correctIndex) {
        needsImprovement.push({
          label: `Câu tự kiểm tra chưa đúng: "${q.prompt}"`,
          reason: 'Em trả lời sai ở Bước 4 — nên xem lại bài học liên quan.',
          reviewTab: q.reviewTab,
          reviewLabel: q.reviewLabel,
          relatedLessonId: q.relatedLessonId,
          relatedLessonLabel: q.relatedLessonLabel,
        });
      }
    }

    // Tổng hợp danh sách bài học gợi ý xem lại (khử trùng lặp, giữ nguyên thứ tự ưu tiên)
    const recommendedLessonsMap = new Map<
      string,
      { lessonId: string; lessonLabel: string; reasons: string[] }
    >();

    for (const item of needsImprovement) {
      const existing = recommendedLessonsMap.get(item.relatedLessonId);
      if (existing) {
        if (!existing.reasons.includes(item.reason)) {
          existing.reasons.push(item.reason);
        }
      } else {
        recommendedLessonsMap.set(item.relatedLessonId, {
          lessonId: item.relatedLessonId,
          lessonLabel: item.relatedLessonLabel,
          reasons: [item.reason],
        });
      }
    }

    for (const wd of practiceQuizSummary?.wrongDetails || []) {
      const existing = recommendedLessonsMap.get(wd.relatedLessonId);
      const reason = `Sai câu luyện tập: "${wd.prompt.slice(0, 65)}${
        wd.prompt.length > 65 ? '...' : ''
      }"`;
      if (existing) {
        if (existing.reasons.length < 3) existing.reasons.push(reason);
      } else {
        recommendedLessonsMap.set(wd.relatedLessonId, {
          lessonId: wd.relatedLessonId,
          lessonLabel: wd.relatedLessonLabel,
          reasons: [reason],
        });
      }
    }

    return {
      achieved,
      needsImprovement,
      notPracticedYet,
      recommendedLessons: Array.from(recommendedLessonsMap.values()),
    };
  }, [skills, quiz, value, progressProfile, practiceQuizSummary]);

  return (
    <div className="space-y-6">
      {/* Đầu trang Bít Bốp */}
      <section className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <RobotMascot
            mood={
              hasAnyEvidence &&
              analysis.needsImprovement.length === 0 &&
              analysis.notPracticedYet.length === 0
                ? 'celebrate'
                : hasAnyEvidence
                ? 'happy'
                : 'guide'
            }
            size="sm"
          />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Bước 4: Tự đánh giá & Gợi ý bài học cần ôn lại ({lessonShortLabel})
            </h2>
            <p className="text-sm text-slate-700 mt-1 leading-relaxed">
              Robot Bít Bốp tổng hợp hoàn toàn dựa trên{' '}
              <strong>kết quả thực tế của em</strong> (lượt Thực hành tổng hợp,
              trò chơi 15 câu và bảng tự đánh giá) — không tự suy diễn khi em
              chưa thực hiện nhiệm vụ.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onGoToProgress}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Xem Kết quả của em</span>
          <ArrowRight size={15} />
        </button>
      </section>

      {/* Thống kê dữ liệu thực tế */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            Mục tự đánh giá kỹ năng
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {checkedSkillsCount}/{skills.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            Trò chơi củng cố (Bước 2)
          </div>
          <div className="text-2xl font-extrabold text-indigo-700 mt-1 tabular-nums">
            {practiceQuizSummary && practiceQuizSummary.answeredCount > 0
              ? `${practiceQuizSummary.correctCount}/${practiceQuizSummary.answeredCount} đúng`
              : 'Chưa làm'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            Thực hành tổng hợp (Bước 3)
          </div>
          <div className="text-2xl font-extrabold text-blue-700 mt-1 tabular-nums">
            {progressProfile.totalRuns > 0
              ? `${progressProfile.totalRuns} lượt kiểm tra`
              : 'Chưa làm'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            5 câu kiểm tra nhanh
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {correctCount}/{quiz.length} đúng
          </div>
        </div>
      </div>

      {/* 2 cột: Bảng tự đánh giá + 5 câu hỏi nhanh */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              1. Bảng em tự đánh giá kỹ năng ({lessonTitle})
            </h2>
            {value.updatedAt && (
              <span className="text-xs text-slate-500">
                Lưu lúc {value.updatedAt}
              </span>
            )}
          </div>

          <div className="space-y-3">
            {skills.map((skill, idx) => {
              const selected = value.skills[skill.id];
              return (
                <div
                  key={skill.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-semibold text-slate-800">
                      {idx + 1}. {skill.statement}
                    </div>
                    <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md shrink-0">
                      {skill.relatedLessonLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        {
                          key: 'mastered',
                          label: 'Tự tin làm được',
                          activeClass:
                            'bg-emerald-600 text-white border-emerald-600',
                        },
                        {
                          key: 'practicing',
                          label: 'Cần xem gợi ý',
                          activeClass:
                            'bg-amber-400 text-slate-900 border-amber-400',
                        },
                        {
                          key: 'need-help',
                          label: 'Cần cô hướng dẫn',
                          activeClass:
                            'bg-rose-600 text-white border-rose-600',
                        },
                      ] as const
                    ).map((opt) => {
                      const active = selected === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setSkillRating(skill.id, opt.key)}
                          className={`px-3 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                            active
                              ? opt.activeClass
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {(selected === 'need-help' || selected === 'practicing') && (
                    <div className="flex flex-wrap items-center gap-3 pt-0.5">
                      {onOpenLesson && (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(skill.relatedLessonId)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                        >
                          <BookOpen size={13} />
                          <span>Mở lại {skill.relatedLessonLabel}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigateTab(skill.reviewTab)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                      >
                        <Compass size={13} />
                        <span>{skill.reviewLabel}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 space-y-1.5">
            <label
              htmlFor={`${lessonId}-reflection-note`}
              className="block text-sm font-semibold text-slate-800"
            >
              Điều em muốn ôn kỹ hơn hoặc hỏi cô Đinh Thị Nguyệt:
            </label>
            <textarea
              id={`${lessonId}-reflection-note`}
              rows={3}
              value={value.reflectionNote}
              onChange={(e) =>
                onChange({
                  ...value,
                  reflectionNote: e.target.value,
                  updatedAt: new Date().toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                })
              }
              placeholder={reflectionPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </section>

        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              2. 5 câu kiểm tra tổng hợp nhanh ({lessonShortLabel})
            </h2>
            <span className="text-xs font-semibold text-blue-700 tabular-nums">
              Đúng {correctCount}/{quiz.length} câu
            </span>
          </div>

          <div className="space-y-4">
            {quiz.map((q, qIdx) => {
              const picked = value.quizAnswers[q.id];
              const hasAnswered = typeof picked === 'number';
              const isCorrect = picked === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-bold text-slate-900 leading-snug">
                      Câu {qIdx + 1}: {q.prompt}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md shrink-0">
                      {q.relatedLessonLabel}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isAnswerRight = optIdx === q.correctIndex;

                      let btnStyle =
                        'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                      if (hasAnswered) {
                        if (isAnswerRight) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isPicked && !isAnswerRight) {
                          btnStyle =
                            'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => setQuizAnswer(q.id, optIdx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {hasAnswered && isAnswerRight && (
                            <CheckCircle2
                              size={16}
                              className="text-emerald-600 shrink-0"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div
                      className={`text-xs rounded-xl p-3 space-y-2 ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          : 'bg-amber-50 text-amber-950 border border-amber-200'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <CircleHelp size={15} className="shrink-0 mt-0.5" />
                        <span>
                          <strong>
                            {isCorrect
                              ? 'Chính xác!'
                              : 'Gợi ý từ Robot Bít Bốp:'}
                          </strong>{' '}
                          {q.explanation}
                        </span>
                      </div>
                      {!isCorrect && onOpenLesson && (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(q.relatedLessonId)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-950 font-bold hover:bg-amber-100 cursor-pointer"
                        >
                          <BookOpen size={13} />
                          <span>Quay lại ôn {q.relatedLessonLabel}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Tổng hợp 3 nhóm kỹ năng rõ ràng: Đã đạt / Đã làm nhưng chưa đạt / Chưa thực hiện */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              3. Phân tích kỹ năng cá nhân & Gợi ý bài học cần xem lại
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Phân tách rõ kỹ năng đã đạt, kỹ năng đã làm nhưng chưa đạt và kỹ năng chưa thực hiện (không suy diễn khi chưa có dữ liệu).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Cột 1: Đã đạt */}
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>Kỹ năng đã đạt ({analysis.achieved.length})</span>
            </div>
            {analysis.achieved.length === 0 ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                Chưa có kỹ năng nào được ghi nhận đạt. Em hãy thực hành ở Bước 3 hoặc tự đánh giá ở trên nhé.
              </p>
            ) : (
              <ul className="space-y-2">
                {analysis.achieved.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-white border border-emerald-200 rounded-lg p-3 text-xs space-y-1"
                  >
                    <div className="font-semibold text-slate-900">
                      {item.label}
                    </div>
                    <div className="text-emerald-700 font-semibold">
                      {item.source}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Cột 2: Đã thực hiện nhưng chưa đạt */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
              <Wrench size={18} className="text-amber-600" />
              <span>
                Đã làm nhưng chưa đạt ({analysis.needsImprovement.length})
              </span>
            </div>
            {analysis.needsImprovement.length === 0 ? (
              <p className="text-xs text-slate-700 leading-relaxed">
                Chưa ghi nhận lỗi hoặc kỹ năng nào đã thực hiện nhưng chưa đạt.
              </p>
            ) : (
              <ul className="space-y-2">
                {analysis.needsImprovement.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-white border border-amber-200 rounded-lg p-3 text-xs space-y-2"
                  >
                    <div className="font-semibold text-slate-900">
                      {item.label}
                    </div>
                    <div className="text-amber-900">{item.reason}</div>
                    {onOpenLesson && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(item.relatedLessonId)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 cursor-pointer"
                      >
                        <BookOpen size={12} />
                        <span>Xem lại {item.relatedLessonLabel}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Cột 3: Chưa thực hiện */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Clock size={18} className="text-slate-500" />
              <span>Chưa thực hiện ({analysis.notPracticedYet.length})</span>
            </div>
            {analysis.notPracticedYet.length === 0 ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                Em đã kiểm tra hoặc tự đánh giá đầy đủ tất cả các nhóm kỹ năng!
              </p>
            ) : (
              <ul className="space-y-2">
                {analysis.notPracticedYet.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-1.5"
                  >
                    <div className="font-semibold text-slate-800">
                      {item.label}
                    </div>
                    <div className="text-slate-500">
                      Chưa đủ dữ liệu để đánh giá — em hãy làm Bước 2 hoặc Bước 3.
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateTab(item.reviewTab)}
                      className="inline-flex items-center gap-1 text-blue-700 font-bold hover:underline cursor-pointer"
                    >
                      <Compass size={12} />
                      <span>Mở {item.reviewLabel}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Gợi ý bài học cần quay lại ôn luyện */}
        <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-950">
            <AlertCircle size={17} className="text-indigo-700" />
            <span>
              Gợi ý bài học cần xem lại theo kết quả thực tế của em
            </span>
          </div>

          {!hasAnyEvidence ? (
            <p className="text-xs sm:text-sm text-indigo-900">
              Hiện chưa có đủ dữ liệu thực hành hoặc trả lời câu hỏi trong phiên này nên Robot Bít Bốp chưa đưa ra kết luận năng lực. Em hãy hoàn thành Bước 2 (15 câu củng cố) hoặc Bước 3 (3 nhiệm vụ thực hành tổng hợp) trước nhé!
            </p>
          ) : analysis.recommendedLessons.length === 0 ? (
            <p className="text-xs sm:text-sm text-emerald-900 font-semibold">
              Dựa trên dữ liệu đã thực hiện, hiện chưa phát hiện bài học nào có câu sai hoặc nhiệm vụ chưa đạt. Em có thể mở lại sơ đồ tư duy ở Bước 1 để củng cố thêm bất cứ lúc nào!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analysis.recommendedLessons.map((rec) => (
                <div
                  key={rec.lessonId}
                  className="bg-white border border-indigo-200 rounded-xl p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-extrabold text-slate-900">
                      {rec.lessonLabel}
                    </div>
                    <ul className="space-y-0.5 text-xs text-slate-600 list-disc pl-4">
                      {rec.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  {onOpenLesson && (
                    <button
                      type="button"
                      onClick={() => onOpenLesson(rec.lessonId)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 cursor-pointer"
                    >
                      <BookOpen size={13} />
                      <span>Quay lại học {rec.lessonLabel}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
