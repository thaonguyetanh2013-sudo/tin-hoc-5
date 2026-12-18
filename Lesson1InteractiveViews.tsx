import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Compass,
  Gamepad2,
  Laptop,
  Link2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ExploreCardCategory,
  LESSON_1_AI_EXPLORE_SITUATION,
  LESSON_1_CLASSIFY_BUCKETS,
  LESSON_1_CLASSIFY_CARDS,
  LESSON_1_EXPLORE_CARDS,
  LESSON_1_FINAL_QUIZ,
  LESSON_1_MATCHING_FUNCS,
  LESSON_1_MATCHING_ITEMS,
  LESSON_1_REAL_PC_ACTIVITY,
  LESSON_1_SELF_CHECK_SKILLS,
  LESSON_1_SITUATION_QUIZ,
} from '../data/lesson1';
import {
  LessonPpctMeta,
  LessonTab,
  PracticeAttemptRecord,
  SelfAssessmentState,
} from '../types/curriculum';
import { getStudentProgressProfile } from '../utils/progressTracking';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { RobotMascot } from './RobotMascot';

function ExploreSvgIllustration({ category }: { category: ExploreCardCategory }) {
  if (category === 'study') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-20" aria-hidden="true">
        <rect x="14" y="10" width="92" height="50" rx="8" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2.5" />
        <rect x="22" y="17" width="44" height="34" rx="4" fill="#FFFFFF" />
        <line x1="27" y1="25" x2="58" y2="25" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <line x1="27" y1="33" x2="54" y2="33" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="40" x2="48" y2="40" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="84" cy="34" r="11" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
        <path d="M84 27v7l4 3" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="40" y="60" width="40" height="6" rx="3" fill="#60A5FA" />
      </svg>
    );
  }
  if (category === 'create') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-20" aria-hidden="true">
        <rect x="16" y="10" width="88" height="54" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
        <rect x="24" y="18" width="52" height="36" rx="4" fill="#FFFFFF" />
        <path d="M28 48 L42 32 L54 43 L62 35 L72 48 Z" fill="#A78BFA" />
        <circle cx="38" cy="27" r="4.5" fill="#FBBF24" />
        <circle cx="90" cy="27" r="5" fill="#F43F5E" />
        <circle cx="90" cy="40" r="5" fill="#10B981" />
        <circle cx="90" cy="53" r="5" fill="#3B82F6" />
      </svg>
    );
  }
  if (category === 'communicate') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-20" aria-hidden="true">
        <rect x="14" y="12" width="54" height="36" rx="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
        <path d="M18 18 L41 33 L64 18" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="54" y="30" width="52" height="32" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
        <circle cx="69" cy="46" r="3" fill="#059669" />
        <circle cx="80" cy="46" r="3" fill="#059669" />
        <circle cx="91" cy="46" r="3" fill="#059669" />
      </svg>
    );
  }
  if (category === 'entertain') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-20" aria-hidden="true">
        <rect x="16" y="10" width="88" height="56" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="48" cy="38" r="16" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.5" />
        <polygon points="44,30 58,38 44,46" fill="#D97706" />
        <circle cx="84" cy="44" r="6" fill="#F59E0B" />
        <path d="M88 44 V23 L99 20 V26 L88 29" fill="#B45309" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 76" className="w-full h-20" aria-hidden="true">
      <rect x="18" y="10" width="84" height="56" rx="8" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.5" />
      <rect x="26" y="18" width="68" height="40" rx="4" fill="#FFFFFF" />
      <line x1="34" y1="29" x2="86" y2="29" stroke="#FB7185" strokeWidth="2.5" />
      <line x1="34" y1="39" x2="86" y2="39" stroke="#FDA4AF" strokeWidth="2" />
      <line x1="34" y1="48" x2="86" y2="48" stroke="#FDA4AF" strokeWidth="2" />
      <line x1="52" y1="22" x2="52" y2="53" stroke="#FDA4AF" strokeWidth="2" />
      <circle cx="80" cy="46" r="8" fill="#10B981" />
      <path d="M76 46l3 3 5-6" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const ACCENT_CARD_STYLE: Record<
  'blue' | 'violet' | 'emerald' | 'amber' | 'rose',
  { active: string; idle: string; tag: string }
