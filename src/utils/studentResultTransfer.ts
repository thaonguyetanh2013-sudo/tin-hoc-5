import { CURRICULUM_ITEMS } from '../data/curriculum16';
import {
  getLessonAssessmentSpec,
  getLessonShortLabel,
} from '../data/lessonRegistry';
import {
  DataEnvironment,
  PracticeAttemptRecord,
  SimulatedClass,
  SimulatedStudent,
} from '../types/curriculum';
import {
  getRecordCriteriaVersion,
  getRecordDataEnvironment,
  getRecordTurnCorrect,
  getRecordTurnErrors,
  getRecordTurnHints,
} from './progressTracking';
import { formatDateTimeVN } from './storage';

const VALID_LESSON_IDS = new Set<string>(CURRICULUM_ITEMS.map((item) => item.id));

export interface StudentResultsExportBundle {
  schema: 'tinhoc5-student-results-v1';
  exportedAt: string;
  schoolName: string;
  schoolYear?: string;
  lessonId?: string;
  isSampleData: boolean;
  dataEnvironment?: DataEnvironment;
  sessionId?: string;
  student: {
    id: string;
    classId: string;
    anonymousMode: true;
  };
  recordCount: number;
  records: PracticeAttemptRecord[];
}

export interface DuplicateAttemptRow {
  rowIndex: number;
  record: PracticeAttemptRecord;
  reason: string;
}

export interface InvalidAttemptRow {
  rowIndex: number;
  reason: string;
  rawPreview: string;
}

export interface StudentResultsImportPreview {
  fileName: string;
  fileFormat: 'json' | 'csv';
  totalInFile: number;
  validNewRecords: PracticeAttemptRecord[];
  duplicateRecords: DuplicateAttemptRow[];
  invalidRows: InvalidAttemptRow[];
  missingClasses: SimulatedClass[];
  missingStudents: SimulatedStudent[];
}

export interface MultiFileSummaryItem {
  fileName: string;
  fileFormat: 'json' | 'csv';
  status: 'ok' | 'error';
  errorMessage?: string;
  totalInFile: number;
  newCount: number;
  duplicateCount: number;
  invalidCount: number;
  classIds: string[];
  studentIds: string[];
  lessonIds: string[];
}

export interface MultiFileClassBreakdown {
  classId: string;
  recordCount: number;
  studentCount: number;
}

export interface MultiFileStudentBreakdown {
  studentId: string;
  studentName: string;
  classId: string;
  recordCount: number;
}

export interface MultiFileLessonBreakdown {
  lessonId: string;
  recordCount: number;
}

export interface MultiFileImportPreview {
  totalFilesSelected: number;
  successfulFilesCount: number;
  failedFilesCount: number;
  sampleTestNewCount: number;
  classroomPilotNewCount: number;
  fileSummaries: MultiFileSummaryItem[];
  validNewRecords: PracticeAttemptRecord[];
  duplicateRecords: DuplicateAttemptRow[];
  invalidRows: InvalidAttemptRow[];
  missingClasses: SimulatedClass[];
  missingStudents: SimulatedStudent[];
  byClass: MultiFileClassBreakdown[];
  byStudent: MultiFileStudentBreakdown[];
  byLesson: MultiFileLessonBreakdown[];
}

function sanitizeFilenamePart(raw: string, fallback: string): string {
  const cleaned = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned || fallback;
}

