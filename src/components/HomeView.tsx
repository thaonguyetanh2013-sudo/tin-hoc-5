import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FolderTree,
  HelpCircle,
  LogOut,
  MonitorPlay,
} from 'lucide-react';
import { SCHOOL_CONTEXT } from '../data/curriculum16';
import {
  AppRoute,
  DataEnvironment,
  LessonTab,
  PracticeAttemptRecord,
  SimulatedStudent,
  TaskProgress,
} from '../types/curriculum';
import { computeCompletionStats, formatDuration } from '../utils/storage';
import { RobotMascot } from './RobotMascot';

interface HomeViewProps {
  activeStudent: SimulatedStudent;
  activeClassName: string;
  recordingEnvironment?: DataEnvironment;
  taskProgress: Record<string, TaskProgress>;
  lesson1TaskProgress?: Record<string, TaskProgress>;
  lesson2TaskProgress?: Record<string, TaskProgress>;
  lessonTaskProgressMap?: Record<string, Record<string, TaskProgress>>;
  sessionRecords: PracticeAttemptRecord[];
  onNavigate: (route: AppRoute) => void;
  onOpenLesson: (lessonId: string, initialTab?: LessonTab) => void;
  onEndSession: () => void;
}

const HOME_INTERACTIVE_LESSONS: {
  id: string;
  label: string;
  isSample?: boolean;
}[] = [
  { id: 'bai-4', label: 'Bài 4 – Cây thư mục (Bài mẫu)', isSample: true },
  { id: 'bai-1', label: 'Bài 1 – Em có thể làm gì với máy tính? (Chờ duyệt)' },
  { id: 'bai-2', label: 'Bài 2 – Tìm kiếm thông tin trên website (Chờ duyệt)' },
  { id: 'bai-3', label: 'Bài 3 – Tìm kiếm thông tin giải quyết vấn đề (Chờ duyệt)' },
  { id: 'bai-5', label: 'Bài 5 – Bản quyền nội dung thông tin (Chờ duyệt)' },
  { id: 'bai-6', label: 'Bài 6 – Định dạng kí tự & bố trí hình ảnh (Chờ duyệt)' },
  { id: 'bai-7', label: 'Bài 7 – Thực hành soạn thảo văn bản (Chờ duyệt)' },
  { id: 'bai-8a', label: 'Bài 8A – Làm quen với phần mềm đồ họa (Chờ duyệt)' },
  { id: 'bai-9a', label: 'Bài 9A – Tạo sản phẩm số bằng đồ họa (Chờ duyệt)' },
  { id: 'bai-10', label: 'Bài 10 – Cấu trúc tuần tự (Chờ duyệt)' },
  { id: 'bai-11', label: 'Bài 11 – Cấu trúc lặp (Chờ duyệt)' },
  { id: 'bai-12', label: 'Bài 12 – Thực hành sử dụng lệnh lặp (Chờ duyệt)' },
  { id: 'bai-13', label: 'Bài 13 – Cấu trúc rẽ nhánh (Chờ duyệt)' },
  { id: 'bai-14', label: 'Bài 14 – Sử dụng biến trong chương trình (Chờ duyệt)' },
  { id: 'bai-15', label: 'Bài 15 – Sử dụng biểu thức trong chương trình (Chờ duyệt)' },
  { id: 'bai-16', label: 'Bài 16 – Từ kịch bản đến chương trình (Chờ duyệt)' },
  { id: 'on-tap-hk1', label: 'Ôn tập HK I – Tổng hợp Bài 1 đến Bài 9A (Chờ duyệt)' },
  { id: 'on-tap-hk2', label: 'Ôn tập HK II – Tổng hợp Bài 10 đến Bài 16 (Chờ duyệt)' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  activeStudent,
  activeClassName,
  recordingEnvironment = 'sample-test',
  taskProgress,
  lesson1TaskProgress,
  lesson2TaskProgress,
  lessonTaskProgressMap,
  sessionRecords,
  onNavigate,
  onOpenLesson,
  onEndSession,
}) => {
  const progressByLesson: Record<string, Record<string, TaskProgress>> = {
    'bai-1': lesson1TaskProgress || {},
    'bai-2': lesson2TaskProgress || {},
    'bai-4': taskProgress,
    ...(lessonTaskProgressMap || {}),
  };
  const lessonStatsList = HOME_INTERACTIVE_LESSONS.map((l) => ({
    ...l,
    stats: computeCompletionStats(progressByLesson[l.id] || {}),
  }));
  const totalSessionSeconds = lessonStatsList.reduce(
    (sum, item) => sum + item.stats.totalSeconds,
    0
  );
  const studentRuns = sessionRecords.length;
  const isPilotMode = recordingEnvironment === 'classroom-pilot';

  return (
    <div className="space-y-8">
      {/* Khối chào mừng Học sinh lớp 5 cùng Robot Bít Bốp */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-bold text-violet-700">
              {SCHOOL_CONTEXT.textbook} · {SCHOOL_CONTEXT.schoolName}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-slate-900 leading-[1.15] text-balance">
              TIN HỌC 5 – EM LÀM CHỦ CÔNG NGHỆ
            </h1>
            <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
              Chào mã học sinh <strong>{activeStudent.id}</strong>! Em hãy chọn
              một trong <strong>4 mục lớn bên dưới</strong> để học bài, làm thực
              hành cây thư mục, xem kết quả hoặc nhờ Robot Bít Bốp giúp đỡ nhé.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson('bai-4', 'tasks')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-600 text-white text-base font-extrabold hover:bg-blue-700 transition-colors cursor-pointer shadow-xs min-h-[48px]"
              >
                <span>Làm ngay Bài 4 – Cây thư mục</span>
                <ArrowRight size={19} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-indigo-300 bg-indigo-50 text-indigo-900 text-sm sm:text-base font-extrabold hover:bg-indigo-100 transition-colors cursor-pointer min-h-[48px]"
              >
                <BookOpen size={18} />
                <span>Thực hành 16 bài &amp; 2 kỳ ôn tập</span>
              </button>

              <button
                type="button"
                onClick={onEndSession}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-800 text-sm sm:text-base font-bold hover:bg-rose-100 transition-colors cursor-pointer min-h-[48px]"
              >
                <LogOut size={18} />
                <span>Kết thúc phiên</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
              <span>Giáo viên: {SCHOOL_CONTEXT.teacherName}</span>
              <span aria-hidden="true">·</span>
              <span>
                Mã HS ẩn danh: <strong>{activeStudent.id}</strong> · Lớp{' '}
                {activeClassName}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  isPilotMode
                    ? 'font-bold text-emerald-700'
                    : 'font-bold text-amber-800'
                }
              >
                {isPilotMode
                  ? 'Dữ liệu áp dụng thực tế'
                  : 'Dữ liệu kiểm thử'}
              </span>
            </div>
          </div>
        </div>

        {/* Cột phải: Robot Bít Bốp & Tóm tắt nhanh */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-50 via-violet-50 to-amber-50 border border-blue-200/80 rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="flex items-start gap-4">
            <RobotMascot mood="happy" size="lg" className="w-28 h-28 shrink-0" />
            <div className="bg-white border border-violet-200 rounded-2xl p-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <div className="font-extrabold text-blue-700 text-xs mb-1">
                Robot Bít Bốp đồng hành:
              </div>
              "Chào bạn nhỏ lớp 5! Mỗi bài học đều có 4 bước rõ ràng:{' '}
              <strong>Khám phá → Luyện tập → Thực hành → Tự đánh giá</strong>.
              Làm xong nhớ bấm <strong>Kết thúc phiên</strong> để bạn sau không
              thấy bài của mình nhé!"
            </div>
          </div>

          <div className="bg-white/95 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="max-h-56 overflow-y-auto pr-1 space-y-1">
              {lessonStatsList.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onOpenLesson(entry.id, 'discover')}
                  className={`w-full flex items-center justify-between gap-2 text-left rounded-lg px-2 py-1 transition-colors hover:bg-slate-50 cursor-pointer ${
                    entry.isSample
                      ? 'text-xs sm:text-sm font-bold text-slate-800'
                      : 'text-xs font-bold text-indigo-800'
                  }`}
                >
                  <span className="truncate">{entry.label}</span>
                  <span
                    className={`inline-flex items-center gap-1 tabular-nums shrink-0 ${
                      entry.isSample ? 'text-emerald-700' : 'text-indigo-700'
                    }`}
                  >
                    {entry.isSample && <CheckCircle2 size={14} />}
                    <span>
                      {entry.stats.completedCount}/{entry.stats.totalTasks || 3} NV
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
              <span>Lượt đã kiểm tra trong phiên này: {studentRuns} lượt</span>
              <span>
                Thời gian phiên máy: {formatDuration(totalSessionSeconds)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BỐN MỤC LỚN DÀNH CHO HỌC SINH LỚP 5 */}
      <section aria-label="Bốn mục chính cho học sinh" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Em muốn làm gì hôm nay?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-0.5">
              Chọn một nút lớn dưới đây để bắt đầu học và thực hành.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Mục 1: Học bài */}
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="text-left bg-white border-2 border-blue-200 hover:border-blue-500 rounded-3xl p-6 sm:p-7 transition-all cursor-pointer flex items-start gap-5 group"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <BookOpen size={30} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="text-xs font-bold text-blue-700">
                6 Chủ đề · 16 Bài học · 2 Kỳ ôn tập
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-blue-700">
                1. Học bài
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Xem danh sách 16 bài học theo sách Kết nối tri thức với 4 bước:
                Khám phá, Luyện tập, Thực hành, Tự đánh giá.
              </p>
              <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-blue-700">
                <span>Mở danh sách bài học</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </button>

          {/* Mục 2: Thực hành */}
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="text-left bg-white border-2 border-amber-300 hover:border-amber-500 rounded-3xl p-6 sm:p-7 transition-all cursor-pointer flex items-start gap-5 group"
          >
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shrink-0">
              <MonitorPlay size={30} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="text-xs font-bold text-amber-800">
                Bài 1 → Bài 16 & Phòng thực hành ảo
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-amber-800">
                2. Thực hành
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Thực hành tương tác đủ 16 bài học (Máy tính & AI, Tìm kiếm web,
                Cây thư mục, Bản quyền, Soạn thảo văn bản, Đồ họa & Lập trình
                trực quan Scratch: Tuần tự – Lặp – Rẽ nhánh – Biến – Biểu thức –
                Kịch bản) cùng Bít Bốp.
              </p>
              <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-800">
                <span>Vào khu vực thực hành</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </button>

          {/* Mục 3: Kết quả của em */}
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="text-left bg-white border-2 border-emerald-200 hover:border-emerald-500 rounded-3xl p-6 sm:p-7 transition-all cursor-pointer flex items-start gap-5 group"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Award size={30} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="text-xs font-bold text-emerald-700 tabular-nums">
                Đã lưu {studentRuns} lượt cho {activeStudent.id}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-emerald-700">
                3. Kết quả của em
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Xem tiến bộ lần đầu – lần gần nhất, kỹ năng đã đạt và bấm nút
                Nộp kết quả cho cô giáo để tạo tệp JSON phiên thực hành.
              </p>
              <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700">
                <span>Xem kết quả học tập</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </button>

          {/* Mục 4: Em cần giúp đỡ */}
          <button
            type="button"
            onClick={() => onNavigate('help')}
            className="text-left bg-white border-2 border-violet-200 hover:border-violet-500 rounded-3xl p-6 sm:p-7 transition-all cursor-pointer flex items-start gap-5 group"
          >
            <div className="w-16 h-16 rounded-2xl bg-violet-600 text-white flex items-center justify-center shrink-0">
              <HelpCircle size={30} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="text-xs font-bold text-violet-700">
                Hướng dẫn dễ hiểu cùng Bít Bốp
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-violet-700">
                4. Em cần giúp đỡ
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Xem hướng dẫn từng thao tác đơn giản, cách sửa khi lỡ làm sai
                và cách lưu kết quả gửi cho giáo viên.
              </p>
              <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-violet-700">
                <span>Xem hướng dẫn giúp đỡ</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Lối tắt nhanh Phòng thực hành ảo */}
      <section className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <FolderTree size={22} className="text-blue-700 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Muốn luyện thêm thao tác tự do không chấm điểm?
            </h2>
            <p className="text-sm text-slate-700 mt-0.5">
              Em có thể mở nhanh Phòng thực hành ảo để thử tạo, kéo thả, đổi tên
              thư mục và tìm tệp bất kỳ lúc nào.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('sandbox')}
          className="px-5 py-3 rounded-xl bg-white border border-blue-300 text-blue-800 text-sm font-bold hover:bg-blue-100/60 shrink-0 cursor-pointer"
        >
          Mở Phòng thực hành ảo
        </button>
      </section>

      {/* Thông báo lưu trữ cục bộ & chế độ dữ liệu */}
      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>Lưu trữ cục bộ & Mã ẩn danh trên máy dùng chung:</strong>{' '}
          Phiên đang chạy ở chế độ{' '}
          <strong>
            {isPilotMode
              ? 'Dữ liệu áp dụng thực tế (Minh chứng 2026–2027)'
              : 'Dữ liệu kiểm thử'}
          </strong>
          , chỉ dùng mã học sinh ẩn danh (<code>{activeStudent.id}</code>), lưu
          ngay trên trình duyệt máy này (<code>localStorage</code>) và chưa sử
          dụng đám mây.
        </p>
      </section>
    </div>
  );
};
