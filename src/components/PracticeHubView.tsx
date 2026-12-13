import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clapperboard,
  Compass,
  FileEdit,
  FileText,
  FolderTree,
  GitBranch,
  Globe,
  Laptop,
  LayoutTemplate,
  ListOrdered,
  MonitorPlay,
  Palette,
  PenTool,
  Repeat,
  ShieldCheck,
  Sparkles,
  Variable,
} from 'lucide-react';
import { LESSON_1_TASKS } from '../data/lesson1';
import { LESSON_2_TASKS } from '../data/lesson2';
import { LESSON_3_TASKS } from '../data/lesson3';
import { LESSON_4 } from '../data/lesson4';
import { LESSON_5_TASKS } from '../data/lesson5';
import { LESSON_6_TASKS } from '../data/lesson6';
import { LESSON_7_TASKS } from '../data/lesson7';
import { LESSON_8A_TASKS } from '../data/lesson8a';
import { LESSON_9A_TASKS } from '../data/lesson9a';
import { LESSON_10_TASKS } from '../data/lesson10';
import { LESSON_11_TASKS } from '../data/lesson11';
import { LESSON_12_TASKS } from '../data/lesson12';
import { LESSON_13_TASKS } from '../data/lesson13';
import { LESSON_14_TASKS } from '../data/lesson14';
import { LESSON_15_TASKS } from '../data/lesson15';
import { LESSON_16_TASKS } from '../data/lesson16';
import { REVIEW_HK1_TASKS } from '../data/reviewHk1';
import { REVIEW_HK2_TASKS } from '../data/reviewHk2';
import { SimulatedStudent, TaskProgress } from '../types/curriculum';
import { computeCompletionStats } from '../utils/storage';
import { RobotMascot } from './RobotMascot';

