import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Hammer,
  QrCode,
  Search,
} from 'lucide-react';
import {
  CURRICULUM_ITEMS,
  SCHOOL_CONTEXT,
  TOPICS,
  getLessonReadinessLabel,
  resolveLessonReadiness,
} from '../data/curriculum16';
import {
  LessonPpctMeta,
  LessonReadinessStatus,
  LessonTab,
} from '../types/curriculum';
import { normalizeSafeExternalUrl } from '../utils/qrHelper';
import { RobotMascot } from './RobotMascot';

interface LearnLessonsViewProps {
  ppctByItemId: Record<string, LessonPpctMeta>;
  onBackHome: () => void;
  onOpenLesson: (lessonId: string, initialTab?: LessonTab) => void;
}

type ReadinessFilter = 'all' | LessonReadinessStatus;

export const LearnLessonsView: React.FC<LearnLessonsViewProps> = ({
  ppctByItemId,
  onBackHome,
  onOpenLesson,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [readinessFilter, setReadinessFilter] =
    useState<ReadinessFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const queryNorm = searchQuery.trim().toLowerCase();

  const statusCounts = useMemo(() => {
    let completed = 0;
    let inProgress = 0;
    let pendingApproval = 0;

    for (const item of CURRICULUM_ITEMS) {
      const meta = ppctByItemId[item.id] || item.defaultPpct;
      const status = resolveLessonReadiness(item, meta);
      if (status === 'completed') completed += 1;
      else if (status === 'in-progress') inProgress += 1;
      else pendingApproval += 1;
    }

    return {
      totalItems: CURRICULUM_ITEMS.length,
      lessonCount: CURRICULUM_ITEMS.filter((i) => i.kind === 'lesson').length,
      reviewCount: CURRICULUM_ITEMS.filter((i) => i.kind === 'review').length,
      completed,
      inProgress,
      pendingApproval,
    };
  }, [ppctByItemId]);

  const visibleTopics = useMemo(() => {
    if (selectedTopicId === 'all') return TOPICS;
    if (selectedTopicId === 'on-tap') return [];
    return TOPICS.filter((t) => t.id === selectedTopicId);
  }, [selectedTopicId]);

  const visibleReviews = useMemo(() => {
    if (selectedTopicId !== 'all' && selectedTopicId !== 'on-tap') return [];
    return CURRICULUM_ITEMS.filter((item) => {
      if (item.kind !== 'review') return false;
      const meta = ppctByItemId[item.id] || item.defaultPpct;
      const status = resolveLessonReadiness(item, meta);
      if (readinessFilter !== 'all' && status !== readinessFilter) return false;
      if (!queryNorm) return true;
      return (
        item.title.toLowerCase().includes(queryNorm) ||
        item.numberLabel.toLowerCase().includes(queryNorm) ||
        item.code.toLowerCase().includes(queryNorm)
      );
    });
  }, [selectedTopicId, readinessFilter, queryNorm, ppctByItemId]);

  function renderReadinessBadge(status: LessonReadinessStatus) {
    const label = getLessonReadinessLabel(status);
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1 text-emerald-700">
          <CheckCircle2 size={14} />
          <span>{label}</span>
        </span>
      );
    }
    if (status === 'in-progress') {
      return (
        <span className="inline-flex items-center gap-1 text-blue-700">
          <Hammer size={13} />
          <span>{label}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-amber-700">
        <Clock size={13} />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <div className="space-y-6">
      {/* Đầu trang Học bài + Nút quay về trang chủ */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[44px]"
          >
            <ArrowLeft size={17} />
            <span>Quay về trang chủ</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'bai-1', label: 'Bài 1' },
                { id: 'bai-2', label: 'Bài 2' },
                { id: 'bai-3', label: 'Bài 3' },
                { id: 'bai-5', label: 'Bài 5' },
                { id: 'bai-6', label: 'Bài 6' },
                { id: 'bai-7', label: 'Bài 7' },
                { id: 'bai-8a', label: 'Bài 8A' },
                { id: 'bai-9a', label: 'Bài 9A' },
                { id: 'bai-10', label: 'Bài 10' },
                { id: 'bai-11', label: 'Bài 11' },
                { id: 'bai-12', label: 'Bài 12' },
                { id: 'bai-13', label: 'Bài 13' },
                { id: 'bai-14', label: 'Bài 14' },
                { id: 'bai-15', label: 'Bài 15' },
                { id: 'bai-16', label: 'Bài 16' },
                { id: 'on-tap-hk1', label: 'Ôn tập HK I' },
                { id: 'on-tap-hk2', label: 'Ôn tập HK II' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => onOpenLesson(btn.id, 'discover')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs sm:text-sm font-extrabold hover:bg-indigo-100 cursor-pointer min-h-[42px]"
              >
                <BookOpen size={15} />
                <span>Học thử {btn.label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => onOpenLesson('bai-4', 'discover')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-extrabold hover:bg-blue-700 cursor-pointer min-h-[42px]"
            >
              <BookOpen size={16} />
              <span>Bài 4 – Cây thư mục (Mẫu)</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <RobotMascot mood="guide" size="md" className="shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-blue-700">
                Học bài · {SCHOOL_CONTEXT.textbook}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                6 Chủ đề, 16 Bài học và 2 Nội dung ôn tập (PPCT)
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
                Cấu trúc 4 hoạt động thống nhất cho mọi bài học:{' '}
                <strong>Khám phá → Luyện tập → Thực hành → Tự đánh giá</strong>.
                Hệ thống phân tách rõ bài <strong>Đã hoàn thiện</strong>,{' '}
                <strong>Đang xây dựng</strong> và{' '}
                <strong>Chờ giáo viên duyệt</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Thống kê tổng quan theo 3 trạng thái */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div className="text-xs text-slate-500">Tổng danh mục PPCT</div>
            <div className="text-lg font-extrabold text-slate-900 mt-0.5 tabular-nums">
              {statusCounts.lessonCount} bài + {statusCounts.reviewCount} ôn tập
            </div>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5">
            <div className="text-xs font-semibold text-emerald-800">
              Đã hoàn thiện
            </div>
            <div className="text-lg font-extrabold text-emerald-700 mt-0.5 tabular-nums">
              {statusCounts.completed} mục
            </div>
          </div>
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5">
            <div className="text-xs font-semibold text-blue-800">
              Đang xây dựng
            </div>
            <div className="text-lg font-extrabold text-blue-700 mt-0.5 tabular-nums">
              {statusCounts.inProgress} mục
            </div>
          </div>
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5">
            <div className="text-xs font-semibold text-amber-800">
              Chờ giáo viên duyệt
            </div>
            <div className="text-lg font-extrabold text-amber-700 mt-0.5 tabular-nums">
              {statusCounts.pendingApproval} mục
            </div>
          </div>
        </div>

        {/* Bộ lọc chủ đề, trạng thái & tìm kiếm bài học */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl">
              <button
                type="button"
                onClick={() => setSelectedTopicId('all')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  selectedTopicId === 'all'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả (6 chủ đề + Ôn tập)
              </button>
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTopicId(t.id)}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    selectedTopicId === t.id
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chủ đề {t.order}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedTopicId('on-tap')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  selectedTopicId === 'on-tap'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Ôn tập ({statusCounts.reviewCount})
              </button>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={16}
                className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài học hoặc mã bài..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-600">Lọc trạng thái:</span>
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'completed', label: 'Đã hoàn thiện' },
                { id: 'in-progress', label: 'Đang xây dựng' },
                { id: 'pending-approval', label: 'Chờ giáo viên duyệt' },
              ] as { id: ReadinessFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setReadinessFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  readinessFilter === opt.id
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Danh sách 6 chủ đề và 16 bài học */}
      <div className="space-y-5">
        {visibleTopics.map((topic) => {
          const topicLessons = CURRICULUM_ITEMS.filter((item) => {
            if (item.kind !== 'lesson' || item.topicId !== topic.id) {
              return false;
            }
            const meta = ppctByItemId[item.id] || item.defaultPpct;
            const status = resolveLessonReadiness(item, meta);
            if (readinessFilter !== 'all' && status !== readinessFilter) {
              return false;
            }
            if (!queryNorm) return true;
            return (
              item.title.toLowerCase().includes(queryNorm) ||
              item.numberLabel.toLowerCase().includes(queryNorm) ||
              item.code.toLowerCase().includes(queryNorm)
            );
          }).sort((a, b) => a.order - b.order);

          if (topicLessons.length === 0) return null;

          return (
            <section
              key={topic.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    {topic.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {topic.subtitle}
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-500 tabular-nums shrink-0">
                  {topicLessons.length} bài học
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {topicLessons.map((lesson) => {
                  const meta = ppctByItemId[lesson.id] || lesson.defaultPpct;
                  const status = resolveLessonReadiness(lesson, meta);
                  const isSampleReady = status === 'completed';
                  const hasVideoOrQr = Boolean(
                    normalizeSafeExternalUrl(meta.selfStudyVideoUrl) ||
                      normalizeSafeExternalUrl(meta.qrTargetUrl) ||
                      meta.qrImageDataUrl
                  );

                  const isPendingInteractive =
                    !isSampleReady && Boolean(lesson.hasSampleContent);
                  return (
                    <div
                      key={lesson.id}
                      className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                        isSampleReady
                          ? 'bg-blue-50/60 border-blue-300'
                          : isPendingInteractive
                          ? 'bg-indigo-50/50 border-indigo-300'
                          : 'bg-slate-50/70 border-slate-200'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span
                            className={
                              isSampleReady
                                ? 'text-blue-700'
                                : isPendingInteractive
                                ? 'text-indigo-700'
                                : 'text-slate-600'
                            }
                          >
                            {lesson.numberLabel} · {lesson.code}
                          </span>
                          {renderReadinessBadge(status)}
                        </div>

                        <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                          {lesson.title}
                        </h3>

                        <div className="text-xs text-slate-600 space-y-1">
                          <div>
                            <span className="font-semibold text-slate-700">
                              Thứ tự PPCT:
                            </span>{' '}
                            <span className="tabular-nums">
                              Mục {lesson.order}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-700">
                              Số tiết:
                            </span>{' '}
                            {meta.periods}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-700">
                              Tuần học:
                            </span>{' '}
                            {meta.week}
                          </div>
                          {hasVideoOrQr && (
                            <div className="inline-flex items-center gap-1 text-blue-700 font-semibold pt-0.5">
                              <QrCode size={13} />
                              <span>Đã gắn Video / Mã QR</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id, 'discover')}
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer min-h-[44px] ${
                          isSampleReady
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : isPendingInteractive
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                            : 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100'
                        }`}
                      >
                        <BookOpen size={15} />
                        <span>
                          {isSampleReady
                            ? 'Học bài mẫu 4 bước'
                            : isPendingInteractive
                            ? 'Học thử 4 hoạt động'
                            : 'Xem khung 4 hoạt động'}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* 2 nội dung ôn tập cuối học kỳ */}
      {visibleReviews.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              2 Nội dung ôn tập học kỳ I & Học kỳ II
            </h2>
            <span className="text-xs sm:text-sm font-bold text-slate-500 tabular-nums">
              {visibleReviews.length} nội dung ôn tập
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleReviews.map((rev) => {
              const meta = ppctByItemId[rev.id] || rev.defaultPpct;
              const status = resolveLessonReadiness(rev, meta);
              const isSampleReady = status === 'completed';
              const isInteractive = Boolean(rev.hasSampleContent);
              const hasVideoOrQr = Boolean(
                normalizeSafeExternalUrl(meta.selfStudyVideoUrl) ||
                  normalizeSafeExternalUrl(meta.qrTargetUrl) ||
                  meta.qrImageDataUrl
              );
              return (
                <div
                  key={rev.id}
                  className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isSampleReady
                      ? 'bg-blue-50/60 border-blue-300'
                      : isInteractive
                      ? 'bg-indigo-50/50 border-indigo-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-violet-700">{rev.code}</span>
                      <span aria-hidden="true">·</span>
                      {renderReadinessBadge(status)}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {rev.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {meta.periods} · {meta.week}
                    </p>
                    {hasVideoOrQr && (
                      <div className="inline-flex items-center gap-1 text-xs text-blue-700 font-semibold pt-0.5">
                        <QrCode size={13} />
                        <span>Đã gắn Video / Mã QR</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLesson(rev.id, 'discover')}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold shrink-0 cursor-pointer min-h-[44px] transition-colors ${
                      isSampleReady
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : isInteractive
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                        : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <BookOpen size={15} />
                    <span>
                      {isSampleReady
                        ? 'Ôn tập 4 hoạt động'
                        : isInteractive
                        ? 'Học thử 4 hoạt động'
                        : 'Mở khung 4 hoạt động'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
