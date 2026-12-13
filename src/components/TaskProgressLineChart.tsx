import React, { useMemo, useState } from 'react';
import { getLessonAssessmentSpec } from '../data/lessonRegistry';
import { PracticeAttemptRecord } from '../types/curriculum';
import {
  computeRecordPercent,
  formatPercentagePointsDelta,
  getRecordCriteriaVersion,
  getRecordEndTimeMs,
  getRecordTurnErrors,
  getRecordTurnHints,
} from '../utils/progressTracking';
import { formatDateTimeVN } from '../utils/storage';

interface TaskProgressLineChartProps {
  records: PracticeAttemptRecord[];
  lessonId?: string;
  studentNameById?: Record<string, string>;
  title?: string;
  subtitle?: string;
  showStudentColumn?: boolean;
  controlledTaskId?: string;
}

export const TaskProgressLineChart: React.FC<TaskProgressLineChartProps> = ({
  records,
  lessonId,
  studentNameById = {},
  title = 'Biểu đồ đường tiến bộ theo từng nhiệm vụ',
  subtitle = 'Chỉ vẽ và so sánh các lượt thực hành của cùng một nhiệm vụ và cùng phiên bản tiêu chí.',
  showStudentColumn = false,
  controlledTaskId,
}) => {
  const [internalTaskId, setInternalTaskId] = useState<string>('task-1');
  const selectedTaskId =
    controlledTaskId && controlledTaskId !== 'all'
      ? controlledTaskId
      : internalTaskId;

  const resolvedLessonId = useMemo(() => {
    if (lessonId && lessonId !== 'all') return lessonId;
    const distinct = Array.from(new Set(records.map((r) => r.lessonId)));
    if (distinct.length === 1) return distinct[0];
    return 'bai-4';
  }, [lessonId, records]);

  const lessonTasks = useMemo(
    () => getLessonAssessmentSpec(resolvedLessonId).tasks,
    [resolvedLessonId]
  );

  const taskDef = useMemo(
    () =>
      lessonTasks.find((t) => t.id === selectedTaskId) || lessonTasks[0],
    [lessonTasks, selectedTaskId]
  );

  const countByTask = useMemo(() => {
    const map: Record<string, number> = {
      'task-1': 0,
      'task-2': 0,
      'task-3': 0,
    };
    records.forEach((r) => {
      if (map[r.taskId] !== undefined) {
        map[r.taskId] += 1;
      }
    });
    return map;
  }, [records]);

  const points = useMemo(() => {
    const filtered = records
      .filter((r) => r.taskId === selectedTaskId)
      .sort((a, b) => getRecordEndTimeMs(a) - getRecordEndTimeMs(b));

    const prevByStudent = new Map<string, PracticeAttemptRecord>();

    return filtered.map((rec, idx) => {
      const prevSameStudent = prevByStudent.get(rec.studentId) || null;
      const turnHints = getRecordTurnHints(rec, prevSameStudent);
      prevByStudent.set(rec.studentId, rec);

      return {
        record: rec,
        order: idx + 1,
        label: `Lượt ${idx + 1}`,
        percent: computeRecordPercent(rec),
        attempts: rec.attempts,
        turnErrors: getRecordTurnErrors(rec),
        turnHints,
        cumulativeHints: rec.hintsUsed,
        completed: rec.completionStatus === 'Hoàn thành',
        studentName: studentNameById[rec.studentId] || rec.studentId,
      };
    });
  }, [records, selectedTaskId, studentNameById]);

  const distinctStudentIds = useMemo(
    () => new Set(points.map((p) => p.record.studentId)),
    [points]
  );

  const distinctLessonIds = useMemo(
    () => new Set(points.map((p) => p.record.lessonId)),
    [points]
  );

  const distinctCriteriaVersions = useMemo(
    () => new Set(points.map((p) => getRecordCriteriaVersion(p.record))),
    [points]
  );

  const sameTaskDeltaPoints = useMemo(() => {
    if (points.length < 2) return null;
    if (distinctStudentIds.size > 1) return null;
    if (distinctLessonIds.size > 1) return null;
    if (distinctCriteriaVersions.size > 1) return null;
    return points[points.length - 1].percent - points[0].percent;
  }, [
    points,
    distinctStudentIds.size,
    distinctLessonIds.size,
    distinctCriteriaVersions.size,
  ]);

  const totalTurnErrors = useMemo(
    () => points.reduce((sum, p) => sum + p.turnErrors, 0),
    [points]
  );
  const totalTurnHints = useMemo(
    () => points.reduce((sum, p) => sum + p.turnHints, 0),
    [points]
  );

  // Tọa độ SVG cho biểu đồ đường
  const chartWidth = Math.max(520, points.length * 92 + 90);
  const chartHeight = 220;
  const padLeft = 48;
  const padRight = 32;
  const padTop = 24;
  const padBottom = 42;
  const plotWidth = chartWidth - padLeft - padRight;
  const plotHeight = chartHeight - padTop - padBottom;

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? padLeft + plotWidth / 2
        : padLeft + (idx / (points.length - 1)) * plotWidth;
    const y = padTop + ((100 - pt.percent) / 100) * plotHeight;
    return { ...pt, x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            {title}
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">{subtitle}</p>
        </div>

        {/* Bộ chọn nhiệm vụ cần xem */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Chọn nhiệm vụ để xem biểu đồ"
        >
          {lessonTasks.map((t) => {
            const active = t.id === selectedTaskId;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setInternalTaskId(t.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {t.id.replace('task-', 'Nhiệm vụ ')} ({countByTask[t.id] || 0}{' '}
                lượt)
              </button>
            );
          })}
        </div>
      </div>

      {/* Tóm tắt trạng thái so sánh cùng nhiệm vụ */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          <span className="font-bold text-slate-900">{taskDef.title}</span>{' '}
          <span className="text-violet-700 font-semibold">
            ({taskDef.difficultyLabel})
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4 tabular-nums">
          <span>
            Số lượt: <strong>{points.length}</strong>
          </span>
          <span>
            Tổng lỗi phát sinh (không trùng):{' '}
            <strong className="text-rose-700">{totalTurnErrors}</strong>
          </span>
          <span>
            Gợi ý đã mở thêm:{' '}
            <strong className="text-violet-700">{totalTurnHints}</strong>
          </span>
          <span>
            Tiến bộ cùng nhiệm vụ:{' '}
            <strong
              className={
                sameTaskDeltaPoints !== null && sameTaskDeltaPoints > 0
                  ? 'text-emerald-700'
                  : 'text-slate-800'
              }
            >
              {points.length === 0
                ? 'Chưa thực hiện'
                : points.length === 1
                ? 'Chưa đủ dữ liệu so sánh'
                : distinctStudentIds.size > 1
                ? 'Đang xem nhiều học sinh (chọn 1 HS để xem chênh lệch cá nhân)'
                : distinctLessonIds.size > 1
                ? 'Đang gộp nhiều bài học (chọn riêng 1 bài để xem tiến bộ)'
                : distinctCriteriaVersions.size > 1
                ? 'Khác phiên bản tiêu chí (không so sánh chéo)'
                : formatPercentagePointsDelta(sameTaskDeltaPoints)}
            </strong>
          </span>
        </div>
      </div>

      {points.length === 0 ? (
        <div className="border border-dashed border-slate-200 rounded-xl py-8 px-4 text-center text-sm text-slate-500">
          <strong>Chưa thực hiện</strong> — Chưa có lượt kiểm tra thực tế nào cho{' '}
          <strong>{taskDef.title}</strong>. Hệ thống không tự tạo dữ liệu biểu đồ giả.
        </div>
      ) : (
        <>
          {/* Biểu đồ đường SVG */}
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full min-w-[460px] h-56 select-none"
              role="img"
              aria-label={`Biểu đồ đường tỷ lệ hoàn thành qua từng lượt của ${taskDef.title}`}
            >
              {/* Đường lưới ngang 0%, 25%, 50%, 75%, 100% */}
              {[0, 25, 50, 75, 100].map((val) => {
                const y = padTop + ((100 - val) / 100) * plotHeight;
                return (
                  <g key={val}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={chartWidth - padRight}
                      y2={y}
                      stroke="#cbd5e1"
                      strokeDasharray={val === 0 ? undefined : '4 4'}
                      strokeWidth={1}
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#64748b"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {/* Đường nối các lượt (khi >= 2 điểm) */}
              {coords.length >= 2 && (
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePoints}
                />
              )}

              {/* Các điểm dữ liệu từng lượt */}
              {coords.map((pt) => (
                <g key={pt.record.recordId}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={6}
                    fill={pt.completed ? '#059669' : '#2563eb'}
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                  <text
                    x={pt.x}
                    y={Math.max(14, pt.y - 11)}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#0f172a"
                  >
                    {pt.percent}%
                  </text>
                  <text
                    x={pt.x}
                    y={chartHeight - 18}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#334155"
                  >
                    {pt.label}
                  </text>
                  <text
                    x={pt.x}
                    y={chartHeight - 4}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748b"
                  >
                    Lỗi:{pt.turnErrors} · GY:{pt.turnHints}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {points.length === 1 && (
            <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2">
              <strong>Chưa đủ dữ liệu so sánh:</strong> Nhiệm vụ này mới có 1 lượt kiểm tra. Cần thêm ít nhất 1 lượt nữa ở cùng nhiệm vụ để so sánh mức thay đổi (điểm phần trăm).
            </div>
          )}

          {/* Bảng số liệu từng lượt (tách riêng phát sinh ở lượt với tích lũy) */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                  <th className="py-2.5 px-3">Lượt</th>
                  {showStudentColumn && <th className="py-2.5 px-3">Học sinh</th>}
                  <th className="py-2.5 px-3">Tiêu chí</th>
                  <th className="py-2.5 px-3">Thời điểm</th>
                  <th className="py-2.5 px-3 text-right">Tỷ lệ hoàn thành</th>
                  <th className="py-2.5 px-3 text-right">Số lần thử (tích lũy)</th>
                  <th className="py-2.5 px-3 text-right">Lỗi ở lượt này</th>
                  <th className="py-2.5 px-3 text-right">Gợi ý ở lượt này (tích lũy)</th>
                  <th className="py-2.5 px-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {points.map((pt) => (
                  <tr key={pt.record.recordId} className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-bold text-slate-800">
                      {pt.label}
                    </td>
                    {showStudentColumn && (
                      <td className="py-2 px-3 font-medium text-slate-700">
                        {pt.studentName} ({pt.record.studentId})
                      </td>
                    )}
                    <td className="py-2 px-3 font-mono text-[11px] text-slate-500">
                      {getRecordCriteriaVersion(pt.record)}
                    </td>
                    <td className="py-2 px-3 font-mono text-slate-600">
                      {formatDateTimeVN(
                        pt.record.endedAt || pt.record.recordedAt
                      )}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-blue-700 tabular-nums">
                      {pt.percent}% ({pt.record.result})
                    </td>
                    <td className="py-2 px-3 text-right font-semibold tabular-nums">
                      {pt.attempts}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-rose-700 tabular-nums">
                      {pt.turnErrors}
                    </td>
                    <td className="py-2 px-3 text-right font-semibold text-violet-700 tabular-nums">
                      {pt.turnHints}{' '}
                      <span className="font-normal text-slate-500">
                        (tổng {pt.cumulativeHints})
                      </span>
                    </td>
                    <td className="py-2 px-3 font-bold">
                      {pt.completed ? (
                        <span className="text-emerald-700">Hoàn thành</span>
                      ) : (
                        <span className="text-amber-700">Chưa hoàn thành</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
