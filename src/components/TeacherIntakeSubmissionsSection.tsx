import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  FileWarning,
  FolderInput,
  ShieldCheck,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { CURRICULUM_ITEMS } from '../data/curriculum16';
import {
  DataEnvironment,
  PracticeAttemptRecord,
  SimulatedClass,
  SimulatedStudent,
} from '../types/curriculum';
import {
  DataEnvironmentFilter,
  computeSubmissionTracking,
} from '../utils/progressTracking';
import { formatDateTimeVN } from '../utils/storage';
import {
  MultiFileImportPreview,
  parseMultipleStudentResultsFiles,
} from '../utils/studentResultTransfer';

interface TeacherIntakeSubmissionsSectionProps {
  simulatedClasses: SimulatedClass[];
  simulatedStudents: SimulatedStudent[];
  practiceRecords: PracticeAttemptRecord[];
  dataEnvFilter: DataEnvironmentFilter;
  onChangeDataEnvFilter: (next: DataEnvironmentFilter) => void;
  onImportStudentResults: (
    preview: {
      validNewRecords: PracticeAttemptRecord[];
      missingClasses: SimulatedClass[];
      missingStudents: SimulatedStudent[];
    },
    addMissingProfiles: boolean
  ) => void;
}

export const TeacherIntakeSubmissionsSection: React.FC<
  TeacherIntakeSubmissionsSectionProps
