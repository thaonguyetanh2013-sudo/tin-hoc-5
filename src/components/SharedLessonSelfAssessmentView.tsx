import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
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
import { RobotMascot } from './RobotMascot';

export interface SharedSelfCheckSkillItem {
  id: string;
  skillKey: string;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export interface SharedQuizQuestionItem extends QuizQuestion {
  relatedSkillKey: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export interface SharedLessonSelfAssessmentViewProps {
  lessonId: string;
  lessonShortLabel: string;
  lessonTitle: string;
  skills: SharedSelfCheckSkillItem[];
  quiz: SharedQuizQuestionItem[];
  reflectionPlaceholder: string;
  value: SelfAssessmentState;
  onChange: (next: SelfAssessmentState) => void;
  sessionRecords: PracticeAttemptRecord[];
  activeStudentId: string;
  onNavigateTab: (tab: LessonTab) => void;
  onGoToProgress: () => void;
}

export const SharedLessonSelfAssessmentView: React.FC<
  SharedLessonSelfAssessmentViewProps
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
  onNavigateTab,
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

  const reviewItems = useMemo(() => {
    const needPractice: {
      label: string;
      reason: string;
      reviewTab: LessonTab;
      reviewLabel: string;
    }[] = [];
    const achieved: { label: string; source: string }[] = [];

    for (const sk of skills) {
      const rating = value.skills[sk.id];
      const achievedEntry = progressProfile.achievedSkills.find(
        (s) => s.key === sk.skillKey
      );
      const practiceEntry = progressProfile.skillsToPractice.find(
        (s) => s.key === sk.skillKey
      );

      if (rating === 'need-help' || rating === 'practicing') {
        needPractice.push({
          label: sk.statement,
          reason:
            rating === 'need-help'
              ? 'Em tự đánh giá: Cần thêm trợ giúp'
              : 'Em tự đánh giá: Làm được khi có gợi ý',
          reviewTab: sk.reviewTab,
          reviewLabel: sk.reviewLabel,
        });
      } else if (practiceEntry?.status === 'needs-improvement') {
        needPractice.push({
          label: sk.statement,
          reason: practiceEntry.reason,
          reviewTab: sk.reviewTab,
          reviewLabel: sk.reviewLabel,
        });
      } else if (rating === 'mastered' || achievedEntry) {
        achieved.push({
          label: sk.statement,
          source: achievedEntry
            ? `Đạt qua Thực hành tương tác (${achievedEntry.passedCount} lần)`
            : 'Em tự tin thực hiện được',
        });
      }
    }

    for (const q of quiz) {
      const picked = value.quizAnswers[q.id];
      if (typeof picked === 'number' && picked !== q.correctIndex) {
        needPractice.push({
          label: `Câu củng cố chưa đúng: "${q.prompt}"`,
          reason: 'Em nên xem lại nội dung liên quan rồi thử trả lời lại.',
          reviewTab: q.reviewTab,
          reviewLabel: q.reviewLabel,
        });
      }
    }

    return { needPractice, achieved };
  }, [skills, quiz, value, progressProfile]);

  return (
    <div className="space-y-6">
      {/* Đầu trang Bít Bốp */}
      <section className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <RobotMascot
            mood={
              correctCount === quiz.length &&
              checkedSkillsCount === skills.length
                ? 'celebrate'
                : 'happy'
            }
            size="sm"
          />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Bước 4: Tự đánh giá & 5 câu hỏi củng cố ({lessonShortLabel})
            </h2>
            <p className="text-sm text-slate-700 mt-1 leading-relaxed">
              Em hãy tự đánh giá 5 kỹ năng của{' '}
              <strong>
                {lessonShortLabel} – {lessonTitle}
              </strong>{' '}
              và trả lời 5 câu hỏi nhanh. Nếu có câu sai hoặc kỹ năng chưa chắc,
              bấm nút <strong>Xem lại nội dung</strong> để ôn ngay nhé!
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

      {/* Thống kê nhanh */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            Mục tự đánh giá kỹ năng
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {checkedSkillsCount}/{skills.length} mục
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            Câu hỏi củng cố đã trả lời
          </div>
          <div className="text-2xl font-extrabold text-blue-700 mt-1 tabular-nums">
            {answeredCount}/{quiz.length} câu
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-600">
            Số câu trả lời đúng
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {correctCount}/{quiz.length} câu
          </div>
        </div>
      </div>

      {/* 2 cột: Bảng tự đánh giá + 5 câu hỏi củng cố */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              1. Bảng em tự đánh giá kỹ năng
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
                  <div className="text-sm font-semibold text-slate-800">
                    {idx + 1}. {skill.statement}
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
                    <button
                      type="button"
                      onClick={() => onNavigateTab(skill.reviewTab)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                    >
                      <BookOpen size={13} />
                      <span>{skill.reviewLabel}</span>
                    </button>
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
              Điều em ghi nhớ nhất hoặc muốn hỏi cô Đinh Thị Nguyệt:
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
              2. 5 câu hỏi củng cố kiến thức ({lessonShortLabel})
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
                  <div className="text-sm font-bold text-slate-900 leading-snug">
                    Câu {qIdx + 1}: {q.prompt}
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
                      {!isCorrect && (
                        <div>
                          <button
                            type="button"
                            onClick={() => onNavigateTab(q.reviewTab)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-950 font-bold hover:bg-amber-100 cursor-pointer"
                          >
                            <Compass size={13} />
                            <span>
                              Xem lại nội dung chưa nắm vững ({q.reviewLabel})
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Tổng hợp kỹ năng */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Tổng hợp kỹ năng đã đạt & nội dung cần luyện thêm (
            {lessonShortLabel})
          </h2>
          <span className="text-xs text-slate-600">
            Cập nhật từ lượt thực hành, câu hỏi củng cố và tự nhận xét của em
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>Kỹ năng đã đạt ({reviewItems.achieved.length})</span>
            </div>
            {reviewItems.achieved.length === 0 ? (
              <p className="text-xs sm:text-sm text-slate-600">
                Em hãy hoàn thành thêm các nhiệm vụ Thực hành hoặc tự đánh giá
                kỹ năng ở trên để ghi nhận các kỹ năng đã đạt nhé.
              </p>
            ) : (
              <ul className="space-y-2">
                {reviewItems.achieved.map((item, i) => (
                  <li
                    key={i}
                    className="bg-white border border-emerald-200 rounded-lg p-3 text-xs sm:text-sm"
                  >
                    <div className="font-semibold text-slate-900">
                      {item.label}
                    </div>
                    <div className="text-xs text-emerald-700 font-semibold mt-0.5">
                      {item.source}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
              <Wrench size={18} className="text-amber-600" />
              <span>
                Kỹ năng cần luyện thêm ({reviewItems.needPractice.length})
              </span>
            </div>
            {reviewItems.needPractice.length === 0 ? (
              <p className="text-xs sm:text-sm text-slate-700">
                Hiện chưa ghi nhận nội dung nào cần luyện thêm. Em có thể mở lại
                từng hoạt động bất cứ lúc nào để ôn tập.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {reviewItems.needPractice.map((item, i) => (
                  <li
                    key={i}
                    className="bg-white border border-amber-200 rounded-lg p-3 space-y-2"
                  >
                    <div className="text-xs sm:text-sm font-semibold text-slate-900">
                      {item.label}
                    </div>
                    <div className="text-xs text-amber-900">{item.reason}</div>
                    <button
                      type="button"
                      onClick={() => onNavigateTab(item.reviewTab)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-slate-900 text-xs font-bold hover:bg-amber-300 cursor-pointer"
                    >
                      <BookOpen size={13} />
                      <span>
                        Xem lại nội dung chưa nắm vững ({item.reviewLabel})
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