export function buildStudentExportFilename(
  classId: string,
  studentId: string,
  lessonId: string,
  ext: 'json' | 'csv',
  sessionId?: string,
  date: Date = new Date()
): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(
    date.getDate()
  )}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(
    date.getSeconds()
  )}`;
  const clsPart = sanitizeFilenamePart(classId, 'lop');
  const stuPart = sanitizeFilenamePart(studentId, 'hs');
  const lessonPart = sanitizeFilenamePart(lessonId, 'bai4');
  const sessionPart = sanitizeFilenamePart(sessionId || 'phien', 'phien');
  return `ketqua_${stuPart}_${clsPart}_${lessonPart}_${stamp}_${sessionPart}.${ext}`;
}

export function buildAttemptFingerprint(r: {
  studentId: string;
  classId: string;
  lessonId: string;
  taskId: string;
  startedAt?: string;
  endedAt?: string;
  recordedAt: string;
  attempts: number;
  result: string;
}): string {
  const start = (r.startedAt || r.recordedAt || '').trim();
  const end = (r.endedAt || r.recordedAt || '').trim();
  return [
    r.studentId.trim().toLowerCase(),
    r.classId.trim().toLowerCase(),
    r.lessonId.trim().toLowerCase(),
    (r.taskId || 'task-1').trim().toLowerCase(),
    start,
    end,
    String(r.attempts),
    r.result.trim().toLowerCase(),
  ].join('|');
}

export function buildStudentResultsExportBundle(
  student: SimulatedStudent,
  _className: string,
  allRecords: PracticeAttemptRecord[],
  sessionId?: string,
  lessonId?: string,
  dataEnvironment?: DataEnvironment
): StudentResultsExportBundle | null {
  const filterByLesson = Boolean(lessonId && lessonId !== 'all');
  const studentRecords = allRecords.filter(
    (r) =>
      r.studentId === student.id &&
      (!sessionId || !r.sessionId || r.sessionId === sessionId) &&
      (!filterByLesson || r.lessonId === lessonId)
  );
  if (studentRecords.length === 0) return null;

  const resolvedSessionId =
    sessionId ||
    studentRecords.find((r) => r.sessionId)?.sessionId ||
    undefined;

  const distinctLessons = Array.from(
    new Set(studentRecords.map((r) => r.lessonId))
  );
  const resolvedLessonId = filterByLesson
    ? lessonId!
    : distinctLessons.length === 1
    ? distinctLessons[0]
    : distinctLessons.join('_') || 'bai-4';

  const resolvedEnv: DataEnvironment =
    dataEnvironment ||
    (studentRecords.some(
      (r) => getRecordDataEnvironment(r) === 'classroom-pilot'
    )
      ? 'classroom-pilot'
      : 'sample-test');

  return {
    schema: 'tinhoc5-student-results-v1',
    exportedAt: new Date().toISOString(),
    schoolName: 'Trường Tiểu học Thuận Giao, TP. Hồ Chí Minh',
    schoolYear: '2026–2027',
    lessonId: resolvedLessonId,
    isSampleData: resolvedEnv !== 'classroom-pilot',
    dataEnvironment: resolvedEnv,
    sessionId: resolvedSessionId,
    student: {
      id: student.id,
      classId: student.classId,
      anonymousMode: true,
    },
    recordCount: studentRecords.length,
    records: studentRecords.map((r) => {
      const recEnv = dataEnvironment || getRecordDataEnvironment(r);
      return {
        ...r,
        criteriaVersion: getRecordCriteriaVersion(r),
        sessionId: r.sessionId || resolvedSessionId,
        dataEnvironment: recEnv,
        isSampleData: recEnv !== 'classroom-pilot',
        dataOrigin: `${
          recEnv === 'classroom-pilot'
            ? 'Dữ liệu áp dụng thực tế'
            : 'Dữ liệu kiểm thử'
        } · Mã ẩn danh ${student.id}${
          r.sessionId || resolvedSessionId
            ? ` · Phiên ${r.sessionId || resolvedSessionId}`
            : ''
        }`,
      };
    }),
  };
}

export function exportStudentResultsToJson(
  student: SimulatedStudent,
  className: string,
  allRecords: PracticeAttemptRecord[],
  sessionId?: string,
  lessonId?: string,
  onFileName?: (fileName: string) => void
): boolean {
  const payload = buildStudentResultsExportBundle(
    student,
    className,
    allRecords,
    sessionId,
    lessonId
  );
  if (!payload) return false;

  const fileName = buildStudentExportFilename(
    student.classId,
    student.id,
    payload.lessonId || 'bai-4',
    'json',
    payload.sessionId
  );
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  onFileName?.(fileName);
  return true;
}

export function buildStudentResultsCsvText(
  student: SimulatedStudent,
  allRecords: PracticeAttemptRecord[],
  sessionId?: string,
  lessonId?: string
): string | null {
  const filterByLesson = Boolean(lessonId && lessonId !== 'all');
  const studentRecords = allRecords.filter(
    (r) =>
      r.studentId === student.id &&
      (!sessionId || !r.sessionId || r.sessionId === sessionId) &&
      (!filterByLesson || r.lessonId === lessonId)
  );
  if (studentRecords.length === 0) return null;

  // Không xuất cột họ tên thật ra tệp trao đổi từ máy dùng chung học sinh
  const headers = [
    'recordId',
    'sessionId',
    'studentId',
    'classId',
    'lessonId',
    'taskId',
    'criteriaVersion',
    'startedAt',
    'endedAt',
    'recordedAt',
    'durationSeconds',
    'turnDurationSeconds',
    'attempts',
    'hintsUsed',
    'turnHintsUsed',
    'maxHintLevelUsed',
    'correctActions',
    'wrongActions',
    'turnCorrectActions',
    'turnErrors',
    'passedSteps',
    'totalSteps',
    'result',
    'completionStatus',
    'dataEnvironment',
    'isSampleData',
    'dataOrigin',
    'errorNote',
    'stepResultsJson',
  ];

  const escapeCsv = (val: string | number | boolean | null | undefined) => {
    const str = val === null || val === undefined ? '' : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = studentRecords.map((r, idx) => {
    const prevSameTask =
      studentRecords
        .slice(0, idx)
        .reverse()
        .find((p) => p.taskId === r.taskId) || null;
    const turnCorrect = getRecordTurnCorrect(r);
    const turnErr = getRecordTurnErrors(r);
    const turnHint = getRecordTurnHints(r, prevSameTask);
    const dataEnv = getRecordDataEnvironment(r);

    return [
      escapeCsv(r.recordId),
      escapeCsv(r.sessionId || sessionId || ''),
      escapeCsv(r.studentId),
      escapeCsv(r.classId),
      escapeCsv(r.lessonId),
      escapeCsv(r.taskId),
      escapeCsv(getRecordCriteriaVersion(r)),
      escapeCsv(r.startedAt || r.recordedAt),
      escapeCsv(r.endedAt || r.recordedAt),
      escapeCsv(r.recordedAt),
      r.durationSeconds,
      typeof r.turnDurationSeconds === 'number' ? r.turnDurationSeconds : '',
      r.attempts,
      r.hintsUsed,
      turnHint,
      r.maxHintLevelUsed ?? 0,
      turnCorrect,
      turnErr,
      turnCorrect,
      turnErr,
      r.passedSteps,
      r.totalSteps,
      escapeCsv(r.result),
      escapeCsv(r.completionStatus),
      escapeCsv(dataEnv),
      (r.isSampleData ?? dataEnv !== 'classroom-pilot') ? 'true' : 'false',
      escapeCsv(
        `${
          dataEnv === 'classroom-pilot'
            ? 'Dữ liệu áp dụng thực tế'
            : 'Dữ liệu kiểm thử'
        } · Mã ẩn danh ${student.id}`
      ),
      escapeCsv(r.errorNote || ''),
      escapeCsv(r.stepResults ? JSON.stringify(r.stepResults) : ''),
    ].join(',');
  });

  return '\uFEFF' + [headers.join(','), ...rows].join('\n');
}

export function exportStudentResultsToCsv(
  student: SimulatedStudent,
  allRecords: PracticeAttemptRecord[],
  sessionId?: string,
  lessonId?: string,
  onFileName?: (fileName: string) => void
): boolean {
  const csvText = buildStudentResultsCsvText(
    student,
    allRecords,
    sessionId,
    lessonId
  );
  if (!csvText) return false;

  const filterByLesson = Boolean(lessonId && lessonId !== 'all');
  const studentRecords = allRecords.filter(
    (r) =>
      r.studentId === student.id &&
      (!sessionId || !r.sessionId || r.sessionId === sessionId) &&
      (!filterByLesson || r.lessonId === lessonId)
  );
  const distinctLessons = Array.from(
    new Set(studentRecords.map((r) => r.lessonId))
  );
  const resolvedLessonId = filterByLesson
    ? lessonId!
    : distinctLessons.length === 1
    ? distinctLessons[0]
    : distinctLessons.join('_') || 'bai-4';
  const resolvedSessionId =
    sessionId ||
    studentRecords.find((r) => r.sessionId)?.sessionId ||
    undefined;
  const fileName = buildStudentExportFilename(
    student.classId,
    student.id,
    resolvedLessonId,
    'csv',
    resolvedSessionId
  );

  const blob = new Blob([csvText], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  onFileName?.(fileName);
  return true;
}

function parseCsvLines(rawText: string): string[][] {
  const clean = rawText.replace(/^\uFEFF/, '').trim();
  if (!clean) return [];

  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentCell.trim());
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(currentCell.trim());
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += ch;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    rows.push(currentRow);
  }

  return rows;
}

function normalizeHeaderKey(header: string): string {
  return header
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function parseFlexibleTimestamp(rawValue: string): string {
  const trimmed = rawValue.trim();
  if (!trimmed) return '';
  const direct = new Date(trimmed);
  if (!Number.isNaN(direct.getTime())) {
    return trimmed;
  }
  // Hỗ trợ định dạng tiếng Việt nếu nhập từ CSV tổng hợp giáo viên: "14:25 07/12/2026" hoặc "07/12/2026, 14:25"
  const hmFirst = trimmed.match(/^(\d{1,2}):(\d{2})\s+(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (hmFirst) {
    const [, hh, mm, dd, mo, yyyy] = hmFirst;
    const d = new Date(Number(yyyy), Number(mo) - 1, Number(dd), Number(hh), Number(mm), 0);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  const dmyFirst = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[,\s]+(\d{1,2}):(\d{2})$/);
  if (dmyFirst) {
    const [, dd, mo, yyyy, hh, mm] = dmyFirst;
    const d = new Date(Number(yyyy), Number(mo) - 1, Number(dd), Number(hh), Number(mm), 0);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  return trimmed;
}

function parseRecordFromObject(
  raw: Record<string, unknown>,
  fallbackStudent?: {
    id: string;
    classId: string;
    sessionId?: string;
    dataEnvironment?: DataEnvironment;
  },
  overrideDataEnvironment?: DataEnvironment
): { record?: PracticeAttemptRecord; error?: string } {
  const normalizedRaw: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) {
    const normKey = normalizeHeaderKey(k);
    if (normKey && normalizedRaw[normKey] === undefined) {
      normalizedRaw[normKey] = v;
    }
  }

  const getString = (keys: string[]): string => {
    for (const k of keys) {
      const val = raw[k] ?? normalizedRaw[normalizeHeaderKey(k)];
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        return String(val).trim();
      }
    }
    return '';
  };

  const getNumber = (keys: string[], fallback = 0): number => {
    for (const k of keys) {
      const val = raw[k] ?? normalizedRaw[normalizeHeaderKey(k)];
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        const num = Number(val);
        if (!Number.isNaN(num) && Number.isFinite(num)) return num;
      }
    }
    return fallback;
  };

  const studentId =
    getString(['studentId', 'mahocsinh', 'mahs']) || fallbackStudent?.id || '';
  const classId =
    getString(['classId', 'malop', 'lop']) || fallbackStudent?.classId || '';
  const lessonId = getString(['lessonId', 'mabai']);
  const taskId = getString(['taskId', 'manhiemvu', 'nhiemvu']);
  const result = getString(['result', 'ketqua']);

  if (!studentId || !classId || !lessonId || !taskId || !result) {
    return {
      error:
        'Thiếu trường bắt buộc (mã học sinh, mã lớp, mã bài học, mã nhiệm vụ hoặc kết quả thực hành).',
    };
  }

  if (!VALID_LESSON_IDS.has(lessonId)) {
    return {
      error: `Mã bài học không hợp lệ ("${lessonId}"). Cần thuộc danh mục bài học của chương trình (ví dụ: bai-4).`,
    };
  }

  const validTaskIds = new Set(
    getLessonAssessmentSpec(lessonId).tasks.map((t) => t.id)
  );
  if (validTaskIds.size > 0 && !validTaskIds.has(taskId)) {
    return {
      error: `Mã nhiệm vụ không hợp lệ cho ${getLessonShortLabel(
        lessonId
      )} ("${taskId}"). Chỉ chấp nhận ${Array.from(validTaskIds).join(', ')}.`,
    };
  }

  const dataOriginRaw = getString(['dataOrigin', 'nguondulieukiemchung']);
  const sessionFromOrigin = dataOriginRaw.match(/Phiên\s+(SES-[A-Z0-9-]+)/i)?.[1] || '';
  const sessionId =
    getString(['sessionId', 'maphien', 'phien']) ||
    fallbackStudent?.sessionId ||
    sessionFromOrigin ||
    undefined;

  const rawEnded = getString(['endedAt', 'recordedAt', 'thoidiemketthuc']);
  const parsedEnded = rawEnded ? parseFlexibleTimestamp(rawEnded) : '';
  if (rawEnded && Number.isNaN(new Date(parsedEnded).getTime())) {
    return {
      error: `Thời điểm kết thúc không đúng định dạng ngày giờ ("${rawEnded}").`,
    };
  }
  const endedAt = parsedEnded || new Date().toISOString();

  const rawStarted = getString(['startedAt', 'thoidiembatdau']);
  const parsedStarted = rawStarted ? parseFlexibleTimestamp(rawStarted) : '';
  if (rawStarted && Number.isNaN(new Date(parsedStarted).getTime())) {
    return {
      error: `Thời điểm bắt đầu không đúng định dạng ngày giờ ("${rawStarted}").`,
    };
  }
  const startedAt = parsedStarted || endedAt;

  const rawRecorded = getString(['recordedAt']);
  const parsedRecorded = rawRecorded ? parseFlexibleTimestamp(rawRecorded) : '';
  const recordedAt = parsedRecorded || endedAt;

  const attempts = Math.max(1, Math.round(getNumber(['attempts', 'solanthu'], 1)));
  const hintsUsed = Math.max(
    0,
    Math.round(getNumber(['hintsUsed', 'solandunggoiy', 'solangoiy', 'goiy'], 0))
  );

  // Tách passedSteps/totalSteps nếu result dạng "3/3 bước đạt"
  let passedSteps = Math.round(getNumber(['passedSteps'], -1));
  let totalSteps = Math.round(getNumber(['totalSteps'], -1));
  const stepMatch = result.match(/(\d+)\s*\/\s*(\d+)/);
  if ((passedSteps < 0 || totalSteps <= 0) && stepMatch) {
    passedSteps = Number(stepMatch[1]);
    totalSteps = Number(stepMatch[2]);
  }
  if (totalSteps <= 0) totalSteps = 1;
  if (passedSteps < 0) {
    passedSteps = result.toLowerCase().includes('hoàn thành') ? totalSteps : 0;
  }
  if (passedSteps > totalSteps) {
    return {
      error: `Số bước đạt (${passedSteps}) vượt quá tổng số bước (${totalSteps}) trong cấu trúc bản ghi.`,
    };
  }

  const rawCompletion = getString(['completionStatus', 'trangthaihoanthanh']);
  const completionStatus: 'Hoàn thành' | 'Chưa hoàn thành' =
    rawCompletion === 'Hoàn thành' ||
    (passedSteps >= totalSteps && totalSteps > 0 && !rawCompletion)
      ? 'Hoàn thành'
      : 'Chưa hoàn thành';

  const recordId =
    getString(['recordId', 'mabanghi']) ||
    `IMP-${studentId}-${taskId}-${endedAt}`;

  const rawMaxHint = getNumber(['maxHintLevelUsed'], 0);
  const maxHintLevelUsed = (
    rawMaxHint >= 1 && rawMaxHint <= 3 ? Math.round(rawMaxHint) : 0
  ) as 0 | 1 | 2 | 3;

  const rawEnv = getString(['dataEnvironment', 'loaidulieu']).toLowerCase();
  const isSampleRaw = getString(['isSampleData', 'issimulatedtest']);
  const detectedEnv: DataEnvironment =
    overrideDataEnvironment ||
    (rawEnv === 'classroom-pilot' ||
    rawEnv.includes('trien khai') ||
    rawEnv.includes('ap dung thuc te')
      ? 'classroom-pilot'
      : rawEnv === 'sample-test' || rawEnv.includes('kiem thu')
      ? 'sample-test'
      : fallbackStudent?.dataEnvironment ||
        (isSampleRaw === 'false' ? 'classroom-pilot' : 'sample-test'));

  const isSampleData = detectedEnv !== 'classroom-pilot';

  const correctActions = Math.max(
    0,
    Math.round(getNumber(['correctActions', 'thaotacdung'], passedSteps))
  );
  const wrongActions = Math.max(
    0,
    Math.round(
      getNumber(
        ['wrongActions', 'thaotacsai'],
        Math.max(0, totalSteps - passedSteps)
      )
    )
  );
  const turnCorrectActions = Math.max(
    0,
    Math.round(
      getNumber(['turnCorrectActions', 'thaotacdungluot'], correctActions)
    )
  );
  const turnErrors = Math.max(
    0,
    Math.round(getNumber(['turnErrors', 'loiphatsinh'], wrongActions))
  );
  const rawTurnHints = getNumber(['turnHintsUsed', 'goiyluot'], -1);
  const turnHintsUsed =
    rawTurnHints >= 0 ? Math.round(rawTurnHints) : undefined;

  let parsedStepResults: PracticeAttemptRecord['stepResults'] = Array.isArray(
    raw.stepResults
  )
    ? (raw.stepResults as PracticeAttemptRecord['stepResults'])
    : undefined;

  if (!parsedStepResults) {
    const stepJsonStr = getString(['stepResultsJson', 'chitietbuoc']);
    if (stepJsonStr) {
      try {
        const parsedSteps = JSON.parse(stepJsonStr);
        if (Array.isArray(parsedSteps)) {
          parsedStepResults = parsedSteps as PracticeAttemptRecord['stepResults'];
        }
      } catch {
        // Bỏ qua nếu cột JSON chi tiết bước không hợp lệ
      }
    }
  }

  const criteriaVersion =
    getString(['criteriaVersion', 'phienbantieuchi', 'tieuchi']) ||
    `${lessonId}-v1`;
  const rawTurnDuration = getNumber(
    ['turnDurationSeconds', 'thoiluongluot'],
    -1
  );
  const turnDurationSeconds =
    rawTurnDuration >= 0 ? Math.round(rawTurnDuration) : undefined;

  const record: PracticeAttemptRecord = {
    recordId,
    sessionId,
    studentId,
    classId,
    lessonId,
    taskId,
    criteriaVersion,
    startedAt,
    endedAt,
    recordedAt,
    durationSeconds: Math.max(
      0,
      Math.round(getNumber(['durationSeconds', 'thoiluonggiay'], 0))
    ),
    turnDurationSeconds,
    attempts,
    result,
    passedSteps,
    totalSteps,
    hintsUsed,
    turnHintsUsed,
    maxHintLevelUsed,
    correctActions,
    wrongActions,
    turnCorrectActions,
    turnErrors,
    stepResults: parsedStepResults,
    completionStatus,
    isSimulatedTest: isSampleData,
    isSampleData,
    dataEnvironment: detectedEnv,
    dataOrigin:
      dataOriginRaw ||
      `Nhập từ tệp học sinh (${formatDateTimeVN(new Date().toISOString())})`,
    errorNote: getString(['errorNote', 'ghichuloigannhat']) || null,
  };

  return { record };
}

export function parseStudentResultsFile(
  fileText: string,
  fileName: string,
  existingRecords: PracticeAttemptRecord[],
  existingStudents: SimulatedStudent[],
  existingClasses: SimulatedClass[],
  overrideDataEnvironment?: DataEnvironment
): StudentResultsImportPreview {
  const isCsv = fileName.toLowerCase().endsWith('.csv');
  const fileFormat: 'json' | 'csv' = isCsv ? 'csv' : 'json';

  const existingIdSet = new Set(
    existingRecords
      .map((r) => (r.recordId || '').trim().toLowerCase())
      .filter(Boolean)
  );
  const existingFingerprintSet = new Set(
    existingRecords.map((r) => buildAttemptFingerprint(r))
  );

  const validNewRecords: PracticeAttemptRecord[] = [];
  const duplicateRecords: DuplicateAttemptRow[] = [];
  const invalidRows: InvalidAttemptRow[] = [];
  const rawObjects: {
    rowIndex: number;
    obj: Record<string, unknown>;
    fallbackStudent?: {
      id: string;
      classId: string;
      name?: string;
      sessionId?: string;
      dataEnvironment?: DataEnvironment;
    };
    preview: string;
  }[] = [];

  if (fileFormat === 'json') {
    try {
      const parsed = JSON.parse(fileText.replace(/^\uFEFF/, ''));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.schema === 'tinhoc5-local-backup-v1') {
        invalidRows.push({
          rowIndex: 1,
          reason:
            'Đây là tệp sao lưu toàn bộ máy giáo viên (tinhoc5-local-backup-v1), không phải tệp kết quả học sinh. Vui lòng nhập ở mục Khôi phục dữ liệu.',
          rawPreview: fileText.slice(0, 80),
        });
      } else if (Array.isArray(parsed)) {
        if (parsed.length === 0) {
          invalidRows.push({
            rowIndex: 1,
            reason: 'Mảng bản ghi JSON rỗng (0 bản ghi).',
            rawPreview: fileText.slice(0, 80),
          });
        }
        parsed.forEach((item, idx) => {
          rawObjects.push({
            rowIndex: idx + 1,
            obj: (item && typeof item === 'object' ? item : {}) as Record<
              string,
              unknown
            >,
            preview: JSON.stringify(item).slice(0, 80),
          });
        });
      } else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.records)) {
        if (parsed.records.length === 0) {
          invalidRows.push({
            rowIndex: 1,
            reason: 'Gói tin JSON không có bản ghi thực hành nào trong trường records.',
            rawPreview: fileText.slice(0, 80),
          });
        }
        const bundleSessionId =
          typeof parsed.sessionId === 'string' ? parsed.sessionId : undefined;
        const bundleEnv: DataEnvironment | undefined =
          parsed.dataEnvironment === 'classroom-pilot'
            ? 'classroom-pilot'
            : parsed.dataEnvironment === 'sample-test'
            ? 'sample-test'
            : undefined;
        const bundleStudent =
          parsed.student && typeof parsed.student === 'object'
            ? {
                id: String(parsed.student.id || ''),
                classId: String(parsed.student.classId || ''),
                name: parsed.student.name
                  ? String(parsed.student.name)
                  : undefined,
                sessionId: bundleSessionId,
                dataEnvironment: bundleEnv,
              }
            : bundleSessionId || bundleEnv
            ? {
                id: '',
                classId: '',
                sessionId: bundleSessionId,
                dataEnvironment: bundleEnv,
              }
            : undefined;
        parsed.records.forEach((item: unknown, idx: number) => {
          rawObjects.push({
            rowIndex: idx + 1,
            obj: (item && typeof item === 'object' ? item : {}) as Record<
              string,
              unknown
            >,
            fallbackStudent: bundleStudent,
            preview: JSON.stringify(item).slice(0, 80),
          });
        });
      } else {
        invalidRows.push({
          rowIndex: 1,
          reason:
            'Cấu trúc JSON không hợp lệ (cần gói tin tinhoc5-student-results-v1 hoặc mảng bản ghi hợp lệ).',
          rawPreview: fileText.slice(0, 80),
        });
      }
    } catch {
      invalidRows.push({
        rowIndex: 1,
        reason: 'Không đọc được cú pháp tệp JSON.',
        rawPreview: fileText.slice(0, 80),
      });
    }
  } else {
    const matrix = parseCsvLines(fileText);
    if (matrix.length < 2) {
      invalidRows.push({
        rowIndex: 1,
        reason: 'Tệp CSV rỗng hoặc thiếu dòng dữ liệu.',
        rawPreview: fileText.slice(0, 80),
      });
    } else {
      const normalizedHeaders = matrix[0].map((h) => normalizeHeaderKey(h));
      const headerSet = new Set(normalizedHeaders);
      const hasStudentCol = ['studentid', 'mahocsinh', 'mahs'].some((k) => headerSet.has(k));
      const hasClassCol = ['classid', 'malop', 'lop'].some((k) => headerSet.has(k));
      const hasLessonCol = ['lessonid', 'mabai'].some((k) => headerSet.has(k));
      const hasTaskCol = ['taskid', 'manhiemvu', 'nhiemvu'].some((k) => headerSet.has(k));
      const hasResultCol = ['result', 'ketqua'].some((k) => headerSet.has(k));

      if (!hasStudentCol || !hasClassCol || !hasLessonCol || !hasTaskCol || !hasResultCol) {
        invalidRows.push({
          rowIndex: 1,
          reason:
            'Cấu trúc cột CSV không hợp lệ (thiếu cột bắt buộc: studentId, classId, lessonId, taskId hoặc result).',
          rawPreview: matrix[0].join(', ').slice(0, 80),
        });
      } else {
        for (let rIdx = 1; rIdx < matrix.length; rIdx += 1) {
          const cells = matrix[rIdx];
          if (cells.every((c) => !c)) continue;
          const obj: Record<string, unknown> = {};
          normalizedHeaders.forEach((key, colIdx) => {
            if (key) obj[key] = cells[colIdx] ?? '';
          });
          rawObjects.push({
            rowIndex: rIdx + 1,
            obj,
            preview: cells.slice(0, 5).join(' · '),
          });
        }
      }
    }
  }

  const seenIdsInBatch = new Set<string>();
  const seenFingerprintsInBatch = new Set<string>();
  const studentNameHints = new Map<string, string>();

  for (const item of rawObjects) {
    if (item.fallbackStudent?.id && item.fallbackStudent?.name) {
      studentNameHints.set(item.fallbackStudent.id, item.fallbackStudent.name);
    }
    const rawNameCandidate =
      item.obj.studentName ??
      item.obj.studentname ??
      item.obj.hoVaTen ??
      item.obj.hovaten ??
      item.obj.hovatengialap;
    const rawName = typeof rawNameCandidate === 'string' ? rawNameCandidate.trim() : '';

    const parsed = parseRecordFromObject(
      item.obj,
      item.fallbackStudent,
      overrideDataEnvironment
    );
    if (!parsed.record) {
      invalidRows.push({
        rowIndex: item.rowIndex,
        reason: parsed.error || 'Dữ liệu không hợp lệ.',
        rawPreview: item.preview,
      });
      continue;
    }

    const rec = parsed.record;
    if (rawName && !studentNameHints.has(rec.studentId)) {
      studentNameHints.set(rec.studentId, rawName);
    }

    const normId = rec.recordId.trim().toLowerCase();
    const fp = buildAttemptFingerprint(rec);

    if (existingIdSet.has(normId) || existingFingerprintSet.has(fp)) {
      duplicateRecords.push({
        rowIndex: item.rowIndex,
        record: rec,
        reason: existingIdSet.has(normId)
          ? `Trùng mã bản ghi (${rec.recordId}) đã có trên máy giáo viên.`
          : 'Trùng lượt thực hành (cùng học sinh, bài/nhiệm vụ, thời điểm và kết quả).',
      });
      continue;
    }

    if (seenIdsInBatch.has(normId) || seenFingerprintsInBatch.has(fp)) {
      duplicateRecords.push({
        rowIndex: item.rowIndex,
        record: rec,
        reason: 'Bản ghi bị lặp lại ngay trong tệp tải lên.',
      });
      continue;
    }

    seenIdsInBatch.add(normId);
    seenFingerprintsInBatch.add(fp);
    validNewRecords.push(rec);
  }

  const existingClassIdSet = new Set(
    existingClasses.map((c) => c.id.trim().toLowerCase())
  );
  const existingStudentIdSet = new Set(
    existingStudents.map((s) => s.id.trim().toLowerCase())
  );

  const missingClassMap = new Map<string, SimulatedClass>();
  const missingStudentMap = new Map<string, SimulatedStudent>();

  for (const rec of validNewRecords) {
    if (!existingClassIdSet.has(rec.classId.trim().toLowerCase())) {
      if (!missingClassMap.has(rec.classId)) {
        missingClassMap.set(rec.classId, {
          id: rec.classId,
          name: `Lớp ${rec.classId} (Nhập từ file)`,
          schoolYear: '2026 – 2027',
          note: 'Tạo từ tệp kết quả học sinh',
        });
      }
    }

    if (!existingStudentIdSet.has(rec.studentId.trim().toLowerCase())) {
      if (!missingStudentMap.has(rec.studentId)) {
        missingStudentMap.set(rec.studentId, {
          id: rec.studentId,
          classId: rec.classId,
          name:
            studentNameHints.get(rec.studentId) ||
            `${rec.studentId} (Nhập từ file)`,
          isSimulated: rec.dataEnvironment !== 'classroom-pilot',
        });
      }
    }
  }

  return {
    fileName,
    fileFormat,
    totalInFile: rawObjects.length,
    validNewRecords,
    duplicateRecords,
    invalidRows,
    missingClasses: Array.from(missingClassMap.values()),
    missingStudents: Array.from(missingStudentMap.values()),
  };
}

export function parseMultipleStudentResultsFiles(
  files: { fileName: string; fileText: string }[],
  existingRecords: PracticeAttemptRecord[],
  existingStudents: SimulatedStudent[],
  existingClasses: SimulatedClass[],
  overrideDataEnvironment?: DataEnvironment
): MultiFileImportPreview {
  const fileSummaries: MultiFileSummaryItem[] = [];
  const validNewRecords: PracticeAttemptRecord[] = [];
  const duplicateRecords: DuplicateAttemptRow[] = [];
  const invalidRows: InvalidAttemptRow[] = [];
  const missingClassMap = new Map<string, SimulatedClass>();
  const missingStudentMap = new Map<string, SimulatedStudent>();

  let successfulFilesCount = 0;
  let failedFilesCount = 0;

  // Khởi tạo tập đối chiếu gồm bản ghi hiện có + các bản ghi mới đã gom qua từng file trong batch
  let accumulatedRecords: PracticeAttemptRecord[] = [...existingRecords];
  let accumulatedStudents: SimulatedStudent[] = [...existingStudents];
  let accumulatedClasses: SimulatedClass[] = [...existingClasses];

  const existingStudentNameMap = new Map<string, string>();
  existingStudents.forEach((s) => existingStudentNameMap.set(s.id, s.name));

  for (const file of files) {
    const single = parseStudentResultsFile(
      file.fileText,
      file.fileName,
      accumulatedRecords,
      accumulatedStudents,
      accumulatedClasses,
      overrideDataEnvironment
    );

    const parsedAnyValidOrDup =
      single.validNewRecords.length > 0 || single.duplicateRecords.length > 0;
    const isFileError =
      !parsedAnyValidOrDup &&
      (single.invalidRows.length > 0 || single.totalInFile === 0);

    if (isFileError) {
      failedFilesCount += 1;
      fileSummaries.push({
        fileName: file.fileName,
        fileFormat: single.fileFormat,
        status: 'error',
        errorMessage:
          single.invalidRows[0]?.reason ||
          'Tệp không có bản ghi hợp lệ hoặc sai định dạng.',
        totalInFile: single.totalInFile,
        newCount: 0,
        duplicateCount: 0,
        invalidCount: single.invalidRows.length,
        classIds: [],
        studentIds: [],
        lessonIds: [],
      });
      single.invalidRows.forEach((inv) => {
        invalidRows.push({
          ...inv,
          reason: `[${file.fileName}] ${inv.reason}`,
        });
      });
      continue;
    }

    successfulFilesCount += 1;

    const allFileRecords = [
      ...single.validNewRecords,
      ...single.duplicateRecords.map((d) => d.record),
    ];

    fileSummaries.push({
      fileName: file.fileName,
      fileFormat: single.fileFormat,
      status: 'ok',
      totalInFile: single.totalInFile,
      newCount: single.validNewRecords.length,
      duplicateCount: single.duplicateRecords.length,
      invalidCount: single.invalidRows.length,
      classIds: Array.from(new Set(allFileRecords.map((r) => r.classId))),
      studentIds: Array.from(new Set(allFileRecords.map((r) => r.studentId))),
      lessonIds: Array.from(new Set(allFileRecords.map((r) => r.lessonId))),
    });

    validNewRecords.push(...single.validNewRecords);
    single.duplicateRecords.forEach((dup) => {
      duplicateRecords.push({
        ...dup,
        reason: `[${file.fileName}] ${dup.reason}`,
      });
    });
    single.invalidRows.forEach((inv) => {
      invalidRows.push({
        ...inv,
        reason: `[${file.fileName}] ${inv.reason}`,
      });
    });

    single.missingClasses.forEach((cls) => {
      if (!missingClassMap.has(cls.id)) {
        missingClassMap.set(cls.id, cls);
        accumulatedClasses = [...accumulatedClasses, cls];
      }
    });
    single.missingStudents.forEach((stu) => {
      if (!missingStudentMap.has(stu.id)) {
        missingStudentMap.set(stu.id, stu);
        accumulatedStudents = [...accumulatedStudents, stu];
        existingStudentNameMap.set(stu.id, stu.name);
      }
    });

    accumulatedRecords = [...accumulatedRecords, ...single.validNewRecords];
  }

  // Tự phân loại kết quả mới theo lớp, học sinh, bài học
  const classBuckets = new Map<
    string,
    { recordCount: number; studentSet: Set<string> }
  >();
  const studentBuckets = new Map<
    string,
    { studentId: string; studentName: string; classId: string; recordCount: number }
  >();
  const lessonBuckets = new Map<string, number>();

  for (const rec of validNewRecords) {
    const clsEntry = classBuckets.get(rec.classId) || {
      recordCount: 0,
      studentSet: new Set<string>(),
    };
    clsEntry.recordCount += 1;
    clsEntry.studentSet.add(rec.studentId);
    classBuckets.set(rec.classId, clsEntry);

    const stuKey = `${rec.classId}__${rec.studentId}`;
    const stuEntry = studentBuckets.get(stuKey) || {
      studentId: rec.studentId,
      studentName: existingStudentNameMap.get(rec.studentId) || rec.studentId,
      classId: rec.classId,
      recordCount: 0,
    };
    stuEntry.recordCount += 1;
    studentBuckets.set(stuKey, stuEntry);

    lessonBuckets.set(rec.lessonId, (lessonBuckets.get(rec.lessonId) || 0) + 1);
  }

  const sampleTestNewCount = validNewRecords.filter(
    (r) => getRecordDataEnvironment(r) !== 'classroom-pilot'
  ).length;
  const classroomPilotNewCount = validNewRecords.filter(
    (r) => getRecordDataEnvironment(r) === 'classroom-pilot'
  ).length;

  return {
    totalFilesSelected: files.length,
    successfulFilesCount,
    failedFilesCount,
    sampleTestNewCount,
    classroomPilotNewCount,
    fileSummaries,
    validNewRecords,
    duplicateRecords,
    invalidRows,
    missingClasses: Array.from(missingClassMap.values()),
    missingStudents: Array.from(missingStudentMap.values()),
    byClass: Array.from(classBuckets.entries()).map(([classId, info]) => ({
      classId,
      recordCount: info.recordCount,
      studentCount: info.studentSet.size,
    })),
    byStudent: Array.from(studentBuckets.values()),
    byLesson: Array.from(lessonBuckets.entries()).map(
      ([lessonId, recordCount]) => ({
        lessonId,
        recordCount,
      })
    ),
  };
}