> = ({
  simulatedClasses,
  simulatedStudents,
  practiceRecords,
  dataEnvFilter,
  onChangeDataEnvFilter,
  onImportStudentResults,
}) => {
  const resultImportInputRef = useRef<HTMLInputElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [multiImportPreview, setMultiImportPreview] =
    useState<MultiFileImportPreview | null>(null);
  const [importBatchEnvMode, setImportBatchEnvMode] = useState<
    'auto' | DataEnvironment
  >('auto');
  const [addMissingProfilesOnImport, setAddMissingProfilesOnImport] =
    useState(true);
  const [resultImportNotice, setResultImportNotice] = useState<string | null>(
    null
  );
  const [dropFilterWarning, setDropFilterWarning] = useState<string | null>(
    null
  );

  // Bộ lọc Bảng theo dõi nộp bài
  const [submissionClassFilter, setSubmissionClassFilter] =
    useState<string>('all');
  const [submissionLessonFilter, setSubmissionLessonFilter] =
    useState<string>('bai-4');
  const [submissionDateFilter, setSubmissionDateFilter] = useState<string>('');
  const [submissionStatusTab, setSubmissionStatusTab] = useState<
    'all' | 'need-support' | 'no-submission' | 'completed'
  >('all');

  async function processIncomingFiles(rawFiles: File[]) {
    if (rawFiles.length === 0) return;

    const accepted = rawFiles.filter((f) => {
      const lower = f.name.toLowerCase();
      return lower.endsWith('.json') || lower.endsWith('.csv');
    });
    const skippedCount = rawFiles.length - accepted.length;

    if (accepted.length === 0) {
      setDropFilterWarning(
        'Không có tệp JSON hoặc CSV hợp lệ trong các tệp vừa chọn/kéo thả.'
      );
      return;
    }

    setDropFilterWarning(
      skippedCount > 0
        ? `Đã bỏ qua ${skippedCount} tệp không phải định dạng .json hoặc .csv.`
        : null
    );

    const loadedFiles = await Promise.all(
      accepted.map(async (f) => ({
        fileName: f.name,
        fileText: await f.text(),
      }))
    );

    const preview = parseMultipleStudentResultsFiles(
      loadedFiles,
      practiceRecords,
      simulatedStudents,
      simulatedClasses,
      importBatchEnvMode === 'auto' ? undefined : importBatchEnvMode
    );
    setMultiImportPreview(preview);
    setResultImportNotice(null);
  }

  const submissionTracking = useMemo(
    () =>
      computeSubmissionTracking(
        simulatedStudents,
        simulatedClasses,
        practiceRecords,
        {
          classId: submissionClassFilter,
          lessonId: submissionLessonFilter,
          practiceDate: submissionDateFilter,
          dataEnvironment: dataEnvFilter,
        }
      ),
    [
      simulatedStudents,
      simulatedClasses,
      practiceRecords,
      submissionClassFilter,
      submissionLessonFilter,
      submissionDateFilter,
      dataEnvFilter,
    ]
  );

  const displayedSubmissionRows = useMemo(() => {
    if (submissionStatusTab === 'all') return submissionTracking.rows;
    if (submissionStatusTab === 'need-support') {
      return submissionTracking.studentsNeedingSupport;
    }
    if (submissionStatusTab === 'no-submission') {
      return submissionTracking.studentsWithoutResults;
    }
    return submissionTracking.rows.filter(
      (r) => r.submissionStatus === 'submitted-completed'
    );
  }, [submissionTracking, submissionStatusTab]);

  const todayIso = useMemo(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  return (
    <div className="space-y-6">
      {/* PHẦN A: THU NHẬN KẾT QUẢ HÀNG LOẠT (CHỌN NHIỀU FILE + KÉO THẢ) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FolderInput size={20} className="text-blue-600" />
              <span>Thu nhận kết quả hàng loạt từ nhiều máy học sinh</span>
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Chọn hoặc kéo thả cùng lúc nhiều tệp <code>.json</code> /{' '}
              <code>.csv</code> do học sinh nộp. Hệ thống kiểm tra mã học sinh,
              mã lớp, mã bài học, mã nhiệm vụ, chống trùng theo{' '}
              <code>recordId</code>, giữ nguyên lịch sử cũ và tách riêng dữ liệu
              kiểm thử với áp dụng thực tế.
            </p>
          </div>

          <div className="shrink-0">
            <select
              aria-label="Phân loại nguồn dữ liệu khi thu nhận"
              value={importBatchEnvMode}
              onChange={(e) =>
                setImportBatchEnvMode(
                  e.target.value as 'auto' | DataEnvironment
                )
              }
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800"
            >
              <option value="auto">
                Phân loại dữ liệu: Giữ theo từng file
              </option>
              <option value="sample-test">
                Gắn nhãn tất cả: Dữ liệu kiểm thử
              </option>
              <option value="classroom-pilot">
                Gắn nhãn tất cả: Dữ liệu áp dụng thực tế
              </option>
            </select>
          </div>
        </div>

        {/* Khu vực kéo thả nhiều tệp JSON / CSV */}
        <div
          onDragEnter={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDraggingOver(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!isDraggingOver) setIsDraggingOver(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (e.currentTarget.contains(e.relatedTarget as Node)) return;
            setIsDraggingOver(false);
          }}
          onDrop={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDraggingOver(false);
            const dropped = Array.from(e.dataTransfer.files || []);
            await processIncomingFiles(dropped);
          }}
          className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-colors space-y-3 ${
            isDraggingOver
              ? 'border-blue-600 bg-blue-50/80'
              : 'border-slate-300 bg-slate-50/70 hover:border-blue-400'
          }`}
        >
          <input
            ref={resultImportInputRef}
            type="file"
            multiple
            accept=".json,.csv,application/json,text/csv"
            className="hidden"
            onChange={async (e) => {
              const fileList = Array.from(e.target.files || []);
              await processIncomingFiles(fileList);
              e.target.value = '';
            }}
          />

          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 mx-auto flex items-center justify-center">
            <Upload size={24} />
          </div>

          <div className="space-y-1">
            <div className="text-sm sm:text-base font-extrabold text-slate-900">
              {isDraggingOver
                ? 'Thả các tệp kết quả vào đây để kiểm tra...'
                : 'Kéo thả nhiều tệp JSON hoặc CSV vào khu vực này'}
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Hoặc bấm nút bên dưới để chọn đồng thời nhiều tệp từ USB / thư mục
              nộp bài của các máy tính thực hành.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => resultImportInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer"
            >
              <Upload size={16} />
              <span>Chọn nhiều tệp JSON / CSV</span>
            </button>
          </div>

          <p className="text-[11px] text-slate-500">
            Lưu trữ cục bộ (localStorage) — chưa có đồng bộ tự động giữa các
            máy. Trên máy học sinh dùng chung chỉ sử dụng mã ẩn danh; danh sách
            đối chiếu họ tên thật được giáo viên quản lý riêng.
          </p>
        </div>

        {dropFilterWarning && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-amber-900 font-semibold flex items-center justify-between gap-2">
            <span>{dropFilterWarning}</span>
            <button
              type="button"
              onClick={() => setDropFilterWarning(null)}
              className="p-1 text-amber-700 cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {/* Xem trước kết quả kiểm tra hàng loạt trước khi xác nhận nhập */}
        {multiImportPreview && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-600" />
                <span>
                  Xem trước thu nhận hàng loạt (
                  {multiImportPreview.totalFilesSelected} tệp đã chọn)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMultiImportPreview(null)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Đóng xem trước
              </button>
            </div>

            {/* 4 thẻ chỉ số bắt buộc: Số tệp đã chọn, Hợp lệ, Trùng, Lỗi */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                <div className="text-slate-600 font-semibold">
                  Số tệp đã chọn
                </div>
                <div className="text-xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                  {multiImportPreview.totalFilesSelected} tệp
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                  Hợp lệ: {multiImportPreview.successfulFilesCount} · File lỗi:{' '}
                  {multiImportPreview.failedFilesCount}
                </div>
              </div>

              <div className="bg-white border border-emerald-200 rounded-xl p-3.5">
                <div className="text-emerald-700 font-semibold">
                  Số bản ghi hợp lệ (mới)
                </div>
                <div className="text-xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
                  {multiImportPreview.validNewRecords.length} bản ghi
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 tabular-nums">
                  Thực tế: {multiImportPreview.classroomPilotNewCount} · Kiểm
                  thử: {multiImportPreview.sampleTestNewCount}
                </div>
              </div>

              <div className="bg-white border border-amber-200 rounded-xl p-3.5">
                <div className="text-amber-800 font-semibold">
                  Số bản ghi trùng (bỏ qua)
                </div>
                <div className="text-xl font-extrabold text-amber-800 tabular-nums mt-0.5">
                  {multiImportPreview.duplicateRecords.length} bản ghi
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Chống trùng theo mã recordId & lượt
                </div>
              </div>

              <div className="bg-white border border-rose-200 rounded-xl p-3.5">
                <div className="text-rose-700 font-semibold">
                  Số bản ghi lỗi
                </div>
                <div className="text-xl font-extrabold text-rose-700 tabular-nums mt-0.5">
                  {multiImportPreview.invalidRows.length} lỗi
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Sai cấu trúc / thiếu trường bắt buộc
                </div>
              </div>
            </div>

            {/* Tự phân loại theo Lớp / Học sinh / Bài học */}
            {multiImportPreview.validNewRecords.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
                  <div className="font-bold text-slate-800">
                    Theo Lớp ({multiImportPreview.byClass.length})
                  </div>
                  <ul className="space-y-1 text-slate-700">
                    {multiImportPreview.byClass.map((c) => (
                      <li key={c.classId} className="flex justify-between">
                        <span className="font-semibold">Lớp {c.classId}</span>
                        <span className="tabular-nums">
                          {c.studentCount} HS · {c.recordCount} lượt
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
                  <div className="font-bold text-slate-800">
                    Theo Mã học sinh ({multiImportPreview.byStudent.length})
                  </div>
                  <ul className="space-y-1 text-slate-700 max-h-28 overflow-y-auto">
                    {multiImportPreview.byStudent.map((s) => (
                      <li
                        key={`${s.classId}-${s.studentId}`}
                        className="flex justify-between gap-2"
                      >
                        <span className="font-mono truncate">
                          {s.studentId} ({s.classId})
                        </span>
                        <span className="tabular-nums shrink-0 font-semibold">
                          {s.recordCount} lượt
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
                  <div className="font-bold text-slate-800">
                    Theo Bài học ({multiImportPreview.byLesson.length})
                  </div>
                  <ul className="space-y-1 text-slate-700">
                    {multiImportPreview.byLesson.map((l) => (
                      <li key={l.lessonId} className="flex justify-between">
                        <span className="font-mono font-semibold">
                          {l.lessonId}
                        </span>
                        <span className="tabular-nums">
                          {l.recordCount} lượt
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Chi tiết từng tệp đã kiểm tra */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-700">
                Chi tiết từng tệp ({multiImportPreview.fileSummaries.length}{' '}
                tệp)
              </div>
              <div className="divide-y divide-slate-200 max-h-48 overflow-y-auto text-xs">
                {multiImportPreview.fileSummaries.map((fs, i) => (
                  <div
                    key={`${fs.fileName}-${i}`}
                    className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-slate-900">
                        {fs.fileName}
                      </span>
                      {fs.status === 'ok' ? (
                        <div className="text-[11px] text-slate-600">
                          Lớp: {fs.classIds.join(', ') || '—'} · Mã HS:{' '}
                          {fs.studentIds.join(', ') || '—'} · Bài:{' '}
                          {fs.lessonIds.join(', ') || '—'}
                        </div>
                      ) : (
                        <div className="text-[11px] text-rose-700">
                          {fs.errorMessage}
                        </div>
                      )}
                    </div>
                    <div className="shrink-0 font-bold tabular-nums">
                      {fs.status === 'ok' ? (
                        <span className="text-emerald-700">
                          +{fs.newCount} hợp lệ (trùng: {fs.duplicateCount}, lỗi:{' '}
                          {fs.invalidCount})
                        </span>
                      ) : (
                        <span className="text-rose-700">Tệp lỗi</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Danh sách lỗi cấu trúc / dòng không hợp lệ */}
            {multiImportPreview.invalidRows.length > 0 && (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 space-y-2 text-xs">
                <div className="font-bold text-rose-900 flex items-center gap-1.5">
                  <FileWarning size={15} className="text-rose-700" />
                  <span>
                    Chi tiết {multiImportPreview.invalidRows.length} bản ghi /
                    tệp lỗi cấu trúc (không được nhập):
                  </span>
                </div>
                <ul className="space-y-1 max-h-32 overflow-y-auto text-rose-900">
                  {multiImportPreview.invalidRows.map((inv, idx) => (
                    <li key={idx}>
                      • Dòng {inv.rowIndex}: {inv.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Danh sách bản ghi trùng bị bỏ qua */}
            {multiImportPreview.duplicateRecords.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="font-bold text-amber-900">
                  Bản ghi trùng sẽ tự động bỏ qua (
                  {multiImportPreview.duplicateRecords.length}):
                </div>
                <ul className="space-y-1 max-h-28 overflow-y-auto text-amber-900">
                  {multiImportPreview.duplicateRecords
                    .slice(0, 20)
                    .map((dup, idx) => (
                      <li key={idx}>
                        • {dup.record.recordId} ({dup.record.studentId} ·{' '}
                        {dup.record.taskId}): {dup.reason}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            {(multiImportPreview.missingClasses.length > 0 ||
              multiImportPreview.missingStudents.length > 0) && (
              <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addMissingProfilesOnImport}
                  onChange={(e) =>
                    setAddMissingProfilesOnImport(e.target.checked)
                  }
                  className="w-4 h-4 rounded border-slate-300 text-blue-600"
                />
                <span>
                  Tự bổ sung {multiImportPreview.missingClasses.length} lớp mới
                  và {multiImportPreview.missingStudents.length} mã học sinh
                  chưa có trong danh sách trên máy này
                </span>
              </label>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                disabled={multiImportPreview.validNewRecords.length === 0}
                onClick={() => {
                  onImportStudentResults(
                    multiImportPreview,
                    addMissingProfilesOnImport
                  );
                  setResultImportNotice(
                    `Đã thu nhận thêm ${multiImportPreview.validNewRecords.length} bản ghi hợp lệ từ ${multiImportPreview.successfulFilesCount}/${multiImportPreview.totalFilesSelected} tệp (giữ nguyên dữ liệu cũ, bỏ qua ${multiImportPreview.duplicateRecords.length} bản ghi trùng và ${multiImportPreview.invalidRows.length} lỗi).`
                  );
                  setMultiImportPreview(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Xác nhận nhập {multiImportPreview.validNewRecords.length} bản
                ghi hợp lệ
              </button>
              <button
                type="button"
                onClick={() => setMultiImportPreview(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
            </div>
          </div>
        )}

        {resultImportNotice && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <span>{resultImportNotice}</span>
            </span>
            <button
              type="button"
              onClick={() => setResultImportNotice(null)}
              className="p-1 text-emerald-700 cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        )}
      </section>

      {/* PHẦN B: BẢNG THEO DÕI NỘP BÀI */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users size={20} className="text-violet-700" />
              <span>Bảng theo dõi nộp bài & học sinh cần hỗ trợ thêm</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Lọc theo lớp, bài học, ngày thực hành và nguồn dữ liệu.{' '}
              <strong>
                Không đánh đồng học sinh chưa nộp kết quả với chưa hoàn thành
                nhiệm vụ.
              </strong>
            </p>
          </div>
        </div>

        {/* Bộ lọc Lớp, Bài học, Ngày thực hành, Nguồn dữ liệu */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Lọc theo lớp
            </label>
            <select
              aria-label="Lọc lớp theo dõi nộp bài"
              value={submissionClassFilter}
              onChange={(e) => setSubmissionClassFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
            >
              <option value="all">
                Tất cả {simulatedClasses.length} lớp ({simulatedStudents.length}{' '}
                HS)
              </option>
              {simulatedClasses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Lọc theo bài học
            </label>
            <select
              aria-label="Lọc bài học theo dõi nộp bài"
              value={submissionLessonFilter}
              onChange={(e) => setSubmissionLessonFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
            >
              <option value="all">Tất cả bài học</option>
              {CURRICULUM_ITEMS.map((item) => {
                const suffix =
                  item.id === 'bai-4'
                    ? ' (Bài mẫu)'
                    : item.hasSampleContent
                    ? ' (Chờ duyệt · Có thực hành)'
                    : ' (Khung PPCT)';
                return (
                  <option key={item.id} value={item.id}>
                    {item.numberLabel} – {item.title}
                    {suffix}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Ngày thực hành
            </label>
            <div className="flex items-center gap-1.5">
              <div className="relative flex-1">
                <Calendar
                  size={14}
                  className="text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  aria-label="Chọn ngày thực hành theo dõi nộp bài"
                  type="date"
                  value={submissionDateFilter}
                  onChange={(e) => setSubmissionDateFilter(e.target.value)}
                  className="w-full pl-8 pr-2 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  setSubmissionDateFilter(
                    submissionDateFilter === todayIso ? '' : todayIso
                  )
                }
                className="px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                {submissionDateFilter ? 'Tất cả' : 'Hôm nay'}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Nguồn dữ liệu
            </label>
            <select
              aria-label="Lọc nguồn dữ liệu bảng theo dõi nộp bài"
              value={dataEnvFilter}
              onChange={(e) =>
                onChangeDataEnvFilter(e.target.value as DataEnvironmentFilter)
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
            >
              <option value="all">Tất cả nguồn dữ liệu</option>
              <option value="sample-test">Chỉ dữ liệu kiểm thử</option>
              <option value="classroom-pilot">
                Chỉ dữ liệu áp dụng thực tế
              </option>
            </select>
          </div>
        </div>

        {/* 4 chỉ số theo dõi nộp bài */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-slate-600">
              Tổng số HS trong danh sách
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {submissionTracking.totalStudentsInList} HS
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Theo phạm vi lớp đang chọn
            </div>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-emerald-800">
              Đã có kết quả hợp lệ
            </div>
            <div className="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
              {submissionTracking.submittedStudentsCount} HS
            </div>
            <div className="text-[11px] text-emerald-800 mt-0.5 tabular-nums">
              {submissionTracking.filteredRecords.length} lượt hợp lệ đã nhập
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-slate-600">
              Chưa có kết quả
            </div>
            <div className="text-2xl font-extrabold text-slate-800 mt-1 tabular-nums">
              {submissionTracking.noSubmissionStudentsCount} HS
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Chưa nộp hoặc chưa nhập tệp
            </div>
          </div>

          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-blue-900">
              Tỷ lệ HS hoàn thành nhiệm vụ
            </div>
            <div className="text-2xl font-extrabold text-blue-700 mt-1 tabular-nums">
              {submissionTracking.completionRateAmongSubmitted !== null
                ? `${submissionTracking.completionRateAmongSubmitted}%`
                : '—'}
            </div>
            <div className="text-[11px] text-blue-900 mt-0.5 tabular-nums">
              {submissionTracking.submittedStudentsCount > 0
                ? `${submissionTracking.completedStudentsCount}/${submissionTracking.submittedStudentsCount} HS đã nộp đạt 3/3 NV`
                : 'Chưa có HS nộp bài trong bộ lọc'}
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 flex items-start gap-2">
          <AlertTriangle size={16} className="text-amber-700 shrink-0 mt-0.5" />
          <span>
            <strong>Nguyên tắc thống kê nộp bài:</strong> Tỷ lệ hoàn thành
            nhiệm vụ được tính trên số học sinh <strong>đã có kết quả</strong>{' '}
            ({submissionTracking.completedStudentsCount}/
            {submissionTracking.submittedStudentsCount} HS đã nộp; tính trên
            tổng sĩ số danh sách là {submissionTracking.completionRateOnRoster}%).
            Học sinh chưa có kết quả ({submissionTracking.noSubmissionStudentsCount}{' '}
            HS) được tách riêng, không bị xếp là "chưa hoàn thành nhiệm vụ".
          </span>
        </div>

        {/* Danh sách học sinh cần hỗ trợ thêm (CHỈ gồm HS đã nộp nhưng chưa hoàn thành hết hoặc còn lỗi kỹ năng) */}
        <div className="border border-amber-200 bg-amber-50/40 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock size={16} className="text-amber-700" />
              <span>
                Danh sách học sinh cần hỗ trợ thêm (
                {submissionTracking.studentsNeedingSupport.length} HS đã có kết
                quả)
              </span>
            </div>
            <span className="text-[11px] text-amber-900 font-semibold">
              Không gồm học sinh chưa nộp tệp
            </span>
          </div>

          {submissionTracking.studentsNeedingSupport.length === 0 ? (
            <div className="p-4 text-xs sm:text-sm text-slate-600">
              {submissionTracking.submittedStudentsCount === 0
                ? 'Chưa có học sinh nào nộp kết quả trong bộ lọc hiện tại.'
                : 'Tất cả học sinh đã nộp kết quả trong bộ lọc đều đã hoàn thành 3/3 nhiệm vụ và đạt các kỹ năng đã thử.'}
            </div>
          ) : (
            <div className="divide-y divide-amber-200/70 max-h-56 overflow-y-auto">
              {submissionTracking.studentsNeedingSupport.map((row) => (
                <div
                  key={row.student.id}
                  className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900">
                      {row.student.id}
                    </span>{' '}
                    <span className="text-slate-600">
                      ({row.student.name} · {row.className})
                    </span>
                    <div className="text-amber-900 mt-0.5">
                      {row.supportReasons.join(' · ')}
                    </div>
                  </div>
                  <div className="shrink-0 font-bold text-amber-800 tabular-nums">
                    {row.completedTasksCount}/{row.totalTasksCount} NV (
                    {row.lessonCompletionPercent}%)
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bộ lọc nhanh trạng thái bảng chi tiết */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubmissionStatusTab('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer tabular-nums ${
              submissionStatusTab === 'all'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Tất cả danh sách ({submissionTracking.rows.length})
          </button>
          <button
            type="button"
            onClick={() => setSubmissionStatusTab('completed')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer tabular-nums ${
              submissionStatusTab === 'completed'
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Đã nộp · Hoàn thành ({submissionTracking.completedStudentsCount})
          </button>
          <button
            type="button"
            onClick={() => setSubmissionStatusTab('need-support')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer tabular-nums ${
              submissionStatusTab === 'need-support'
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Cần hỗ trợ thêm ({submissionTracking.studentsNeedingSupport.length})
          </button>
          <button
            type="button"
            onClick={() => setSubmissionStatusTab('no-submission')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer tabular-nums ${
              submissionStatusTab === 'no-submission'
                ? 'bg-slate-800 border-slate-800 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Chưa có kết quả ({submissionTracking.noSubmissionStudentsCount})
          </button>
        </div>

        {/* Bảng chi tiết tình trạng nộp bài theo từng học sinh */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 z-10">
                <tr className="border-b border-slate-200 text-xs font-bold text-slate-600">
                  <th className="py-2.5 px-3.5">Mã HS / Lớp</th>
                  <th className="py-2.5 px-3.5">Đối chiếu danh sách</th>
                  <th className="py-2.5 px-3.5">Trạng thái nộp bài</th>
                  <th className="py-2.5 px-3.5 text-right">Số lượt</th>
                  <th className="py-2.5 px-3.5 text-right">Hoàn thành NV</th>
                  <th className="py-2.5 px-3.5">Cập nhật gần nhất</th>
                  <th className="py-2.5 px-3.5">Ghi chú hỗ trợ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {displayedSubmissionRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-8 text-center text-slate-500 text-sm"
                    >
                      Không có học sinh nào trong nhóm lọc này.
                    </td>
                  </tr>
                ) : (
                  displayedSubmissionRows.map((row) => (
                    <tr key={row.student.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3.5 font-mono text-xs font-bold text-slate-900 whitespace-nowrap">
                        {row.student.id} · {row.student.classId}
                      </td>
                      <td className="py-2.5 px-3.5 text-xs text-slate-700">
                        {row.student.name}
                      </td>
                      <td className="py-2.5 px-3.5 text-xs font-bold">
                        {row.submissionStatus === 'submitted-completed' ? (
                          <span className="text-emerald-700">
                            {row.submissionStatusLabel}
                          </span>
                        ) : row.submissionStatus === 'submitted-in-progress' ? (
                          <span className="text-amber-700">
                            {row.submissionStatusLabel}
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            Chưa có kết quả
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3.5 text-right tabular-nums text-xs font-semibold">
                        {row.runsCount}
                      </td>
                      <td className="py-2.5 px-3.5 text-right tabular-nums text-xs font-bold">
                        {row.hasValidSubmission
                          ? `${row.completedTasksCount}/${row.totalTasksCount} (${row.lessonCompletionPercent}%)`
                          : '—'}
                      </td>
                      <td className="py-2.5 px-3.5 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {row.latestSubmittedAt
                          ? formatDateTimeVN(row.latestSubmittedAt)
                          : '—'}
                      </td>
                      <td className="py-2.5 px-3.5 text-xs text-slate-600 max-w-[260px]">
                        {!row.hasValidSubmission
                          ? 'Chưa nộp hoặc chưa nhập tệp'
                          : row.supportReasons.length > 0
                          ? row.supportReasons.join(' · ')
                          : 'Đã đạt mục tiêu nhiệm vụ'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
