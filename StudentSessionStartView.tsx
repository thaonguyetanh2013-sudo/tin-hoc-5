import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  GraduationCap,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import { SCHOOL_CONTEXT } from '../data/curriculum16';
import { DataEnvironment } from '../types/curriculum';
import { RobotMascot } from './RobotMascot';

interface StudentSessionStartViewProps {
  recordingEnvironment?: DataEnvironment;
  onStartSessionByCode: (studentCode: string) => {
    ok: boolean;
    error?: string;
  };
  onOpenTeacherGate: () => void;
  sessionEndedNotice?: string | null;
  onDismissNotice?: () => void;
}

export const StudentSessionStartView: React.FC<StudentSessionStartViewProps> = ({
  recordingEnvironment = 'sample-test',
  onStartSessionByCode,
  onOpenTeacherGate,
  sessionEndedNotice,
  onDismissNotice,
}) => {
  const isPilotMode = recordingEnvironment === 'classroom-pilot';
  const [studentCode, setStudentCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = studentCode.trim();
    if (!trimmed) {
      setErrorMsg(
        isPilotMode
          ? 'Em hãy nhập mã học sinh do cô giáo cung cấp (ví dụ: HS-5/1-01).'
          : 'Em hãy nhập mã học sinh giả lập do cô giáo cung cấp (ví dụ định dạng: HS-5A1-01).'
      );
      return;
    }

    const res = onStartSessionByCode(trimmed);
    if (!res.ok) {
      setErrorMsg(
        res.error ||
          (isPilotMode
            ? 'Không tìm thấy mã học sinh này trên máy. Em hãy kiểm tra lại mã cô giáo đã giao.'
            : 'Không tìm thấy mã học sinh giả lập này trên máy. Em hãy kiểm tra lại mã cô giáo đã giao.')
      );
      return;
    }

    setErrorMsg(null);
    setStudentCode('');
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {sessionEndedNotice && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-4 flex items-center justify-between gap-3 text-sm text-emerald-950 font-semibold"
        >
          <span>{sessionEndedNotice}</span>
          {onDismissNotice && (
            <button
              type="button"
              onClick={onDismissNotice}
              className="px-3 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer shrink-0"
            >
              Đóng
            </button>
          )}
        </div>
      )}

      {/* Khối bắt đầu phiên học sinh bằng mã học sinh giả lập */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 lg:p-10 space-y-7">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <RobotMascot
            mood="happy"
            size="lg"
            className="w-28 h-28 shrink-0 mx-auto md:mx-0"
          />
          <div className="space-y-2 text-center md:text-left">
            <p className="text-xs sm:text-sm font-bold text-violet-700">
              {SCHOOL_CONTEXT.textbook} · {SCHOOL_CONTEXT.schoolName} · Năm học{' '}
              {SCHOOL_CONTEXT.schoolYear}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight text-balance">
              Bắt đầu phiên thực hành Tin học 5
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              Chào bạn nhỏ! Để giữ riêng tư trên máy tính dùng chung ở phòng
              Tin học, em hãy nhập đúng{' '}
              <strong>
                {isPilotMode ? 'Mã học sinh' : 'Mã học sinh giả lập'}
              </strong>{' '}
              của mình để bắt đầu học bài và thực hành cùng Robot Bít Bốp nhé.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-2">
            <label
              htmlFor="student-code-input"
              className="block text-sm sm:text-base font-extrabold text-slate-900"
            >
              {isPilotMode
                ? 'Nhập mã học sinh của em'
                : 'Nhập mã học sinh giả lập của em'}
            </label>
            <p className="text-xs sm:text-sm text-slate-600">
              {isPilotMode
                ? 'Nhập đúng mã học sinh ẩn danh do giáo viên phát (ví dụ: '
                : 'Định dạng mẫu do giáo viên cấp trên máy thử nghiệm (ví dụ: '}
              <code className="font-mono font-bold text-blue-800">
                {isPilotMode ? 'HS-5/1-01' : 'HS-5A1-01'}
              </code>
              ). Danh sách toàn trường được ẩn khỏi màn hình học sinh.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <KeyRound
                size={18}
                className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="student-code-input"
                type="text"
                autoComplete="off"
                value={studentCode}
                onChange={(e) => {
                  setStudentCode(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={isPilotMode ? "Nhập mã học sinh (ví dụ: HS-5/1-01)" : "Nhập mã học sinh (ví dụ: HS-5A1-01)"}
                className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-slate-300 bg-white text-base font-mono font-bold text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white text-base font-extrabold hover:bg-blue-700 transition-colors cursor-pointer min-h-[52px] shrink-0"
            >
              <span>Bắt đầu phiên thực hành</span>
              <ArrowRight size={19} />
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-sm font-semibold text-rose-900"
            >
              {errorMsg}
            </div>
          )}
        </form>

        {/* Minh bạch cơ chế mã học sinh & máy dùng chung */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <ShieldAlert size={20} className="text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950 leading-relaxed space-y-1">
            <p>
              <strong>
                {isPilotMode
                  ? 'Nguyên tắc sử dụng mã học sinh:'
                  : 'Nguyên tắc sử dụng mã học sinh giả lập:'}
              </strong>{' '}
              Mã học sinh chỉ dùng để gắn nhãn lượt làm bài trong phiên thực
              hành hiện tại — <strong>KHÔNG phải mật khẩu</strong> và{' '}
              <strong>
                KHÔNG cho phép mở xem hồ sơ hay kết quả cũ của người khác
              </strong>
              .
            </p>
            <p>
              <strong>
                {isPilotMode
                  ? 'Lưu ý lưu trữ cục bộ & bảo vệ thông tin cá nhân:'
                  : 'Lưu ý bản thử nghiệm:'}
              </strong>{' '}
              {isPilotMode
                ? 'Dữ liệu thực hành được lưu cục bộ trên trình duyệt này (chưa có máy chủ xác thực) và chỉ dùng mã ẩn danh. Khi học xong em nhớ bấm nút '
                : 'Hiện tại đang ở chế độ dữ liệu giả lập kiểm thử, lưu cục bộ trên trình duyệt này và khi học xong em nhớ bấm nút '}
              <strong>Kết thúc phiên</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Cổng tách riêng dành cho Giáo viên */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-center shrink-0">
            <GraduationCap size={22} className="text-violet-700" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-slate-900">
              Cổng tách riêng dành cho Giáo viên ({SCHOOL_CONTEXT.teacherName})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Quản lý 8 lớp, nhập/xuất danh sách học sinh Excel, theo dõi lịch
              sử thực hành, thống kê tiến bộ và sao lưu cục bộ.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenTeacherGate}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-violet-300 bg-violet-50 text-violet-900 text-sm font-bold hover:bg-violet-100 transition-colors shrink-0 cursor-pointer min-h-[44px]"
        >
          <AlertTriangle size={16} className="text-violet-700" />
          <span>Mở Khu vực Giáo viên</span>
        </button>
      </section>
    </div>
  );
};
