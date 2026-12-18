import * as XLSX from 'xlsx';
import {
  ActiveStudentSession,
  FSNode,
  LocalAppState,
  PracticeAttemptRecord,
  SelfAssessmentState,
  SimulatedClass,
  SimulatedStudent,
  TaskProgress,
} from '../types/curriculum';
import {
  CURRICULUM_ITEMS,
  SIMULATED_CLASSES,
  createDefaultPpctMap,
} from '../data/curriculum16';
import {
  SANDBOX_INITIAL_NODES,
  createInitialTaskProgressMap,
  createInitialTaskTrees,
} from '../data/lesson4';
import {
  getLessonAssessmentSpec,
  getLessonShortLabel,
} from '../data/lessonRegistry';
import {
  computeSelfCorrectionRecords,
  computeSubmissionTracking,
  formatPercentagePointsDelta,
  getRecordCriteriaVersion,
  getRecordDataEnvironment,
  getRecordTurnCorrect,
  getRecordTurnErrors,
  getStudentProgressProfile,
} from './progressTracking';

export const STORAGE_KEY_V2 = 'tinhoc5_em_lam_chu_cong_nghe_v2';
const STORAGE_KEY_V1 = 'tinhoc5_em_lam_chu_cong_nghe_v1';
const SESSION_KEY_ACTIVE_STUDENT = 'tinhoc5_active_student_session_v1';
const SESSION_KEY_STUDENT_RECORDS = 'tinhoc5_active_session_records_v1';

export function loadActiveStudentSession(): ActiveStudentSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY_ACTIVE_STUDENT);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveStudentSession>;
    if (!parsed.studentId || !parsed.classId || !parsed.sessionId) return null;
    return parsed as ActiveStudentSession;
  } catch {
    return null;
  }
}

export function saveActiveStudentSession(
  session: ActiveStudentSession | null
): void {
  try {
    if (!session) {
      window.sessionStorage.removeItem(SESSION_KEY_ACTIVE_STUDENT);
    } else {
      window.sessionStorage.setItem(
        SESSION_KEY_ACTIVE_STUDENT,
        JSON.stringify(session)
      );
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn sessionStorage
  }
}

export function loadActiveSessionRecords(): PracticeAttemptRecord[] {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY_STUDENT_RECORDS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveActiveSessionRecords(
  records: PracticeAttemptRecord[]
): void {
  try {
    if (records.length === 0) {
      window.sessionStorage.removeItem(SESSION_KEY_STUDENT_RECORDS);
    } else {
      window.sessionStorage.setItem(
        SESSION_KEY_STUDENT_RECORDS,
        JSON.stringify(records)
      );
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn sessionStorage
  }
}

export function getDefaultLocalState(): LocalAppState {
  return {
    lessonId: 'bai-4',
    userMode: 'student',
    activeClassId: '',
    activeStudentId: '',
    // Máy mới: chỉ có mã học sinh ẩn danh, không chứa họ tên thật hay kết quả giả lập.
    // Dữ liệu đã có trên máy giáo viên tiếp tục được loadLocalAppState ưu tiên.
    recordingEnvironment: 'classroom-pilot',
    simulatedClasses: SIMULATED_CLASSES.map((c, index) => ({
      ...c,
      name: `Lớp 5/${index + 1}`,
      schoolYear: '2026–2027',
      note: 'Trường Tiểu học Thuận Giao · Năm học 2026–2027',
    })),
    simulatedStudents: [43, 41, 41, 41, 42, 41, 45, 42].flatMap((count, index) =>
      Array.from({ length: count }, (_, i) => {
        const id = `HS-5/${index + 1}-${String(i + 1).padStart(2, '0')}`;
        return { id, classId: `5A${index + 1}`, stt: i + 1, name: id, isSimulated: false };
      })
    ),
    ppctByItemId: createDefaultPpctMap(),
    practiceRecords: [],
    taskProgress: createInitialTaskProgressMap(),
    taskTrees: createInitialTaskTrees(),
    sandboxNodes: SANDBOX_INITIAL_NODES.map((n) => ({ ...n })),
    selfAssessment: {
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    },
  };
}

export function loadLocalAppState(): LocalAppState {
  const fallback = getDefaultLocalState();
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<LocalAppState>;
      const mergedPpct = { ...fallback.ppctByItemId };
      if (parsed.ppctByItemId) {
        for (const item of CURRICULUM_ITEMS) {
          const savedPpct = parsed.ppctByItemId[item.id];
          if (savedPpct) {
            const isLegacyPlaceholderNewLesson =
              (item.id === 'bai-1' &&
                (savedPpct.periods?.includes('Chờ đối chiếu') ||
                  savedPpct.objectives?.includes('chờ giáo viên rà soát'))) ||
              ((item.id === 'bai-2' ||
                item.id === 'bai-3' ||
                item.id === 'bai-5' ||
                item.id === 'bai-6' ||
                item.id === 'bai-7' ||
                item.id === 'bai-8a' ||
                item.id === 'bai-9a' ||
                item.id === 'bai-10' ||
                item.id === 'bai-11' ||
                item.id === 'bai-12' ||
                item.id === 'bai-13' ||
                item.id === 'bai-14' ||
                item.id === 'bai-15' ||
                item.id === 'bai-16') &&
                savedPpct.objectives?.includes('chờ giáo viên rà soát')) ||
              ((item.id === 'on-tap-hk1' || item.id === 'on-tap-hk2') &&
                (savedPpct.objectives?.includes('(chờ giáo viên duyệt)') ||
                  savedPpct.objectives?.includes('chờ giáo viên rà soát')));
            if (isLegacyPlaceholderNewLesson) {
              // Tự nâng cấp mô tả khung bài mới nhưng giữ nguyên link Video/QR giáo viên đã nhập (nếu có)
              mergedPpct[item.id] = {
                ...fallback.ppctByItemId[item.id],
                selfStudyVideoUrl: savedPpct.selfStudyVideoUrl || '',
                selfStudyVideoTitle: savedPpct.selfStudyVideoTitle || '',
                qrTargetUrl: savedPpct.qrTargetUrl || '',
                qrImageDataUrl: savedPpct.qrImageDataUrl || '',
                qrCaption: savedPpct.qrCaption || '',
              };
            } else {
              mergedPpct[item.id] = {
                ...fallback.ppctByItemId[item.id],
                ...savedPpct,
              };
            }
          }
        }
      }

      const loadedClasses =
        Array.isArray(parsed.simulatedClasses)
          ? parsed.simulatedClasses
          : fallback.simulatedClasses;

      const loadedStudents =
        Array.isArray(parsed.simulatedStudents)
          ? parsed.simulatedStudents
          : fallback.simulatedStudents;

      return {
        lessonId: parsed.lessonId || fallback.lessonId,
        userMode: 'student',
        activeClassId: '',
        activeStudentId: '',
        recordingEnvironment:
          parsed.recordingEnvironment === 'classroom-pilot'
            ? 'classroom-pilot'
            : 'sample-test',
        simulatedClasses: loadedClasses,
        simulatedStudents: loadedStudents,
        ppctByItemId: mergedPpct,
        practiceRecords: Array.isArray(parsed.practiceRecords)
          ? parsed.practiceRecords
          : fallback.practiceRecords,
        taskProgress: createInitialTaskProgressMap(),
        taskTrees: createInitialTaskTrees(),
        sandboxNodes: SANDBOX_INITIAL_NODES.map((n) => ({ ...n })),
        selfAssessment: {
          skills: {},
          quizAnswers: {},
          reflectionNote: '',
          updatedAt: null,
        },
      };
    }

    // Bảo toàn dữ liệu PPCT/lớp nếu người dùng có dữ liệu v1 trước đó
    const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      return fallback;
    }

    return fallback;
  } catch {
    return fallback;
  }
}

