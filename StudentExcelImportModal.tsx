import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from 'lucide-react';
import {
  DataEnvironment,
  SimulatedClass,
  SimulatedStudent,
} from '../types/curriculum';
import { CURRENT_SCHOOL_YEAR } from '../utils/displayLabels';
import {
  ClassResolution,
  StudentImportPreview,
  buildStudentImportPreview,
  downloadSampleStudentExcel,
  generateClassIdFromRaw,
  parseStudentFileToRows,
} from '../utils/studentExcel';

export interface CommitImportPayload {
  mode: 'insert-new' | 'upsert-existing';
  newClassesToCreate: SimulatedClass[];
  studentsToInsert: SimulatedStudent[];
  studentsToUpdate: SimulatedStudent[];
  skippedCount: number;
}

interface StudentExcelImportModalProps {
  existingClasses: SimulatedClass[];
  existingStudents: SimulatedStudent[];
  recordingEnvironment?: DataEnvironment;
  onCommitImport: (payload: CommitImportPayload) => void;
  onClose: () => void;
}

export const StudentExcelImportModal: React.FC<
  StudentExcelImportModalProps
> = ({
  existingClasses,
  existingStudents,
  recordingEnvironment = 'sample-test',
  onCommitImport,
  onClose,
}) => {
  const isPilotMode = recordingEnvironment === 'classroom-pilot';
  const [isReading, setIsReading] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [preview, setPreview] = useState<StudentImportPreview | null>(null);
  const [rowFilter, setRowFilter] = useState<'all' | 'issues'>('all');

  async function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsReading(true);
    setParseError(null);
    try {
      const { rawRows, error } = await parseStudentFileToRows(file);
      if (error) {
        setPreview(null);
        setParseError(error);
      } else {
        const nextPreview = buildStudentImportPreview(
          file.name,
          rawRows,
          existingClasses,
          existingStudents,
          recordingEnvironment
        );
        setPreview(nextPreview);
      }
    } catch {
      setParseError(
        'Không thể đọc tệp đã chọn. Vui lòng kiểm tra lại định dạng .xlsx hoặc .csv.'
      );
      setPreview(null);
    } finally {
      setIsReading(false);
      e.target.value = '';
    }
  }

  function updateClassResolution(
    rawClass: string,
    patch: Partial<ClassResolution>
  ) {
    if (!preview) return;
    setPreview({
      ...preview,
      classResolutions: preview.classResolutions.map((res) =>
        res.rawClass === rawClass ? { ...res, ...patch } : res
      ),
    });
  }

  function handleConfirmAllClasses() {
    if (!preview) return;
    setPreview({
      ...preview,
      classResolutions: preview.classResolutions.map((res) => ({
        ...res,
        confirmed: true,
      })),
    });
  }

  const unconfirmedCount = useMemo(() => {
    if (!preview) return 0;
    return preview.classResolutions.filter((r) => !r.confirmed).length;
  }, [preview]);

  const displayedRows = useMemo(() => {
    if (!preview) return [];
    if (rowFilter === 'all') return preview.rows;
    return preview.rows.filter(
      (r) =>
        r.missingFields.length > 0 ||
        r.missingClass ||
        r.duplicateInFile ||
        r.duplicateInSystem
    );
  }, [preview, rowFilter]);

  function handleExecuteImport(mode: 'insert-new' | 'upsert-existing') {
    if (!preview || unconfirmedCount > 0) return;

    const newClassesToCreate: SimulatedClass[] = [];
    const resolutionMap = new Map<string, string | null>(); // rawClass -> resolved classId (or null if skipped)
    const workingClasses = [...existingClasses];

    for (const res of preview.classResolutions) {
      if (res.action === 'skip') {
        resolutionMap.set(res.rawClass, null);
      } else if (res.action === 'map-existing' && res.targetClassId) {
        resolutionMap.set(res.rawClass, res.targetClassId);
      } else if (res.action === 'create-new') {
        const newId = generateClassIdFromRaw(res.rawClass, workingClasses);
        const created: SimulatedClass = {
          id: newId,
          name:
            res.newClassName.trim() ||
            (isPilotMode ? `Lớp ${res.rawClass}` : `Lớp ${res.rawClass} (Giả lập)`),
          schoolYear: CURRENT_SCHOOL_YEAR,
          note: isPilotMode
            ? `Lớp tạo từ nhập Excel · Trường Tiểu học Thuận Giao (${CURRENT_SCHOOL_YEAR})`
            : 'Lớp tạo từ nhập Excel (giả lập kiểm thử)',
        };
        workingClasses.push(created);
        newClassesToCreate.push(created);
        resolutionMap.set(res.rawClass, newId);
      }
    }

    const existingById = new Map(
      existingStudents.map((s) => [s.id.trim().toLowerCase(), s])
    );

    const studentsToInsert: SimulatedStudent[] = [];
    const studentsToUpdate: SimulatedStudent[] = [];
    const seenValidIdsInImport = new Set<string>();
    let skippedCount = 0;

    for (const row of preview.rows) {
      if (row.missingFields.length > 0 || row.missingClass) {
        skippedCount += 1;
        continue;
      }

      const resolvedClassId = resolutionMap.get(row.rawClass);
      if (!resolvedClassId) {
        skippedCount += 1;
        continue;
      }

      const idKey = row.studentId.trim().toLowerCase();
      if (row.duplicateInFile || seenValidIdsInImport.has(idKey)) {
        // Tránh tự ghi đè khi trong file Excel có nhiều dòng trùng mã
        skippedCount += 1;
        continue;
      }
      seenValidIdsInImport.add(idKey);

      const existingStudent = existingById.get(idKey);
      if (existingStudent) {
        if (mode === 'upsert-existing') {
          studentsToUpdate.push({
            ...existingStudent,
            name: row.fullName,
            classId: resolvedClassId,
            stt: row.stt ?? existingStudent.stt,
          });
        } else {
          skippedCount += 1;
        }
      } else {
        studentsToInsert.push({
          id: row.studentId.trim(),
          name: row.fullName,
          classId: resolvedClassId,
          stt: row.stt ?? undefined,
          isSimulated: !isPilotMode,
        });
      }
    }

    onCommitImport({
      mode,
      newClassesToCreate,
      studentsToInsert,
      studentsToUpdate,
      skippedCount,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-excel-title"
    >
      <div className="w-full max-w-5xl bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Đầu hộp thoại */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <FileSpreadsheet size={20} />
            </div>
            <div>
              <h2
                id="import-excel-title"
                className="text-lg font-bold text-slate-900"
              >
                Nhập danh sách học sinh hàng loạt từ Excel / CSV
              </h2>
              <p className="text-xs text-slate-600">
                Đọc tệp trực tiếp trên trình duyệt (không gửi lên máy chủ ngoài). Hỗ trợ nhập cùng lúc cả 8 lớp khối 5.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại nhập Excel"
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Thân hộp thoại cuộn được */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Khu vực chọn tệp & tải mẫu */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-slate-900">
                Bước 1: Chọn tệp .xlsx hoặc .csv gồm 4 cột: STT · Mã học sinh · Họ và tên · Lớp
              </div>
              <p className="text-xs text-slate-600">
                {isPilotMode
                  ? `Chế độ áp dụng thực tế (${CURRENT_SCHOOL_YEAR}): dữ liệu chỉ lưu cục bộ trên trình duyệt này; khuyến nghị dùng mã học sinh ẩn danh trên máy dùng chung và không đưa danh sách thật lên mạng.`
                  : 'Chế độ kiểm thử: hiện tại chỉ dùng dữ liệu giả lập để kiểm thử, chưa nhập danh sách học sinh thật.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={downloadSampleStudentExcel}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                <Download size={16} />
                <span>Tải file Excel mẫu</span>
              </button>

              <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 cursor-pointer">
                <Upload size={16} />
                <span>{isReading ? 'Đang đọc tệp...' : 'Chọn file .xlsx / .csv'}</span>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileSelected}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {parseError && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-2.5 text-sm text-rose-900">
              <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
              <span>{parseError}</span>
            </div>
          )}

          {preview && (
            <div className="space-y-6">
              {/* Tổng hợp xem trước */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">
                    Bước 2: Xem trước kết quả đọc tệp "{preview.fileName}"
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                    <div className="text-xs text-slate-500">Tổng số học sinh</div>
                    <div className="text-xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                      {preview.totalRows}
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5">
                    <div className="text-xs text-blue-700">Số lớp trong tệp</div>
                    <div className="text-xl font-extrabold text-blue-800 tabular-nums mt-0.5">
                      {preview.classResolutions.length}
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
                    <div className="text-xs text-amber-800">Mã HS bị trùng</div>
                    <div className="text-xl font-extrabold text-amber-900 tabular-nums mt-0.5">
                      {preview.duplicateInFileCount + preview.duplicateInSystemCount}
                    </div>
                    <div className="text-[11px] text-amber-800 tabular-nums">
                      Trong file: {preview.duplicateInFileCount} · Đã có: {preview.duplicateInSystemCount}
                    </div>
                  </div>

                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5">
                    <div className="text-xs text-rose-700">Dòng thiếu thông tin</div>
                    <div className="text-xl font-extrabold text-rose-800 tabular-nums mt-0.5">
                      {preview.missingInfoCount}
                    </div>
                  </div>

                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5">
                    <div className="text-xs text-rose-700">Không rõ tên lớp</div>
                    <div className="text-xl font-extrabold text-rose-800 tabular-nums mt-0.5">
                      {preview.unknownClassCount}
                    </div>
                  </div>
                </div>

                {/* Số học sinh từng lớp */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <div className="text-xs font-bold text-slate-700 mb-2">
                    Số học sinh phân loại theo từng lớp trong tệp:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {preview.classResolutions.map((res) => (
                      <span
                        key={res.rawClass}
                        className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 tabular-nums"
                      >
                        Lớp {res.rawClass}: <strong>{res.rowCount}</strong> HS
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Đối chiếu & Xác nhận lớp (Không tự gộp 5/1 và 5A1) */}
              <div className="border border-violet-200 bg-violet-50/40 rounded-2xl p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Bước 3: Đối chiếu tên lớp & Xác nhận tạo lớp mới (không tự gộp lớp)
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Nếu có cách ghi gần giống (ví dụ <code>5/1</code> và <code>5A1</code>) hoặc lớp chưa tồn tại, giáo viên cần kiểm tra và tick xác nhận trước khi nhập.
                    </p>
                  </div>

                  {unconfirmedCount > 0 && (
                    <button
                      type="button"
                      onClick={handleConfirmAllClasses}
                      className="px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 shrink-0 cursor-pointer"
                    >
                      Xác nhận nhanh toàn bộ ({unconfirmedCount})
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {preview.classResolutions.map((res) => {
                    const suggestedCls = existingClasses.find(
                      (c) => c.id === res.suggestedClassId
                    );
                    return (
                      <div
                        key={res.rawClass}
                        className={`bg-white border rounded-xl p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
                          res.confirmed
                            ? 'border-emerald-200'
                            : 'border-amber-300 bg-amber-50/30'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="font-bold text-slate-900">
                              Trong file: "{res.rawClass}"
                            </span>
                            <span className="text-xs text-slate-500 tabular-nums">
                              ({res.rowCount} học sinh)
                            </span>
                            {res.matchType === 'exact' && (
                              <span className="text-xs font-semibold text-emerald-700">
                                · Khớp chính xác lớp đã có
                              </span>
                            )}
                            {res.matchType === 'suggested' && suggestedCls && (
                              <span className="text-xs font-semibold text-amber-800">
                                · Gần giống "{suggestedCls.name}" — cần xác nhận
                              </span>
                            )}
                            {res.matchType === 'new' && (
                              <span className="text-xs font-semibold text-blue-700">
                                · Lớp chưa tồn tại
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <select
                            aria-label={`Cách xử lý lớp ${res.rawClass}`}
                            value={
                              res.action === 'skip'
                                ? 'skip'
                                : res.action === 'create-new'
                                ? 'create-new'
                                : `map:${res.targetClassId || ''}`
                            }
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val === 'skip') {
                                updateClassResolution(res.rawClass, {
                                  action: 'skip',
                                  confirmed: true,
                                });
                              } else if (val === 'create-new') {
                                updateClassResolution(res.rawClass, {
                                  action: 'create-new',
                                  confirmed: false,
                                });
                              } else if (val.startsWith('map:')) {
                                updateClassResolution(res.rawClass, {
                                  action: 'map-existing',
                                  targetClassId: val.slice(4),
                                  confirmed: false,
                                });
                              }
                            }}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                          >
                            <option value="create-new">
                              Tạo lớp mới: "{res.newClassName}"
                            </option>
                            {existingClasses.map((cls) => (
                              <option key={cls.id} value={`map:${cls.id}`}>
                                Gộp vào lớp đã có: {cls.name} ({cls.id})
                              </option>
                            ))}
                            <option value="skip">Bỏ qua các dòng lớp này</option>
                          </select>

                          {res.action === 'create-new' && (
                            <input
                              type="text"
                              aria-label={`Tên lớp mới cho ${res.rawClass}`}
                              value={res.newClassName}
                              onChange={(e) =>
                                updateClassResolution(res.rawClass, {
                                  newClassName: e.target.value,
                                })
                              }
                              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs w-44"
                            />
                          )}

                          <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 cursor-pointer select-none px-2 py-1 rounded-lg bg-slate-100">
                            <input
                              type="checkbox"
                              checked={res.confirmed}
                              onChange={(e) =>
                                updateClassResolution(res.rawClass, {
                                  confirmed: e.target.checked,
                                })
                              }
                              className="w-4 h-4 rounded border-slate-300 text-emerald-600"
                            />
                            <span>Xác nhận</span>
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bảng chi tiết từng dòng xem trước */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    Chi tiết danh sách xem trước ({displayedRows.length} dòng)
                  </span>

                  <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setRowFilter('all')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                        rowFilter === 'all'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Tất cả ({preview.rows.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setRowFilter('issues')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                        rowFilter === 'issues'
                          ? 'bg-amber-400 text-slate-900'
                          : 'text-slate-600'
                      }`}
                    >
                      Dòng trùng / thiếu thông tin
                    </button>
                  </div>
                </div>

                <div className="max-h-64 overflow-y-auto overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="sticky top-0 bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                      <tr>
                        <th className="py-2 px-3">Dòng</th>
                        <th className="py-2 px-3">STT</th>
                        <th className="py-2 px-3">Mã học sinh</th>
                        <th className="py-2 px-3">Họ và tên</th>
                        <th className="py-2 px-3">Lớp trong file</th>
                        <th className="py-2 px-3">Kiểm tra</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {displayedRows.map((row) => {
                        const hasBlockingIssue =
                          row.missingFields.length > 0 ||
                          row.missingClass ||
                          row.duplicateInFile;
                        return (
                          <tr
                            key={row.rowIndex}
                            className={
                              hasBlockingIssue
                                ? 'bg-rose-50/60'
                                : row.duplicateInSystem
                                ? 'bg-amber-50/50'
                                : ''
                            }
                          >
                            <td className="py-2 px-3 text-slate-500 tabular-nums">
                              #{row.rowIndex}
                            </td>
                            <td className="py-2 px-3 tabular-nums">
                              {row.stt ?? '—'}
                            </td>
                            <td className="py-2 px-3 font-mono font-semibold text-slate-900">
                              {row.studentId || (
                                <span className="text-rose-600">(Thiếu)</span>
                              )}
                            </td>
                            <td className="py-2 px-3 font-medium text-slate-800">
                              {row.fullName || (
                                <span className="text-rose-600">(Thiếu)</span>
                              )}
                            </td>
                            <td className="py-2 px-3 font-semibold text-slate-700">
                              {row.rawClass || (
                                <span className="text-rose-600">(Trống)</span>
                              )}
                            </td>
                            <td className="py-2 px-3">
                              {row.missingFields.length > 0 ? (
                                <span className="text-rose-700 font-semibold">
                                  Thiếu {row.missingFields.join(', ')}
                                </span>
                              ) : row.missingClass ? (
                                <span className="text-rose-700 font-semibold">
                                  Không xác định được lớp
                                </span>
                              ) : row.duplicateInFile ? (
                                <span className="text-rose-700 font-semibold">
                                  Trùng mã HS ngay trong file
                                </span>
                              ) : row.duplicateInSystem ? (
                                <span className="text-amber-800 font-semibold">
                                  Mã HS đã tồn tại trong danh sách
                                </span>
                              ) : (
                                <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                                  <CheckCircle2 size={13} />
                                  <span>Hợp lệ (mới)</span>
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chân hộp thoại: 3 lựa chọn Nhập mới / Cập nhật học sinh đã có / Hủy */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            {preview ? (
              unconfirmedCount > 0 ? (
                <span className="text-amber-800 font-semibold inline-flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  <span>
                    Vui lòng xác nhận {unconfirmedCount} mục tên lớp ở Bước 3 trước khi nhập.
                  </span>
                </span>
              ) : (
                <span className="tabular-nums">
                  Sẵn sàng: <strong>{preview.validNewCount}</strong> HS mới ·{' '}
                  <strong>{preview.updatableExistingCount}</strong> HS trùng mã đã có.
                </span>
              )
            ) : (
              <span>Chọn tệp Excel (.xlsx) hoặc CSV (.csv) để xem trước dữ liệu.</span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-100 cursor-pointer"
            >
              Hủy
            </button>

            <button
              type="button"
              disabled={!preview || unconfirmedCount > 0}
              onClick={() => handleExecuteImport('insert-new')}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              Nhập mới
            </button>

            <button
              type="button"
              disabled={!preview || unconfirmedCount > 0}
              onClick={() => handleExecuteImport('upsert-existing')}
              className="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              Cập nhật học sinh đã có
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
