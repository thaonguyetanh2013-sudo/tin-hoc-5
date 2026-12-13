import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  FolderPlus,
  HelpCircle,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import { RobotMascot } from './RobotMascot';

interface HelpViewProps {
  onBackHome: () => void;
  onStartPractice: () => void;
  onGoToResults: () => void;
}

export const HelpView: React.FC<HelpViewProps> = ({
  onBackHome,
  onStartPractice,
  onGoToResults,
}) => {
  return (
    <div className="space-y-6">
      {/* Đầu trang Em cần giúp đỡ + Nút quay về trang chủ */}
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

          <button
            type="button"
            onClick={onStartPractice}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-extrabold hover:bg-blue-700 cursor-pointer min-h-[44px]"
          >
            <span>Thử thực hành Bài 4 ngay</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <RobotMascot mood="guide" size="lg" className="w-28 h-28 shrink-0" />
          <div className="space-y-2">
            <div className="text-xs sm:text-sm font-bold text-violet-700">
              Góc hỗ trợ học sinh lớp 5 · Robot Bít Bốp
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Em cần giúp đỡ? Bít Bốp hướng dẫn ngay!
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              Đừng lo nếu em quên cách bấm nút hay lỡ làm sai nhé. Dưới đây là
              hướng dẫn ngắn gọn giúp em tự tin hoàn thành bài học Tin học 5.
            </p>
          </div>
        </div>
      </div>

      {/* 4 hướng dẫn trọng tâm */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-blue-700 font-extrabold text-lg">
            <BookOpen size={22} />
            <h2>1. Cách học một bài theo 4 bước</h2>
          </div>
          <ol className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed list-decimal pl-5">
            <li>
              <strong>Bước 1 – Khám phá:</strong> Nhấp vào sơ đồ để hiểu ý nghĩa
              từng phần của bài học.
            </li>
            <li>
              <strong>Bước 2 – Luyện tập:</strong> Đọc 5 thao tác mẫu và thử tự
              do trong Phòng thực hành ảo.
            </li>
            <li>
              <strong>Bước 3 – Thực hành:</strong> Làm từng nhiệm vụ rồi bấm nút
              vàng <strong>Kiểm tra kết quả</strong>.
            </li>
            <li>
              <strong>Bước 4 – Tự đánh giá:</strong> Tự chấm kỹ năng của mình và
              trả lời câu hỏi củng cố.
            </li>
          </ol>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-amber-700 font-extrabold text-lg">
            <FolderPlus size={22} />
            <h2>2. Cách thao tác trên cây thư mục Bài 4</h2>
          </div>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed list-disc pl-5">
            <li>
              <strong>Tạo thư mục đúng chỗ:</strong> Luôn nhấp chọn thư mục mẹ
              ở cột bên trái trước rồi mới bấm <strong>+ Tạo thư mục</strong>.
            </li>
            <li>
              <strong>Di chuyển tệp tin:</strong> Kéo tệp từ khung giữa thả vào
              thư mục bên trái, hoặc bấm nút <strong>Di chuyển tới...</strong>.
            </li>
            <li>
              <strong>Tìm tệp nhanh:</strong> Gõ tên tệp vào ô tìm kiếm phía
              trên rồi bấm <strong>Mở vị trí</strong>.
            </li>
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-violet-700 font-extrabold text-lg">
            <Lightbulb size={22} />
            <h2>3. Cách dùng gợi ý 3 mức của Robot Bít Bốp</h2>
          </div>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed list-disc pl-5">
            <li>
              <strong>Mức 1 – Nhắc lại yêu cầu:</strong> Khi em quên nhiệm vụ
              đang cần làm gì.
            </li>
            <li>
              <strong>Mức 2 – Gợi ý thao tác:</strong> Bít Bốp nhắc tên nút cần
              bấm trên thanh công cụ.
            </li>
            <li>
              <strong>Mức 3 – Hướng dẫn từng bước:</strong> Xem từng bước cụ thể
              cho các phần em chưa làm xong.
            </li>
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-700 font-extrabold text-lg">
            <Download size={22} />
            <h2>4. Cách lưu và gửi kết quả cho cô giáo</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Mỗi lần em bấm <strong>Kiểm tra kết quả</strong>, máy tính sẽ lưu
            lại lượt làm bài ngay trên trình duyệt này. Để gửi bài cho cô giáo
            Đinh Thị Nguyệt:
          </p>
          <ol className="space-y-1.5 text-sm sm:text-base text-slate-700 list-decimal pl-5">
            <li>
              Mở mục <strong>Kết quả của em</strong>.
            </li>
            <li>
              Bấm nút <strong>Tải tệp JSON kết quả</strong> hoặc{' '}
              <strong>Tải tệp CSV kết quả</strong>.
            </li>
            <li>Gửi tệp vừa tải lên máy giáo viên theo hướng dẫn của cô.</li>
          </ol>
          <div className="pt-1">
            <button
              type="button"
              onClick={onGoToResults}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 cursor-pointer"
            >
              Mở trang Kết quả của em
            </button>
          </div>
        </section>
      </div>

      {/* Hỏi đáp nhanh cho học sinh lớp 5 */}
      <section className="bg-violet-50 border border-violet-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-violet-950 font-extrabold text-lg">
          <HelpCircle size={20} />
          <h2>Câu hỏi thường gặp khi thực hành</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white border border-violet-200 rounded-xl p-4 space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <RotateCcw size={15} className="text-blue-600" />
              <span>Em lỡ xóa nhầm hoặc kéo nhầm tệp thì làm sao?</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Em chỉ cần bấm nút <strong>Làm lại</strong> để cây thư mục trở về
              trạng thái ban đầu, không bị mất lịch sử những lần đã kiểm tra
              trước đó.
            </p>
          </div>

          <div className="bg-white border border-violet-200 rounded-xl p-4 space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span>Làm nhiều lần có bị mất kết quả lần đầu không?</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Không! Mỗi lần bấm <strong>Kiểm tra kết quả</strong> đều được lưu
              thành một dòng riêng để em và cô giáo thấy sự tiến bộ của em.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