export function saveLocalAppState(state: LocalAppState): void {
  try {
    // Chỉ lưu bền vững dữ liệu chương trình, lớp, danh sách học sinh mẫu và lịch sử thực hành (không lưu hồ sơ phiên đang mở)
    const sanitizedForSharedDevice: LocalAppState = {
      ...state,
      userMode: 'student',
      activeClassId: '',
      activeStudentId: '',
      taskProgress: createInitialTaskProgressMap(),
      taskTrees: createInitialTaskTrees(),
      sandboxNodes: SANDBOX_INITIAL_NODES.map((n) => ({ ...n })),
      selfAssessment: {
        skills: {},
        quizAnswers: {},
        reflectionNote: '',
        updatedAt: null,
      },
    };
    window.localStorage.setItem(
      STORAGE_KEY_V2,
      JSON.stringify(sanitizedForSharedDevice)
    );
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export function clearLocalAppState(): LocalAppState {
  try {
    window.localStorage.removeItem(STORAGE_KEY_V2);
    window.localStorage.removeItem(STORAGE_KEY_V1);
    window.sessionStorage.removeItem(SESSION_KEY_ACTIVE_STUDENT);
    window.sessionStorage.removeItem(SESSION_KEY_STUDENT_RECORDS);
  } catch {
    // Ignore errors
  }
  return getDefaultLocalState();
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateTimeVN(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function computeCompletionStats(progressMap: Record<string, TaskProgress>) {
  const items = Object.values(progressMap);
  const completedCount = items.filter((item) => item.completed).length;
  const totalAttempts = items.reduce((acc, item) => acc + item.attempts, 0);
  const totalHints = items.reduce((acc, item) => acc + item.hintsUsed, 0);
  const totalSeconds = items.reduce((acc, item) => acc + item.elapsedSeconds, 0);
  return {
    totalTasks: items.length,
    completedCount,
    totalAttempts,
    totalHints,
    totalSeconds,
  };
}

export function computeSelfQuizScore(
  selfAssessment: SelfAssessmentState,
  correctIndices: Record<string, number>
): { answered: number; correct: number; total: number } {
  const keys = Object.keys(correctIndices);
  let answered = 0;
  let correct = 0;
  for (const key of keys) {
    if (typeof selfAssessment.quizAnswers[key] === 'number') {
      answered += 1;
      if (selfAssessment.quizAnswers[key] === correctIndices[key]) {
        correct += 1;
      }
    }
  }
  return { answered, correct, total: keys.length };
}

export function cloneNodes(nodes: FSNode[]): FSNode[] {
  return nodes.map((node) => ({ ...node }));
}

export function getStudentTaskSummary(
  records: PracticeAttemptRecord[],
  studentId: string,
  lessonId = 'bai-4'
) {
  const studentRecords = records.filter(
    (r) => r.studentId === studentId && r.lessonId === lessonId
  );
  const taskIds = getLessonAssessmentSpec(lessonId).tasks.map((t) => t.id);
  const completedTaskIds = new Set(
    studentRecords
      .filter((r) => r.completionStatus === 'Hoàn thành')
      .map((r) => r.taskId)
  );

  const completionPercent =
    taskIds.length > 0
      ? Math.round((completedTaskIds.size / taskIds.length) * 100)
      : 0;

  return {
    totalRuns: studentRecords.length,
    completedTasksCount: completedTaskIds.size,
    totalTasksCount: taskIds.length,
    completionPercent,
    completedTaskIds,
    records: studentRecords,
  };
}

function getRecordProvenanceLabel(r: PracticeAttemptRecord): string {
  if (r.dataOrigin) return r.dataOrigin;
  if (getRecordDataEnvironment(r) === 'classroom-pilot') {
    return `Thực hành trực tiếp trên trình duyệt (localStorage: ${STORAGE_KEY_V2}) · Dữ liệu áp dụng thực tế 2026–2027`;
  }
  return r.isSimulatedTest
    ? 'Dữ liệu giả lập kiểm thử'
    : `Thực hành trực tiếp trên trình duyệt (localStorage: ${STORAGE_KEY_V2}) · Hồ sơ HS giả lập`;
}

function getDataEnvironmentLabel(r: PracticeAttemptRecord): string {
  return getRecordDataEnvironment(r) === 'classroom-pilot'
    ? 'Dữ liệu triển khai thực tế'
    : 'Dữ liệu kiểm thử';
}

export function exportPracticeRecordsToCsv(
  records: PracticeAttemptRecord[],
  studentNameById: Record<string, string>
): boolean {
  if (records.length === 0) return false;

  const headers = [
    'Mã bản ghi',
    'Mã phiên',
    'Mã lớp',
    'Mã học sinh',
    'Họ và tên',
    'Mã bài',
    'Mã nhiệm vụ',
    'Phiên bản tiêu chí',
    'Thời điểm bắt đầu',
    'Thời điểm kết thúc',
    'Thời lượng (giây)',
    'Số lần thử (tích lũy)',
    'Thao tác đúng (lượt)',
    'Lỗi phát sinh (lượt)',
    'Số lần dùng gợi ý (tích lũy)',
    'Mức gợi ý cao nhất',
    'Kết quả',
    'Trạng thái hoàn thành',
    'Loại dữ liệu',
    'Nguồn dữ liệu kiểm chứng',
    'Ghi chú lỗi gần nhất',
  ];

  const rows = records.map((r) => {
    const startText = formatDateTimeVN(r.startedAt || r.recordedAt);
    const endText = formatDateTimeVN(r.endedAt || r.recordedAt);
    const correctCount = getRecordTurnCorrect(r);
    const wrongCount = getRecordTurnErrors(r);
    const hintLevelText =
      r.maxHintLevelUsed && r.maxHintLevelUsed > 0
        ? `Mức ${r.maxHintLevelUsed}`
        : 'Không dùng';

    return [
      `"${r.recordId}"`,
      `"${(r.sessionId || '').replace(/"/g, '""')}"`,
      `"${r.classId}"`,
      `"${r.studentId}"`,
      `"${(studentNameById[r.studentId] || r.studentId).replace(/"/g, '""')}"`,
      `"${r.lessonId}"`,
      `"${r.taskId}"`,
      `"${getRecordCriteriaVersion(r)}"`,
      `"${startText}"`,
      `"${endText}"`,
      typeof r.turnDurationSeconds === 'number'
        ? r.turnDurationSeconds
        : r.durationSeconds,
      r.attempts,
      correctCount,
      wrongCount,
      r.hintsUsed,
      `"${hintLevelText}"`,
      `"${r.result.replace(/"/g, '""')}"`,
      `"${r.completionStatus}"`,
      `"${getDataEnvironmentLabel(r)}"`,
      `"${getRecordProvenanceLabel(r).replace(/"/g, '""')}"`,
      `"${(r.errorNote || '').replace(/"/g, '""')}"`,
    ].join(',');
  });

  const blob = new Blob(['\uFEFF' + [headers.join(','), ...rows].join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tinhoc5_thuangiao_minhchung_tienbo.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}

export function exportPracticeRecordsToExcel(
  records: PracticeAttemptRecord[],
  studentNameById: Record<string, string>
): boolean {
  if (records.length === 0) return false;

  const headers = [
    'Mã bản ghi',
    'Mã phiên',
    'Mã lớp',
    'Mã học sinh',
    'Họ và tên',
    'Mã bài',
    'Mã nhiệm vụ',
    'Phiên bản tiêu chí',
    'Thời điểm bắt đầu',
    'Thời điểm kết thúc',
    'Thời lượng (giây)',
    'Số lần thử (tích lũy)',
    'Thao tác đúng (lượt)',
    'Lỗi phát sinh (lượt)',
    'Số lần dùng gợi ý (tích lũy)',
    'Mức gợi ý cao nhất',
    'Kết quả',
    'Trạng thái hoàn thành',
    'Loại dữ liệu',
    'Nguồn dữ liệu kiểm chứng',
    'Ghi chú lỗi gần nhất',
  ];

  const aoa: (string | number)[][] = [headers];

  for (const r of records) {
    const startText = formatDateTimeVN(r.startedAt || r.recordedAt);
    const endText = formatDateTimeVN(r.endedAt || r.recordedAt);
    const correctCount = getRecordTurnCorrect(r);
    const wrongCount = getRecordTurnErrors(r);
    const hintLevelText =
      r.maxHintLevelUsed && r.maxHintLevelUsed > 0
        ? `Mức ${r.maxHintLevelUsed}`
        : 'Không dùng';

    aoa.push([
      r.recordId,
      r.sessionId || '',
      r.classId,
      r.studentId,
      studentNameById[r.studentId] || r.studentId,
      r.lessonId,
      r.taskId,
      getRecordCriteriaVersion(r),
      startText,
      endText,
      typeof r.turnDurationSeconds === 'number'
        ? r.turnDurationSeconds
        : r.durationSeconds,
      r.attempts,
      correctCount,
      wrongCount,
      r.hintsUsed,
      hintLevelText,
      r.result,
      r.completionStatus,
      getDataEnvironmentLabel(r),
      getRecordProvenanceLabel(r),
      r.errorNote || '',
    ]);
  }

  const worksheet = XLSX.utils.aoa_to_sheet(aoa);
  worksheet['!cols'] = [
    { wch: 22 },
    { wch: 22 },
    { wch: 10 },
    { wch: 14 },
    { wch: 24 },
    { wch: 10 },
    { wch: 12 },
    { wch: 16 },
    { wch: 18 },
    { wch: 18 },
    { wch: 14 },
    { wch: 16 },
    { wch: 16 },
    { wch: 16 },
    { wch: 18 },
    { wch: 16 },
    { wch: 14 },
    { wch: 16 },
    { wch: 24 },
    { wch: 36 },
    { wch: 34 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'MinhChungThucHanh');

  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tinhoc5_thuangiao_minhchung_tienbo.xlsx';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}

function formatTaskProgressCell(
  perTaskItem?: {
    comparableRunCount: number;
    runCount: number;
    deltaPercentagePoints: number | null;
    statusLabel: string;
    criteriaVersion: string | null;
  }
): string {
  if (!perTaskItem || perTaskItem.runCount === 0) return 'Chưa thực hiện';
  if (perTaskItem.comparableRunCount <= 1) return 'Chưa đủ dữ liệu so sánh';
  if (perTaskItem.deltaPercentagePoints !== null) {
    return `${formatPercentagePointsDelta(
      perTaskItem.deltaPercentagePoints
    )} (${perTaskItem.statusLabel} · ${perTaskItem.criteriaVersion || 'v1'})`;
  }
  return perTaskItem.statusLabel;
}

export function buildTeacherSummaryWorkbook(
  classes: SimulatedClass[],
  students: SimulatedStudent[],
  records: PracticeAttemptRecord[],
  lessonId: string = 'bai-4'
): XLSX.WorkBook {
  const effectiveLessonId = lessonId === 'all' ? 'all' : lessonId;
  const scopedRecords =
    effectiveLessonId === 'all'
      ? records
      : records.filter((r) => r.lessonId === effectiveLessonId);
  const specForHeaders = getLessonAssessmentSpec(
    effectiveLessonId === 'all' ? 'bai-4' : effectiveLessonId
  );
  const expectedSkillsCount = specForHeaders.skills.length || 5;
  const lessonLabelForSheet = getLessonShortLabel(effectiveLessonId);

  const classMap = new Map(classes.map((c) => [c.id, c.name]));
  const studentNameById: Record<string, string> = {};
  students.forEach((s) => {
    studentNameById[s.id] = s.name;
  });

  const sortedStudents = [...students].sort((a, b) => {
    const clsCmp = a.classId.localeCompare(b.classId, 'vi');
    if (clsCmp !== 0) return clsCmp;
    return (a.stt ?? 999) - (b.stt ?? 999) || a.id.localeCompare(b.id, 'vi');
  });

  const profilesByStudentId = new Map(
    sortedStudents.map((st) => [
      st.id,
      getStudentProgressProfile(
        st.id,
        scopedRecords,
        effectiveLessonId,
        studentNameById
      ),
    ])
  );

  // Sheet 1: Tổng hợp kết quả
  const summaryHeaders = [
    'STT',
    'Mã lớp',
    'Tên lớp',
    'Mã học sinh',
    'Họ và tên',
    'Trạng thái nộp bài',
    'Số lượt thực hành',
    'Nhiệm vụ hoàn thành',
    'Tỷ lệ hoàn thành nhiệm vụ (%)',
    'Thời gian thực hành (giây)',
    'Tiến bộ NV1 (cùng tiêu chí)',
    'Tiến bộ NV2 (cùng tiêu chí)',
    'Tiến bộ NV3 (cùng tiêu chí)',
    'Thao tác đúng (tổng lượt)',
    'Lỗi phát sinh (tổng lượt)',
    'Gợi ý đã mở (tổng lượt)',
    'Lần tự sửa hoàn thành',
  ];

  const summaryRows: (string | number)[][] = [summaryHeaders];
  sortedStudents.forEach((st, idx) => {
    const profile = profilesByStudentId.get(st.id)!;
    const t1 = profile.perTask.find((t) => t.taskId === 'task-1');
    const t2 = profile.perTask.find((t) => t.taskId === 'task-2');
    const t3 = profile.perTask.find((t) => t.taskId === 'task-3');
    const submissionLabel =
      profile.totalRuns === 0
        ? 'Chưa có kết quả'
        : profile.completedTasksCount >= profile.totalTasksCount
        ? 'Đã nộp · Hoàn thành nhiệm vụ'
        : 'Đã nộp · Chưa hoàn thành hết nhiệm vụ';

    summaryRows.push([
      idx + 1,
      st.classId,
      classMap.get(st.classId) || st.classId,
      st.id,
      st.name,
      submissionLabel,
      profile.totalRuns,
      profile.totalRuns > 0
        ? `${profile.completedTasksCount}/${profile.totalTasksCount}`
        : '—',
      profile.totalRuns > 0 ? profile.lessonCompletionPercent : 0,
      profile.totalPracticeSeconds,
      formatTaskProgressCell(t1),
      formatTaskProgressCell(t2),
      formatTaskProgressCell(t3),
      profile.totalCorrectActions,
      profile.totalWrongActions,
      profile.totalHintsUsed,
      profile.selfCorrectionSummary.completedAfterRetryCount,
    ]);
  });

  // Sheet 2: Chi tiết từng lượt thực hành
  const detailHeaders = [
    'Mã bản ghi',
    'Mã phiên',
    'Mã lớp',
    'Mã học sinh',
    'Họ và tên',
    'Mã bài',
    'Mã nhiệm vụ',
    'Phiên bản tiêu chí',
    'Thời điểm bắt đầu',
    'Thời điểm kết thúc',
    'Thời lượng lượt (giây)',
    'Số lần thử (tích lũy)',
    'Thao tác đúng (lượt)',
    'Lỗi phát sinh (lượt)',
    'Gợi ý (tích lũy)',
    'Kết quả',
    'Trạng thái hoàn thành',
    'Loại dữ liệu',
    'Ghi chú lỗi gần nhất',
  ];

  const detailRows: (string | number)[][] = [detailHeaders];
  for (const r of scopedRecords) {
    detailRows.push([
      r.recordId,
      r.sessionId || '',
      r.classId,
      r.studentId,
      studentNameById[r.studentId] || r.studentId,
      r.lessonId,
      r.taskId,
      getRecordCriteriaVersion(r),
      formatDateTimeVN(r.startedAt || r.recordedAt),
      formatDateTimeVN(r.endedAt || r.recordedAt),
      typeof r.turnDurationSeconds === 'number'
        ? r.turnDurationSeconds
        : r.durationSeconds,
      r.attempts,
      getRecordTurnCorrect(r),
      getRecordTurnErrors(r),
      r.hintsUsed,
      r.result,
      r.completionStatus,
      getDataEnvironmentLabel(r),
      r.errorNote || '',
    ]);
  }

  // Sheet 3: Tiến bộ theo từng nhiệm vụ
  const taskProgressHeaders = [
    'Mã lớp',
    'Tên lớp',
    'Mã học sinh',
    'Họ và tên',
    'Mã bài',
    'Mã nhiệm vụ',
    'Tên nhiệm vụ',
    'Độ khó',
    'Phiên bản tiêu chí',
    'Tổng số lượt',
    'Số lượt cùng tiêu chí',
    'Lần đầu (%)',
    'Lần gần nhất (%)',
    'Mức thay đổi (điểm %)',
    'Đánh giá tiến bộ',
    'Gợi ý đã mở',
    'Thời lượng NV (giây)',
  ];

  const taskProgressRows: (string | number)[][] = [taskProgressHeaders];
  for (const st of sortedStudents) {
    const profile = profilesByStudentId.get(st.id)!;
    const clsName = classMap.get(st.classId) || st.classId;
    for (const item of profile.perTask) {
      const taskLessonId =
        item.latestRun?.lessonId ||
        item.firstRun?.lessonId ||
        (effectiveLessonId === 'all' ? 'bai-4' : effectiveLessonId);
      taskProgressRows.push([
        st.classId,
        clsName,
        st.id,
        st.name,
        taskLessonId,
        item.taskId,
        item.taskTitle,
        item.difficultyLabel,
        item.criteriaVersion || '—',
        item.runCount,
        item.comparableRunCount,
        item.firstPercent !== null ? item.firstPercent : '—',
        item.latestPercent !== null ? item.latestPercent : '—',
        item.comparableRunCount >= 2 && item.deltaPercentagePoints !== null
          ? formatPercentagePointsDelta(item.deltaPercentagePoints)
          : item.runCount === 0
          ? 'Chưa thực hiện'
          : 'Chưa đủ dữ liệu so sánh',
        item.statusLabel,
        item.totalTurnHints,
        item.totalPracticeSeconds,
      ]);
    }
  }

  // Sheet 4: Kỹ năng cần hỗ trợ
  const skillsSupportHeaders = [
    'Mã lớp',
    'Tên lớp',
    'Mã học sinh',
    'Họ và tên',
    'Trạng thái nộp bài',
    'Số kỹ năng đã đạt',
    'Số kỹ năng cần hỗ trợ/luyện thêm',
    'Các kỹ năng đã đạt',
    'Các kỹ năng cần hỗ trợ (lỗi hoặc chưa thử)',
    'Chi tiết hỗ trợ giáo viên',
  ];

  const skillsSupportRows: (string | number)[][] = [skillsSupportHeaders];
  for (const st of sortedStudents) {
    const profile = profilesByStudentId.get(st.id)!;
    const clsName = classMap.get(st.classId) || st.classId;
    const hasSubmitted = profile.totalRuns > 0;
    const totalSkillDenominator =
      profile.achievedSkills.length + profile.skillsToPractice.length ||
      expectedSkillsCount;
    const needsImprovement = profile.skillsToPractice.filter(
      (s) => s.status === 'needs-improvement'
    );
    const notPracticed = profile.skillsToPractice.filter(
      (s) => s.status === 'not-practiced'
    );
    skillsSupportRows.push([
      st.classId,
      clsName,
      st.id,
      st.name,
      hasSubmitted ? 'Đã có kết quả' : 'Chưa có kết quả',
      hasSubmitted
        ? `${profile.achievedSkills.length}/${totalSkillDenominator}`
        : '—',
      hasSubmitted ? profile.skillsToPractice.length : '—',
      hasSubmitted
        ? profile.achievedSkills.map((s) => s.label).join('; ') || 'Chưa đạt kỹ năng nào'
        : '—',
      hasSubmitted
        ? profile.skillsToPractice
            .map(
              (s) =>
                `${s.label} (${
                  s.status === 'needs-improvement' ? 'Cần sửa lại' : 'Chưa thử'
                })`
            )
            .join('; ') ||
          `Không có (đạt đủ ${totalSkillDenominator}/${totalSkillDenominator})`
        : 'Chưa đánh giá vì chưa có kết quả nộp bài',
      !hasSubmitted
        ? 'Không đánh đồng chưa nộp kết quả với yếu kỹ năng'
        : needsImprovement.length > 0
        ? `Ưu tiên kèm cặp lại: ${needsImprovement.map((s) => s.label).join(', ')}`
        : notPracticed.length > 0
        ? `Nhắc HS thực hành tiếp các nhiệm vụ có: ${notPracticed
            .map((s) => s.label)
            .join(', ')}`
        : `Đạt đủ ${totalSkillDenominator}/${totalSkillDenominator} kỹ năng ${lessonLabelForSheet}`,
    ]);
  }

  // Sheet 5: Theo dõi nộp bài
  const submissionTracking = computeSubmissionTracking(
    sortedStudents,
    classes,
    scopedRecords,
    {
      classId: 'all',
      lessonId: effectiveLessonId,
      practiceDate: '',
      dataEnvironment: 'all',
    }
  );
  const submissionRows: (string | number)[][] = [
    ['BẢNG THEO DÕI NỘP BÀI & TỶ LỆ HOÀN THÀNH (KHÔNG ĐÁNH ĐỒNG CHƯA NỘP VỚI CHƯA HOÀN THÀNH)'],
    [
      'Tổng số HS trong danh sách',
      submissionTracking.totalStudentsInList,
      'Đã có kết quả hợp lệ',
      submissionTracking.submittedStudentsCount,
      'Chưa có kết quả',
      submissionTracking.noSubmissionStudentsCount,
      'Tỷ lệ hoàn thành (trong nhóm đã có kết quả)',
      submissionTracking.completionRateAmongSubmitted !== null
        ? `${submissionTracking.completionRateAmongSubmitted}%`
        : 'Chưa có HS nộp',
      'HS cần hỗ trợ thêm (đã nộp nhưng chưa đạt đủ)',
      submissionTracking.studentsNeedingSupport.length,
    ],
    [],
    [
      'STT',
      'Mã lớp',
      'Tên lớp',
      'Mã học sinh',
      'Họ và tên',
      'Trạng thái nộp bài',
      'Số lượt đã nhập',
      'Nhiệm vụ hoàn thành',
      'Tỷ lệ hoàn thành NV (%)',
      'Thời điểm nộp gần nhất',
      'Kết quả gần nhất',
      'Cần hỗ trợ thêm?',
      'Lý do cần hỗ trợ / Ghi chú tách bạch',
    ],
  ];

  submissionTracking.rows.forEach((row, idx) => {
    submissionRows.push([
      idx + 1,
      row.student.classId,
      row.className,
      row.student.id,
      row.student.name,
      row.submissionStatusLabel,
      row.runsCount,
      row.hasValidSubmission
        ? `${row.completedTasksCount}/${row.totalTasksCount}`
        : '—',
      row.hasValidSubmission ? row.lessonCompletionPercent : '—',
      row.latestSubmittedAt ? formatDateTimeVN(row.latestSubmittedAt) : '—',
      row.latestResultSummary,
      row.hasValidSubmission ? (row.needsSupport ? 'Có' : 'Không') : 'Chưa nộp',
      row.hasValidSubmission
        ? row.supportReasons.join('; ') || 'Đã hoàn thành nhiệm vụ'
        : 'Chưa có kết quả được nhập (không xếp là chưa hoàn thành nhiệm vụ)',
    ]);
  });

  // Sheet 6: Theo dõi tự sửa lỗi (giữ nguyên cho minh chứng Sáng kiến)
  const selfCorrection = computeSelfCorrectionRecords(
    scopedRecords,
    studentNameById
  );
  const selfCorrectionHeaders = [
    'Mã học sinh',
    'Họ và tên',
    'Mã lớp',
    'Mã bài',
    'Nhiệm vụ',
    'Phiên bản tiêu chí',
    'Lần trước (Chưa hoàn thành)',
    'Thời điểm lần trước',
    'Kết quả sau làm lại',
    'Thời điểm làm lại',
    'Mức thay đổi (điểm %)',
    'Sử dụng gợi ý trên phần mềm',
    'Kết luận sửa lỗi',
    'Loại dữ liệu',
    'Ghi chú phương pháp (không tự suy diễn)',
  ];
  const selfCorrectionRows: (string | number)[][] = [selfCorrectionHeaders];
  for (const sc of selfCorrection.entries) {
    selfCorrectionRows.push([
      sc.studentId,
      sc.studentName,
      sc.classId,
      sc.lessonId,
      sc.taskTitle,
      sc.criteriaVersion,
      `${sc.prevPercent}% (${sc.prevResult})`,
      formatDateTimeVN(sc.prevEndedAt),
      `${sc.retryPercent}% (${sc.retryResult})`,
      formatDateTimeVN(sc.retryEndedAt),
      formatPercentagePointsDelta(sc.deltaPercentagePoints),
      sc.hintCategoryLabel,
      sc.outcomeLabel,
      sc.dataEnvironment === 'classroom-pilot'
        ? 'Dữ liệu triển khai thực tế'
        : 'Dữ liệu kiểm thử',
      'Không bấm nút gợi ý trên phần mềm không đồng nghĩa học sinh làm độc lập 100%',
    ]);
  }

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary['!cols'] = [
    { wch: 6 },
    { wch: 10 },
    { wch: 18 },
    { wch: 14 },
    { wch: 24 },
    { wch: 30 },
    { wch: 16 },
    { wch: 20 },
    { wch: 22 },
    { wch: 20 },
    { wch: 28 },
    { wch: 28 },
    { wch: 28 },
    { wch: 20 },
    { wch: 20 },
    { wch: 20 },
    { wch: 20 },
  ];

  const wsDetails = XLSX.utils.aoa_to_sheet(detailRows);
  wsDetails['!cols'] = [
    { wch: 22 },
    { wch: 20 },
    { wch: 10 },
    { wch: 14 },
    { wch: 24 },
    { wch: 10 },
    { wch: 12 },
    { wch: 16 },
    { wch: 18 },
    { wch: 18 },
    { wch: 16 },
    { wch: 16 },
    { wch: 16 },
    { wch: 16 },
    { wch: 14 },
    { wch: 14 },
    { wch: 16 },
    { wch: 24 },
    { wch: 30 },
  ];

  const wsTaskProgress = XLSX.utils.aoa_to_sheet(taskProgressRows);
  wsTaskProgress['!cols'] = [
    { wch: 10 },
    { wch: 18 },
    { wch: 14 },
    { wch: 24 },
    { wch: 10 },
    { wch: 12 },
    { wch: 28 },
    { wch: 12 },
    { wch: 16 },
    { wch: 12 },
    { wch: 18 },
    { wch: 12 },
    { wch: 14 },
    { wch: 22 },
    { wch: 24 },
    { wch: 14 },
    { wch: 18 },
  ];

  const wsSkillsSupport = XLSX.utils.aoa_to_sheet(skillsSupportRows);
  wsSkillsSupport['!cols'] = [
    { wch: 10 },
    { wch: 18 },
    { wch: 14 },
    { wch: 24 },
    { wch: 20 },
    { wch: 18 },
    { wch: 22 },
    { wch: 36 },
    { wch: 42 },
    { wch: 42 },
  ];

  const wsSubmission = XLSX.utils.aoa_to_sheet(submissionRows);
  wsSubmission['!cols'] = [
    { wch: 6 },
    { wch: 10 },
    { wch: 18 },
    { wch: 14 },
    { wch: 24 },
    { wch: 32 },
    { wch: 16 },
    { wch: 18 },
    { wch: 20 },
    { wch: 20 },
    { wch: 24 },
    { wch: 16 },
    { wch: 44 },
  ];

  const wsSelfCorrection = XLSX.utils.aoa_to_sheet(selfCorrectionRows);
  wsSelfCorrection['!cols'] = [
    { wch: 14 },
    { wch: 22 },
    { wch: 10 },
    { wch: 10 },
    { wch: 30 },
    { wch: 16 },
    { wch: 22 },
    { wch: 18 },
    { wch: 22 },
    { wch: 18 },
    { wch: 18 },
    { wch: 34 },
    { wch: 26 },
    { wch: 24 },
    { wch: 42 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, wsSummary, 'Tong hop ket qua');
  XLSX.utils.book_append_sheet(workbook, wsDetails, 'Chi tiet luot thuc hanh');
  XLSX.utils.book_append_sheet(
    workbook,
    wsTaskProgress,
    'Tien bo theo tung nhiem vu'
  );
  XLSX.utils.book_append_sheet(workbook, wsSkillsSupport, 'Ky nang can ho tro');
  XLSX.utils.book_append_sheet(workbook, wsSubmission, 'Theo doi nop bai');
  XLSX.utils.book_append_sheet(
    workbook,
    wsSelfCorrection,
    'Theo doi tu sua loi'
  );
  return workbook;
}

export function exportTeacherSummaryExcel(
  classes: SimulatedClass[],
  students: SimulatedStudent[],
  records: PracticeAttemptRecord[],
  scopeFileSlug: string,
  lessonId: string = 'bai-4'
): boolean {
  if (students.length === 0) return false;
  const workbook = buildTeacherSummaryWorkbook(
    classes,
    students,
    records,
    lessonId
  );
  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `baocao_tinhoc5_${scopeFileSlug}.xlsx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}

export function buildTeacherStatisticsCsvText(
  classes: SimulatedClass[],
  students: SimulatedStudent[],
  records: PracticeAttemptRecord[],
  lessonId: string = 'bai-4'
): string {
  const wb = buildTeacherSummaryWorkbook(classes, students, records, lessonId);
  const wsSummary = wb.Sheets['Tong hop ket qua'];
  const summaryCsv = XLSX.utils.sheet_to_csv(wsSummary);
  const wsSubmission = wb.Sheets['Theo doi nop bai'];
  const submissionCsv = XLSX.utils.sheet_to_csv(wsSubmission);
  const wsSelf = wb.Sheets['Theo doi tu sua loi'];
  const selfCsv = XLSX.utils.sheet_to_csv(wsSelf);
  return `\uFEFF${summaryCsv}\n\nBANG THEO DOI NOP BAI\n${submissionCsv}\n\nBANG THEO DOI KHA NANG TU SUA LOI\n${selfCsv}`;
}

export function exportTeacherStatisticsCsv(
  classes: SimulatedClass[],
  students: SimulatedStudent[],
  records: PracticeAttemptRecord[],
  scopeFileSlug: string,
  lessonId: string = 'bai-4'
): boolean {
  if (students.length === 0) return false;
  const csvText = buildTeacherStatisticsCsvText(
    classes,
    students,
    records,
    lessonId
  );
  const blob = new Blob([csvText], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `thongke_tinhoc5_${scopeFileSlug}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}
