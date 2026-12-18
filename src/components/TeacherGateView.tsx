import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  ShieldAlert,
} from 'lucide-react';
import { SCHOOL_CONTEXT } from '../data/curriculum16';
import { DataEnvironment } from '../types/curriculum';

interface TeacherGateViewProps {
  recordingEnvironment?: DataEnvironment;
  onEnterTeacherPortal: () => void;
  onBackToStudentStart: () => void;
}

export const TeacherGateView: React.FC<TeacherGateViewProps> = ({
  recordingEnvironment = 'sample-test',
  onEnterTeacherPortal,
  onBackToStudentStart,
}) => {
  const isPilotMode = recordingEnvironment === 'classroom-pilot';
  const [acknowledgedNotice, setAcknowledgedNotice] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToStudentStart}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[44px]"
          >
            <ArrowLeft size={16} />
            <span>Quay lại Màn hình Học sinh</span>
          </button>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-violet-50 border border-violet-200 flex items-center justify-center shrink-0">
            <GraduationCap size={28} className="text-violet-700" />
          </div>
          <div>
            <div className="text-xs font-bold text-violet-700">
              {SCHOOL_CONTEXT.teacherName} · {SCHOOL_CONTEXT.schoolName} · Năm
              học {SCHOOL_CONTEXT.schoolYear}
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
              {isPilotMode
                ? 'Khu vực Giáo viên (Lưu trữ cục bộ)'
                : 'Khu vực Giáo viên (Phiên bản kiểm thử cục bộ)'}
            </h1>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Đây là cổng tách riêng khỏi giao diện Học sinh để quản lý 8 lớp,{' '}
              {isPilotMode ? 'danh sách học sinh' : 'danh sách học sinh mẫu'},
              theo dõi kết quả và xuất/sao lưu dữ liệu.
            </p>
          </div>
        </div>

        {/* Khai báo trung thực về giới hạn bảo mật ở phiên bản localStorage */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <div className="flex items-center gap-2 font-extrabold text-amber-900">
            <ShieldAlert size={18} className="text-amber-700 shrink-0" />
            <span>Thông báo rõ về lưu trữ cục bộ & giới hạn bảo mật</span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Ứng dụng lưu dữ liệu cục bộ trên trình duyệt (
              <code>localStorage</code>),{' '}
              <strong>
                chưa có máy chủ xác thực tài khoản và chưa có mã hóa bảo vệ dữ
                liệu
              </strong>
              .
            </li>
            <li>
              Việc tách giao diện Giáo viên khỏi giao diện Học sinh chỉ giúp hạn
              chế học sinh bấm nhầm trên máy phòng Tin học —{' '}
              <strong>
                không phải cơ chế bảo mật an toàn trước thao tác mở công cụ
                trình duyệt
              </strong>
              .
            </li>
            <li>
              {isPilotMode ? (
                <>
                  <strong>Bảo vệ thông tin cá nhân:</strong> Chỉ lưu danh sách
                  trên máy quản lý của giáo viên, dùng{' '}
                  <strong>mã học sinh ẩn danh</strong> trên máy học sinh dùng
                  chung và tuyệt đối không đưa danh sách học sinh thật vào mã
                  nguồn hoặc chia sẻ lên mạng.
                </>
              ) : (
                <>
                  Trong chế độ kiểm thử này, chỉ sử dụng{' '}
                  <strong>dữ liệu giả lập</strong>, tuyệt đối chưa nhập thông
                  tin học sinh thật.
                </>
              )}
            </li>
          </ul>
        </div>

        <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer">
          <input
            type="checkbox"
            checked={acknowledgedNotice}
            onChange={(e) => setAcknowledgedNotice(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
          />
          <span className="text-sm font-semibold text-slate-800 leading-relaxed">
            {isPilotMode ? (
              <>
                Tôi là giáo viên và xác nhận hiểu rõ ứng dụng lưu cục bộ trên{' '}
                <code>localStorage</code>, chưa có xác thực bảo mật máy chủ và
                cần tuân thủ quy tắc bảo vệ thông tin cá nhân học sinh.
              </>
            ) : (
              <>
                Tôi là giáo viên (hoặc người kiểm thử) và xác nhận hiểu rõ đây
                là phiên bản lưu cục bộ <code>localStorage</code>, chưa có xác
                thực bảo mật và đang ở chế độ dữ liệu kiểm thử.
              </>
            )}
          </span>
        </label>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onBackToStudentStart}
            className="px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={!acknowledgedNotice}
            onClick={onEnterTeacherPortal}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 text-white text-sm font-extrabold hover:bg-violet-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[46px]"
          >
            <AlertTriangle size={16} />
            <span>Vào Khu vực Giáo viên</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
