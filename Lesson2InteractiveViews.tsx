import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Compass,
  Gamepad2,
  Globe,
  Laptop,
  Link2,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  LESSON_2_FINAL_QUIZ,
  LESSON_2_HABIT_BUCKETS,
  LESSON_2_HABIT_CARDS,
  LESSON_2_KEYWORD_CHOICES,
  LESSON_2_KEYWORD_ITEMS,
  LESSON_2_REAL_PC_ACTIVITY,
  LESSON_2_SAFE_SITUATION,
  LESSON_2_SELF_CHECK_SKILLS,
  LESSON_2_SITUATION_QUIZ,
  LESSON_2_WEBSITE_PARTS,
  WebsitePartId,
} from '../data/lesson2';
import {
  LessonPpctMeta,
  LessonTab,
  PracticeAttemptRecord,
  SelfAssessmentState,
} from '../types/curriculum';
import { getStudentProgressProfile } from '../utils/progressTracking';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { RobotMascot } from './RobotMascot';

export const Lesson2ExploreView: React.FC<{
  lessonLabel: string;
  meta: LessonPpctMeta;
  onGoToPractice: () => void;
}> = ({ lessonLabel, meta, onGoToPractice }) => {
  const [selectedPartId, setSelectedPartId] =
    useState<WebsitePartId>('search-box');
  const [visitedParts, setVisitedParts] = useState<WebsitePartId[]>([
    'search-box',
  ]);
  const [safeChoiceId, setSafeChoiceId] = useState<string | null>(null);
  const [realPcChecked, setRealPcChecked] = useState<Record<number, boolean>>(
    {}
  );

  const selectedPart =
    LESSON_2_WEBSITE_PARTS.find((p) => p.id === selectedPartId) ||
    LESSON_2_WEBSITE_PARTS[0];

  const chosenSafeObj =
    LESSON_2_SAFE_SITUATION.choices.find((c) => c.id === safeChoiceId) || null;

  function handleSelectPart(id: WebsitePartId) {
    setSelectedPartId(id);
    setVisitedParts((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-6">
      {/* 1. Khám phá cấu trúc website tương tác */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              1. Khám phá 5 thành phần giúp em tìm thông tin trên website
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Bấm trực tiếp vào từng khu vực trên trang web mô phỏng (hoặc 5 nút đánh số) để xem Robot Bít Bốp giải thích nhé.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
            Đã khám phá {visitedParts.length}/{LESSON_2_WEBSITE_PARTS.length}{' '}
            thành phần
          </span>
        </div>

        {/* Sơ đồ mô phỏng website có thể bấm tương tác */}
        <div className="rounded-2xl border-2 border-slate-300 bg-slate-100 overflow-hidden shadow-xs">
          {/* Thanh địa chỉ (1) */}
          <div className="bg-slate-200 px-3 py-2.5 flex flex-wrap items-center gap-2 border-b border-slate-300">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
            </div>
            <button
              type="button"
              onClick={() => handleSelectPart('address-bar')}
              className={`flex-1 min-w-[200px] text-left px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-mono flex items-center justify-between gap-2 transition-all cursor-pointer ${
                selectedPartId === 'address-bar'
                  ? 'bg-blue-600 border-blue-700 text-white ring-2 ring-blue-300'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-blue-400'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <Globe size={14} className="shrink-0" />
                <span>https://thieunhi-khoahoc.edu.vn</span>
              </span>
              <span className="text-[11px] font-sans font-bold shrink-0 px-1.5 py-0.5 rounded bg-black/10">
                1. Thanh địa chỉ
              </span>
            </button>
          </div>

          {/* Đầu trang website: Bảng chọn (2) + Ô tìm kiếm (3) */}
          <div className="bg-white p-4 space-y-3 border-b border-slate-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="font-extrabold text-base text-blue-900">
                Cổng thông tin Thiếu nhi & Khoa học vui
              </div>
              {/* Ô tìm kiếm (3) */}
              <button
                type="button"
                onClick={() => handleSelectPart('search-box')}
                className={`px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold flex items-center justify-between gap-3 transition-all cursor-pointer min-w-[240px] ${
                  selectedPartId === 'search-box'
                    ? 'bg-blue-600 border-blue-700 text-white ring-2 ring-blue-200'
                    : 'bg-blue-50/70 border-blue-300 text-blue-900 hover:bg-blue-100'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Search size={15} />
                  <span>Nhập từ khóa: Hệ Mặt Trời...</span>
                </span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-black/10">
                  3. Ô tìm kiếm
                </span>
              </button>
            </div>

            {/* Bảng chọn danh mục (2) */}
            <button
              type="button"
              onClick={() => handleSelectPart('menu-bar')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 flex flex-wrap items-center justify-between gap-2 transition-all cursor-pointer ${
                selectedPartId === 'menu-bar'
                  ? 'bg-violet-600 border-violet-700 text-white ring-2 ring-violet-200'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-violet-400'
              }`}
            >
              <span className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
                <Menu size={15} />
                <span>Trang chủ</span>
                <span>·</span>
                <span>Khám phá khoa học</span>
                <span>·</span>
                <span>Lịch sử – Địa lí</span>
                <span>·</span>
                <span>An toàn Internet</span>
                <span>·</span>
                <span>Hoạt động Đội</span>
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-black/10">
                2. Bảng chọn danh mục
              </span>
            </button>
          </div>

          {/* Nội dung mô phỏng: Kết quả (4) + Nguồn tin (5) */}
          <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 bg-slate-50">
            <button
              type="button"
              onClick={() => handleSelectPart('article-list')}
              className={`md:col-span-7 text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                selectedPartId === 'article-list'
                  ? 'bg-emerald-600 border-emerald-700 text-white ring-2 ring-emerald-200'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wide opacity-80">
                  Danh sách kết quả tìm kiếm
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-black/10">
                  4. Liên kết bài viết
                </span>
              </div>
              <div className="text-sm font-extrabold underline">
                Hệ Mặt Trời có bao nhiêu hành tinh?
              </div>
              <p className="text-xs opacity-90">
                Hệ Mặt Trời gồm 8 hành tinh quay quanh Mặt Trời. Sao Mộc là hành tinh lớn nhất...
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectPart('source-footer')}
              className={`md:col-span-5 text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer space-y-1.5 ${
                selectedPartId === 'source-footer'
                  ? 'bg-amber-500 border-amber-600 text-slate-950 ring-2 ring-amber-200'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-amber-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wide opacity-80">
                  Kiểm tra nguồn tin
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-black/10">
                  5. Nguồn bài viết
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold">
                Ban Khoa học Thiếu nhi · thieunhi-khoahoc.edu.vn
              </div>
              <p className="text-xs opacity-90">Cập nhật: 12/10/2026</p>
            </button>
          </div>
        </div>

        {/* 5 nút chọn nhanh */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {LESSON_2_WEBSITE_PARTS.map((part) => {
            const active = part.id === selectedPartId;
            const visited = visitedParts.includes(part.id);
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => handleSelectPart(part.id)}
                className={`px-3 py-2.5 rounded-xl border text-left text-xs font-bold transition-colors cursor-pointer flex items-center justify-between gap-1.5 ${
                  active
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
                }`}
              >
                <span className="leading-snug">{part.shortLabel}</span>
                {visited && (
                  <CheckCircle2
                    size={14}
                    className={active ? 'text-amber-300 shrink-0' : 'text-emerald-600 shrink-0'}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Giải thích của Robot Bít Bốp cho thành phần đang chọn */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-start gap-3">
              <RobotMascot mood="happy" size="sm" />
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Robot Bít Bốp giải thích — {selectedPart.title}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  {selectedPart.summary}
                </h3>
                <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                  {selectedPart.robotExplain}
                </p>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-amber-950">
              <strong>Mẹo ghi nhớ:</strong> {selectedPart.tip}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-blue-200 rounded-xl p-4 space-y-2">
            <div className="text-xs font-bold text-slate-700">
              Ví dụ áp dụng:
            </div>
            <p className="text-sm font-semibold text-blue-900 bg-blue-50 rounded-lg p-3 border border-blue-100">
              {selectedPart.example}
            </p>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-slate-900">
                2 cách tìm thông tin nhanh trên website:
              </div>
              <p>
                • <strong>Cách 1 (Ô tìm kiếm):</strong> Nhập 2–4 từ khóa chính rồi bấm Tìm kiếm.
              </p>
              <p>
                • <strong>Cách 2 (Bảng chọn danh mục):</strong> Bấm chọn chủ đề môn học trên thanh menu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tình huống tương tác về duyệt web an toàn */}
      <section className="bg-white border border-violet-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
            <ShieldCheck size={22} />
          </div>
          <div>
            <div className="text-xs font-bold text-violet-700">
              Kỹ năng tìm kiếm an toàn trên website
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {LESSON_2_SAFE_SITUATION.title}
            </h2>
            <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
              {LESSON_2_SAFE_SITUATION.story}
            </p>
          </div>
        </div>

        <div className="text-sm font-bold text-slate-900">
          {LESSON_2_SAFE_SITUATION.question}
        </div>

        <div className="space-y-2.5">
          {LESSON_2_SAFE_SITUATION.choices.map((choice) => {
            const isPicked = safeChoiceId === choice.id;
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
                onClick={() => setSafeChoiceId(choice.id)}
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

        {chosenSafeObj && (
          <div
            className={`rounded-xl border p-4 flex items-start gap-3 ${
              chosenSafeObj.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <RobotMascot
              mood={chosenSafeObj.isCorrect ? 'celebrate' : 'thinking'}
              size="sm"
            />
            <div className="text-sm leading-relaxed">
              <div className="font-extrabold">
                {chosenSafeObj.isCorrect
                  ? 'Rất chính xác! Em nhớ quy tắc tìm kiếm an toàn:'
                  : 'Robot Bít Bốp nhắc em suy nghĩ lại nhé:'}
              </div>
              <p className="mt-0.5">{chosenSafeObj.feedback}</p>
            </div>
          </div>
        )}
      </section>

      {/* Video & QR học liệu */}
      <LessonVideoQrCard lessonLabel={lessonLabel} meta={meta} />

      {/* Vận dụng trên máy tính thật */}
      <section className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Laptop size={22} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              {LESSON_2_REAL_PC_ACTIVITY.title}
            </h3>
            <p className="text-sm text-slate-700 mt-0.5">
              {LESSON_2_REAL_PC_ACTIVITY.subtitle}
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {LESSON_2_REAL_PC_ACTIVITY.steps.map((stepText, idx) => {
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
          {LESSON_2_REAL_PC_ACTIVITY.note}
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

export const Lesson2GamesView: React.FC<{
  onGoToTasks: () => void;
}> = ({ onGoToTasks }) => {
  const [activeGame, setActiveGame] = useState<'keyword' | 'classify' | 'quiz'>(
    'keyword'
  );

  // Trò chơi 1: Ghép câu hỏi với từ khóa tối ưu
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(
    LESSON_2_KEYWORD_ITEMS[0].id
  );
  const [keywordAnswers, setKeywordAnswers] = useState<Record<string, string>>(
    {}
  );

  // Trò chơi 2: Phân loại Nên làm / Không nên làm
  const [selectedCardId, setSelectedCardId] = useState<string | null>(
    LESSON_2_HABIT_CARDS[0].id
  );
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [habitPlacements, setHabitPlacements] = useState<
    Record<string, string>
  >({});

  // Trò chơi 3: Tình huống tìm kiếm
  const [situationAnswers, setSituationAnswers] = useState<
    Record<string, number>
  >({});

  const keywordCorrectCount = LESSON_2_KEYWORD_ITEMS.filter(
    (item) => keywordAnswers[item.id] === item.targetKeywordId
  ).length;
  const activeKeywordItem =
    LESSON_2_KEYWORD_ITEMS.find((m) => m.id === selectedQuestionId) || null;
  const activePickedKeyword = activeKeywordItem
    ? keywordAnswers[activeKeywordItem.id]
    : null;

  const classifyCorrectCount = LESSON_2_HABIT_CARDS.filter(
    (card) => habitPlacements[card.id] === card.correctBucket
  ).length;
  const classifyAnsweredCount = Object.keys(habitPlacements).length;

  const situationCorrectCount = LESSON_2_SITUATION_QUIZ.filter(
    (q) => situationAnswers[q.id] === q.correctIndex
  ).length;

  function handlePairKeyword(keywordId: string) {
    if (!selectedQuestionId) return;
    setKeywordAnswers((prev) => ({
      ...prev,
      [selectedQuestionId]: keywordId,
    }));
  }

  function handlePlaceHabitCard(cardId: string, bucketId: string) {
    setHabitPlacements((prev) => ({
      ...prev,
      [cardId]: bucketId,
    }));
    const nextUnplaced = LESSON_2_HABIT_CARDS.find(
      (c) => c.id !== cardId && !habitPlacements[c.id]
    );
    setSelectedCardId(nextUnplaced ? nextUnplaced.id : cardId);
  }

  return (
    <div className="space-y-5">
      {/* Thanh chọn 3 trò chơi */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Gamepad2 size={22} />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              2. Luyện tập củng cố kỹ năng tìm kiếm (3 trò chơi tương tác)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Luyện chọn từ khóa ngắn gọn, phân biệt thao tác an toàn và xử lí tình huống trước khi vào thực hành trên website mô phỏng.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeGame === 'keyword'}
            onClick={() => setActiveGame('keyword')}
            className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
              activeGame === 'keyword'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Trò chơi 1 · {keywordCorrectCount}/{LESSON_2_KEYWORD_ITEMS.length}{' '}
              đúng
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5">
              Ghép câu hỏi với từ khóa tối ưu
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
              Trò chơi 2 · {classifyCorrectCount}/{LESSON_2_HABIT_CARDS.length}{' '}
              đúng
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5">
              Phân loại Nên làm / Không nên làm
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
              Trò chơi 3 · {situationCorrectCount}/{LESSON_2_SITUATION_QUIZ.length}{' '}
              đúng
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5">
              Xử lí tình huống tìm kiếm trên web
            </div>
          </button>
        </div>
      </div>

      {/* Trò chơi 1: Ghép từ khóa */}
      {activeGame === 'keyword' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Trò chơi 1: Chọn từ khóa ngắn gọn nhất cho mỗi yêu cầu tìm kiếm
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Bước 1: Bấm chọn 1 nhu cầu ở Cột A. Bước 2: Bấm chọn từ khóa phù hợp ở Cột B.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setKeywordAnswers({});
                setSelectedQuestionId(LESSON_2_KEYWORD_ITEMS[0].id);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Làm lại</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-2.5">
              <div className="text-xs font-bold text-slate-600">
                Cột A — Yêu cầu tìm kiếm của học sinh:
              </div>
              {LESSON_2_KEYWORD_ITEMS.map((item, idx) => {
                const pickedId = keywordAnswers[item.id];
                const pickedKw = LESSON_2_KEYWORD_CHOICES.find(
                  (k) => k.id === pickedId
                );
                const isSelected = selectedQuestionId === item.id;
                const isRight = pickedId === item.targetKeywordId;
                const hasPicked = Boolean(pickedId);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedQuestionId(item.id)}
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
                      {idx + 1}. {item.questionText}
                    </div>
                    {pickedKw ? (
                      <div
                        className={`text-xs font-bold flex items-center gap-1.5 ${
                          isRight ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        <Link2 size={13} />
                        <span>
                          Từ khóa đã ghép: "{pickedKw.keywordText}" (
                          {isRight ? 'Đúng' : 'Chưa đúng'})
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500">
                        {isSelected
                          ? 'Đang chọn — bấm 1 từ khóa ở Cột B để ghép'
                          : 'Chưa ghép'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="text-xs font-bold text-slate-600">
                Cột B — Từ khóa ngắn gọn nhập vào ô tìm kiếm:
              </div>
              {LESSON_2_KEYWORD_CHOICES.map((kw) => {
                const isMatchedToCurrent =
                  activeKeywordItem &&
                  keywordAnswers[activeKeywordItem.id] === kw.id;
                return (
                  <button
                    key={kw.id}
                    type="button"
                    onClick={() => handlePairKeyword(kw.id)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      isMatchedToCurrent
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-900 hover:bg-blue-50 hover:border-blue-300'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Search size={14} className="shrink-0 opacity-75" />
                      <span>{kw.keywordText}</span>
                    </span>
                    <span className="text-xs font-semibold opacity-80 shrink-0">
                      Chọn
                    </span>
                  </button>
                );
              })}

              {activeKeywordItem && activePickedKeyword && (
                <div
                  className={`rounded-xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${
                    activePickedKeyword === activeKeywordItem.targetKeywordId
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <RobotMascot
                    mood={
                      activePickedKeyword === activeKeywordItem.targetKeywordId
                        ? 'celebrate'
                        : 'thinking'
                    }
                    size="sm"
                  />
                  <div>
                    <div className="font-bold">
                      {activePickedKeyword === activeKeywordItem.targetKeywordId
                        ? 'Chọn từ khóa rất chuẩn!'
                        : 'Chưa khớp chủ đề rồi, em thử chọn lại nhé:'}
                    </div>
                    <p className="mt-0.5 leading-relaxed">
                      {activePickedKeyword === activeKeywordItem.targetKeywordId
                        ? activeKeywordItem.explanation
                        : 'Hãy tìm từ khóa có chứa đúng tên sự vật hoặc địa danh nêu trong câu hỏi ở Cột A.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Trò chơi 2: Kéo thả / bấm chọn phân loại */}
      {activeGame === 'classify' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Trò chơi 2: Phân loại thao tác Nên làm và Không nên làm trên website
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Kéo thẻ hành vi thả vào đúng cột, hoặc bấm chọn 1 thẻ rồi bấm vào cột phù hợp.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setHabitPlacements({});
                setSelectedCardId(LESSON_2_HABIT_CARDS[0].id);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Làm lại</span>
            </button>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-600">
              Thẻ thao tác ({classifyAnsweredCount}/{LESSON_2_HABIT_CARDS.length}{' '}
              thẻ đã xếp ·{' '}
              <span className="text-emerald-700">
                {classifyCorrectCount} thẻ đúng
              </span>
              ):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {LESSON_2_HABIT_CARDS.map((card) => {
                const placedBucket = habitPlacements[card.id];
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
                            ? '✓ Đã xếp đúng cột'
                            : '✕ Chưa đúng cột — kéo/bấm xếp lại'}
                        </span>
                      ) : (
                        <span className="text-blue-700">
                          {isSelected
                            ? 'Đang chọn: hãy thả/bấm vào 1 trong 2 cột bên dưới'
                            : 'Kéo hoặc bấm để phân loại'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LESSON_2_HABIT_BUCKETS.map((bucket) => {
              const cardsHere = LESSON_2_HABIT_CARDS.filter(
                (c) => habitPlacements[c.id] === bucket.id
              );
              const isPositiveBucket = bucket.id === 'should-do';
              return (
                <div
                  key={bucket.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    const targetId = draggedCardId || selectedCardId;
                    if (targetId) handlePlaceHabitCard(targetId, bucket.id);
                    setDraggedCardId(null);
                  }}
                  onClick={() => {
                    if (selectedCardId) {
                      handlePlaceHabitCard(selectedCardId, bucket.id);
                    }
                  }}
                  className={`rounded-2xl border-2 border-dashed p-4 space-y-2.5 min-h-[160px] transition-colors cursor-pointer ${
                    isPositiveBucket
                      ? 'border-emerald-300 bg-emerald-50/30 hover:border-emerald-500'
                      : 'border-rose-300 bg-rose-50/30 hover:border-rose-500'
                  }`}
                >
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-900">
                      {bucket.title}
                    </div>
                    <div className="text-xs text-slate-600">{bucket.hint}</div>
                  </div>

                  {cardsHere.length === 0 ? (
                    <div className="text-xs text-slate-500 pt-2">
                      Thả thẻ vào đây hoặc bấm vào khung này để xếp thẻ đang chọn.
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
                                : 'Chưa đúng cột rồi! Em hãy chọn lại thẻ này để xếp sang cột kia.'}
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

      {/* Trò chơi 3: Trắc nghiệm tình huống */}
      {activeGame === 'quiz' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Trò chơi 3: Xử lí 4 tình huống tìm kiếm trên website
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Chọn cách làm nhanh, chính xác và an toàn nhất cho từng tình huống.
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
            {LESSON_2_SITUATION_QUIZ.map((item) => {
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
          <span>Sang Bước 3: Thực hành trên Website mô phỏng (Ghi nhận kết quả)</span>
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

export const Lesson2SelfAssessmentView: React.FC<{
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

  const correctCount = LESSON_2_FINAL_QUIZ.filter(
    (q) => value.quizAnswers[q.id] === q.correctIndex
  ).length;
  const answeredCount = LESSON_2_FINAL_QUIZ.filter(
    (q) => typeof value.quizAnswers[q.id] === 'number'
  ).length;

  const lesson2Profile = useMemo(
    () =>
      getStudentProgressProfile(
        activeStudentId || 'guest',
        sessionRecords,
        'bai-2'
      ),
    [activeStudentId, sessionRecords]
  );

  const reviewItems = useMemo(() => {
    const achieved: { label: string; source: string }[] = [];
    const needPractice: {
      label: string;
      reason: string;
      reviewTab: LessonTab;
      reviewLabel: string;
    }[] = [];

    LESSON_2_SELF_CHECK_SKILLS.forEach((sc) => {
      const practicedSkillAchieved = lesson2Profile.achievedSkills.find(
        (a) => a.key === sc.skillKey
      );
      const practicedSkillWeak = lesson2Profile.skillsToPractice.find(
        (p) => p.key === sc.skillKey && p.status === 'needs-improvement'
      );
      const relatedQuiz = LESSON_2_FINAL_QUIZ.find(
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
            ? 'Còn bước chưa đạt ở phần Thực hành trên website mô phỏng.'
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
  }, [lesson2Profile, value.quizAnswers, value.skills]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <RobotMascot
            mood={
              answeredCount === LESSON_2_FINAL_QUIZ.length && correctCount >= 4
                ? 'celebrate'
                : 'happy'
            }
            size="sm"
          />
          <div>
            <div className="text-xs font-semibold text-violet-700">
              Bài 2 · Tìm kiếm thông tin trên website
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
              {LESSON_2_SELF_CHECK_SKILLS.length}
            </span>
          </div>

          <div className="space-y-3">
            {LESSON_2_SELF_CHECK_SKILLS.map((skill, index) => {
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
              htmlFor="l2-reflection-note"
              className="block text-sm font-semibold text-slate-800"
            >
              Điều em ghi nhớ nhất hoặc muốn hỏi cô Đinh Thị Nguyệt:
            </label>
            <textarea
              id="l2-reflection-note"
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
              placeholder="Ví dụ: Em nhớ khi tìm trên website nên gõ từ khóa ngắn gọn 2–4 từ và không bấm vào quảng cáo trúng thưởng..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </section>

        {/* 5 câu hỏi củng cố */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              2. 5 câu hỏi củng cố kiến thức Bài 2
            </h2>
            <span className="text-xs font-semibold text-blue-700 tabular-nums">
              Đúng {correctCount}/{LESSON_2_FINAL_QUIZ.length} câu
            </span>
          </div>

          <div className="space-y-4">
            {LESSON_2_FINAL_QUIZ.map((q, qIdx) => {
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
            3. Tổng hợp kỹ năng đã đạt & nội dung cần luyện thêm (Bài 2)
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
                Em hãy hoàn thành thêm các nhiệm vụ Thực hành trên website mô phỏng hoặc trả lời 5 câu hỏi củng cố ở trên để ghi nhận kỹ năng đã đạt nhé.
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
