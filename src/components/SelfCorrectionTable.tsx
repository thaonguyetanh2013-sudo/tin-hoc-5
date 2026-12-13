import React from 'react';
import { AlertCircle, CheckCircle2, Info, Wrench } from 'lucide-react';
import {
  SelfCorrectionRecord,
  SelfCorrectionSummary,
  formatPercentagePointsDelta,
} from '../utils/progressTracking';
import { formatDateTimeVN } from '../utils/storage';

interface SelfCorrectionTableProps {
  entries: SelfCorrectionRecord[];
  summary: SelfCorrectionSummary;
  showStudentColumn?: boolean;
  title?: string;
  subtitle?: string;
}

export const SelfCorrectionTable: React.FC<SelfCorrectionTableProps> = ({
  entries,
  summary,
  showStudentColumn = false,
  title = 'Bảng theo dõi khả năng tự sửa lỗi',
  subtitle = 'Ghi nhận các nhiệm vụ Chưa hoàn thành ở lần kiểm tra trước và kết quả sau khi học sinh thực hiện lại trên cùng tiêu chí.',
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Wrench size={18} className="text-blue-600 shrink-0" />
            <span>
              {title} ({summary.totalRetriesAfterUnfinished} lượt làm lại)
            </span>
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold">
            Đã hoàn thành khi sửa: {summary.completedAfterRetryCount}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-violet-50 border border-violet-200 text-violet-900 font-bold">
            Có dùng gợi ý:{' '}
            {summary.withTurnHintCount + summary.priorHintOnlyCount}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 font-bold">
            Không bấm nút gợi ý: {summary.noSoftwareHintCount}
          </span>
        </div>
      </div>

      {/* Ghi chú minh bạch: không tự suy diễn thực hành độc lập */}
      <div className="px-5 py-3 bg-blue-50/70 border-b border-blue-100 flex items-start gap-2.5 text-xs text-blue-950 leading-relaxed">
        <Info size={16} className="text-blue-700 shrink-0 mt-0.5" />
        <span>
          <strong>Nguyên tắc đánh giá khách quan:</strong> Hệ thống phân biệt
          rõ trường hợp <strong>có bấm nút gợi ý</strong> và{' '}
          <strong>không bấm nút gợi ý trên phần mềm</strong>; không tự suy diễn
          học sinh thực hành độc lập chỉ vì không bấm nút gợi ý (trong lớp học
          sinh vẫn có thể được giáo viên hướng dẫn trực tiếp).
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-500">
          Chưa có cặp lượt nào mà nhiệm vụ <strong>Chưa hoàn thành</strong> ở
          lần kiểm tra trước được thực hiện lại ở lượt sau trong phạm vi đang
          xem.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                {showStudentColumn && (
                  <th className="py-2.5 px-4">Học sinh / Mã HS</th>
                )}
                <th className="py-2.5 px-4">Bài / Nhiệm vụ</th>
                <th className="py-2.5 px-4">Lần kiểm tra trước (Chưa đạt)</th>
                <th className="py-2.5 px-4">Kết quả sau khi làm lại</th>
                <th className="py-2.5 px-4 text-right">Thay đổi</th>
                <th className="py-2.5 px-4">Sử dụng gợi ý trên phần mềm</th>
                <th className="py-2.5 px-4">Kết luận lượt sửa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {entries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50">
                  {showStudentColumn && (
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">
                        {entry.studentName}
                      </div>
                      <div className="font-mono text-xs text-slate-500">
                        {entry.studentId} · {entry.classId}
                      </div>
                    </td>
                  )}
                  <td className="py-3 px-4 text-xs">
                    <div className="font-bold text-slate-900">
                      {entry.taskTitle}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500">
                      {entry.lessonId} / {entry.taskId} · Tiêu chí:{' '}
                      {entry.criteriaVersion}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <div className="font-semibold text-amber-800 tabular-nums">
                      {entry.prevPercent}% ({entry.prevResult})
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {formatDateTimeVN(entry.prevEndedAt)} · Lỗi:{' '}
                      {entry.prevErrors}
                    </div>
                    {entry.prevErrorNote && (
                      <div className="text-[11px] text-slate-600 mt-0.5 max-w-[220px] truncate">
                        {entry.prevErrorNote}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <div
                      className={`font-bold tabular-nums ${
                        entry.retryCompletionStatus === 'Hoàn thành'
                          ? 'text-emerald-700'
                          : 'text-blue-700'
                      }`}
                    >
                      {entry.retryPercent}% ({entry.retryResult})
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {formatDateTimeVN(entry.retryEndedAt)} · Lỗi:{' '}
                      {entry.retryErrors}
                    </div>
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-extrabold tabular-nums whitespace-nowrap ${
                      entry.deltaPercentagePoints > 0
                        ? 'text-emerald-700'
                        : entry.deltaPercentagePoints < 0
                        ? 'text-rose-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {formatPercentagePointsDelta(entry.deltaPercentagePoints)}
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-lg font-semibold ${
                        entry.hintCategory === 'with-turn-hint'
                          ? 'bg-violet-50 text-violet-800 border border-violet-200'
                          : entry.hintCategory === 'prior-hint-only'
                          ? 'bg-amber-50 text-amber-900 border border-amber-200'
                          : 'bg-slate-100 text-slate-800 border border-slate-200'
                      }`}
                    >
                      {entry.hintCategoryLabel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs font-bold whitespace-nowrap">
                    {entry.outcomeStatus === 'fixed-completed' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 size={14} />
                        <span>{entry.outcomeLabel}</span>
                      </span>
                    ) : entry.outcomeStatus === 'partial-improved' ? (
                      <span className="inline-flex items-center gap-1 text-blue-700">
                        <Wrench size={14} />
                        <span>{entry.outcomeLabel}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-700">
                        <AlertCircle size={14} />
                        <span>{entry.outcomeLabel}</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