interface PracticeHubViewProps {
  activeStudent: SimulatedStudent;
  taskProgress: Record<string, TaskProgress>;
  lesson1TaskProgress?: Record<string, TaskProgress>;
  lesson2TaskProgress?: Record<string, TaskProgress>;
  lesson3TaskProgress?: Record<string, TaskProgress>;
  lesson5TaskProgress?: Record<string, TaskProgress>;
  lesson6TaskProgress?: Record<string, TaskProgress>;
  lesson7TaskProgress?: Record<string, TaskProgress>;
  lesson8ATaskProgress?: Record<string, TaskProgress>;
  lesson9ATaskProgress?: Record<string, TaskProgress>;
  lesson10TaskProgress?: Record<string, TaskProgress>;
  lesson11TaskProgress?: Record<string, TaskProgress>;
  lesson12TaskProgress?: Record<string, TaskProgress>;
  lesson13TaskProgress?: Record<string, TaskProgress>;
  lesson14TaskProgress?: Record<string, TaskProgress>;
  lesson15TaskProgress?: Record<string, TaskProgress>;
  lesson16TaskProgress?: Record<string, TaskProgress>;
  reviewHk1TaskProgress?: Record<string, TaskProgress>;
  reviewHk2TaskProgress?: Record<string, TaskProgress>;
  onBackHome: () => void;
  onStartLesson1Tasks?: () => void;
  onStartLesson2Tasks?: () => void;
  onStartLesson3Tasks?: () => void;
  onStartLesson4Tasks: () => void;
  onStartLesson5Tasks?: () => void;
  onStartLesson6Tasks?: () => void;
  onStartLesson7Tasks?: () => void;
  onStartLesson8ATasks?: () => void;
  onStartLesson9ATasks?: () => void;
  onStartLesson10Tasks?: () => void;
  onStartLesson11Tasks?: () => void;
  onStartLesson12Tasks?: () => void;
  onStartLesson13Tasks?: () => void;
  onStartLesson14Tasks?: () => void;
  onStartLesson15Tasks?: () => void;
  onStartLesson16Tasks?: () => void;
  onStartReviewHk1Tasks?: () => void;
  onStartReviewHk2Tasks?: () => void;
  onOpenSandbox: () => void;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  activeStudent,
  taskProgress,
  lesson1TaskProgress = {},
  lesson2TaskProgress = {},
  lesson3TaskProgress = {},
  lesson5TaskProgress = {},
  lesson6TaskProgress = {},
  lesson7TaskProgress = {},
  lesson8ATaskProgress = {},
  lesson9ATaskProgress = {},
  lesson10TaskProgress = {},
  lesson11TaskProgress = {},
  lesson12TaskProgress = {},
  lesson13TaskProgress = {},
  lesson14TaskProgress = {},
  lesson15TaskProgress = {},
  lesson16TaskProgress = {},
  reviewHk1TaskProgress = {},
  reviewHk2TaskProgress = {},
  onBackHome,
  onStartLesson1Tasks,
  onStartLesson2Tasks,
  onStartLesson3Tasks,
  onStartLesson4Tasks,
  onStartLesson5Tasks,
  onStartLesson6Tasks,
  onStartLesson7Tasks,
  onStartLesson8ATasks,
  onStartLesson9ATasks,
  onStartLesson10Tasks,
  onStartLesson11Tasks,
  onStartLesson12Tasks,
  onStartLesson13Tasks,
  onStartLesson14Tasks,
  onStartLesson15Tasks,
  onStartLesson16Tasks,
  onStartReviewHk1Tasks,
  onStartReviewHk2Tasks,
  onOpenSandbox,
}) => {
  const cards = [
    {
      id: 'bai-1',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 1 – Em có thể làm gì với máy tính? (3 Nhiệm vụ)',
      description:
        'Chọn phần mềm phù hợp, sắp xếp các bước hoàn thành sản phẩm và xử lí tình huống AI cùng trách nhiệm con người (5.A1.MR1).',
      tasks: LESSON_1_TASKS,
      progress: lesson1TaskProgress,
      onStart: onStartLesson1Tasks,
      buttonLabel: 'Thực hành Bài 1',
      icon: Laptop,
    },
    {
      id: 'bai-2',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 2 – Tìm kiếm thông tin trên website (3 Nhiệm vụ)',
      description:
        'Thực hành nhập từ khóa vào ô tìm kiếm, duyệt bảng chọn danh mục, trích xuất thông tin chính xác và loại bỏ quảng cáo gây nhiễu.',
      tasks: LESSON_2_TASKS,
      progress: lesson2TaskProgress,
      onStart: onStartLesson2Tasks,
      buttonLabel: 'Thực hành Bài 2',
      icon: Globe,
    },
    {
      id: 'bai-3',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 3 – Tìm kiếm thông tin trong giải quyết vấn đề (3 Nhiệm vụ)',
      description:
        'Xác định thông tin cần tìm, chọn nguồn tin đáng tin cậy và tổng hợp phương án giải quyết tình huống thực tế (cắm trại, phòng chống dịch, an toàn).',
      tasks: LESSON_3_TASKS,
      progress: lesson3TaskProgress,
      onStart: onStartLesson3Tasks,
      buttonLabel: 'Thực hành Bài 3',
      icon: Compass,
    },
    {
      id: 'bai-4',
      statusText: 'Bài mẫu đã hoàn thiện',
      isSample: true,
      title: 'Bài 4 – Cây thư mục (3 Nhiệm vụ)',
      description:
        'Thực hành tạo thư mục, tạo tệp giả lập, kéo thả, đổi tên và tìm kiếm tệp theo 3 mức từ dễ đến nâng cao.',
      tasks: LESSON_4.tasks,
      progress: taskProgress,
      onStart: onStartLesson4Tasks,
      buttonLabel: 'Thực hành Bài 4',
      icon: FolderTree,
    },
    {
      id: 'bai-5',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 5 – Bản quyền nội dung thông tin (3 Nhiệm vụ)',
      description:
        'Phân biệt hành vi tôn trọng hay vi phạm bản quyền, xử lí tình huống dùng ảnh/văn bản có nguồn và ghi nguồn đầy đủ cho sản phẩm học tập.',
      tasks: LESSON_5_TASKS,
      progress: lesson5TaskProgress,
      onStart: onStartLesson5Tasks,
      buttonLabel: 'Thực hành Bài 5',
      icon: ShieldCheck,
    },
    {
      id: 'bai-6',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 6 – Định dạng kí tự và bố trí hình ảnh trong văn bản (3 Nhiệm vụ)',
      description:
        'Thực hành trực tiếp trên trình soạn thảo văn bản mô phỏng: chọn phông chữ, cỡ chữ, đậm/nghiêng/gạch chân, màu chữ, căn lề, chèn ảnh và bố trí Wrap Text.',
      tasks: LESSON_6_TASKS,
      progress: lesson6TaskProgress,
      onStart: onStartLesson6Tasks,
      buttonLabel: 'Thực hành Bài 6',
      icon: FileText,
    },
    {
      id: 'bai-7',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 7 – Thực hành soạn thảo văn bản (3 Nhiệm vụ)',
      description:
        'Tái sử dụng trình soạn thảo văn bản mô phỏng để tạo và hoàn thiện sản phẩm văn bản thực tế: Thiệp chúc mừng, Nội quy lớp học xanh và Bản tin tuần.',
      tasks: LESSON_7_TASKS,
      progress: lesson7TaskProgress,
      onStart: onStartLesson7Tasks,
      buttonLabel: 'Thực hành Bài 7',
      icon: FileEdit,
    },
    {
      id: 'bai-8a',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 8A – Làm quen với phần mềm đồ họa (3 Nhiệm vụ)',
      description:
        'Thực hành trực tiếp trên phần mềm đồ họa mô phỏng: vẽ hình khối cơ bản, chọn nét vẽ, tô màu nền – màu đối tượng, di chuyển và thay đổi kích thước.',
      tasks: LESSON_8A_TASKS,
      progress: lesson8ATaskProgress,
      onStart: onStartLesson8ATasks,
      buttonLabel: 'Thực hành Bài 8A',
      icon: Palette,
    },
    {
      id: 'bai-9a',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 9A – Sử dụng phần mềm đồ họa tạo sản phẩm số (3 Nhiệm vụ)',
      description:
        'Thiết kế sản phẩm số hoàn chỉnh (Thiệp 20/11, Biển báo Lớp học xanh, Áp phích Ngày hội) bằng hình khối, công cụ chữ nghệ thuật, sắp lớp và lưu/tải sản phẩm.',
      tasks: LESSON_9A_TASKS,
      progress: lesson9ATaskProgress,
      onStart: onStartLesson9ATasks,
      buttonLabel: 'Thực hành Bài 9A',
      icon: Sparkles,
    },
    {
      id: 'bai-10',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 10 – Cấu trúc tuần tự (3 Nhiệm vụ)',
      description:
        'Lắp ghép, chạy thử và sửa lỗi thứ tự các khối lệnh trực quan mô phỏng Scratch để nhân vật chào hỏi, di chuyển đúng lộ trình tới các cột mốc.',
      tasks: LESSON_10_TASKS,
      progress: lesson10TaskProgress,
      onStart: onStartLesson10Tasks,
      buttonLabel: 'Thực hành Bài 10',
      icon: ListOrdered,
    },
    {
      id: 'bai-11',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 11 – Cấu trúc lặp (3 Nhiệm vụ)',
      description:
        'Sử dụng khối Lặp lại (n) lần trên môi trường Scratch mô phỏng để tạo vũ điệu, rút gọn chương trình 8 khối thành ≤ 4 khối và kết hợp tuần tự với lặp.',
      tasks: LESSON_11_TASKS,
      progress: lesson11TaskProgress,
      onStart: onStartLesson11Tasks,
      buttonLabel: 'Thực hành Bài 11',
      icon: Repeat,
    },
    {
      id: 'bai-12',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 12 – Thực hành sử dụng lệnh lặp (3 Nhiệm vụ)',
      description:
        'Kết hợp lệnh lặp với Bút vẽ (Đặt bút, Chọn màu, Nhấc bút) để vẽ Hình vuông, phát hiện & sửa lỗi Hình tam giác đều và sáng tạo Hình lục giác đều.',
      tasks: LESSON_12_TASKS,
      progress: lesson12TaskProgress,
      onStart: onStartLesson12Tasks,
      buttonLabel: 'Thực hành Bài 12',
      icon: PenTool,
    },
    {
      id: 'bai-13',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 13 – Cấu trúc rẽ nhánh (3 Nhiệm vụ)',
      description:
        'Lắp ghép và kiểm chứng đủ cả 2 trường hợp điều kiện Đúng & Sai với khối Nếu... thì (dạng thiếu), Nếu... thì... nếu không (dạng đủ) và kết hợp tuần tự/lặp.',
      tasks: LESSON_13_TASKS,
      progress: lesson13TaskProgress,
      onStart: onStartLesson13Tasks,
      buttonLabel: 'Thực hành Bài 13',
      icon: GitBranch,
    },
    {
      id: 'bai-14',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 14 – Sử dụng biến trong chương trình (3 Nhiệm vụ)',
      description:
        'Tạo biến, gán giá trị ban đầu và thay đổi giá trị biến trực tiếp trên sân khấu: tính điểm cơ bản, đếm số bước với vòng lặp và trò chơi thu thập sao ghi điểm.',
      tasks: LESSON_14_TASKS,
      progress: lesson14TaskProgress,
      onStart: onStartLesson14Tasks,
      buttonLabel: 'Thực hành Bài 14',
      icon: Variable,
    },
    {
      id: 'bai-15',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 15 – Sử dụng biểu thức trong chương trình (3 Nhiệm vụ)',
      description:
        'Lập biểu thức số học (+, -, ×, ÷), biểu thức so sánh (>, <, =) trong rẽ nhánh và kết hợp biến + biểu thức để phân loại điểm số tự động.',
      tasks: LESSON_15_TASKS,
      progress: lesson15TaskProgress,
      onStart: onStartLesson15Tasks,
      buttonLabel: 'Thực hành Bài 15',
      icon: Calculator,
    },
    {
      id: 'bai-16',
      statusText: 'Chờ giáo viên duyệt nội dung',
      isSample: false,
      title: 'Bài 16 – Từ kịch bản đến chương trình (3 Nhiệm vụ)',
      description:
        'Sắp xếp quy trình 5 bước từ kịch bản sang chương trình, bổ sung lệnh còn thiếu và sáng tạo sản phẩm tổng hợp "Em yêu trường em" kèm lưu tệp minh chứng (.json / .svg).',
      tasks: LESSON_16_TASKS,
      progress: lesson16TaskProgress,
      onStart: onStartLesson16Tasks,
      buttonLabel: 'Thực hành Bài 16',
      icon: Clapperboard,
    },
    {
      id: 'on-tap-hk1',
      statusText: 'Ôn tập tổng hợp · Chờ giáo viên duyệt',
      isSample: false,
      title: 'Ôn tập học kỳ I – Tổng hợp Bài 1 đến Bài 9A (3 Nhiệm vụ)',
      description:
        'Thực hành tổng hợp Học kỳ I: Tìm kiếm thông tin đáng tin cậy & bản quyền, tổ chức cây thư mục và tự chọn tạo sản phẩm Văn bản hoặc Đồ họa.',
      tasks: REVIEW_HK1_TASKS,
      progress: reviewHk1TaskProgress,
      onStart: onStartReviewHk1Tasks,
      buttonLabel: 'Thực hành Ôn tập HK I',
      icon: Sparkles,
    },
    {
      id: 'on-tap-hk2',
      statusText: 'Ôn tập tổng hợp · Chờ giáo viên duyệt',
      isSample: false,
      title: 'Ôn tập học kỳ II – Lập trình Scratch Bài 10 đến Bài 16 (3 Nhiệm vụ)',
      description:
        'Thực hành lập trình tổng hợp Học kỳ II trên sân khấu Scratch mô phỏng: tuần tự & vòng lặp vẽ hình, biến – biểu thức – rẽ nhánh và sản phẩm Ngày hội Tin học.',
      tasks: REVIEW_HK2_TASKS,
      progress: reviewHk2TaskProgress,
      onStart: onStartReviewHk2Tasks,
      buttonLabel: 'Thực hành Ôn tập HK II',
      icon: Clapperboard,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Đầu trang Thực hành + Nút quay về trang chủ */}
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

          <span className="text-xs sm:text-sm font-semibold text-slate-600">
            Mã học sinh đang thực hành: <strong>{activeStudent.id}</strong>
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <RobotMascot mood="happy" size="md" className="shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-amber-800">
                Thực hành Tin học lớp 5
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Khu vực Thực hành 16 bài học, 2 kỳ Ôn tập &amp; Phòng thực hành ảo
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
                Em có thể chọn 3 nhiệm vụ chấm điểm ở{' '}
                <strong>
                  16 bài học (Bài 1 – Bài 16) cùng Ôn tập học kỳ I &amp; II
                </strong>{' '}
                hoặc luyện thao tác cây thư mục tự do trong Phòng thực hành ảo.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 16 bài học có nội dung thực hành tương tác */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {cards.map((card) => {
          const IconComponent = card.icon;
          const cardStats = computeCompletionStats(card.progress);
          return (
            <div
              key={card.id}
              className={`bg-white border-2 rounded-3xl p-6 flex flex-col justify-between gap-5 ${
                card.isSample ? 'border-blue-300' : 'border-indigo-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span
                    className={
                      card.isSample ? 'text-blue-700' : 'text-indigo-700'
                    }
                  >
                    {card.statusText}
                  </span>
                  <span className="text-emerald-700 inline-flex items-center gap-1 tabular-nums">
                    <CheckCircle2 size={14} />
                    <span>
                      {cardStats.completedCount}/{card.tasks.length} nhiệm vụ
                    </span>
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900">
                  {card.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {card.tasks.map((t) => {
                    const done = Boolean(card.progress[t.id]?.completed);
                    return (
                      <li
                        key={t.id}
                        className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <span className="font-bold text-slate-800">
                          {t.title}
                        </span>
                        <span
                          className={`text-xs font-bold shrink-0 ${
                            done ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {done ? 'Đã hoàn thành' : 'Chưa xong'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button
                type="button"
                onClick={card.onStart}
                disabled={!card.onStart}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl text-white text-base font-extrabold transition-colors cursor-pointer min-h-[52px] ${
                  card.isSample
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                <IconComponent size={20} />
                <span>{card.buttonLabel}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Phòng thực hành ảo */}
      <div className="bg-white border-2 border-violet-200 rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <div className="text-xs font-bold text-violet-700">
            Thực hành tự do không giới hạn
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Phòng thực hành ảo Cây thư mục
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Không tính điểm và không sợ làm sai! Em hãy tự do thử tạo cây thư
            mục cho lớp học của mình, kéo thả tệp tin, đổi tên và tìm tệp thật
            nhanh.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSandbox}
          className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-amber-400 text-slate-900 text-base font-extrabold hover:bg-amber-300 transition-colors cursor-pointer min-h-[52px] shrink-0"
        >
          <MonitorPlay size={20} />
          <span>Mở Phòng thực hành ảo</span>
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Giới thiệu cấu trúc mẫu nhiệm vụ dùng chung */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <LayoutTemplate
            size={22}
            className="text-blue-700 shrink-0 mt-0.5"
          />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Cấu trúc 7 phần chuẩn của một nhiệm vụ thực hành trong ứng dụng
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Tất cả các bài học đã xây dựng và các bài tiếp theo cùng dùng chung
              một mẫu giao diện thống nhất để học sinh lớp 5 dễ thao tác:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs font-bold text-slate-800">
          {[
            '1. Tên nhiệm vụ',
            '2. Mục tiêu',
            '3. Hướng dẫn',
            '4. Khu vực thao tác',
            '5. Kiểm tra kết quả',
            '6. Gợi ý Bít Bốp',
            '7. Nút Làm lại',
          ].map((label) => (
            <div
              key={label}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-center"
            >
              {label}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
