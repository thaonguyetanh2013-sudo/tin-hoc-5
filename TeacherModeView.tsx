import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart2,
  BookMarked,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  FolderInput,
  FolderKanban,
  GraduationCap,
  Hammer,
  HardDrive,
  Pencil,
  Plus,
  QrCode,
  RotateCcw,
  Save,
  Search,
  Trash2,
  TrendingUp,
  Upload,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  CURRICULUM_ITEMS,
  SCHOOL_CONTEXT,
  TOPICS,
  getLessonReadinessLabel,
  resolveLessonReadiness,
} from '../data/curriculum16';
import { getLessonShortLabel } from '../data/lessonRegistry';
import {
  DataEnvironment,
  LessonPpctMeta,
  LessonReadinessStatus,
  LocalAppState,
  PracticeAttemptRecord,
  SimulatedClass,
  SimulatedStudent,
} from '../types/curriculum';
import {
  CURRENT_SCHOOL_YEAR,
  formatClassDisplayName,
  formatStudentDisplayName,
  hasPendingDefaultClassRename,
} from '../utils/displayLabels';
import {
  downloadQrCodePng,
  generateQrPngDataUrl,
  normalizeSafeExternalUrl,
} from '../utils/qrHelper';
import {
  LocalBackupPreview,
  exportLocalBackupJson,
  parseLocalBackupJson,
  previewBackupMerge,
} from '../utils/backupRestore';
import {
  DataEnvironmentFilter,
  TimeRangeFilter,
  computeTeacherStatistics,
  filterPracticeRecords,
  formatPercentagePointsDelta,
  getRecordCriteriaVersion,
  getRecordDataEnvironment,
  getRecordTurnCorrect,
  getRecordTurnErrors,
} from '../utils/progressTracking';
import {
  exportPracticeRecordsToCsv,
  exportPracticeRecordsToExcel,
  exportTeacherStatisticsCsv,
  exportTeacherSummaryExcel,
  formatDateTimeVN,
  formatDuration,
  getStudentTaskSummary,
} from '../utils/storage';
import {
  downloadSampleStudentExcel,
  exportStudentListToExcel,
} from '../utils/studentExcel';
import {
  exportStudentResultsToCsv,
  exportStudentResultsToJson,
} from '../utils/studentResultTransfer';
import { SelfCorrectionTable } from './SelfCorrectionTable';
import {
  CommitImportPayload,
  StudentExcelImportModal,
} from './StudentExcelImportModal';
import { TaskProgressLineChart } from './TaskProgressLineChart';
import { TeacherIntakeSubmissionsSection } from './TeacherIntakeSubmissionsSection';

export type TeacherSection =
  | 'classes'
  | 'students'
  | 'results'
  | 'intake'
  | 'statistics'
  | 'export'
  | 'ppct';

interface TeacherModeViewProps {
  fullAppState: LocalAppState;
  simulatedClasses: SimulatedClass[];
  simulatedStudents: SimulatedStudent[];
  ppctByItemId: Record<string, LessonPpctMeta>;
  practiceRecords: PracticeAttemptRecord[];
  recordingEnvironment: DataEnvironment;
  onChangeRecordingEnvironment: (env: DataEnvironment) => void;
  initialSection?: TeacherSection;
  onBackHome?: () => void;
  onAddSimulatedClass: (name: string, schoolYear: string) => void;
  onUpdateSimulatedClass: (
    classId: string,
    updatedName: string,
    updatedSchoolYear: string
  ) => void;
  onBatchRenameDefaultClasses: () => void;
  onDeleteSimulatedClass: (classId: string) => void;
  onAddSimulatedStudent: (classId: string, name: string) => void;
  onUpdateSimulatedStudent: (
    originalId: string,
    updated: SimulatedStudent
  ) => void;
  onDeleteSimulatedStudent: (studentId: string) => void;
  onCommitExcelImport: (payload: CommitImportPayload) => void;
  onImportStudentResults: (
    preview: {
      validNewRecords: PracticeAttemptRecord[];
      missingClasses: SimulatedClass[];
      missingStudents: SimulatedStudent[];
    },
    addMissingProfiles: boolean
  ) => void;
  onMergeLocalBackup: (backupState: LocalAppState) => {
    addedClasses: number;
    addedStudents: number;
    addedRecords: number;
    skippedDuplicateRecords: number;
  };
  onReplaceLocalBackup: (backupState: LocalAppState) => void;
  onUpdatePpct: (itemId: string, nextMeta: LessonPpctMeta) => void;
  onResetPpctToDefault: () => void;
  onClearPracticeRecords: () => void;
  onResetAllLocalData: () => void;
}

const TEACHER_SECTIONS: {
  id: TeacherSection;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'classes', label: 'Quản lý lớp học', icon: <FolderKanban size={15} /> },
  { id: 'students', label: 'Quản lý học sinh', icon: <Users size={15} /> },
  {
    id: 'intake',
    label: 'Thu nhận & Nộp bài',
    icon: <FolderInput size={15} />,
  },
  {
    id: 'results',
    label: 'Theo dõi kết quả thực hành',
    icon: <Clock size={15} />,
  },
  {
    id: 'statistics',
    label: 'Thống kê tiến bộ',
    icon: <BarChart2 size={15} />,
  },
  {
    id: 'export',
    label: 'Báo cáo Excel & Sao lưu',
    icon: <Download size={15} />,
  },
  { id: 'ppct', label: 'Đối chiếu PPCT', icon: <BookMarked size={15} /> },
];