> = {
  blue: {
    active: 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-200',
    idle: 'border-slate-200 bg-white hover:border-blue-300',
    tag: 'text-blue-700',
  },
  violet: {
    active: 'border-violet-600 bg-violet-50/80 ring-2 ring-violet-200',
    idle: 'border-slate-200 bg-white hover:border-violet-300',
    tag: 'text-violet-700',
  },
  emerald: {
    active: 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-200',
    idle: 'border-slate-200 bg-white hover:border-emerald-300',
    tag: 'text-emerald-700',
  },
  amber: {
    active: 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-200',
    idle: 'border-slate-200 bg-white hover:border-amber-300',
    tag: 'text-amber-700',
  },
  rose: {
    active: 'border-rose-600 bg-rose-50/80 ring-2 ring-rose-200',
    idle: 'border-slate-200 bg-white hover:border-rose-300',
    tag: 'text-rose-700',
  },
};

export const Lesson1ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [selectedCardId, setSelectedCardId] =
    useState<ExploreCardCategory>('study');
  const [visitedIds, setVisitedIds] = useState<ExploreCardCategory[]>(['study']);
  const [aiChoiceId, setAiChoiceId] = useState<string | null>(null);
  const [realPcChecked, setRealPcChecked] = useState<Record<number, boolean>>(
    {}
  );

  const selectedCard =
    LESSON_1_EXPLORE_CARDS.find((c) => c.id === selectedCardId) ||
    LESSON_1_EXPLORE_CARDS[0];

  const aiChosenObj =
    LESSON_1_AI_EXPLORE_SITUATION.choices.find((c) => c.id === aiChoiceId) ||
    null;

  function handleSelectCard(id: ExploreCardCategory) {
    setSelectedCardId(id);
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-6">
      {/* Thẻ kiến thức tương tác + Bít Bốp giải thích */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              1. Khám phá 5 công việc em có thể làm với máy tính
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Bấm vào từng thẻ hình minh họa bên dưới để xem Robot Bít Bốp giải thích chi tiết nhé.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
            Đã khám phá {visitedIds.length}/{LESSON_1_EXPLORE_CARDS.length} thẻ
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {LESSON_1_EXPLORE_CARDS.map((card) => {
            const isActive = card.id === selectedCardId;
            const style = ACCENT_CARD_STYLE[card.accentColor];
            const visited = visitedIds.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectCard(card.id)}
                className={`text-left rounded-2xl border p-3.5 transition-all cursor-pointer flex flex-col justify-between gap-2 min-h-[168px] ${
                  isActive ? style.active : style.idle
                }`}
              >
                <div className="space-y-2">
                  <ExploreSvgIllustration category={card.id} />
                  <div className={`text-xs font-bold ${style.tag}`}>
                    {card.shortTag}
                  </div>
                  <div className="text-base font-extrabold text-slate-900 leading-snug">
                    {card.title}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold pt-1 border-t border-slate-100">
                  <span className={isActive ? 'text-blue-700' : 'text-slate-500'}>
                    {isActive ? 'Đang xem' : visited ? 'Đã xem' : 'Bấm để mở'}
                  </span>
                  {visited && (
                    <CheckCircle2 size={14} className="text-emerald-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Chi tiết thẻ được chọn + Robot Bít Bốp */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-start gap-3">
              <RobotMascot mood="happy" size="sm" />
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Robot Bít Bốp giải thích — {selectedCard.title}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  {selectedCard.summary}
                </h3>
                <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                  {selectedCard.robotExplanation}
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-amber-950">
              <strong>Lưu ý an toàn:</strong> {selectedCard.safeReminder}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-blue-200 rounded-xl p-4 space-y-2.5">
            <div className="text-xs font-bold text-slate-700">
              Ví dụ gần gũi với học sinh lớp 5:
            </div>
            <ul className="space-y-2 text-sm text-slate-800">
              {selectedCard.examples.map((ex, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Tình huống tương tác về trách nhiệm con người với AI (5.A1.MR1) */}
      <section className="bg-white border border-violet-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
            <ShieldCheck size={22} />
          </div>
          <div>
            <div className="text-xs font-bold text-violet-700">
              Tích hợp năng lực AI: 5.A1.MR1
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {LESSON_1_AI_EXPLORE_SITUATION.title}
            </h2>
            <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
              {LESSON_1_AI_EXPLORE_SITUATION.story}
            </p>
          </div>
        </div>

        <div className="text-sm font-bold text-slate-900">
          {LESSON_1_AI_EXPLORE_SITUATION.question}
        </div>

        <div className="space-y-2.5">
          {LESSON_1_AI_EXPLORE_SITUATION.choices.map((choice) => {
            const isPicked = aiChoiceId === choice.id;
            let cls =
              'bg-slate-50 border-slate-200 text-slate-800 hover:bg-violet-50 hover:border-violet-300';
            if (isPicked) {
              cls = choice.isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                : 'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
            }
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => setAiChoiceId(choice.id)}
                className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors cursor-pointer flex items-start gap-3 ${cls}`}
              >
                <span className="mt-0.5 shrink-0">
                  {isPicked && choice.isCorrect ? (
                    <CheckCircle2 size={18} className="text-emerald-600" />
                  ) : (
                    <CircleHelp size={18} className="text-violet-600" />
                  )}
                </span>
                <span className="leading-relaxed">{choice.label}</span>
              </button>
            );
          })}
        </div>

        {aiChosenObj && (
          <div
            className={`rounded-xl border p-4 flex items-start gap-3 ${
              aiChosenObj.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <RobotMascot
              mood={aiChosenObj.isCorrect ? 'celebrate' : 'thinking'}
              size="sm"
            />
            <div className="text-sm leading-relaxed">
              <div className="font-extrabold">
                {aiChosenObj.isCorrect
                  ? 'Đúng rồi! Em nhớ quy tắc làm chủ công nghệ:'
                  : 'Robot Bít Bốp nhắc em suy nghĩ lại nhé:'}
              </div>
              <p className="mt-0.5">{aiChosenObj.feedback}</p>
            </div>
          </div>
        )}
      </section>

      {/* Video & QR học liệu */}
      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />

      {/* Nhiệm vụ vận dụng trên máy tính thật */}
      <section className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Laptop size={22} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              {LESSON_1_REAL_PC_ACTIVITY.title}
            </h3>
            <p className="text-sm text-slate-700 mt-0.5">
              {LESSON_1_REAL_PC_ACTIVITY.subtitle}
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {LESSON_1_REAL_PC_ACTIVITY.steps.map((stepText, idx) => {
            const done = Boolean(realPcChecked[idx]);
            return (
              <label
                key={idx}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  done
                    ? 'bg-white border-emerald-400 text-emerald-950'
                    : 'bg-white border-emerald-200 text-slate-800 hover:bg-emerald-50'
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
                  className="mt-1 w-4 h-4 accent-emerald-600 cursor-pointer shrink-0"
                />
                <span className="text-sm leading-relaxed">
                  <strong>Bước {idx + 1}:</strong> {stepText}
                </span>
              </label>
            );
          })}
        </div>

        <p className="text-xs text-emerald-900 font-medium">
          {LESSON_1_REAL_PC_ACTIVITY.note}
        </p>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onGoToPractice}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white text-sm sm:text-base font-bold hover:bg-blue-700 transition-colors cursor-pointer min-h-[48px]"
        >
          <span>Sang Bước 2: Luyện tập (3 trò chơi)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export const Lesson1GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [activeGame, setActiveGame] = useState<'match' | 'classify' | 'quiz'>(
    'match'
  );

  // Game 1: Ghép nối
  const [selectedJobId, setSelectedJobId] = useState<string | null>(
    LESSON_1_MATCHING_ITEMS[0].id
  );
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});

  // Game 2: Kéo thả / Bấm chọn phân loại
  const [selectedCardId, setSelectedCardId] = useState<string | null>(
    LESSON_1_CLASSIFY_CARDS[0].id
  );
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [classifyPlacements, setClassifyPlacements] = useState<
    Record<string, string>
  >({});

  // Game 3: Trắc nghiệm tình huống
  const [situationAnswers, setSituationAnswers] = useState<
    Record<string, number>
  >({});

  // Điểm số Game 1
  const matchCorrectCount = LESSON_1_MATCHING_ITEMS.filter(
    (item) => matchAnswers[item.id] === item.targetFuncId
  ).length;
  const activeMatchItem =
    LESSON_1_MATCHING_ITEMS.find((m) => m.id === selectedJobId) || null;
  const activeMatchPickedFunc = activeMatchItem
    ? matchAnswers[activeMatchItem.id]
    : null;

  // Điểm số Game 2
  const classifyCorrectCount = LESSON_1_CLASSIFY_CARDS.filter(
    (card) => classifyPlacements[card.id] === card.correctBucket
  ).length;
  const classifyAnsweredCount = Object.keys(classifyPlacements).length;

  // Điểm số Game 3
  const situationCorrectCount = LESSON_1_SITUATION_QUIZ.filter(
    (q) => situationAnswers[q.id] === q.correctIndex
  ).length;

  function handlePairWithFunc(funcId: string) {
    if (!selectedJobId) return;
    setMatchAnswers((prev) => ({
      ...prev,
      [selectedJobId]: funcId,
    }));
  }

  function handlePlaceCardInBucket(cardId: string, bucketId: string) {
    setClassifyPlacements((prev) => ({
      ...prev,
      [cardId]: bucketId,
    }));
    // Tự chuyển sang thẻ chưa phân loại tiếp theo cho thao tác mượt với học sinh lớp 5
    const nextUnplaced = LESSON_1_CLASSIFY_CARDS.find(
      (c) => c.id !== cardId && !classifyPlacements[c.id]
    );
    setSelectedCardId(nextUnplaced ? nextUnplaced.id : cardId);
  }

  return (
    <div className="space-y-5">
      {/* Thanh chọn 3 trò chơi */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Gamepad2 size={22} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                2. Luyện tập củng cố kiến thức (3 trò chơi tương tác)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Chọn từng trò chơi bên dưới. Máy tính sẽ chấm ngay đúng/sai và Robot Bít Bốp giải thích liền!
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeGame === 'match'}
            onClick={() => setActiveGame('match')}
            className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
              activeGame === 'match'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Trò chơi 1 · {matchCorrectCount}/{LESSON_1_MATCHING_ITEMS.length} đúng
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5">
              Ghép nối công việc & phần mềm
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeGame === 'classify'}
            onClick={() => setActiveGame('classify')}
            className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
              activeGame === 'classify'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Trò chơi 2 · {classifyCorrectCount}/{LESSON_1_CLASSIFY_CARDS.length}{' '}
              đúng
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5">
              Kéo thả phân loại hoạt động
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeGame === 'quiz'}
            onClick={() => setActiveGame('quiz')}
            className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
              activeGame === 'quiz'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Trò chơi 3 · {situationCorrectCount}/{LESSON_1_SITUATION_QUIZ.length}{' '}
              đúng
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5">
              Xử lí tình huống thực tế
            </div>
          </button>
        </div>
      </div>

      {/* Trò chơi 1: Ghép nối */}
      {activeGame === 'match' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Trò chơi 1: Ghép nối công việc với chức năng/phần mềm phù hợp
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Bước 1: Bấm chọn 1 công việc ở cột trái. Bước 2: Bấm chọn phần mềm tương ứng ở cột phải.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMatchAnswers({});
                setSelectedJobId(LESSON_1_MATCHING_ITEMS[0].id);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Làm lại</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="text-xs font-bold text-slate-600">
                Cột A — Công việc của học sinh:
              </div>
              {LESSON_1_MATCHING_ITEMS.map((item, idx) => {
                const pickedFuncId = matchAnswers[item.id];
                const pickedFunc = LESSON_1_MATCHING_FUNCS.find(
                  (f) => f.id === pickedFuncId
                );
                const isSelected = selectedJobId === item.id;
                const isRight = pickedFuncId === item.targetFuncId;
                const hasPicked = Boolean(pickedFuncId);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedJobId(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                        : hasPicked
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/70'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900">
                      {idx + 1}. {item.workText}
                    </div>
                    {pickedFunc ? (
                      <div
                        className={`text-xs font-bold flex items-center gap-1.5 ${
                          isRight ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        <Link2 size={13} />
                        <span>
                          Đã ghép: {pickedFunc.funcTitle} (
                          {isRight ? 'Đúng' : 'Chưa đúng'})
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500">
                        {isSelected
                          ? 'Đang chọn — bấm 1 thẻ ở Cột B để ghép'
                          : 'Chưa ghép'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="text-xs font-bold text-slate-600">
                Cột B — Chức năng / phần mềm máy tính:
              </div>
              {LESSON_1_MATCHING_FUNCS.map((func) => {
                const isMatchedToCurrent =
                  activeMatchItem &&
                  matchAnswers[activeMatchItem.id] === func.id;
                return (
                  <button
                    key={func.id}
                    type="button"
                    onClick={() => handlePairWithFunc(func.id)}
                    className={`w-full text-left p-4 rounded-xl border text-sm font-bold transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isMatchedToCurrent
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-900 hover:bg-blue-50 hover:border-blue-300'
                    }`}
                  >
                    <span>{func.funcTitle}</span>
                    <span className="text-xs font-semibold opacity-80 shrink-0">
                      Bấm để ghép
                    </span>
                  </button>
                );
              })}

              {activeMatchItem && activeMatchPickedFunc && (
                <div
                  className={`rounded-xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${
                    activeMatchPickedFunc === activeMatchItem.targetFuncId
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <RobotMascot
                    mood={
                      activeMatchPickedFunc === activeMatchItem.targetFuncId
                        ? 'celebrate'
                        : 'thinking'
                    }
                    size="sm"
                  />
                  <div>
                    <div className="font-bold">
                      {activeMatchPickedFunc === activeMatchItem.targetFuncId
                        ? 'Ghép chính xác!'
                        : 'Chưa khớp rồi, em thử chọn lại nhé:'}
                    </div>
                    <p className="mt-0.5 leading-relaxed">
                      {activeMatchPickedFunc === activeMatchItem.targetFuncId
                        ? activeMatchItem.explanation
                        : 'Hãy đọc kĩ lại xem công việc đang chọn cần gõ chữ, vẽ tranh, trình chiếu, tra web hay sắp xếp thư mục.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Trò chơi 2: Kéo thả phân loại */}
      {activeGame === 'classify' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Trò chơi 2: Kéo thả (hoặc bấm chọn) phân loại hoạt động sử dụng máy tính
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Em có thể kéo thẻ hoạt động thả vào đúng ô nhóm, hoặc bấm chọn 1 thẻ rồi bấm vào ô nhóm tương ứng.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setClassifyPlacements({});
                setSelectedCardId(LESSON_1_CLASSIFY_CARDS[0].id);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Làm lại</span>
            </button>
          </div>

          {/* Danh sách thẻ hoạt động */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-600">
              Thẻ hoạt động ({classifyAnsweredCount}/
              {LESSON_1_CLASSIFY_CARDS.length} thẻ đã phân loại ·{' '}
              <span className="text-emerald-700">
                {classifyCorrectCount} thẻ đúng
              </span>
              ):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {LESSON_1_CLASSIFY_CARDS.map((card) => {
                const placedBucket = classifyPlacements[card.id];
                const isSelected = selectedCardId === card.id;
                const isCorrect = placedBucket === card.correctBucket;
                return (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={() => {
                      setDraggedCardId(card.id);
                      setSelectedCardId(card.id);
                    }}
                    onDragEnd={() => setDraggedCardId(null)}
                    onClick={() => setSelectedCardId(card.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCardId(card.id);
                      }
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                        : placedBucket
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/70'
                          : 'border-rose-300 bg-rose-50/70'
                        : 'border-slate-200 bg-slate-50 hover:bg-white'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {card.text}
                    </div>
                    <div className="text-[11px] font-semibold mt-1.5">
                      {placedBucket ? (
                        <span
                          className={
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }
                        >
                          {isCorrect
                            ? '✓ Đã xếp đúng nhóm'
                            : '✕ Chưa đúng nhóm — kéo/bấm xếp lại'}
                        </span>
                      ) : (
                        <span className="text-blue-700">
                          {isSelected
                            ? 'Đang chọn: hãy thả/bấm vào ô nhóm bên dưới'
                            : 'Kéo hoặc bấm để phân loại'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 ô nhóm phân loại */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {LESSON_1_CLASSIFY_BUCKETS.map((bucket) => {
              const cardsHere = LESSON_1_CLASSIFY_CARDS.filter(
                (c) => classifyPlacements[c.id] === bucket.id
              );
              return (
                <div
                  key={bucket.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    const targetId = draggedCardId || selectedCardId;
                    if (targetId) handlePlaceCardInBucket(targetId, bucket.id);
                    setDraggedCardId(null);
                  }}
                  onClick={() => {
                    if (selectedCardId) {
                      handlePlaceCardInBucket(selectedCardId, bucket.id);
                    }
                  }}
                  className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 hover:border-blue-400 hover:bg-blue-50/30 p-4 space-y-2.5 min-h-[150px] transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-900">
                      {bucket.title}
                    </div>
                    <div className="text-xs text-slate-600">{bucket.hint}</div>
                  </div>

                  {cardsHere.length === 0 ? (
                    <div className="text-xs text-slate-400 pt-2">
                      Thả thẻ vào đây hoặc bấm vào ô này để xếp thẻ đang chọn.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {cardsHere.map((c) => {
                        const ok = c.correctBucket === bucket.id;
                        return (
                          <div
                            key={c.id}
                            className={`rounded-xl p-2.5 border text-xs ${
                              ok
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                                : 'bg-rose-50 border-rose-300 text-rose-950'
                            }`}
                          >
                            <div className="font-bold">{c.text}</div>
                            <div className="mt-1 leading-relaxed">
                              {ok
                                ? `Đúng! ${c.explanation}`
                                : 'Chưa đúng nhóm rồi! Em hãy chọn lại thẻ này để xếp vào nhóm phù hợp hơn.'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Trò chơi 3: Trắc nghiệm tình huống thực tế */}
      {activeGame === 'quiz' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Trò chơi 3: Trắc nghiệm xử lí tình huống thực tế
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Đọc kĩ từng tình huống và chọn cách ứng xử an toàn, hợp lí nhất.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSituationAnswers({})}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Làm lại</span>
            </button>
          </div>

          <div className="space-y-4">
            {LESSON_1_SITUATION_QUIZ.map((item) => {
              const picked = situationAnswers[item.id];
              const hasAnswered = typeof picked === 'number';
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3"
                >
                  <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {item.situation}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {item.options.map((opt, idx) => {
                      const isPicked = picked === idx;
                      const isAnswer = idx === item.correctIndex;
                      let cls =
                        'bg-white border-slate-200 text-slate-800 hover:bg-blue-50';
                      if (hasAnswered) {
                        if (isAnswer) {
                          cls =
                            'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                        } else if (isPicked && !isAnswer) {
                          cls =
                            'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setSituationAnswers((prev) => ({
                              ...prev,
                              [item.id]: idx,
                            }))
                          }
                          className={`text-left p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {hasAnswered && (
                    <div
                      className={`text-xs sm:text-sm rounded-xl p-3 border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <strong>
                        {isCorrect
                          ? 'Chính xác!'
                          : 'Gợi ý từ Robot Bít Bốp:'}
                      </strong>{' '}
                      {item.explanation}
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
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 text-slate-900 text-sm sm:text-base font-extrabold hover:bg-amber-300 transition-colors cursor-pointer min-h-[48px]"
        >
          <span>Sang Bước 3: Thực hành tương tác (Ghi nhận kết quả)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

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

export const Lesson1SelfAssessmentView: React.FC<{
  value: SelfAssessmentState;
  onChange: (next: SelfAssessmentState) => void;
  sessionRecords: PracticeAttemptRecord[];
  activeStudentId: string;
  onNavigateTab: (tab: LessonTab) => void;
  onGoToProgress: () => void;
}> = ({
  value,
  onChange,
  sessionRecords,
  activeStudentId,
  onNavigateTab,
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

  const correctCount = LESSON_1_FINAL_QUIZ.filter(
    (q) => value.quizAnswers[q.id] === q.correctIndex
  ).length;
  const answeredCount = LESSON_1_FINAL_QUIZ.filter(
    (q) => typeof value.quizAnswers[q.id] === 'number'
  ).length;

  const lesson1Profile = useMemo(
    () =>
      getStudentProgressProfile(
        activeStudentId || 'guest',
        sessionRecords,
        'bai-1'
      ),
    [activeStudentId, sessionRecords]
  );

  // Tổng hợp kỹ năng đã đạt & kỹ năng cần luyện thêm từ cả thực hành + câu hỏi + tự đánh giá
  const reviewItems = useMemo(() => {
    const achieved: { label: string; source: string }[] = [];
    const needPractice: {
      label: string;
      reason: string;
      reviewTab: LessonTab;
      reviewLabel: string;
    }[] = [];

    LESSON_1_SELF_CHECK_SKILLS.forEach((sc) => {
      const practicedSkillAchieved = lesson1Profile.achievedSkills.find(
        (a) => a.key === sc.skillKey
      );
      const practicedSkillWeak = lesson1Profile.skillsToPractice.find(
        (p) => p.key === sc.skillKey && p.status === 'needs-improvement'
      );
      const relatedQuiz = LESSON_1_FINAL_QUIZ.find(
        (q) => q.relatedSkillKey === sc.skillKey
      );
      const quizPicked = relatedQuiz
        ? value.quizAnswers[relatedQuiz.id]
        : undefined;
      const quizWrong =
        relatedQuiz &&
        typeof quizPicked === 'number' &&
        quizPicked !== relatedQuiz.correctIndex;
      const quizRight =
        relatedQuiz &&
        typeof quizPicked === 'number' &&
        quizPicked === relatedQuiz.correctIndex;
      const selfRating = value.skills[sc.id];

      if (
        practicedSkillWeak ||
        quizWrong ||
        selfRating === 'need-help' ||
        selfRating === 'practicing'
      ) {
        needPractice.push({
          label: sc.statement,
          reason: practicedSkillWeak
            ? 'Còn bước chưa đạt ở phần Thực hành.'
            : quizWrong
            ? 'Trả lời chưa đúng ở câu hỏi củng cố.'
            : 'Em tự nhận xét cần luyện thêm.',
          reviewTab: sc.reviewTab,
          reviewLabel: sc.reviewLabel,
        });
      } else if (
        practicedSkillAchieved ||
        quizRight ||
        selfRating === 'mastered'
      ) {
        achieved.push({
          label: sc.statement,
          source: practicedSkillAchieved
            ? 'Đạt ở Thực hành'
            : quizRight
            ? 'Đúng câu hỏi củng cố'
            : 'Em tự tin đã làm tốt',
        });
      }
    });

    return { achieved, needPractice };
  }, [lesson1Profile, value.quizAnswers, value.skills]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <RobotMascot
            mood={
              answeredCount === LESSON_1_FINAL_QUIZ.length && correctCount >= 4
                ? 'celebrate'
                : 'happy'
            }
            size="sm"
          />
          <div>
            <div className="text-xs font-semibold text-violet-700">
              Bài 1 · Em có thể làm gì với máy tính?
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Tự đánh giá & 5 câu hỏi củng cố kiến thức
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Hoàn thành bảng tự nhận xét và 5 câu hỏi nhanh. Nếu câu nào chưa chắc, em bấm nút xem lại nội dung ngay nhé!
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
              1. Tự nhận xét kỹ năng bài học
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              Đã chọn {Object.keys(value.skills).length}/
              {LESSON_1_SELF_CHECK_SKILLS.length}
            </span>
          </div>

          <div className="space-y-3">
            {LESSON_1_SELF_CHECK_SKILLS.map((skill, index) => {
              const selected = value.skills[skill.id];
              return (
                <div
                  key={skill.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
                >
                  <p className="text-sm font-medium text-slate-800">
                    {index + 1}. {skill.statement}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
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
                </div>
              );
            })}
          </div>

          <div className="pt-2 space-y-1.5">
            <label
              htmlFor="l1-reflection-note"
              className="block text-sm font-semibold text-slate-800"
            >
              Điều em ghi nhớ nhất hoặc muốn hỏi cô Đinh Thị Nguyệt:
            </label>
            <textarea
              id="l1-reflection-note"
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
              placeholder="Ví dụ: Em nhớ khi dùng AI phải kiểm tra lại sách giáo khoa và tự chịu trách nhiệm..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </section>

        {/* 5 câu hỏi củng cố kiến thức */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              2. 5 câu hỏi củng cố kiến thức Bài 1
            </h2>
            <span className="text-xs font-semibold text-blue-700 tabular-nums">
              Đúng {correctCount}/{LESSON_1_FINAL_QUIZ.length} câu
            </span>
          </div>

          <div className="space-y-4">
            {LESSON_1_FINAL_QUIZ.map((q, qIdx) => {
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

      {/* Tổng hợp kỹ năng đã đạt & kỹ năng cần luyện thêm */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Tổng hợp kỹ năng đã đạt & nội dung cần luyện thêm (Bài 1)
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
                Em hãy hoàn thành thêm các nhiệm vụ Thực hành hoặc trả lời 5 câu hỏi củng cố ở trên để ghi nhận kỹ năng đã đạt nhé.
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
                Hiện chưa ghi nhận nội dung nào cần luyện thêm. Em có thể mở lại từng phần bất cứ lúc nào để ôn tập.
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
