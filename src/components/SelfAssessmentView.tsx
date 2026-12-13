import React from 'react';
import { CheckCircle2, CircleHelp, Sparkles } from 'lucide-react';
import { QUIZ_QUESTIONS, SELF_CHECK_SKILLS } from '../data/lesson4';
import { SelfAssessmentState } from '../types/curriculum';
import { RobotMascot } from './RobotMascot';

interface SelfAssessmentViewProps {
  value: SelfAssessmentState;
  onChange: (next: SelfAssessmentState) => void;
  onGoToProgress: () => void;
}

const RATING_OPTIONS: {
  key: 'mastered' | 'practicing' | 'need-help';
  label: string;
  activeClass: string;
}[] = [
  {
    key: 'mastered',
    label: 'Em làm tốt',
    activeClass: 'bg-emerald-600 text-white border-emerald-600',
  },
  {
    key: 'practicing',
    label: 'Em đang luyện',
    activeClass: 'bg-amber-400 text-slate-900 border-amber-400',
  },
  {
    key: 'need-help',
    label: 'Cần hỗ trợ thêm',
    activeClass: 'bg-violet-600 text-white border-violet-600',
  },
];

export const SelfAssessmentView: React.FC<SelfAssessmentViewProps> = ({
  value,
  onChange,
  onGoToProgress,
}) => {
  function setSkillRating(
    skillId: string,
    rating: 'mastered' | 'practicing' | 'need-help'
  ) {
    onChange({
      ...value,
      skills: {
        ...value.skills,
        [skillId]: rating,
      },
      updatedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }

  function setQuizAnswer(questionId: string, optionIdx: number) {
    onChange({
      ...value,
      quizAnswers: {
        ...value.quizAnswers,
        [questionId]: optionIdx,
      },
      updatedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  }

  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => value.quizAnswers[q.id] === q.correctIndex
  ).length;
  const answeredCount = QUIZ_QUESTIONS.filter(
    (q) => typeof value.quizAnswers[q.id] === 'number'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <RobotMascot
            mood={
              answeredCount === QUIZ_QUESTIONS.length && correctCount >= 3
                ? 'celebrate'
                : 'happy'
            }
            size="sm"
          />
          <div>
            <div className="text-xs font-semibold text-violet-700">
              Bài 4 · Cây thư mục
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Tự đánh giá mức độ làm chủ kỹ năng
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Em hãy tự nhìn lại các thao tác đã học và trả lời 4 câu hỏi nhanh bên dưới.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToProgress}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shrink-0 cursor-pointer"
        >
          <Sparkles size={16} />
          <span>Xem Kết quả của em</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Bảng tự đánh giá kỹ năng */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              1. Tự nhận xét kỹ năng thực hành
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              Đã chọn {Object.keys(value.skills).length}/{SELF_CHECK_SKILLS.length}
            </span>
          </div>

          <div className="space-y-3">
            {SELF_CHECK_SKILLS.map((skill, index) => {
              const selected = value.skills[skill.id];
              return (
                <div
                  key={skill.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
                >
                  <p className="text-sm font-medium text-slate-800">
                    {index + 1}. {skill.statement}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {RATING_OPTIONS.map((opt) => {
                      const active = selected === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setSkillRating(skill.id, opt.key)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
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
                </div>
              );
            })}
          </div>

          <div className="pt-2 space-y-1.5">
            <label
              htmlFor="reflection-note"
              className="block text-sm font-semibold text-slate-800"
            >
              Điều em thấy thú vị hoặc muốn hỏi thầy/cô:
            </label>
            <textarea
              id="reflection-note"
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
              placeholder="Ví dụ: Em thích nhất thao tác kéo thả tệp vào thư mục hình ảnh..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </section>

        {/* Trắc nghiệm nhanh hiểu biết */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              2. Kiểm tra nhanh kiến thức Bài 4
            </h2>
            <span className="text-xs font-semibold text-blue-700 tabular-nums">
              Đúng {correctCount}/{QUIZ_QUESTIONS.length} câu
            </span>
          </div>

          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q, qIdx) => {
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
                      className={`text-xs rounded-xl p-3 flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          : 'bg-amber-50 text-amber-950 border border-amber-200'
                      }`}
                    >
                      <CircleHelp size={15} className="shrink-0 mt-0.5" />
                      <span>
                        <strong>
                          {isCorrect ? 'Chính xác!' : 'Gợi ý từ Robot Bít Bốp:'}
                        </strong>{' '}
                        {q.explanation}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