export const TeacherModeView: React.FC<TeacherModeViewProps> = ({
  fullAppState,
  simulatedClasses,
  simulatedStudents,
  ppctByItemId,
  practiceRecords,
  recordingEnvironment,
  onChangeRecordingEnvironment,
  initialSection = 'classes',
  onBackHome,
  onAddSimulatedClass,
  onUpdateSimulatedClass,
  onBatchRenameDefaultClasses,
  onDeleteSimulatedClass,
  onAddSimulatedStudent,
  onUpdateSimulatedStudent,
  onDeleteSimulatedStudent,
  onCommitExcelImport,
  onImportStudentResults,
  onMergeLocalBackup,
  onReplaceLocalBackup,
  onUpdatePpct,
  onResetPpctToDefault,
  onClearPracticeRecords,
  onResetAllLocalData,
}) => {
  const isPilotMode = recordingEnvironment === 'classroom-pilot';
  const [section, setSection] = useState<TeacherSection>(initialSection);
  const [selectedClassId, setSelectedClassId] = useState<string>(
    simulatedClasses[0]?.id || '5A1'
  );
  const [selectedLessonFilter, setSelectedLessonFilter] =
    useState<string>('bai-4');
  const [resultsStudentFilter, setResultsStudentFilter] =
    useState<string>('all');
  const [resultsTaskFilter, setResultsTaskFilter] = useState<string>('all');
  const [resultsTimeRange, setResultsTimeRange] =
    useState<TimeRangeFilter>('all');

  // Form thêm & sửa lớp học
  const [newClassName, setNewClassName] = useState('');
  const [newClassYear, setNewClassYear] = useState(CURRENT_SCHOOL_YEAR);
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [editClassName, setEditClassName] = useState('');
  const [editClassYear, setEditClassYear] = useState(CURRENT_SCHOOL_YEAR);
  const [classSuccessNotice, setClassSuccessNotice] = useState<string | null>(
    null
  );

  // Form thêm / sửa / lọc / nhập Excel học sinh
  const [newStudentName, setNewStudentName] = useState('');
  const [studentSearchQuery, setStudentSearchQuery] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState<string>('all');
  const [showExcelImportModal, setShowExcelImportModal] = useState(false);
  const [importSuccessNotice, setImportSuccessNotice] = useState<string | null>(
    null
  );
  const [editingStudentOrigId, setEditingStudentOrigId] = useState<
    string | null
  >(null);
  const [studentDraft, setStudentDraft] = useState<SimulatedStudent | null>(
    null
  );

  // Thông báo xuất dữ liệu + xuất file từng HS + sao lưu/khôi phục
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);
  const [exportStudentId, setExportStudentId] = useState<string>(
    simulatedStudents[0]?.id || ''
  );

  const backupInputRef = useRef<HTMLInputElement>(null);
  const [backupPreview, setBackupPreview] = useState<LocalBackupPreview | null>(
    null
  );
  const [confirmReplaceBackup, setConfirmReplaceBackup] = useState(false);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  // Bộ lọc môi trường dữ liệu (Kiểm thử vs Triển khai thực tế) & Bộ lọc Thống kê tiến bộ
  const [dataEnvFilter, setDataEnvFilter] =
    useState<DataEnvironmentFilter>('all');
  const [statsClassFilter, setStatsClassFilter] = useState<string>('all');
  const [statsStudentFilter, setStatsStudentFilter] = useState<string>('all');
  const [statsLessonFilter, setStatsLessonFilter] = useState<string>('bai-4');
  const [statsTaskFilter, setStatsTaskFilter] = useState<string>('all');
  const [statsTimeRange, setStatsTimeRange] = useState<TimeRangeFilter>('all');
  const [statsFromDate, setStatsFromDate] = useState<string>('');
  const [statsToDate, setStatsToDate] = useState<string>('');

  // Chỉnh sửa PPCT + Video & Mã QR tự học
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [ppctDraft, setPpctDraft] = useState<LessonPpctMeta | null>(null);
  const [ppctTopicFilter, setPpctTopicFilter] = useState<string>('all');
  const [ppctReadinessFilter, setPpctReadinessFilter] = useState<
    'all' | LessonReadinessStatus
  >('all');
  const [ppctEditError, setPpctEditError] = useState<string | null>(null);
  const [draftQrPreviewUrl, setDraftQrPreviewUrl] = useState<string>('');

  const displayClasses = useMemo(
    () =>
      simulatedClasses.map((c) => ({
        ...c,
        name: formatClassDisplayName(c.name, recordingEnvironment),
      })),
    [simulatedClasses, recordingEnvironment]
  );

  const displayStudents = useMemo(
    () =>
      simulatedStudents.map((s) => ({
        ...s,
        name: formatStudentDisplayName(s.name, recordingEnvironment),
      })),
    [simulatedStudents, recordingEnvironment]
  );

  const canBatchRenameClasses = useMemo(
    () => hasPendingDefaultClassRename(simulatedClasses),
    [simulatedClasses]
  );

  const activeClass = useMemo(
    () =>
      displayClasses.find((c) => c.id === selectedClassId) ||
      displayClasses[0],
    [displayClasses, selectedClassId]
  );

  const studentNameById = useMemo(() => {
    const map: Record<string, string> = {};
    displayStudents.forEach((s) => {
      map[s.id] = s.name;
    });
    return map;
  }, [displayStudents]);

  const envScopedAllRecords = useMemo(
    () =>
      filterPracticeRecords(practiceRecords, {
        classId: 'all',
        studentId: 'all',
        lessonId: 'all',
        timeRange: 'all',
        dataEnvironment: dataEnvFilter,
      }),
    [practiceRecords, dataEnvFilter]
  );

  const resultsStudentOptions = useMemo(() => {
    if (!activeClass) return displayStudents;
    return displayStudents.filter((s) => s.classId === activeClass.id);
  }, [displayStudents, activeClass]);

  const classRecords = useMemo(
    () =>
      filterPracticeRecords(practiceRecords, {
        classId: activeClass ? activeClass.id : 'all',
        studentId: resultsStudentFilter,
        lessonId: selectedLessonFilter,
        taskId: resultsTaskFilter,
        timeRange: resultsTimeRange,
        dataEnvironment: dataEnvFilter,
      }),
    [
      practiceRecords,
      activeClass,
      resultsStudentFilter,
      selectedLessonFilter,
      resultsTaskFilter,
      resultsTimeRange,
      dataEnvFilter,
    ]
  );

  const statsStudentOptions = useMemo(() => {
    if (statsClassFilter === 'all') return displayStudents;
    return displayStudents.filter((s) => s.classId === statsClassFilter);
  }, [displayStudents, statsClassFilter]);

  const teacherStats = useMemo(
    () =>
      computeTeacherStatistics(
        displayStudents,
        displayClasses,
        practiceRecords,
        {
          classId: statsClassFilter,
          studentId: statsStudentFilter,
          lessonId: statsLessonFilter,
          taskId: statsTaskFilter,
          timeRange: statsTimeRange,
          fromDate: statsFromDate,
          toDate: statsToDate,
          dataEnvironment: dataEnvFilter,
        }
      ),
    [
      displayStudents,
      displayClasses,
      practiceRecords,
      statsClassFilter,
      statsStudentFilter,
      statsLessonFilter,
      statsTaskFilter,
      statsTimeRange,
      statsFromDate,
      statsToDate,
      dataEnvFilter,
    ]
  );

  const ppctStatusCounts = useMemo(() => {
    let completed = 0;
    let inProgress = 0;
    let pendingApproval = 0;
    for (const item of CURRICULUM_ITEMS) {
      const meta = ppctByItemId[item.id] || item.defaultPpct;
      const status = resolveLessonReadiness(item, meta);
      if (status === 'completed') completed += 1;
      else if (status === 'in-progress') inProgress += 1;
      else pendingApproval += 1;
    }
    return { completed, inProgress, pendingApproval };
  }, [ppctByItemId]);

  const filteredPpctItems = useMemo(() => {
    return CURRICULUM_ITEMS.filter((item) => {
      if (ppctTopicFilter !== 'all' && item.topicId !== ppctTopicFilter) {
        return false;
      }
      if (ppctReadinessFilter !== 'all') {
        const meta = ppctByItemId[item.id] || item.defaultPpct;
        if (resolveLessonReadiness(item, meta) !== ppctReadinessFilter) {
          return false;
        }
      }
      return true;
    });
  }, [ppctTopicFilter, ppctReadinessFilter, ppctByItemId]);

  function handleCreateClass(e: React.FormEvent) {
    e.preventDefault();
    const clean = newClassName.trim();
    if (!clean) return;
    onAddSimulatedClass(clean, newClassYear.trim() || CURRENT_SCHOOL_YEAR);
    setNewClassName('');
    setClassSuccessNotice(`Đã thêm lớp "${clean}" (${newClassYear.trim() || CURRENT_SCHOOL_YEAR}).`);
  }

  function handleOpenEditClass(cls: SimulatedClass) {
    setEditingClassId(cls.id);
    setEditClassName(formatClassDisplayName(cls.name, recordingEnvironment));
    setEditClassYear(cls.schoolYear || CURRENT_SCHOOL_YEAR);
  }

  function handleSaveEditClass(e: React.FormEvent) {
    e.preventDefault();
    if (!editingClassId) return;
    const cleanName = editClassName.trim();
    const cleanYear = editClassYear.trim() || CURRENT_SCHOOL_YEAR;
    if (!cleanName) return;
    onUpdateSimulatedClass(editingClassId, cleanName, cleanYear);
    setClassSuccessNotice(
      `Đã cập nhật lớp "${cleanName}" (Năm học ${cleanYear}) — giữ nguyên mã lớp nội bộ ${editingClassId}.`
    );
    setEditingClassId(null);
  }

  function handleCreateStudent(e: React.FormEvent) {
    e.preventDefault();
    if (!activeClass) return;
    const clean = newStudentName.trim();
    if (!clean) return;
    onAddSimulatedStudent(activeClass.id, clean);
    setNewStudentName('');
  }

  function handleExportCsv(scope: 'class' | 'all' | 'stats-filtered') {
    const target =
      scope === 'all'
        ? envScopedAllRecords
        : scope === 'stats-filtered'
        ? teacherStats.filteredRecords
        : classRecords;
    const ok = exportPracticeRecordsToCsv(target, studentNameById);
    setExportFeedback(
      ok
        ? `Đã xuất thành công ${target.length} bản ghi minh chứng ra tệp CSV (tách rõ lỗi từng lượt và loại dữ liệu).`
        : 'Chưa có dữ liệu thực hành phù hợp để xuất CSV.'
    );
  }

  function handleExportExcel(scope: 'class' | 'all' | 'stats-filtered') {
    const target =
      scope === 'all'
        ? envScopedAllRecords
        : scope === 'stats-filtered'
        ? teacherStats.filteredRecords
        : classRecords;
    const ok = exportPracticeRecordsToExcel(target, studentNameById);
    setExportFeedback(
      ok
        ? `Đã xuất thành công ${target.length} bản ghi chi tiết ra tệp Excel (.xlsx).`
        : 'Chưa có dữ liệu thực hành phù hợp để xuất Excel.'
    );
  }

  function handleExportSummaryWorkbook(scope: 'class' | 'all' | 'stats-filtered') {
    const targetClasses =
      scope === 'class' && activeClass
        ? [activeClass]
        : scope === 'stats-filtered' && statsClassFilter !== 'all'
        ? displayClasses.filter((c) => c.id === statsClassFilter)
        : displayClasses;
    const targetClassIds = new Set(targetClasses.map((c) => c.id));
    const targetStudents =
      scope === 'stats-filtered'
        ? teacherStats.scopedStudents
        : displayStudents.filter((s) => targetClassIds.has(s.classId));
    const targetRecords =
      scope === 'stats-filtered'
        ? teacherStats.filteredRecords
        : envScopedAllRecords.filter((r) => targetClassIds.has(r.classId));
    const targetLessonId =
      scope === 'stats-filtered' ? statsLessonFilter : 'all';
    const slug =
      scope === 'class' && activeClass
        ? activeClass.id
        : scope === 'stats-filtered'
        ? `bo_loc_${statsClassFilter}_${statsLessonFilter}`
        : 'tat_ca_8_lop';
    const ok = exportTeacherSummaryExcel(
      targetClasses,
      targetStudents,
      targetRecords,
      slug,
      targetLessonId
    );
    setExportFeedback(
      ok
        ? `Đã xuất Báo cáo Excel (.xlsx) gồm 5 sheet chính (Tổng hợp kết quả, Chi tiết lượt thực hành, Tiến bộ theo từng nhiệm vụ, Kỹ năng cần hỗ trợ, Theo dõi nộp bài) và Theo dõi tự sửa lỗi cho ${targetStudents.length} học sinh, ${targetRecords.length} lượt.`
        : 'Chưa có danh sách học sinh trong phạm vi chọn để xuất báo cáo.'
    );
  }

  function handleExportFilteredStatsCsv() {
    const targetClasses =
      statsClassFilter !== 'all'
        ? displayClasses.filter((c) => c.id === statsClassFilter)
        : displayClasses;
    const slug =
      statsClassFilter !== 'all'
        ? `bo_loc_${statsClassFilter}_${statsLessonFilter}`
        : `tat_ca_bo_loc_${statsLessonFilter}`;
    const ok = exportTeacherStatisticsCsv(
      targetClasses,
      teacherStats.scopedStudents,
      teacherStats.filteredRecords,
      slug,
      statsLessonFilter
    );
    setExportFeedback(
      ok
        ? `Đã xuất CSV thống kê tổng hợp & bảng theo dõi tự sửa lỗi (${teacherStats.scopedStudents.length} học sinh, ${teacherStats.filteredRecords.length} lượt).`
        : 'Chưa có dữ liệu học sinh phù hợp để xuất CSV thống kê.'
    );
  }

  async function refreshDraftQrPreview(videoUrl?: string, qrTarget?: string) {
    const candidate =
      normalizeSafeExternalUrl(qrTarget) || normalizeSafeExternalUrl(videoUrl);
    if (!candidate) {
      setDraftQrPreviewUrl('');
      return;
    }
    try {
      const dataUrl = await generateQrPngDataUrl(candidate);
      setDraftQrPreviewUrl(dataUrl);
    } catch {
      setDraftQrPreviewUrl('');
    }
  }

  function openEditPpct(itemId: string) {
    const item = CURRICULUM_ITEMS.find((i) => i.id === itemId);
    const current = ppctByItemId[itemId] || item?.defaultPpct;
    if (!current || !item) return;
    const resolvedStatus = resolveLessonReadiness(item, current);
    setEditingItemId(itemId);
    setPpctEditError(null);
    setPpctDraft({
      ...current,
      readinessStatus: resolvedStatus,
      selfStudyVideoUrl: current.selfStudyVideoUrl || '',
      selfStudyVideoTitle: current.selfStudyVideoTitle || '',
      qrTargetUrl: current.qrTargetUrl || '',
      qrImageDataUrl: current.qrImageDataUrl || '',
      qrCaption: current.qrCaption || '',
    });
    void refreshDraftQrPreview(current.selfStudyVideoUrl, current.qrTargetUrl);
  }

  function saveEditPpct(e: React.FormEvent) {
    e.preventDefault();
    if (!editingItemId || !ppctDraft) return;
    const rawVideo = (ppctDraft.selfStudyVideoUrl || '').trim();
    const rawQr = (ppctDraft.qrTargetUrl || '').trim();
    if (rawVideo && !normalizeSafeExternalUrl(rawVideo)) {
      setPpctEditError(
        'Đường dẫn Video phải bắt đầu bằng https:// hoặc http:// hợp lệ.'
      );
      return;
    }
    if (rawQr && !normalizeSafeExternalUrl(rawQr)) {
      setPpctEditError(
        'Đường dẫn tạo Mã QR phải bắt đầu bằng https:// hoặc http:// hợp lệ.'
      );
      return;
    }

    const item = CURRICULUM_ITEMS.find((i) => i.id === editingItemId);
    let nextStatus: LessonReadinessStatus =
      ppctDraft.readinessStatus || 'pending-approval';
    if (nextStatus === 'completed' && item && !item.hasSampleContent) {
      nextStatus = 'in-progress';
    }

    onUpdatePpct(editingItemId, {
      ...ppctDraft,
      readinessStatus: nextStatus,
      approved: nextStatus === 'completed' || (ppctDraft.approved && nextStatus === 'in-progress'),
      selfStudyVideoUrl: rawVideo,
      selfStudyVideoTitle: (ppctDraft.selfStudyVideoTitle || '').trim(),
      qrTargetUrl: rawQr,
      qrCaption: (ppctDraft.qrCaption || '').trim(),
    });
    setPpctEditError(null);
    setEditingItemId(null);
    setPpctDraft(null);
    setDraftQrPreviewUrl('');
  }

  return (
    <div className="space-y-6">
      {/* Đầu trang Giáo viên */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-violet-50 border border-violet-200 flex items-center justify-center shrink-0">
              <GraduationCap size={24} className="text-violet-700" />
            </div>
            <div>
              <div className="text-xs font-semibold text-violet-700">
                Trang Giáo viên · {SCHOOL_CONTEXT.teacherName} —{' '}
                {SCHOOL_CONTEXT.schoolName} · Năm học {SCHOOL_CONTEXT.schoolYear}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Quản lý dạy học & Minh chứng thực hành
              </h1>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                {isPilotMode
                  ? `Quản lý lớp học, danh sách học sinh, theo dõi kết quả thực hành 16 bài học & ôn tập, thống kê tiến bộ, xuất minh chứng và đối chiếu PPCT năm học ${SCHOOL_CONTEXT.schoolYear}.`
                  : 'Quản lý lớp học giả lập, học sinh giả lập, theo dõi kết quả thực hành 16 bài học & ôn tập, thống kê tiến bộ, xuất minh chứng và đối chiếu PPCT.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Thoát Khu vực Giáo viên</span>
              </button>
            )}
            <button
              type="button"
              onClick={onResetAllLocalData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Đặt lại dữ liệu cục bộ</span>
            </button>
          </div>
        </div>

        {/* 6 mục điều hướng trong trang Giáo viên */}
        <div
          className="flex flex-wrap gap-2 pt-2 border-t border-slate-100"
          role="tablist"
          aria-label="Các mục trang Giáo viên"
        >
          {TEACHER_SECTIONS.map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSection(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Thông báo bắt buộc về lưu trữ cục bộ, giới hạn bảo mật & chuyển chế độ Kiểm thử / Áp dụng thực tế */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950 leading-relaxed space-y-1 flex-1">
            <p>
              <strong>
                {isPilotMode
                  ? 'Lưu trữ cục bộ — Chưa có xác thực bảo mật máy chủ:'
                  : 'Bản thử nghiệm cục bộ — Chưa có xác thực bảo mật:'}
              </strong>{' '}
              Toàn bộ danh sách lớp/học sinh, lịch sử thực hành và PPCT đang lưu
              trong <code>localStorage</code> trên trình duyệt máy này, chưa có
              máy chủ xác thực và chưa mã hóa dữ liệu. Trên máy thực hành dùng
              chung chỉ sử dụng <strong>mã học sinh ẩn danh</strong> và không
              đưa danh sách học sinh thật vào mã nguồn hoặc GitHub.
            </p>
            <p>
              <strong>Nguyên tắc số liệu:</strong> Không tự tạo điểm số hay kết
              quả khảo sát giả. Các bảng theo dõi và biểu đồ tiến bộ chỉ hiển
              thị từ những lượt học sinh thực sự thao tác trên các bài học hoặc
              nhập từ tệp JSON/CSV hợp lệ, luôn tách bạch dữ liệu kiểm thử và dữ
              liệu áp dụng thực tế.
            </p>
          </div>
        </div>

        <div className="bg-white border border-amber-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-800">
            <strong>Chế độ ghi nhận phiên thực hành trên máy tính này:</strong>{' '}
            <span
              className={
                recordingEnvironment === 'classroom-pilot'
                  ? 'font-bold text-emerald-700'
                  : 'font-bold text-amber-800'
              }
            >
              {recordingEnvironment === 'classroom-pilot'
                ? 'Dữ liệu áp dụng thực tế (Minh chứng 2026–2027)'
                : 'Dữ liệu kiểm thử'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeRecordingEnvironment('sample-test')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                recordingEnvironment === 'sample-test'
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Dữ liệu kiểm thử
            </button>
            <button
              type="button"
              onClick={() => onChangeRecordingEnvironment('classroom-pilot')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                recordingEnvironment === 'classroom-pilot'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Dữ liệu áp dụng thực tế
            </button>
          </div>
        </div>
      </div>

      {/* MỤC 1: QUẢN LÝ LỚP HỌC */}
      {section === 'classes' && (
        <div className="space-y-4">
          {classSuccessNotice && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 text-sm text-emerald-900 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-emerald-600 shrink-0"
                />
                <span>{classSuccessNotice}</span>
              </span>
              <button
                type="button"
                onClick={() => setClassSuccessNotice(null)}
                className="p-1 text-emerald-700 cursor-pointer"
                aria-label="Đóng thông báo lớp học"
              >
                <X size={15} />
              </button>
            </div>
          )}

          {canBatchRenameClasses && (
            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                <strong className="text-blue-900">
                  Cập nhật tên 8 lớp năm học {CURRENT_SCHOOL_YEAR}:
                </strong>{' '}
                Chuyển nhanh tên các lớp từ <code>5A1 (Giả lập)</code>–
                <code>5A8 (Giả lập)</code> sang <strong>Lớp 5/1</strong>–
                <strong>Lớp 5/8</strong> (năm học {CURRENT_SCHOOL_YEAR}). Toàn
                bộ <strong>mã lớp nội bộ (5A1–5A8)</strong>, danh sách học sinh
                và lịch sử thực hành được giữ nguyên.
              </div>
              <button
                type="button"
                onClick={() => {
                  onBatchRenameDefaultClasses();
                  setClassSuccessNotice(
                    `Đã đổi tên 8 lớp thành Lớp 5/1 đến Lớp 5/8 (Năm học ${CURRENT_SCHOOL_YEAR}) và giữ nguyên toàn bộ mã lớp nội bộ 5A1–5A8.`
                  );
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 shrink-0 cursor-pointer"
              >
                <Pencil size={15} />
                <span>Đổi nhanh thành Lớp 5/1 – 5/8</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  {isPilotMode
                    ? `Danh sách lớp học (${displayClasses.length})`
                    : `Danh sách lớp học giả lập (${displayClasses.length})`}
                </h2>
                <span className="text-xs text-slate-500">
                  {isPilotMode
                    ? `Năm học ${CURRENT_SCHOOL_YEAR}`
                    : 'Chế độ kiểm thử · Chưa nhập thông tin thật'}
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {displayClasses.map((cls) => {
                  const rawCls =
                    simulatedClasses.find((item) => item.id === cls.id) || cls;
                  const countStudents = simulatedStudents.filter(
                    (s) => s.classId === cls.id
                  ).length;
                  const countRuns = practiceRecords.filter(
                    (r) => r.classId === cls.id
                  ).length;
                  const isSelected = cls.id === activeClass?.id;

                  return (
                    <div
                      key={cls.id}
                      className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isSelected ? 'bg-blue-50/50' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base font-bold text-slate-900">
                            {cls.name}
                          </span>
                          <span className="text-xs font-mono text-slate-500">
                            Mã: {cls.id}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                          Năm học {cls.schoolYear} · {countStudents}{' '}
                          {isPilotMode ? 'học sinh' : 'học sinh giả lập'} ·{' '}
                          {countRuns} lượt thực hành đã lưu
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleOpenEditClass(rawCls)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                        >
                          <Pencil size={13} />
                          <span>Sửa lớp</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedClassId(cls.id);
                            setStudentClassFilter(cls.id);
                            setSection('students');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 cursor-pointer"
                        >
                          Xem học sinh
                        </button>
                        {simulatedClasses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onDeleteSimulatedClass(cls.id)}
                            className="p-1.5 rounded-lg border border-slate-200 text-rose-700 hover:bg-rose-50 cursor-pointer"
                            aria-label={`Xóa ${cls.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleCreateClass}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {isPilotMode
                    ? 'Thêm lớp học mới'
                    : 'Thêm lớp học giả lập mới'}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  {isPilotMode
                    ? `Tạo lớp học mới năm học ${CURRENT_SCHOOL_YEAR} để phân nhóm thực hành trên máy phòng Tin học.`
                    : 'Tạo lớp giả lập để phân nhóm kiểm thử các bài thực hành trên máy phòng Tin học.'}
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  {isPilotMode
                    ? 'Tên lớp học (ví dụ: Lớp 5/9)'
                    : 'Tên lớp giả lập (ví dụ: Lớp 5A9 (Giả lập))'}
                </label>
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder={
                    isPilotMode
                      ? 'Ví dụ: Lớp 5/9'
                      : 'Ví dụ: Lớp 5A9 (Giả lập)'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Năm học
                </label>
                <input
                  type="text"
                  value={newClassYear}
                  onChange={(e) => setNewClassYear(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
              >
                <Plus size={16} />
                <span>{isPilotMode ? 'Thêm lớp học' : 'Thêm lớp giả lập'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MỤC 2: QUẢN LÝ HỌC SINH + NHẬP EXCEL HÀNG LOẠT */}
      {section === 'students' && (() => {
        const classMap = new Map(displayClasses.map((c) => [c.id, c.name]));
        const q = studentSearchQuery.trim().toLowerCase();
        const filteredRoster = displayStudents.filter((st) => {
          if (
            studentClassFilter !== 'all' &&
            st.classId !== studentClassFilter
          ) {
            return false;
          }
          if (!q) return true;
          return (
            st.id.toLowerCase().includes(q) ||
            st.name.toLowerCase().includes(q) ||
            (classMap.get(st.classId) || st.classId).toLowerCase().includes(q)
          );
        });

        return (
          <div className="space-y-4">
            {/* Thanh hành động Excel & Tìm kiếm */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowExcelImportModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer shadow-2xs"
                >
                  <Upload size={16} />
                  <span>Nhập học sinh từ Excel</span>
                </button>

                <button
                  type="button"
                  onClick={downloadSampleStudentExcel}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Download size={16} />
                  <span>Tải file Excel mẫu</span>
                </button>

                <button
                  type="button"
                  disabled={filteredRoster.length === 0}
                  onClick={() => {
                    const label =
                      studentClassFilter === 'all'
                        ? 'tat_ca_cac_lop'
                        : studentClassFilter;
                    const ok = exportStudentListToExcel(
                      filteredRoster,
                      displayClasses,
                      label,
                      recordingEnvironment
                    );
                    if (ok) {
                      setImportSuccessNotice(
                        `Đã xuất ${filteredRoster.length} học sinh ra tệp Excel (.xlsx).`
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <FileSpreadsheet size={16} />
                  <span>Xuất danh sách học sinh</span>
                </button>
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={studentSearchQuery}
                  onChange={(e) => setStudentSearchQuery(e.target.value)}
                  placeholder="Tìm mã hoặc họ tên học sinh..."
                  aria-label="Tìm kiếm học sinh"
                  className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {studentSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setStudentSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Xóa từ khóa tìm kiếm"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            {importSuccessNotice && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 text-sm text-emerald-900 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>{importSuccessNotice}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setImportSuccessNotice(null)}
                  className="p-1 text-emerald-700 cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            )}

            {/* Lọc danh sách học sinh theo từng lớp */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600 mr-1">
                Xem theo lớp ({displayClasses.length} lớp):
              </span>
              <button
                type="button"
                onClick={() => setStudentClassFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer tabular-nums ${
                  studentClassFilter === 'all'
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Tất cả ({displayStudents.length})
              </button>
              {displayClasses.map((cls) => {
                const countInCls = displayStudents.filter(
                  (s) => s.classId === cls.id
                ).length;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => {
                      setStudentClassFilter(cls.id);
                      setSelectedClassId(cls.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer tabular-nums ${
                      studentClassFilter === cls.id
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cls.name} ({countInCls})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Bảng danh sách học sinh cho phép chỉnh sửa & chuyển lớp */}
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">
                    {isPilotMode
                      ? `Danh sách học sinh (${filteredRoster.length})`
                      : `Danh sách học sinh giả lập (${filteredRoster.length})`}
                  </h2>
                  <span className="text-xs text-slate-500">
                    Lưu cục bộ trên trình duyệt này
                  </span>
                </div>

                {filteredRoster.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    Không tìm thấy học sinh phù hợp với bộ lọc hoặc từ khóa tìm kiếm.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                          <th className="py-2.5 px-3.5">STT</th>
                          <th className="py-2.5 px-3.5">Mã HS</th>
                          <th className="py-2.5 px-3.5">Họ và tên</th>
                          <th className="py-2.5 px-3.5">Chuyển lớp nhanh</th>
                          <th className="py-2.5 px-3.5 text-right">Bài 4</th>
                          <th className="py-2.5 px-3.5 text-right">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {filteredRoster.map((st, idx) => {
                          const rawStudent =
                            simulatedStudents.find((item) => item.id === st.id) ||
                            st;
                          const sum = getStudentTaskSummary(
                            practiceRecords,
                            st.id,
                            'bai-4'
                          );
                          return (
                            <tr key={st.id} className="hover:bg-slate-50/70">
                              <td className="py-3 px-3.5 text-slate-500 tabular-nums">
                                {st.stt ?? idx + 1}
                              </td>
                              <td className="py-3 px-3.5 font-mono text-xs font-bold text-slate-800 whitespace-nowrap">
                                {st.id}
                              </td>
                              <td className="py-3 px-3.5 font-semibold text-slate-900">
                                {st.name}
                              </td>
                              <td className="py-3 px-3.5">
                                <select
                                  aria-label={`Chuyển lớp cho ${st.name}`}
                                  value={st.classId}
                                  onChange={(e) => {
                                    onUpdateSimulatedStudent(st.id, {
                                      ...rawStudent,
                                      classId: e.target.value,
                                    });
                                    setImportSuccessNotice(
                                      `Đã chuyển "${st.name}" sang ${
                                        classMap.get(e.target.value) ||
                                        e.target.value
                                      }.`
                                    );
                                  }}
                                  className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800"
                                >
                                  {displayClasses.map((cls) => (
                                    <option key={cls.id} value={cls.id}>
                                      {cls.name}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="py-3 px-3.5 text-right text-xs tabular-nums whitespace-nowrap">
                                <span className="font-bold text-blue-700">
                                  {sum.completionPercent}%
                                </span>{' '}
                                <span className="text-slate-500">
                                  ({sum.totalRuns} lượt)
                                </span>
                              </td>
                              <td className="py-3 px-3.5 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingStudentOrigId(st.id);
                                      setStudentDraft({
                                        ...rawStudent,
                                        name: st.name,
                                      });
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 cursor-pointer"
                                  >
                                    Sửa
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedClassId(st.classId);
                                      setStatsClassFilter(st.classId);
                                      setStatsStudentFilter(st.id);
                                      setSection('statistics');
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 text-xs font-bold hover:bg-violet-100 cursor-pointer"
                                  >
                                    Tiến bộ
                                  </button>
                                  {simulatedStudents.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onDeleteSimulatedStudent(st.id)
                                      }
                                      className="p-1.5 rounded-lg border border-slate-200 text-rose-700 hover:bg-rose-50 cursor-pointer"
                                      aria-label={`Xóa ${st.name}`}
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Khung thêm lẻ 1 học sinh */}
              <form
                onSubmit={handleCreateStudent}
                className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
              >
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {isPilotMode
                      ? 'Thêm nhanh 1 học sinh'
                      : 'Thêm nhanh 1 học sinh giả lập'}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Dùng khi cần thêm lẻ vào một lớp; nếu nhập cả 8 lớp, hãy dùng nút <strong>"Nhập học sinh từ Excel"</strong>.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Lớp nhận học sinh
                  </label>
                  <select
                    value={activeClass?.id || ''}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {displayClasses.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    {isPilotMode ? 'Tên hiển thị học sinh' : 'Tên hiển thị giả lập'}
                  </label>
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder={
                      isPilotMode
                        ? 'Ví dụ: HS 09 – Lớp 5/1'
                        : 'Ví dụ: Học sinh giả lập 09'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 cursor-pointer"
                >
                  <UserPlus size={16} />
                  <span>
                    {isPilotMode ? 'Thêm học sinh' : 'Thêm học sinh giả lập'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        );
      })()}

      {/* MỤC 3: THEO DÕI KẾT QUẢ THỰC HÀNH */}
      {section === 'results' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Chọn lớp"
                value={activeClass?.id || ''}
                onChange={(e) => {
                  setSelectedClassId(e.target.value);
                  setResultsStudentFilter('all');
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-slate-50"
              >
                {displayClasses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Lọc theo học sinh"
                value={resultsStudentFilter}
                onChange={(e) => setResultsStudentFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="all">
                  Tất cả HS lớp ({resultsStudentOptions.length})
                </option>
                {resultsStudentOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.id} · {s.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Lọc theo bài học"
                value={selectedLessonFilter}
                onChange={(e) => setSelectedLessonFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="all">Tất cả bài học</option>
                {CURRICULUM_ITEMS.map((item) => {
                  const status = resolveLessonReadiness(
                    item,
                    ppctByItemId[item.id] || item.defaultPpct
                  );
                  const suffix =
                    status === 'completed'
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

              <select
                aria-label="Lọc theo nhiệm vụ"
                value={resultsTaskFilter}
                onChange={(e) => setResultsTaskFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="all">Tất cả nhiệm vụ</option>
                <option value="task-1">Nhiệm vụ 1 (Cơ bản)</option>
                <option value="task-2">Nhiệm vụ 2 (Trung bình)</option>
                <option value="task-3">Nhiệm vụ 3 (Nâng cao)</option>
              </select>

              <select
                aria-label="Lọc theo khoảng thời gian"
                value={resultsTimeRange}
                onChange={(e) =>
                  setResultsTimeRange(e.target.value as TimeRangeFilter)
                }
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="all">Tất cả thời gian</option>
                <option value="today">Hôm nay</option>
                <option value="7days">7 ngày gần đây</option>
              </select>

              <select
                aria-label="Lọc loại dữ liệu"
                value={dataEnvFilter}
                onChange={(e) =>
                  setDataEnvFilter(e.target.value as DataEnvironmentFilter)
                }
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white font-semibold"
              >
                <option value="all">Tất cả nguồn dữ liệu</option>
                <option value="sample-test">Dữ liệu kiểm thử</option>
                <option value="classroom-pilot">
                  Dữ liệu triển khai thực tế
                </option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-600">
                Đang hiển thị <strong>{classRecords.length}</strong> bản ghi
                thực hành phù hợp bộ lọc.
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSection('intake')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 cursor-pointer"
                >
                  <FolderInput size={14} />
                  <span>Thu nhận kết quả hàng loạt (JSON / CSV)</span>
                </button>

                {practiceRecords.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearPracticeRecords}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 size={14} />
                    <span>Xóa toàn bộ lượt thực hành</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Lịch sử các lượt thực hành đã ghi nhận — {activeClass?.name} ({classRecords.length} bản ghi)
              </h2>
              <span className="text-xs text-slate-500">
                Lưu đủ nhiều lần làm bài, không ghi đè
              </span>
            </div>

            {classRecords.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500 max-w-xl mx-auto">
                Chưa có kết quả thực hành nào phù hợp với bộ lọc cho{' '}
                <strong>{activeClass?.name}</strong>. Khi học sinh bấm{' '}
                <strong>"Kiểm tra kết quả"</strong> trong{' '}
                <strong>Bài 1</strong> hoặc <strong>Bài 4</strong> hoặc cô nhập
                tệp kết quả ở mục Minh chứng, từng lần làm bài sẽ xuất hiện tại
                đây.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                      <th className="py-3 px-4">Học sinh / Mã HS</th>
                      <th className="py-3 px-4">Bài / Nhiệm vụ</th>
                      <th className="py-3 px-4">Bắt đầu / Kết thúc</th>
                      <th className="py-3 px-4 text-right">Thời lượng</th>
                      <th className="py-3 px-4 text-right">Lần thử</th>
                      <th className="py-3 px-4 text-right">Đúng / Lỗi (lượt)</th>
                      <th className="py-3 px-4 text-right">Gợi ý</th>
                      <th className="py-3 px-4">Kết quả</th>
                      <th className="py-3 px-4">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {[...classRecords]
                      .sort(
                        (a, b) =>
                          new Date(b.endedAt || b.recordedAt).getTime() -
                          new Date(a.endedAt || a.recordedAt).getTime()
                      )
                      .map((rec) => {
                        const correctCount = getRecordTurnCorrect(rec);
                        const wrongCount = getRecordTurnErrors(rec);
                        const envType = getRecordDataEnvironment(rec);
                        return (
                          <tr key={rec.recordId} className="hover:bg-slate-50">
                            <td className="py-3 px-4">
                              <div className="font-bold text-slate-900">
                                {studentNameById[rec.studentId] || rec.studentId}
                              </div>
                              <div className="font-mono text-xs text-slate-500">
                                {rec.studentId} · {rec.classId}
                              </div>
                              <div
                                className={`text-[10px] font-bold mt-0.5 ${
                                  envType === 'classroom-pilot'
                                    ? 'text-emerald-700'
                                    : 'text-slate-500'
                                }`}
                              >
                                {envType === 'classroom-pilot'
                                  ? 'Triển khai thực tế'
                                  : 'Dữ liệu kiểm thử'}
                              </div>
                            </td>
                            <td className="py-3 px-4 font-mono text-xs text-slate-700">
                              <div>
                                {rec.lessonId} / {rec.taskId}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {rec.recordId} · Tiêu chí:{' '}
                                {getRecordCriteriaVersion(rec)}
                                {rec.sessionId ? ` · ${rec.sessionId}` : ''}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-600 font-mono tabular-nums">
                              <div>
                                BĐ:{' '}
                                {formatDateTimeVN(
                                  rec.startedAt || rec.recordedAt
                                )}
                              </div>
                              <div>
                                KT:{' '}
                                {formatDateTimeVN(rec.endedAt || rec.recordedAt)}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums">
                              {formatDuration(rec.durationSeconds)}
                            </td>
                            <td className="py-3 px-4 text-right font-semibold tabular-nums">
                              {rec.attempts}
                            </td>
                            <td className="py-3 px-4 text-right tabular-nums whitespace-nowrap">
                              <span className="font-bold text-emerald-700">
                                {correctCount}
                              </span>{' '}
                              /{' '}
                              <span className="font-bold text-rose-600">
                                {wrongCount}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right font-semibold text-violet-700 tabular-nums whitespace-nowrap">
                              {rec.hintsUsed}
                              {rec.maxHintLevelUsed ? (
                                <span className="text-[11px] font-normal text-slate-500 ml-1">
                                  (M{rec.maxHintLevelUsed})
                                </span>
                              ) : null}
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-800">
                              {rec.result}
                            </td>
                            <td className="py-3 px-4 text-xs font-bold">
                              {rec.completionStatus === 'Hoàn thành' ? (
                                <span className="text-emerald-700 inline-flex items-center gap-1">
                                  <CheckCircle2 size={14} />
                                  <span>Hoàn thành</span>
                                </span>
                              ) : (
                                <span className="text-amber-700 inline-flex items-center gap-1">
                                  <Clock size={14} />
                                  <span>Chưa hoàn thành</span>
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MỤC 3B: THU NHẬN KẾT QUẢ HÀNG LOẠT & BẢNG THEO DÕI NỘP BÀI */}
      {section === 'intake' && (
        <TeacherIntakeSubmissionsSection
          simulatedClasses={displayClasses}
          simulatedStudents={displayStudents}
          practiceRecords={practiceRecords}
          dataEnvFilter={dataEnvFilter}
          onChangeDataEnvFilter={setDataEnvFilter}
          onImportStudentResults={onImportStudentResults}
        />
      )}

      {/* MỤC 4: THỐNG KÊ TIẾN BỘ */}
      {section === 'statistics' && (
        <div className="space-y-5">
          {/* Bộ lọc đa chiều: Lớp, Học sinh, Bài học, Nhiệm vụ, Thời gian, Loại dữ liệu */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Bộ lọc Thống kê tiến bộ & Tự sửa lỗi
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lọc theo lớp, học sinh, bài học, nhiệm vụ, khoảng thời gian
                  và loại dữ liệu — chỉ tính từ các lượt thực hành thực tế đã
                  ghi nhận.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={teacherStats.scopedStudents.length === 0}
                  onClick={handleExportFilteredStatsCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Download size={14} />
                  <span>Xuất CSV thống kê</span>
                </button>
                <button
                  type="button"
                  disabled={teacherStats.scopedStudents.length === 0}
                  onClick={() => handleExportSummaryWorkbook('stats-filtered')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <FileSpreadsheet size={14} />
                  <span>Xuất Excel thống kê (.xlsx)</span>
                </button>
                <button
                  type="button"
                  disabled={teacherStats.filteredRecords.length === 0}
                  onClick={() => handleExportCsv('stats-filtered')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Download size={14} />
                  <span>CSV chi tiết lượt</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Lọc theo lớp
                </label>
                <select
                  aria-label="Lọc lớp thống kê"
                  value={statsClassFilter}
                  onChange={(e) => {
                    setStatsClassFilter(e.target.value);
                    setStatsStudentFilter('all');
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-slate-50"
                >
                  <option value="all">
                    Tất cả các lớp ({displayClasses.length} lớp)
                  </option>
                  {displayClasses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Lọc theo học sinh
                </label>
                <select
                  aria-label="Lọc học sinh thống kê"
                  value={statsStudentFilter}
                  onChange={(e) => setStatsStudentFilter(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="all">
                    Tất cả học sinh ({statsStudentOptions.length})
                  </option>
                  {statsStudentOptions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id} · {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Lọc theo bài học
                </label>
                <select
                  aria-label="Lọc bài học thống kê"
                  value={statsLessonFilter}
                  onChange={(e) => setStatsLessonFilter(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="all">Tất cả bài học</option>
                  {CURRICULUM_ITEMS.map((item) => {
                    const status = resolveLessonReadiness(
                      item,
                      ppctByItemId[item.id] || item.defaultPpct
                    );
                    const suffix =
                      status === 'completed'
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
                  Lọc theo nhiệm vụ
                </label>
                <select
                  aria-label="Lọc nhiệm vụ thống kê"
                  value={statsTaskFilter}
                  onChange={(e) => setStatsTaskFilter(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="all">Tất cả nhiệm vụ</option>
                  <option value="task-1">Nhiệm vụ 1 (Cơ bản)</option>
                  <option value="task-2">Nhiệm vụ 2 (Trung bình)</option>
                  <option value="task-3">Nhiệm vụ 3 (Nâng cao)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Khoảng thời gian
                </label>
                <select
                  aria-label="Lọc thời gian thống kê"
                  value={statsTimeRange}
                  onChange={(e) =>
                    setStatsTimeRange(e.target.value as TimeRangeFilter)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="all">Tất cả thời gian</option>
                  <option value="today">Hôm nay</option>
                  <option value="7days">7 ngày gần đây</option>
                  <option value="custom">Chọn khoảng ngày</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Loại dữ liệu
                </label>
                <select
                  aria-label="Lọc loại dữ liệu thống kê"
                  value={dataEnvFilter}
                  onChange={(e) =>
                    setDataEnvFilter(e.target.value as DataEnvironmentFilter)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="all">Tất cả nguồn dữ liệu</option>
                  <option value="sample-test">Dữ liệu kiểm thử</option>
                  <option value="classroom-pilot">
                    Dữ liệu triển khai thực tế
                  </option>
                </select>
              </div>
            </div>

            {statsTimeRange === 'custom' && (
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 text-xs">
                <span className="font-bold text-slate-700">Khoảng ngày:</span>
                <label className="inline-flex items-center gap-1.5">
                  <span>Từ ngày</span>
                  <input
                    type="date"
                    value={statsFromDate}
                    onChange={(e) => setStatsFromDate(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <span>Đến ngày</span>
                  <input
                    type="date"
                    value={statsToDate}
                    onChange={(e) => setStatsToDate(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </label>
              </div>
            )}

            {exportFeedback && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-emerald-900 flex items-center justify-between gap-2">
                <span>{exportFeedback}</span>
                <button
                  type="button"
                  onClick={() => setExportFeedback(null)}
                  className="p-1 text-emerald-700 cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            )}
          </div>

          {/* 4 chỉ số tổng quan theo bộ lọc */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="text-xs font-semibold text-slate-500">
                Tổng lượt thực hành
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {teacherStats.filteredRecords.length} lượt
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Trong {teacherStats.scopedStudents.length} HS đang lọc
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="text-xs font-semibold text-slate-500">
                Học sinh có tiến bộ (cùng nhiệm vụ)
              </div>
              <div className="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                {teacherStats.improvedStudents.length} HS
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Tăng điểm % trong cùng nhiệm vụ
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="text-xs font-semibold text-slate-500">
                Học sinh chưa hoàn thành
              </div>
              <div className="text-2xl font-extrabold text-amber-700 mt-1 tabular-nums">
                {teacherStats.unfinishedStudents.length} HS
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Chưa đủ 3/3 nhiệm vụ{' '}
                {statsLessonFilter === 'all'
                  ? 'theo bộ lọc'
                  : getLessonShortLabel(statsLessonFilter)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="text-xs font-semibold text-slate-500">
                Thao tác đúng / Lỗi phát sinh
              </div>
              <div className="text-2xl font-extrabold mt-1 tabular-nums">
                <span className="text-emerald-700">
                  {teacherStats.totalCorrectActions}
                </span>{' '}
                /{' '}
                <span className="text-rose-600">
                  {teacherStats.totalWrongActions}
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Cộng từng lượt, không cộng trùng
              </div>
            </div>
          </div>

          {/* Biểu đồ đường tiến bộ theo từng lượt của cùng một nhiệm vụ */}
          <TaskProgressLineChart
            records={teacherStats.filteredRecords}
            lessonId={statsLessonFilter}
            studentNameById={studentNameById}
            showStudentColumn
            controlledTaskId={statsTaskFilter}
            title="Biểu đồ đường tiến bộ qua từng lượt (theo từng nhiệm vụ & tiêu chí)"
            subtitle="Chọn Nhiệm vụ 1, 2 hoặc 3 để xem biểu đồ đường tỷ lệ hoàn thành, số lần thử, số lỗi và gợi ý theo đúng từng lượt thực hành."
          />

          {/* BẢNG THEO DÕI KHẢ NĂNG TỰ SỬA LỖI TOÀN BỘ LỚP / BỘ LỌC */}
          <SelfCorrectionTable
            entries={teacherStats.selfCorrectionRecords}
            summary={teacherStats.selfCorrectionSummary}
            showStudentColumn
            title="Bảng theo dõi khả năng tự sửa lỗi của học sinh"
            subtitle="Ghi nhận nhiệm vụ Chưa hoàn thành ở lần kiểm tra trước và kết quả sau khi học sinh thực hiện lại (phân biệt có dùng gợi ý vs không bấm nút gợi ý trên phần mềm)."
          />

          {/* 2 bảng danh sách: Học sinh có tiến bộ & Học sinh chưa hoàn thành */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
            {/* Danh sách học sinh có tiến bộ */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp size={18} className="text-emerald-600" />
                  <span>
                    Học sinh có tiến bộ cùng nhiệm vụ (
                    {teacherStats.improvedStudents.length})
                  </span>
                </h2>
                <span className="text-xs text-slate-500">
                  ≥ 2 lượt trên cùng nhiệm vụ
                </span>
              </div>

              {teacherStats.improvedStudents.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  Chưa có học sinh nào có ≥ 2 lượt trên cùng một nhiệm vụ thể hiện tiến bộ trong bộ lọc hiện tại (không so sánh chéo giữa các nhiệm vụ khác độ khó).
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                        <th className="py-2.5 px-3.5">Học sinh / Lớp</th>
                        <th className="py-2.5 px-3.5">Cùng nhiệm vụ (Đầu → Sau)</th>
                        <th className="py-2.5 px-3.5 text-right">Mức thay đổi</th>
                        <th className="py-2.5 px-3.5 text-right">Lượt / Gợi ý</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {teacherStats.improvedStudents.map((item) => (
                        <tr
                          key={`${item.student.id}-${item.taskId}`}
                          className="hover:bg-emerald-50/30"
                        >
                          <td className="py-3 px-3.5">
                            <div className="font-bold text-slate-900">
                              {item.student.name}
                            </div>
                            <div className="text-xs text-slate-500 font-mono">
                              {item.student.id} · {item.student.classId}
                            </div>
                          </td>
                          <td className="py-3 px-3.5 text-xs text-slate-700">
                            <div className="font-semibold text-violet-700">
                              {item.taskTitle}{' '}
                              <span className="font-mono text-[11px] text-slate-500">
                                ({item.criteriaVersion})
                              </span>
                            </div>
                            <div>Đầu: {item.firstSummary}</div>
                            <div className="font-semibold text-emerald-800">
                              Sau: {item.latestSummary}
                            </div>
                          </td>
                          <td className="py-3 px-3.5 text-right font-extrabold text-emerald-700 tabular-nums whitespace-nowrap">
                            {formatPercentagePointsDelta(
                              item.deltaPercentagePoints
                            )}
                          </td>
                          <td className="py-3 px-3.5 text-right text-xs text-slate-600 tabular-nums whitespace-nowrap">
                            {item.taskRunsCount} lượt NV · {item.totalHintsUsed} gợi ý
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Danh sách học sinh chưa hoàn thành */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Clock size={18} className="text-amber-600" />
                  <span>
                    Danh sách học sinh chưa hoàn thành (
                    {teacherStats.unfinishedStudents.length})
                  </span>
                </h2>
                <span className="text-xs text-slate-500">
                  Mục tiêu: 3/3 nhiệm vụ{' '}
                  {statsLessonFilter === 'all'
                    ? 'theo bộ lọc'
                    : getLessonShortLabel(statsLessonFilter)}
                </span>
              </div>

              {teacherStats.unfinishedStudents.length === 0 ? (
                <div className="p-6 text-center text-sm text-emerald-700 font-medium">
                  Tất cả học sinh trong bộ lọc hiện tại đều đã hoàn thành 3/3
                  nhiệm vụ{' '}
                  {statsLessonFilter === 'all'
                    ? 'đã chọn'
                    : getLessonShortLabel(statsLessonFilter)}
                  !
                </div>
              ) : (
                <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="sticky top-0 bg-slate-50 z-10">
                      <tr className="border-b border-slate-200 text-xs font-bold text-slate-600">
                        <th className="py-2.5 px-3.5">Học sinh / Lớp</th>
                        <th className="py-2.5 px-3.5">Trạng thái</th>
                        <th className="py-2.5 px-3.5 text-right">Đã thử</th>
                        <th className="py-2.5 px-3.5">Ghi chú gần nhất</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {teacherStats.unfinishedStudents.map((item) => (
                        <tr
                          key={item.student.id}
                          className="hover:bg-amber-50/30"
                        >
                          <td className="py-3 px-3.5">
                            <div className="font-bold text-slate-900">
                              {item.student.name}
                            </div>
                            <div className="text-xs text-slate-500 font-mono">
                              {item.student.id} · {item.student.classId}
                            </div>
                          </td>
                          <td className="py-3 px-3.5 text-xs font-bold text-amber-700">
                            {item.statusLabel}
                          </td>
                          <td className="py-3 px-3.5 text-right text-xs text-slate-700 tabular-nums whitespace-nowrap">
                            {item.runsCount} lượt
                          </td>
                          <td className="py-3 px-3.5 text-xs text-slate-600 max-w-[200px]">
                            {item.lastErrorNote || item.latestResultText}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MỤC 5: XUẤT / TỔNG HỢP NHIỀU FILE MINH CHỨNG & SAO LƯU CỤC BỘ */}
      {section === 'export' && (
        <div className="space-y-6">
          {/* Phần 5A: Xuất bảng tổng hợp Excel SKKN & minh chứng chi tiết */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    1. Xuất báo cáo Excel 5 sheet & dữ liệu minh chứng
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Xuất báo cáo Excel theo <strong>từng lớp</strong> hoặc <strong>toàn bộ {simulatedClasses.length} lớp</strong> gồm đầy đủ các sheet: <strong>Tổng hợp kết quả</strong>, <strong>Chi tiết từng lượt thực hành</strong>, <strong>Tiến bộ theo từng nhiệm vụ</strong>, <strong>Kỹ năng cần hỗ trợ</strong>, <strong>Theo dõi nộp bài</strong> (kèm Theo dõi tự sửa lỗi).
                  </p>
                </div>

              <div className="flex items-center gap-2 shrink-0">
                <label className="text-xs font-bold text-slate-700">
                  Nguồn dữ liệu xuất:
                </label>
                <select
                  aria-label="Chọn nguồn dữ liệu khi xuất"
                  value={dataEnvFilter}
                  onChange={(e) =>
                    setDataEnvFilter(e.target.value as DataEnvironmentFilter)
                  }
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold bg-slate-50"
                >
                  <option value="all">Tất cả nguồn dữ liệu</option>
                  <option value="sample-test">Chỉ dữ liệu kiểm thử</option>
                  <option value="classroom-pilot">
                    Chỉ dữ liệu triển khai thực tế
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Theo lớp đang chọn */}
              <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/50 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-bold text-slate-900">
                    Theo lớp: {activeClass?.name}
                  </div>
                  <select
                    aria-label="Chọn lớp cần xuất"
                    value={activeClass?.id || ''}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                  >
                    {displayClasses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-xs text-slate-600 tabular-nums">
                  Có <strong>{classRecords.length}</strong> bản ghi phù hợp bộ lọc.
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={simulatedStudents.every(
                      (s) => s.classId !== activeClass?.id
                    )}
                    onClick={() => handleExportSummaryWorkbook('class')}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FileSpreadsheet size={14} />
                    <span>Xuất báo cáo Excel lớp này</span>
                  </button>
                  <button
                    type="button"
                    disabled={classRecords.length === 0}
                    onClick={() => handleExportCsv('class')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Download size={14} />
                    <span>CSV chi tiết</span>
                  </button>
                  <button
                    type="button"
                    disabled={classRecords.length === 0}
                    onClick={() => handleExportExcel('class')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-600 bg-white text-emerald-700 text-xs font-bold hover:bg-emerald-50 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FileSpreadsheet size={14} />
                    <span>Excel chi tiết</span>
                  </button>
                </div>
              </div>

              {/* Toàn bộ 8 lớp */}
              <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/50 space-y-3">
                <div className="text-sm font-bold text-slate-900">
                  Toàn bộ {simulatedClasses.length} lớp khối 5
                </div>
                <div className="text-xs text-slate-600 tabular-nums">
                  Có <strong>{envScopedAllRecords.length}</strong> bản ghi phù hợp bộ lọc ({simulatedStudents.length} học sinh).
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={simulatedStudents.length === 0}
                    onClick={() => handleExportSummaryWorkbook('all')}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FileSpreadsheet size={14} />
                    <span>Xuất báo cáo Excel cả {simulatedClasses.length} lớp</span>
                  </button>
                  <button
                    type="button"
                    disabled={envScopedAllRecords.length === 0}
                    onClick={() => handleExportCsv('all')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Download size={14} />
                    <span>CSV toàn bộ</span>
                  </button>
                  <button
                    type="button"
                    disabled={envScopedAllRecords.length === 0}
                    onClick={() => handleExportExcel('all')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-600 bg-white text-emerald-700 text-xs font-bold hover:bg-emerald-50 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FileSpreadsheet size={14} />
                    <span>Excel toàn bộ</span>
                  </button>
                </div>
              </div>

              {/* Xuất kết quả từng học sinh (JSON / CSV) */}
              {(() => {
                const effectiveExportStudentId = simulatedStudents.some(
                  (s) => s.id === exportStudentId
                )
                  ? exportStudentId
                  : simulatedStudents[0]?.id || '';
                const hasRecordsForStudent =
                  effectiveExportStudentId !== '' &&
                  envScopedAllRecords.some(
                    (r) => r.studentId === effectiveExportStudentId
                  );

                return (
                  <div className="border border-slate-200 rounded-2xl p-5 bg-blue-50/40 space-y-3">
                    <div className="text-sm font-bold text-slate-900">
                      Xuất kết quả từng mã học sinh
                    </div>
                    <select
                      aria-label="Chọn học sinh để xuất file kết quả"
                      value={effectiveExportStudentId}
                      onChange={(e) => setExportStudentId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800"
                    >
                      {displayStudents.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.id} · {s.name} ({s.classId})
                        </option>
                      ))}
                    </select>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={!hasRecordsForStudent}
                        onClick={() => {
                          const stu = displayStudents.find(
                            (s) => s.id === effectiveExportStudentId
                          );
                          if (!stu) return;
                          const clsName =
                            displayClasses.find((c) => c.id === stu.classId)
                              ?.name || stu.classId;
                          const ok = exportStudentResultsToJson(
                            stu,
                            clsName,
                            envScopedAllRecords
                          );
                          setExportFeedback(
                            ok
                              ? `Đã xuất file JSON kết quả cho mã ${stu.id} (không đưa họ tên thật vào tệp).`
                              : 'Học sinh này chưa có lượt thực hành nào.'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Download size={14} />
                        <span>Xuất JSON</span>
                      </button>
                      <button
                        type="button"
                        disabled={!hasRecordsForStudent}
                        onClick={() => {
                          const stu = simulatedStudents.find(
                            (s) => s.id === effectiveExportStudentId
                          );
                          if (!stu) return;
                          const ok = exportStudentResultsToCsv(
                            stu,
                            envScopedAllRecords
                          );
                          setExportFeedback(
                            ok
                              ? `Đã xuất file CSV kết quả cho mã ${stu.id}.`
                              : 'Học sinh này chưa có lượt thực hành nào.'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <FileSpreadsheet size={14} />
                        <span>Xuất CSV</span>
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>

            {practiceRecords.length === 0 && (
              <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                Các nút xuất chi tiết đang tạm khóa vì chưa có bản ghi thực hành nào được lưu. Hãy thực hiện ít nhất 1 lượt kiểm tra ở <strong>Bài 4 – Cây thư mục</strong> hoặc thu nhận các tệp kết quả từ học sinh ở mục <strong>Thu nhận &amp; Nộp bài</strong>.
              </div>
            )}

            {exportFeedback && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900 flex items-center justify-between">
                <span>{exportFeedback}</span>
                <button
                  type="button"
                  onClick={() => setExportFeedback(null)}
                  className="p-1 text-emerald-700 cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            )}
          </div>

          {/* Phần 5B: Liên kết nhanh sang Thu nhận kết quả hàng loạt (kéo thả nhiều file JSON / CSV) */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FolderInput size={18} className="text-blue-700" />
                <span>2. Thu nhận kết quả hàng loạt &amp; Bảng theo dõi nộp bài</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Kéo thả hoặc chọn nhiều tệp JSON/CSV từ các máy tính học sinh cùng lúc, kiểm tra trùng theo <code>recordId</code> và theo dõi trạng thái nộp bài của từng lớp.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSection('intake')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 shrink-0 cursor-pointer"
            >
              <FolderInput size={16} />
              <span>Mở Thu nhận &amp; Nộp bài</span>
            </button>
          </div>

          {/* Phần 5C: Sao lưu & Khôi phục dữ liệu cục bộ (kiểm tra trùng lặp trước khi khôi phục) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <HardDrive size={20} className="text-violet-700" />
                  <span>
                    3. Sao lưu & Khôi phục toàn bộ dữ liệu cục bộ trên máy này
                  </span>
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Tạo tệp sao lưu <code>.json</code> chứa toàn bộ lớp, danh sách học sinh, lịch sử thực hành và PPCT. Khi khôi phục mặc định dùng chế độ <strong>Gộp thêm có kiểm tra trùng lặp</strong> (theo <code>recordId</code> và lượt thực hành) để bảo toàn dữ liệu hiện có.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    exportLocalBackupJson(fullAppState);
                    setBackupNotice(
                      `Đã tải bản sao lưu toàn bộ dữ liệu cục bộ (${simulatedClasses.length} lớp, ${simulatedStudents.length} HS, ${practiceRecords.length} lượt thực hành).`
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 text-white text-xs sm:text-sm font-bold hover:bg-violet-700 cursor-pointer"
                >
                  <Download size={15} />
                  <span>Tải bản sao lưu (.json)</span>
                </button>

                <input
                  ref={backupInputRef}
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const text = await file.text();
                    const parsed = parseLocalBackupJson(text);
                    setBackupPreview(parsed);
                    setConfirmReplaceBackup(false);
                    setBackupNotice(null);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => backupInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
                >
                  <Upload size={15} />
                  <span>Chọn tệp sao lưu để khôi phục</span>
                </button>
              </div>
            </div>

            {backupPreview && (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                {!backupPreview.valid || !backupPreview.backupState ? (
                  <div className="text-sm text-rose-800 font-semibold">
                    {backupPreview.error}
                  </div>
                ) : (
                  (() => {
                    const mergePreview = previewBackupMerge(
                      fullAppState,
                      backupPreview.backupState
                    );
                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-sm font-bold text-slate-900">
                            Xem trước tệp sao lưu{' '}
                            {backupPreview.exportedAt
                              ? `(lúc ${formatDateTimeVN(backupPreview.exportedAt)})`
                              : ''}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setBackupPreview(null);
                              setConfirmReplaceBackup(false);
                            }}
                            className="text-xs font-semibold text-slate-600 cursor-pointer"
                          >
                            Đóng
                          </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div className="bg-white border border-slate-200 rounded-xl p-3">
                            <div className="text-slate-500">Số lớp trong file</div>
                            <div className="text-lg font-extrabold text-slate-900 tabular-nums">
                              {backupPreview.counts?.classes}
                            </div>
                            <div className="text-[11px] text-slate-600 tabular-nums">
                              Mới: +{mergePreview.newClassesCount} · Đã có:{' '}
                              {mergePreview.existingClassesCount}
                            </div>
                          </div>
                          <div className="bg-white border border-slate-200 rounded-xl p-3">
                            <div className="text-slate-500">Số HS trong file</div>
                            <div className="text-lg font-extrabold text-slate-900 tabular-nums">
                              {backupPreview.counts?.students}
                            </div>
                            <div className="text-[11px] text-slate-600 tabular-nums">
                              Mới: +{mergePreview.newStudentsCount} · Đã có:{' '}
                              {mergePreview.existingStudentsCount}
                            </div>
                          </div>
                          <div className="bg-white border border-emerald-200 rounded-xl p-3">
                            <div className="text-emerald-700 font-semibold">
                              Lượt thực hành mới
                            </div>
                            <div className="text-lg font-extrabold text-emerald-700 tabular-nums">
                              +{mergePreview.newRecordsCount} lượt
                            </div>
                            <div className="text-[11px] text-slate-500 tabular-nums">
                              Tổng trong file: {backupPreview.counts?.practiceRecords}
                            </div>
                          </div>
                          <div className="bg-white border border-amber-200 rounded-xl p-3">
                            <div className="text-amber-800 font-semibold">
                              Lượt trùng (sẽ bỏ qua)
                            </div>
                            <div className="text-lg font-extrabold text-amber-800 tabular-nums">
                              {mergePreview.duplicateRecordsCount} lượt
                            </div>
                            <div className="text-[11px] text-slate-500 tabular-nums">
                              PPCT duyệt: {backupPreview.counts?.approvedPpct}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              const res = onMergeLocalBackup(
                                backupPreview.backupState!
                              );
                              setBackupNotice(
                                `Đã gộp thêm an toàn: +${res.addedClasses} lớp, +${res.addedStudents} HS, +${res.addedRecords} lượt thực hành mới (bỏ qua ${res.skippedDuplicateRecords} lượt trùng; dữ liệu hiện có được giữ nguyên).`
                              );
                              setBackupPreview(null);
                            }}
                            className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 cursor-pointer"
                          >
                            Khôi phục dạng Gộp thêm (+{mergePreview.newRecordsCount}{' '}
                            lượt mới, bỏ qua {mergePreview.duplicateRecordsCount}{' '}
                            trùng)
                          </button>

                          {!confirmReplaceBackup ? (
                            <button
                              type="button"
                              onClick={() => setConfirmReplaceBackup(true)}
                              className="px-4 py-2.5 rounded-xl border border-rose-300 bg-white text-rose-700 text-xs sm:text-sm font-semibold hover:bg-rose-50 cursor-pointer"
                            >
                              Khôi phục thay thế toàn bộ máy này...
                            </button>
                          ) : (
                            <div className="flex flex-wrap items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                              <span className="text-xs font-bold text-rose-900">
                                Xác nhận thay thế toàn bộ dữ liệu hiện tại?
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  onReplaceLocalBackup(
                                    backupPreview.backupState!
                                  );
                                  setBackupNotice(
                                    'Đã khôi phục toàn bộ dữ liệu từ tệp sao lưu.'
                                  );
                                  setBackupPreview(null);
                                  setConfirmReplaceBackup(false);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                              >
                                Đồng ý thay thế
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmReplaceBackup(false)}
                                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                              >
                                Hủy
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    );
                  })()
                )}
              </div>
            )}

            {backupNotice && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900 flex items-center justify-between">
                <span>{backupNotice}</span>
                <button
                  type="button"
                  onClick={() => setBackupNotice(null)}
                  className="p-1 text-emerald-700 cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MỤC 6: ĐỐI CHIẾU & CHỈNH SỬA PPCT + VIDEO / MÃ QR */}
      {section === 'ppct' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs text-slate-500">Danh mục PPCT chuẩn</div>
              <div className="text-lg font-extrabold text-slate-900 mt-0.5 tabular-nums">
                6 chủ đề · 16 bài + 2 ôn tập
              </div>
            </div>
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-emerald-800">
                Đã hoàn thiện
              </div>
              <div className="text-lg font-extrabold text-emerald-700 mt-0.5 tabular-nums">
                {ppctStatusCounts.completed} mục
              </div>
            </div>
            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-blue-800">
                Đang xây dựng
              </div>
              <div className="text-lg font-extrabold text-blue-700 mt-0.5 tabular-nums">
                {ppctStatusCounts.inProgress} mục
              </div>
            </div>
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-amber-800">
                Chờ giáo viên duyệt
              </div>
              <div className="text-lg font-extrabold text-amber-700 mt-0.5 tabular-nums">
                {ppctStatusCounts.pendingApproval} mục
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  Chủ đề:
                </span>
                <select
                  value={ppctTopicFilter}
                  onChange={(e) => setPpctTopicFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option value="all">Tất cả (16 bài + 2 Ôn tập)</option>
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                  <option value="on-tap">Ôn tập học kỳ I & II</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  Trạng thái:
                </span>
                <select
                  value={ppctReadinessFilter}
                  onChange={(e) =>
                    setPpctReadinessFilter(
                      e.target.value as 'all' | LessonReadinessStatus
                    )
                  }
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="completed">Đã hoàn thiện</option>
                  <option value="in-progress">Đang xây dựng</option>
                  <option value="pending-approval">Chờ giáo viên duyệt</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={onResetPpctToDefault}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Khôi phục PPCT mặc định</span>
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                    <th className="py-3 px-4">Bài học / Ôn tập</th>
                    <th className="py-3 px-4">Số tiết & Tuần học</th>
                    <th className="py-3 px-4">Mục tiêu & Năng lực số</th>
                    <th className="py-3 px-4">Video & Mã QR tự học</th>
                    <th className="py-3 px-4">Trạng thái</th>
                    <th className="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {filteredPpctItems.map((item) => {
                    const meta = ppctByItemId[item.id] || item.defaultPpct;
                    const status = resolveLessonReadiness(item, meta);
                    const statusLabel = getLessonReadinessLabel(status);
                    const hasVideo = Boolean(
                      normalizeSafeExternalUrl(meta.selfStudyVideoUrl)
                    );
                    const hasQr = Boolean(
                      normalizeSafeExternalUrl(meta.qrTargetUrl) ||
                        hasVideo ||
                        meta.qrImageDataUrl
                    );

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/70 align-top">
                        <td className="py-3.5 px-4 min-w-[210px]">
                          <div className="font-bold text-slate-900">
                            {item.numberLabel} – {item.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            <span className="font-mono">{item.code}</span> · Thứ tự{' '}
                            <span className="tabular-nums">{item.order}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 min-w-[150px]">
                          <div className="font-semibold text-slate-800">
                            {meta.periods}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {meta.week}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-700 max-w-sm space-y-1">
                          <div>{meta.objectives}</div>
                          <div className="text-slate-500">
                            <strong>NLS:</strong> {meta.digitalCompetency}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 min-w-[160px] text-xs">
                          <div className="space-y-1">
                            <div
                              className={`inline-flex items-center gap-1 font-semibold ${
                                hasVideo ? 'text-blue-700' : 'text-slate-500'
                              }`}
                            >
                              <Video size={13} />
                              <span>
                                {hasVideo ? 'Đã gắn link Video' : 'Chưa gắn Video'}
                              </span>
                            </div>
                            <div
                              className={`flex items-center gap-1 font-semibold ${
                                hasQr ? 'text-emerald-700' : 'text-slate-500'
                              }`}
                            >
                              <QrCode size={13} />
                              <span>
                                {hasQr ? 'Sẵn sàng Mã QR' : 'Chưa gắn Mã QR'}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {status === 'completed' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <CheckCircle2 size={14} />
                              <span>{statusLabel}</span>
                            </span>
                          ) : status === 'in-progress' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                              <Hammer size={14} />
                              <span>{statusLabel}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                              <Clock size={14} />
                              <span>{statusLabel}</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditPpct(item.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-50 text-violet-700 text-xs font-bold hover:bg-violet-100 cursor-pointer"
                          >
                            <Pencil size={13} />
                            <span>Chỉnh sửa / Video & QR</span>
                          </button>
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

      {/* Modal chỉnh sửa PPCT */}
      {editingItemId && ppctDraft && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={saveEditPpct}
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="text-xs font-semibold text-violet-700">
                  Đối chiếu PPCT · {SCHOOL_CONTEXT.schoolName}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {CURRICULUM_ITEMS.find((i) => i.id === editingItemId)?.numberLabel}{' '}
                  – {CURRICULUM_ITEMS.find((i) => i.id === editingItemId)?.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingItemId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Số tiết
                </label>
                <input
                  type="text"
                  value={ppctDraft.periods}
                  onChange={(e) =>
                    setPpctDraft({ ...ppctDraft, periods: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Tuần học
                </label>
                <input
                  type="text"
                  value={ppctDraft.week}
                  onChange={(e) =>
                    setPpctDraft({ ...ppctDraft, week: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Mục tiêu bài học
              </label>
              <textarea
                rows={2}
                value={ppctDraft.objectives}
                onChange={(e) =>
                  setPpctDraft({ ...ppctDraft, objectives: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Năng lực số
              </label>
              <textarea
                rows={2}
                value={ppctDraft.digitalCompetency}
                onChange={(e) =>
                  setPpctDraft({
                    ...ppctDraft,
                    digitalCompetency: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Nội dung tích hợp AI
              </label>
              <textarea
                rows={2}
                value={ppctDraft.aiIntegration}
                onChange={(e) =>
                  setPpctDraft({ ...ppctDraft, aiIntegration: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Trạng thái bài học (Phân biệt 3 mức rõ ràng)
              </label>
              <select
                value={ppctDraft.readinessStatus || 'pending-approval'}
                onChange={(e) => {
                  const nextStatus = e.target.value as LessonReadinessStatus;
                  setPpctDraft({
                    ...ppctDraft,
                    readinessStatus: nextStatus,
                    approved: nextStatus === 'completed',
                  });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="pending-approval">Chờ giáo viên duyệt</option>
                <option value="in-progress">Đang xây dựng</option>
                <option
                  value="completed"
                  disabled={
                    !CURRICULUM_ITEMS.find((i) => i.id === editingItemId)
                      ?.hasSampleContent
                  }
                >
                  Đã hoàn thiện (Chỉ mở khi đã có đủ nội dung 4 hoạt động)
                </option>
              </select>
              {!CURRICULUM_ITEMS.find((i) => i.id === editingItemId)
                ?.hasSampleContent && (
                <p className="text-[11px] text-slate-500">
                  Bài học này chưa triển khai nội dung chi tiết 4 hoạt động nên chỉ dùng trạng thái Chờ giáo viên duyệt hoặc Đang xây dựng.
                </p>
              )}
            </div>

            {/* Gắn đường dẫn Video hướng dẫn tự học & Mã QR */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Video size={15} className="text-blue-700" />
                  <span>Gắn đường dẫn Video hướng dẫn tự học & Mã QR</span>
                </div>
                {(ppctDraft.selfStudyVideoUrl ||
                  ppctDraft.qrTargetUrl ||
                  ppctDraft.qrImageDataUrl) && (
                  <button
                    type="button"
                    onClick={() => {
                      setPpctDraft({
                        ...ppctDraft,
                        selfStudyVideoUrl: '',
                        selfStudyVideoTitle: '',
                        qrTargetUrl: '',
                        qrImageDataUrl: '',
                        qrCaption: '',
                      });
                      setDraftQrPreviewUrl('');
                    }}
                    className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
                  >
                    Xóa Video / QR
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">
                    Tiêu đề Video tự học (tùy chọn)
                  </label>
                  <input
                    type="text"
                    value={ppctDraft.selfStudyVideoTitle || ''}
                    onChange={(e) =>
                      setPpctDraft({
                        ...ppctDraft,
                        selfStudyVideoTitle: e.target.value,
                      })
                    }
                    placeholder="Ví dụ: Hướng dẫn tạo cây thư mục"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">
                    Đường dẫn Video (https://...)
                  </label>
                  <input
                    type="url"
                    value={ppctDraft.selfStudyVideoUrl || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPpctDraft({ ...ppctDraft, selfStudyVideoUrl: val });
                      void refreshDraftQrPreview(val, ppctDraft.qrTargetUrl);
                    }}
                    placeholder="Dán link video do giáo viên chuẩn bị"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700">
                      Liên kết tạo Mã QR (để trống sẽ tự lấy theo link Video)
                    </label>
                    <input
                      type="url"
                      value={ppctDraft.qrTargetUrl || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPpctDraft({ ...ppctDraft, qrTargetUrl: val });
                        void refreshDraftQrPreview(
                          ppctDraft.selfStudyVideoUrl,
                          val
                        );
                      }}
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700">
                      Ghi chú dưới mã QR
                    </label>
                    <input
                      type="text"
                      value={ppctDraft.qrCaption || ''}
                      onChange={(e) =>
                        setPpctDraft({
                          ...ppctDraft,
                          qrCaption: e.target.value,
                        })
                      }
                      placeholder="Ví dụ: Quét mã QR để xem video ôn bài ở nhà"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    />
                  </div>
                  <div className="pt-0.5">
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 cursor-pointer hover:underline">
                      <Upload size={13} />
                      <span>Hoặc tải ảnh mã QR có sẵn (.png/.jpg)</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              setPpctDraft({
                                ...ppctDraft,
                                qrImageDataUrl: reader.result,
                              });
                            }
                          };
                          reader.readAsDataURL(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2">
                  {ppctDraft.qrImageDataUrl || draftQrPreviewUrl ? (
                    <>
                      <img
                        src={ppctDraft.qrImageDataUrl || draftQrPreviewUrl}
                        alt="Xem trước mã QR tự học"
                        referrerPolicy="no-referrer"
                        className="w-24 h-24 object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const target =
                            ppctDraft.qrImageDataUrl ||
                            normalizeSafeExternalUrl(ppctDraft.qrTargetUrl) ||
                            normalizeSafeExternalUrl(
                              ppctDraft.selfStudyVideoUrl
                            ) ||
                            '';
                          if (target) {
                            void downloadQrCodePng(
                              target,
                              `qr_${editingItemId}.png`
                            );
                          }
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Download size={12} />
                        <span>Tải ảnh QR (.png)</span>
                      </button>
                    </>
                  ) : (
                    <div className="py-4 text-xs text-slate-500">
                      <QrCode size={28} className="mx-auto text-slate-300 mb-1" />
                      <span>Nhập link hợp lệ để tạo mã QR</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {ppctEditError && (
              <div className="bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-rose-800">
                {ppctEditError}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setEditingItemId(null);
                  setPpctEditError(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 cursor-pointer"
              >
                <Save size={15} />
                <span>Lưu cập nhật PPCT</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal sửa tên lớp & năm học (giữ nguyên mã lớp nội bộ) */}
      {editingClassId && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-class-modal-title"
        >
          <form
            onSubmit={handleSaveEditClass}
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3
                id="edit-class-modal-title"
                className="text-lg font-bold text-slate-900"
              >
                Sửa thông tin lớp học
              </h3>
              <button
                type="button"
                onClick={() => setEditingClassId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng hộp thoại sửa lớp"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Mã lớp nội bộ (giữ nguyên)
              </label>
              <input
                type="text"
                value={editingClassId}
                disabled
                readOnly
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 text-sm font-mono font-bold cursor-not-allowed"
              />
              <p className="text-[11px] text-slate-500">
                Mã lớp nội bộ được giữ cố định để bảo toàn danh sách học sinh,
                lịch sử thực hành và các tệp JSON/Excel đã xuất.
              </p>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Tên lớp
              </label>
              <input
                type="text"
                required
                value={editClassName}
                onChange={(e) => setEditClassName(e.target.value)}
                placeholder="Ví dụ: Lớp 5/1"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Năm học
              </label>
              <input
                type="text"
                required
                value={editClassYear}
                onChange={(e) => setEditClassYear(e.target.value)}
                placeholder={CURRENT_SCHOOL_YEAR}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingClassId(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
              >
                <Save size={15} />
                <span>Lưu thay đổi</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal nhập học sinh từ Excel */}
      {showExcelImportModal && (
        <StudentExcelImportModal
          existingClasses={displayClasses}
          existingStudents={simulatedStudents}
          recordingEnvironment={recordingEnvironment}
          onClose={() => setShowExcelImportModal(false)}
          onCommitImport={(payload) => {
            onCommitExcelImport(payload);
            setShowExcelImportModal(false);
            setImportSuccessNotice(
              `Đã nhập thành công: thêm mới ${payload.studentsToInsert.length} học sinh, cập nhật ${payload.studentsToUpdate.length} học sinh, tạo mới ${payload.newClassesToCreate.length} lớp (bỏ qua ${payload.skippedCount} dòng trùng/lỗi).`
            );
          }}
        />
      )}

      {/* Modal chỉnh sửa thông tin & chuyển lớp học sinh */}
      {editingStudentOrigId && studentDraft && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!studentDraft.id.trim() || !studentDraft.name.trim()) return;
              onUpdateSimulatedStudent(editingStudentOrigId, {
                ...studentDraft,
                id: studentDraft.id.trim(),
                name: studentDraft.name.trim(),
              });
              setImportSuccessNotice(
                `Đã cập nhật thông tin cho "${studentDraft.name.trim()}".`
              );
              setEditingStudentOrigId(null);
              setStudentDraft(null);
            }}
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                Chỉnh sửa & Chuyển lớp học sinh
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingStudentOrigId(null);
                  setStudentDraft(null);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1 space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  STT
                </label>
                <input
                  type="number"
                  min={1}
                  value={studentDraft.stt ?? ''}
                  onChange={(e) =>
                    setStudentDraft({
                      ...studentDraft,
                      stt: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="col-span-2 space-y-1">
                <label className="block text-xs font-bold text-slate-700">
                  Mã học sinh
                </label>
                <input
                  type="text"
                  required
                  value={studentDraft.id}
                  onChange={(e) =>
                    setStudentDraft({ ...studentDraft, id: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                {isPilotMode ? 'Họ và tên / Tên hiển thị' : 'Họ và tên (giả lập)'}
              </label>
              <input
                type="text"
                required
                value={studentDraft.name}
                onChange={(e) =>
                  setStudentDraft({ ...studentDraft, name: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Lớp hiện tại
              </label>
              <select
                value={studentDraft.classId}
                onChange={(e) =>
                  setStudentDraft({ ...studentDraft, classId: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {displayClasses.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name} ({cls.id})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setEditingStudentOrigId(null);
                  setStudentDraft(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
              >
                <Save size={15} />
                <span>Lưu thay đổi</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
