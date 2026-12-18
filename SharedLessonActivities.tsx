import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  Hammer,
  HelpCircle,
  Image,
  Layers,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import { getLessonReadinessLabel } from '../data/curriculum16';
import { getLessonAssessmentSpec } from '../data/lessonRegistry';
import {
  CurriculumItem,
  LessonPpctMeta,
  LessonReadinessStatus,
  LessonTab,
} from '../types/curriculum';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { PracticeTaskTemplate } from './PracticeTaskTemplate';
import { RobotMascot } from './RobotMascot';

interface SharedLessonActivitiesProps {
  item: CurriculumItem;
  ppct: LessonPpctMeta;
  readinessStatus: LessonReadinessStatus;
  activeTab: LessonTab;
  onChangeTab: (nextTab: LessonTab) => void;
  onBackHome: () => void;
  onBackToLearn: () => void;
  onOpenSampleLesson4: () => void;
}

export const SharedLessonActivities: React.FC<SharedLessonActivitiesProps> = ({
  item,
  ppct,
  readinessStatus,
  activeTab,
  onChangeTab,
  onBackHome,
  onBackToLearn,
  onOpenSampleLesson4,
}) => {
  const spec = getLessonAssessmentSpec(item.id);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    spec.tasks[0]?.id || 'task-1'
  );

  const selectedTask =
    spec.tasks.find((t) => t.id === selectedTaskId) || spec.tasks[0];
  const readinessLabel = getLessonReadinessLabel(readinessStatus);
  const lessonLabel = `${item.numberLabel} – ${item.title}`;

  return (
    <div className="space-y-5">
      {/* Thông báo trạng thái nội dung minh bạch */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <RobotMascot mood="guide" size="sm" className="shrink-0" />
          <div className="space-y-1">
            <div className="text-xs font-bold text-amber-900">
              Trạng thái bài học: {readinessLabel}
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              Đây là <strong>khung cấu trúc 4 hoạt động dùng chung</strong> cho{' '}
              <strong>{lessonLabel}</strong> ({ppct.periods} · {ppct.week}). Nội dung chi tiết của bài học này chưa được phát hành tự động khi giáo viên chưa duyệt theo PPCT.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSampleLesson4}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
        >
          <BookOpen size={15} />
          <span>Mở Bài 4 – Cây thư mục (Bài mẫu)</span>
        </button>
      </div>

      {/* HOẠT ĐỘNG 1: KHÁM PHÁ */}
      {activeTab === 'discover' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Hoạt động 1: Khám phá — {lessonLabel}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Cấu trúc chuẩn gồm 3 thành phần: Kiến thức ngắn gọn, Hình ảnh trực quan và Tình huống tương tác (kèm Video & Mã QR tự học).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeTab('practice')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              <span>Sang Hoạt động 2: Luyện tập</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-blue-700 text-xs font-bold">
                <BookOpen size={16} />
                <span>Thành phần 1 · Kiến thức ngắn gọn</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Nội dung trọng tâm theo PPCT
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {ppct.objectives}
              </p>
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
                Trạng thái: {readinessLabel} — chờ giáo viên nhập tóm tắt kiến thức chính thức.
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-violet-700 text-xs font-bold">
                <Image size={16} />
                <span>Thành phần 2 · Hình ảnh trực quan</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Sơ đồ / minh họa trực quan lớp 5
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Khung hiển thị hình ảnh hoặc sơ đồ tương tác minh họa khái niệm của {item.numberLabel} (sẽ hiển thị khi giáo viên duyệt học liệu).
              </p>
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
                Không sử dụng ảnh minh họa tự sinh ngoài nội dung đã duyệt.
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-bold">
                <MousePointerClick size={16} />
                <span>Thành phần 3 · Tình huống tương tác</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Tình huống gợi mở cùng Robot Bít Bốp
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Đặt câu hỏi gợi mở gắn với thực tế học tập để học sinh tự quan sát và rút ra quy tắc trước khi sang phần luyện tập.
              </p>
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
                Trạng thái: {readinessLabel}.
              </div>
            </div>
          </div>

          {/* Góc Video hướng dẫn tự học & Mã QR */}
          <LessonVideoQrCard lessonLabel={lessonLabel} meta={ppct} />
        </div>
      )}

      {/* HOẠT ĐỘNG 2: LUYỆN TẬP */}
      {activeTab === 'practice' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <RobotMascot mood="happy" size="sm" className="shrink-0" />
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Hoạt động 2: Luyện tập — Củng cố kiến thức {item.numberLabel}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Cấu trúc chuẩn gồm Câu hỏi củng cố và Trò chơi ôn tập kiến thức trước khi vào bài thực hành có chấm điểm.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onChangeTab('tasks')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              <span>Sang Hoạt động 3: Thực hành</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <div className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-800">
                  <HelpCircle size={16} />
                  <span>Phần 1 · Câu hỏi củng cố kiến thức</span>
                </span>
                <span className="text-xs font-semibold text-amber-800">
                  {readinessLabel}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Bộ câu hỏi nhận biết & hiểu bài
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Khung câu hỏi trắc nghiệm / chọn đáp án ngắn gọn với phản hồi giải thích từ Robot Bít Bốp khi học sinh chọn nhầm.
              </p>
              <div className="bg-white border border-blue-200 rounded-xl p-4 text-xs sm:text-sm text-slate-600">
                Chưa mở ngân hàng câu hỏi cho <strong>{lessonLabel}</strong> vì bài học đang ở trạng thái <strong>{readinessLabel}</strong>.
              </div>
            </div>

            <div className="bg-violet-50/60 border border-violet-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-800">
                  <Gamepad2 size={16} />
                  <span>Phần 2 · Trò chơi củng cố kiến thức</span>
                </span>
                <span className="text-xs font-semibold text-amber-800">
                  {readinessLabel}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Hoạt động ghép nối / sắp xếp thao tác
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Khung trò chơi nhẹ nhàng giúp học sinh lớp 5 ôn lại thứ tự thao tác hoặc phân loại đúng – sai mà không tạo áp lực điểm số.
              </p>
              <div className="bg-white border border-violet-200 rounded-xl p-4 text-xs sm:text-sm text-slate-600">
                Nội dung trò chơi của bài này sẽ do giáo viên phê duyệt theo PPCT trước khi mở cho học sinh.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HOẠT ĐỘNG 3: THỰC HÀNH (PHÂN HÓA 3 MỨC ĐỘ + GỢI Ý ROBOT BÍT BỐP) */}
      {activeTab === 'tasks' && (
        <div className="space-y-4">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
            role="tablist"
            aria-label="Chọn mức độ nhiệm vụ thực hành"
          >
            {spec.tasks.map((task) => {
              const active = task.id === selectedTask.id;
              return (
                <button
                  key={task.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer min-h-[78px] ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span
                      className={active ? 'text-amber-300' : 'text-violet-700'}
                    >
                      {task.difficultyLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        active ? 'text-white' : 'text-amber-700'
                      }`}
                    >
                      <Hammer size={13} />
                      <span>{readinessLabel}</span>
                    </span>
                  </div>
                  <div className="text-sm sm:text-base font-bold mt-1 leading-snug">
                    {task.title}
                  </div>
                </button>
              );
            })}
          </div>

          <PracticeTaskTemplate
            taskTitle={selectedTask.title}
            difficultyLabel={selectedTask.difficultyLabel}
            goalSummary={`Khung nhiệm vụ phân hóa (${selectedTask.difficultyLabel}) dùng chung cho ${lessonLabel}. Khi tính tiến bộ, phần mềm chỉ so sánh các lượt làm của cùng nhiệm vụ này (${selectedTask.equivalentGroupId}, tiêu chí ${selectedTask.criteriaVersion}).`}
            objectives={[
              'Mục tiêu nhiệm vụ gắn trực tiếp với chuẩn kiến thức – kỹ năng trong PPCT do giáo viên duyệt.',
              'Học sinh tự thực hiện trên khu vực thao tác, bấm Kiểm tra kết quả để lưu từng lượt độc lập.',
              'Robot Bít Bốp hỗ trợ theo 3 mức, khuyến khích em tự suy nghĩ và tự sửa lỗi trước khi xem hướng dẫn từng bước.',
            ]}
            guideText={`Khung chấm điểm cho ${lessonLabel} đang ở trạng thái ${readinessLabel}.`}
            statusTagText={readinessLabel}
            checkDisabled
            resetDisabled
            onReset={() => {}}
            onCheckResult={() => {}}
            robotMood="guide"
          >
            <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-4">
              <div className="flex justify-center">
                <RobotMascot mood="guide" size="md" />
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <Layers size={15} />
                <span>
                  {selectedTask.difficultyLabel} · Trạng thái: {readinessLabel}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Khu vực thao tác thực hành — Chờ nội dung giáo viên duyệt
              </h3>
              <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                Hệ thống đã chuẩn bị sẵn cấu trúc ghi nhận lịch sử cho mã bài{' '}
                <strong className="font-mono">{item.id}</strong>, mã nhiệm vụ{' '}
                <strong className="font-mono">{selectedTask.id}</strong> và nhóm so sánh{' '}
                <strong className="font-mono">{selectedTask.equivalentGroupId}</strong>. Không tự tạo bài tập khi giáo viên chưa duyệt nội dung.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onChangeTab('self-check')}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[44px]"
                >
                  Xem Hoạt động 4: Tự đánh giá
                </button>
                <button
                  type="button"
                  onClick={onOpenSampleLesson4}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer min-h-[44px]"
                >
                  Thực hành thử ở Bài 4 (Bài mẫu)
                </button>
              </div>
            </div>
          </PracticeTaskTemplate>
        </div>
      )}

      {/* HOẠT ĐỘNG 4: TỰ ĐÁNH GIÁ */}
      {activeTab === 'self-check' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <RobotMascot mood="happy" size="sm" className="shrink-0" />
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Hoạt động 4: Tự đánh giá — {lessonLabel}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Học sinh tự nhận xét mức độ nắm vững từng kỹ năng của bài học và đối chiếu kết quả các lượt thực hành đã lưu.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
                <ClipboardCheck size={16} />
                <span>Phần 1 · Học sinh tự nhận xét kỹ năng</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Bảng tự đánh giá theo thang 3 mức (Em làm tốt · Em đang luyện · Cần hỗ trợ thêm)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Khi bài học được giáo viên duyệt và bổ sung danh sách tiêu chí kỹ năng, học sinh sẽ đánh dấu mức độ tự tin cho từng thao tác và ghi chú điều cần cô hỗ trợ.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                <CheckCircle2 size={16} />
                <span>Phần 2 · Xem kết quả và tiến bộ</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                Tổng hợp lượt thực hành & mức độ đạt PPCT
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hiển thị số lượt thực hành của riêng bài học này, mức chênh lệch điểm phần trăm giữa lần đầu và lần gần nhất trong cùng nhiệm vụ, và nhắc em bấm{' '}
                <strong>Nộp kết quả cho cô giáo</strong> khi xong giờ học.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                <ArrowLeft size={16} />
                <span>Quay về trang chủ</span>
              </button>
              <button
                type="button"
                onClick={onBackToLearn}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                <span>Về danh mục 16 bài & 2 ôn tập</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenSampleLesson4}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer min-h-[44px]"
            >
              <Sparkles size={16} />
              <span>Xem Bài 4 – Cây thư mục (Bài mẫu hoàn thiện)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
