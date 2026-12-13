import {
  LESSON_1_TASKS,
  createInitialLesson1WorkspaceState,
} from '../data/lesson1';
import {
  LESSON_2_TASKS,
  createInitialLesson2WorkspaceState,
} from '../data/lesson2';
import {
  LESSON_3_TASKS,
  createInitialLesson3WorkspaceState,
} from '../data/lesson3';
import { LESSON_4 } from '../data/lesson4';
import {
  LESSON_5_TASKS,
  createInitialLesson5WorkspaceState,
} from '../data/lesson5';
import {
  LESSON_6_TASKS,
  createInitialLesson6WorkspaceState,
} from '../data/lesson6';
import {
  LESSON_7_TASKS,
  createInitialLesson7WorkspaceState,
} from '../data/lesson7';
import {
  LESSON_8A_TASKS,
  createInitialLesson8AWorkspaceState,
} from '../data/lesson8a';
import {
  LESSON_9A_TASKS,
  createInitialLesson9AWorkspaceState,
} from '../data/lesson9a';
import {
  LESSON_10_TASKS,
  createInitialLesson10WorkspaceState,
} from '../data/lesson10';
import {
  LESSON_11_TASKS,
  createInitialLesson11WorkspaceState,
} from '../data/lesson11';
import {
  LESSON_12_TASKS,
  createInitialLesson12WorkspaceState,
} from '../data/lesson12';
import {
  LESSON_13_TASKS,
  createInitialLesson13WorkspaceState,
} from '../data/lesson13';
import {
  LESSON_14_TASKS,
  createInitialLesson14WorkspaceState,
} from '../data/lesson14';
import {
  LESSON_15_TASKS,
  createInitialLesson15WorkspaceState,
} from '../data/lesson15';
import {
  LESSON_16_TASKS,
  createInitialLesson16WorkspaceState,
} from '../data/lesson16';
import {
  REVIEW_HK1_TASKS,
  createInitialReviewHk1WorkspaceState,
} from '../data/reviewHk1';
import {
  REVIEW_HK2_TASKS,
  createInitialReviewHk2WorkspaceState,
} from '../data/reviewHk2';
import {
  getLessonAssessmentSpec,
  getLessonShortLabel,
  getTaskComparisonKey,
  resolveCriteriaVersionForRecord,
  resolveEquivalentTaskGroup,
  resolveTaskDescriptor,
} from '../data/lessonRegistry';
import {
  DataEnvironment,
  PracticeAttemptRecord,
  SimulatedClass,
  SimulatedStudent,
} from '../types/curriculum';

export type TimeRangeFilter = 'all' | 'today' | '7days' | 'custom';
export type DataEnvironmentFilter = 'all' | DataEnvironment;

export interface TeacherStatsFilter {
  classId: string; // 'all' hoặc mã lớp
  studentId: string; // 'all' hoặc mã học sinh
  lessonId: string; // 'all' | 'bai-1' | 'bai-4'
  taskId?: string; // 'all' hoặc 'task-1' | 'task-2' | 'task-3'
  timeRange: TimeRangeFilter;
  fromDate?: string; // YYYY-MM-DD
  toDate?: string; // YYYY-MM-DD
  dataEnvironment?: DataEnvironmentFilter;
}

export type RetryHintUsageCategory =
  | 'with-turn-hint'
  | 'prior-hint-only'
  | 'no-software-hint';

export interface SelfCorrectionRecord {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  lessonId: string;
  taskId: string;
  taskTitle: string;
  criteriaVersion: string;
  dataEnvironment: DataEnvironment;
  prevRecordId: string;
  prevEndedAt: string;
  prevResult: string;
  prevPercent: number;
  prevErrors: number;
  prevErrorNote: string | null;
  retryRecordId: string;
  retryEndedAt: string;
  retryResult: string;
  retryPercent: number;
  retryCompletionStatus: 'Hoàn thành' | 'Chưa hoàn thành';
  retryErrors: number;
  deltaPercentagePoints: number;
  turnHintsUsed: number;
  cumulativeHintsUsed: number;
  hintCategory: RetryHintUsageCategory;
  hintCategoryLabel: string;
  outcomeStatus: 'fixed-completed' | 'partial-improved' | 'not-improved';
  outcomeLabel: string;
}

export interface SelfCorrectionSummary {
  totalRetriesAfterUnfinished: number;
  completedAfterRetryCount: number;
  partialImprovedCount: number;
  notImprovedCount: number;
  withTurnHintCount: number;
  priorHintOnlyCount: number;
  noSoftwareHintCount: number;
  completedWithHintCount: number;
  completedWithoutSoftwareHintCount: number;
}

export interface TaskProgressionItem {
  taskId: string;
  taskTitle: string;
  difficultyLabel: string;
  criteriaVersion: string | null;
  runs: PracticeAttemptRecord[];
  runCount: number;
  comparableRunCount: number;
  firstRun: PracticeAttemptRecord | null;
  latestRun: PracticeAttemptRecord | null;
  firstPercent: number | null;
  latestPercent: number | null;
  deltaPercentagePoints: number | null;
  statusLabel:
    | 'Chưa thực hiện'
    | 'Chưa đủ dữ liệu so sánh'
    | 'Có tiến bộ'
    | 'Giữ vững 100%'
    | 'Chưa có sự thay đổi'
    | 'Cần luyện thêm';
  completedEver: boolean;
  totalErrors: number;
  totalCorrectActions: number;
  totalTurnHints: number;
  totalPracticeSeconds: number;
}

export interface AchievedSkillItem {
  key: string;
  label: string;
  description: string;
  passedCount: number;
  lastAchievedAt: string;
}

export interface PracticeNeededSkillItem {
  key: string;
  label: string;
  description: string;
  status: 'not-practiced' | 'needs-improvement';
  reason: string;
}

export interface StudentProgressProfile {
  recordsAsc: PracticeAttemptRecord[];
  recordsDesc: PracticeAttemptRecord[];
  totalRuns: number;
  completedTasksCount: number;
  totalTasksCount: number;
  /** Tỷ lệ hoàn thành nhiệm vụ (%) = số nhiệm vụ đạt / tổng số nhiệm vụ */
  lessonCompletionPercent: number;
  firstRecord: PracticeAttemptRecord | null;
  latestRecord: PracticeAttemptRecord | null;
  /** Số nhiệm vụ có từ 2 lượt trở lên cùng phiên bản tiêu chí để so sánh */
  comparableTasksCount: number;
  /** Số nhiệm vụ có tiến bộ (điểm phần trăm tăng hoặc chuyển từ Chưa hoàn thành -> Hoàn thành) */
  improvedTasksCount: number;
  /** Chênh lệch trung bình (điểm phần trăm) tính riêng trên từng nhiệm vụ cùng tiêu chí có >= 2 lượt */
  averageDeltaPercentagePoints: number | null;
  /** Nhãn trạng thái tiến bộ khoa học (không so sánh chéo giữa các nhiệm vụ khác độ khó hay khác tiêu chí) */
  progressHeadline: string;
  changeSummary: string;
  changeTone: 'positive' | 'steady' | 'needs-work' | 'empty';
  totalCorrectActions: number;
  totalWrongActions: number;
  totalHintsUsed: number;
  totalPracticeSeconds: number;
  perTask: TaskProgressionItem[];
  achievedSkills: AchievedSkillItem[];
  skillsToPractice: PracticeNeededSkillItem[];
  selfCorrections: SelfCorrectionRecord[];
  selfCorrectionSummary: SelfCorrectionSummary;
}

export interface UnfinishedStudentItem {
  student: SimulatedStudent;
  className: string;
  hasSubmittedResults: boolean;
  completedTasksCount: number;
  totalTasksCount: number;
  lessonCompletionPercent: number;
  runsCount: number;
  latestResultText: string;
  lastErrorNote: string | null;
  statusLabel: string;
}

export type StudentSubmissionStatus =
  | 'submitted-completed'
  | 'submitted-in-progress'
  | 'no-submission';

export interface SubmissionTrackingFilter {
  classId: string; // 'all' hoặc mã lớp
  lessonId: string; // 'bai-4' hoặc 'all'
  practiceDate: string; // '' (tất cả ngày) hoặc 'YYYY-MM-DD'
  dataEnvironment?: DataEnvironmentFilter;
}

export interface StudentSubmissionRow {
  student: SimulatedStudent;
  className: string;
  hasValidSubmission: boolean;
  submissionStatus: StudentSubmissionStatus;
  submissionStatusLabel: string;
  runsCount: number;
  completedTasksCount: number;
  totalTasksCount: number;
  lessonCompletionPercent: number;
  latestSubmittedAt: string | null;
  latestResultSummary: string;
  needsSupport: boolean;
  supportReasons: string[];
  skillsToPracticeLabels: string[];
}

export interface SubmissionTrackingResult {
  filteredRecords: PracticeAttemptRecord[];
  scopedStudents: SimulatedStudent[];
  totalStudentsInList: number;
  submittedStudentsCount: number;
  noSubmissionStudentsCount: number;
  completedStudentsCount: number;
  inProgressStudentsCount: number;
  /** Tỷ lệ hoàn thành tính trên nhóm học sinh ĐÃ CÓ KẾT QUẢ (không đánh đồng chưa nộp với chưa hoàn thành) */
  completionRateAmongSubmitted: number | null;
  /** Tỷ lệ số học sinh hoàn thành trên tổng sĩ số danh sách */
  completionRateOnRoster: number;
  rows: StudentSubmissionRow[];
  studentsNeedingSupport: StudentSubmissionRow[];
  studentsWithoutResults: StudentSubmissionRow[];
}

export interface ImprovedStudentItem {
  student: SimulatedStudent;
  className: string;
  taskId: string;
  taskTitle: string;
  criteriaVersion: string;
  runsCount: number;
  taskRunsCount: number;
  firstPercent: number;
  latestPercent: number;
  deltaPercentagePoints: number;
  firstSummary: string;
  latestSummary: string;
  totalHintsUsed: number;
  completedTasksCount: number;
}

export function getRecordDataEnvironment(
  rec: PracticeAttemptRecord
): DataEnvironment {
  if (rec.dataEnvironment === 'classroom-pilot') return 'classroom-pilot';
  if (rec.dataEnvironment === 'sample-test') return 'sample-test';
  if (rec.isSampleData === false && !rec.isSimulatedTest) {
    return 'classroom-pilot';
  }
  return 'sample-test';
}

export function getRecordCriteriaVersion(rec: PracticeAttemptRecord): string {
  return resolveCriteriaVersionForRecord(rec);
}

export function computeRecordPercent(rec: PracticeAttemptRecord): number {
  if (rec.totalSteps <= 0) return 0;
  return Math.round((rec.passedSteps / rec.totalSteps) * 100);
}

export function getRecordEndTimeMs(rec: PracticeAttemptRecord): number {
  const t = new Date(rec.endedAt || rec.recordedAt).getTime();
  return Number.isNaN(t) ? 0 : t;
}

export function getRecordTurnErrors(rec: PracticeAttemptRecord): number {
  if (typeof rec.turnErrors === 'number') {
    return Math.max(0, rec.turnErrors);
  }
  if (typeof rec.wrongActions === 'number') {
    return Math.max(0, rec.wrongActions);
  }
  return Math.max(0, rec.totalSteps - rec.passedSteps);
}

export function getRecordTurnCorrect(rec: PracticeAttemptRecord): number {
  if (typeof rec.turnCorrectActions === 'number') {
    return Math.max(0, rec.turnCorrectActions);
  }
  if (typeof rec.correctActions === 'number') {
    return Math.max(0, rec.correctActions);
  }
  return Math.max(0, rec.passedSteps);
}

export function getRecordTurnHints(
  rec: PracticeAttemptRecord,
  prevSameTaskRecord?: PracticeAttemptRecord | null
): number {
  if (typeof rec.turnHintsUsed === 'number') {
    return Math.max(0, rec.turnHintsUsed);
  }
  if (
    prevSameTaskRecord &&
    rec.hintsUsed >= prevSameTaskRecord.hintsUsed
  ) {
    return rec.hintsUsed - prevSameTaskRecord.hintsUsed;
  }
  return Math.max(0, rec.hintsUsed);
}

export function computeTaskPracticeSeconds(
  taskRunsAsc: PracticeAttemptRecord[]
): number {
  if (taskRunsAsc.length === 0) return 0;
  // Nếu tất cả bản ghi có turnDurationSeconds chính xác theo từng lượt -> cộng tổng từng lượt
  // Nếu có bản ghi cũ chỉ lưu durationSeconds tích lũy theo phiên -> lấy max theo từng sessionId
  const maxByLegacySession = new Map<string, number>();
  let explicitTurnSum = 0;

  for (const r of taskRunsAsc) {
    if (typeof r.turnDurationSeconds === 'number' && r.turnDurationSeconds >= 0) {
      explicitTurnSum += r.turnDurationSeconds;
    } else {
      const sesKey = r.sessionId || r.recordId;
      const prevMax = maxByLegacySession.get(sesKey) || 0;
      if (r.durationSeconds > prevMax) {
        maxByLegacySession.set(sesKey, r.durationSeconds);
      }
    }
  }

  let legacySum = 0;
  for (const val of maxByLegacySession.values()) {
    legacySum += val;
  }
  return explicitTurnSum + legacySum;
}

export function formatPercentagePointsDelta(delta: number | null): string {
  if (delta === null) return '—';
  if (delta > 0) return `+${delta} điểm %`;
  if (delta < 0) return `${delta} điểm %`;
  return '0 điểm %';
}

export function computeSelfCorrectionRecords(
  records: PracticeAttemptRecord[],
  studentNameById: Record<string, string> = {}
): {
  entries: SelfCorrectionRecord[];
  summary: SelfCorrectionSummary;
} {
  // Gom theo (học sinh, bài học, nhóm nhiệm vụ tương đương, phiên bản tiêu chí) để chỉ so sánh lần kiểm tra trước -> làm lại hợp lệ
  const groups = new Map<string, PracticeAttemptRecord[]>();
  for (const rec of records) {
    const key = getTaskComparisonKey(rec);
    const bucket = groups.get(key) || [];
    bucket.push(rec);
    groups.set(key, bucket);
  }

  const entries: SelfCorrectionRecord[] = [];

  for (const groupRuns of groups.values()) {
    const sorted = [...groupRuns].sort(
      (a, b) => getRecordEndTimeMs(a) - getRecordEndTimeMs(b)
    );

    for (let i = 1; i < sorted.length; i += 1) {
      const prev = sorted[i - 1];
      const next = sorted[i];

      // Chỉ ghi nhận các cặp mà lần kiểm tra trước "Chưa hoàn thành" và học sinh thực hiện lại ở lượt sau
      if (prev.completionStatus !== 'Chưa hoàn thành') {
        continue;
      }

      const prevPercent = computeRecordPercent(prev);
      const retryPercent = computeRecordPercent(next);
      const deltaPercentagePoints = retryPercent - prevPercent;
      const prevErrors = getRecordTurnErrors(prev);
      const retryErrors = getRecordTurnErrors(next);
      const turnHintsUsed = getRecordTurnHints(next, prev);
      const cumulativeHintsUsed = Math.max(0, next.hintsUsed);

      let hintCategory: RetryHintUsageCategory = 'no-software-hint';
      let hintCategoryLabel = 'Không bấm nút gợi ý trên phần mềm';
      if (turnHintsUsed > 0) {
        hintCategory = 'with-turn-hint';
        hintCategoryLabel = `Có sử dụng gợi ý ở lượt làm lại (+${turnHintsUsed})`;
      } else if (cumulativeHintsUsed > 0) {
        hintCategory = 'prior-hint-only';
        hintCategoryLabel = `Không mở thêm gợi ý ở lượt này (đã mở ${cumulativeHintsUsed} gợi ý trước đó)`;
      }

      let outcomeStatus: SelfCorrectionRecord['outcomeStatus'] = 'not-improved';
      let outcomeLabel = 'Chưa cải thiện tỷ lệ đạt';
      if (next.completionStatus === 'Hoàn thành') {
        outcomeStatus = 'fixed-completed';
        outcomeLabel = 'Đã hoàn thành sau khi làm lại';
      } else if (deltaPercentagePoints > 0 || retryErrors < prevErrors) {
        outcomeStatus = 'partial-improved';
        outcomeLabel = 'Cải thiện một phần (chưa hoàn thành)';
      }

      entries.push({
        id: `${prev.recordId}__${next.recordId}`,
        studentId: next.studentId,
        studentName: studentNameById[next.studentId] || next.studentId,
        classId: next.classId,
        lessonId: next.lessonId,
        taskId: next.taskId,
        taskTitle: resolveTaskDescriptor(next.lessonId, next.taskId).title,
        criteriaVersion: getRecordCriteriaVersion(next),
        dataEnvironment: getRecordDataEnvironment(next),
        prevRecordId: prev.recordId,
        prevEndedAt: prev.endedAt || prev.recordedAt,
        prevResult: prev.result,
        prevPercent,
        prevErrors,
        prevErrorNote: prev.errorNote || null,
        retryRecordId: next.recordId,
        retryEndedAt: next.endedAt || next.recordedAt,
        retryResult: next.result,
        retryPercent,
        retryCompletionStatus: next.completionStatus,
        retryErrors,
        deltaPercentagePoints,
        turnHintsUsed,
        cumulativeHintsUsed,
        hintCategory,
        hintCategoryLabel,
        outcomeStatus,
        outcomeLabel,
      });
    }
  }

  entries.sort(
    (a, b) =>
      new Date(b.retryEndedAt).getTime() - new Date(a.retryEndedAt).getTime()
  );

  const summary: SelfCorrectionSummary = {
    totalRetriesAfterUnfinished: entries.length,
    completedAfterRetryCount: entries.filter(
      (e) => e.outcomeStatus === 'fixed-completed'
    ).length,
    partialImprovedCount: entries.filter(
      (e) => e.outcomeStatus === 'partial-improved'
    ).length,
    notImprovedCount: entries.filter(
      (e) => e.outcomeStatus === 'not-improved'
    ).length,
    withTurnHintCount: entries.filter(
      (e) => e.hintCategory === 'with-turn-hint'
    ).length,
    priorHintOnlyCount: entries.filter(
      (e) => e.hintCategory === 'prior-hint-only'
    ).length,
    noSoftwareHintCount: entries.filter(
      (e) => e.hintCategory === 'no-software-hint'
    ).length,
    completedWithHintCount: entries.filter(
      (e) =>
        e.outcomeStatus === 'fixed-completed' &&
        (e.hintCategory === 'with-turn-hint' ||
          e.hintCategory === 'prior-hint-only')
    ).length,
    completedWithoutSoftwareHintCount: entries.filter(
      (e) =>
        e.outcomeStatus === 'fixed-completed' &&
        e.hintCategory === 'no-software-hint'
    ).length,
  };

  return { entries, summary };
}

export function getStudentProgressProfile(
  studentId: string,
  practiceRecords: PracticeAttemptRecord[],
  lessonId: string = 'bai-4',
  studentNameById: Record<string, string> = {}
): StudentProgressProfile {
  const recordsAsc = practiceRecords
    .filter(
      (r) =>
        r.studentId === studentId &&
        (lessonId === 'all' || r.lessonId === lessonId)
    )
    .sort((a, b) => getRecordEndTimeMs(a) - getRecordEndTimeMs(b));

  const recordsDesc = [...recordsAsc].reverse();
  const totalRuns = recordsAsc.length;
  const distinctLessonIdsInRecords = Array.from(
    new Set(recordsAsc.map((r) => r.lessonId))
  );
  const effectiveLessonId =
    lessonId === 'all'
      ? distinctLessonIdsInRecords.length === 1
        ? distinctLessonIdsInRecords[0]
        : 'bai-4'
      : lessonId;
  const spec = getLessonAssessmentSpec(effectiveLessonId);

  // Bao gồm các nhiệm vụ của các bài học có mặt khi lọc 'all'
  const descriptorList =
    lessonId === 'all' && distinctLessonIdsInRecords.length > 0
      ? distinctLessonIdsInRecords.flatMap(
          (lid) => getLessonAssessmentSpec(lid).tasks
        )
      : [...spec.tasks];
  const seenKeys = new Set(
    descriptorList.map((t) => `${t.equivalentGroupId}`)
  );
  for (const rec of recordsAsc) {
    const eq = resolveEquivalentTaskGroup(rec.lessonId, rec.taskId);
    if (!seenKeys.has(eq)) {
      seenKeys.add(eq);
      descriptorList.push(resolveTaskDescriptor(rec.lessonId, rec.taskId));
    }
  }

  const completedTaskKeys = new Set(
    recordsAsc
      .filter((r) => r.completionStatus === 'Hoàn thành')
      .map((r) => `${r.lessonId}::${r.taskId}`)
  );

  const totalTasksCount =
    lessonId === 'all'
      ? Math.max(spec.tasks.length, descriptorList.length)
      : spec.tasks.length;
  const lessonCompletionPercent =
    totalTasksCount > 0
      ? Math.round((completedTaskKeys.size / totalTasksCount) * 100)
      : 0;

  const firstRecord = recordsAsc[0] || null;
  const latestRecord = recordsAsc[recordsAsc.length - 1] || null;

  const perTask: TaskProgressionItem[] = descriptorList.map((task) => {
    const taskRuns = recordsAsc.filter((r) => {
      if (lessonId === 'all') {
        const expectedGroup = task.equivalentGroupId;
        return (
          resolveEquivalentTaskGroup(r.lessonId, r.taskId) === expectedGroup
        );
      }
      return (
        r.lessonId === effectiveLessonId &&
        resolveEquivalentTaskGroup(r.lessonId, r.taskId) ===
          task.equivalentGroupId
      );
    });
    const latestOverall = taskRuns[taskRuns.length - 1] || null;
    const activeCriteriaVersion = latestOverall
      ? getRecordCriteriaVersion(latestOverall)
      : null;

    // CHỈ so sánh các lượt có cùng học sinh, cùng bài học, cùng nhiệm vụ (hoặc cùng nhóm tương đương đã xác định) và CÙNG PHIÊN BẢN TIÊU CHÍ ĐÁNH GIÁ
    const comparableRuns = activeCriteriaVersion
      ? taskRuns.filter(
          (r) =>
            r.lessonId === latestOverall?.lessonId &&
            getRecordCriteriaVersion(r) === activeCriteriaVersion
        )
      : [];

    const firstRun = comparableRuns[0] || null;
    const latestRun = comparableRuns[comparableRuns.length - 1] || null;
    const fPct = firstRun ? computeRecordPercent(firstRun) : null;
    const lPct = latestRun ? computeRecordPercent(latestRun) : null;
    const deltaPts =
      comparableRuns.length >= 2 && fPct !== null && lPct !== null
        ? lPct - fPct
        : null;

    let statusLabel: TaskProgressionItem['statusLabel'] = 'Chưa thực hiện';
    if (taskRuns.length === 0) {
      statusLabel = 'Chưa thực hiện';
    } else if (comparableRuns.length === 1) {
      statusLabel = 'Chưa đủ dữ liệu so sánh';
    } else if (comparableRuns.length >= 2 && deltaPts !== null && lPct !== null) {
      const movedToPass =
        firstRun?.completionStatus === 'Chưa hoàn thành' &&
        latestRun?.completionStatus === 'Hoàn thành';
      if (deltaPts > 0 || movedToPass) {
        statusLabel = 'Có tiến bộ';
      } else if (deltaPts === 0 && lPct === 100) {
        statusLabel = 'Giữ vững 100%';
      } else if (deltaPts === 0) {
        statusLabel = 'Chưa có sự thay đổi';
      } else {
        statusLabel = 'Cần luyện thêm';
      }
    }

    const totalErrors = taskRuns.reduce(
      (sum, r) => sum + getRecordTurnErrors(r),
      0
    );
    const totalCorrectActions = taskRuns.reduce(
      (sum, r) => sum + getRecordTurnCorrect(r),
      0
    );
    const totalTurnHints = taskRuns.reduce(
      (sum, r, idx) =>
        sum + getRecordTurnHints(r, idx > 0 ? taskRuns[idx - 1] : null),
      0
    );
    const totalPracticeSeconds = computeTaskPracticeSeconds(taskRuns);

    return {
      taskId: task.id,
      taskTitle: task.title,
      difficultyLabel: task.difficultyLabel,
      criteriaVersion: activeCriteriaVersion,
      runs: taskRuns,
      runCount: taskRuns.length,
      comparableRunCount: comparableRuns.length,
      firstRun,
      latestRun,
      firstPercent: fPct,
      latestPercent: lPct,
      deltaPercentagePoints: deltaPts,
      statusLabel,
      completedEver: taskRuns.some((r) => r.completionStatus === 'Hoàn thành'),
      totalErrors,
      totalCorrectActions,
      totalTurnHints,
      totalPracticeSeconds,
    };
  });

  // Cộng tổng thao tác đúng/sai/gợi ý/thời gian theo từng nhiệm vụ (tránh cộng trùng giữa các lượt)
  const totalCorrectActions = perTask.reduce(
    (sum, t) => sum + t.totalCorrectActions,
    0
  );
  const totalWrongActions = perTask.reduce((sum, t) => sum + t.totalErrors, 0);
  const totalHintsUsed = perTask.reduce((sum, t) => sum + t.totalTurnHints, 0);
  const totalPracticeSeconds = perTask.reduce(
    (sum, t) => sum + t.totalPracticeSeconds,
    0
  );

  // Chỉ tính tiến bộ trên các nhiệm vụ có >= 2 lần thực hành cùng phiên bản tiêu chí
  const comparableTasks = perTask.filter(
    (t) => t.comparableRunCount >= 2 && t.deltaPercentagePoints !== null
  );
  const improvedTasks = comparableTasks.filter(
    (t) =>
      (t.deltaPercentagePoints !== null && t.deltaPercentagePoints > 0) ||
      (t.firstRun?.completionStatus === 'Chưa hoàn thành' &&
        t.latestRun?.completionStatus === 'Hoàn thành')
  );

  const averageDeltaPercentagePoints =
    comparableTasks.length > 0
      ? Math.round(
          comparableTasks.reduce(
            (sum, t) => sum + (t.deltaPercentagePoints || 0),
            0
          ) / comparableTasks.length
        )
      : null;

  let progressHeadline = 'Chưa thực hiện';
  let changeSummary =
    effectiveLessonId !== 'all'
      ? `Chưa có lượt thực hành nào được ghi nhận ở các nhiệm vụ ${getLessonShortLabel(
          effectiveLessonId
        )}.`
      : 'Chưa có lượt thực hành nào được ghi nhận ở các nhiệm vụ.';
  let changeTone: 'positive' | 'steady' | 'needs-work' | 'empty' = 'empty';

  if (totalRuns === 0) {
    progressHeadline = 'Chưa thực hiện';
    changeSummary =
      'Chưa có lượt thực hành nào. Em hãy bắt đầu với Nhiệm vụ 1 rồi bấm "Kiểm tra kết quả".';
    changeTone = 'empty';
  } else if (comparableTasks.length === 0) {
    progressHeadline = 'Chưa đủ dữ liệu so sánh';
    changeSummary =
      'Mỗi nhiệm vụ mới có tối đa 1 lượt cùng tiêu chí đánh giá. Chỉ so sánh lần đầu và lần gần nhất của cùng học sinh, cùng bài học, cùng nhiệm vụ và cùng phiên bản tiêu chí.';
    changeTone =
      latestRecord?.completionStatus === 'Hoàn thành' ? 'steady' : 'needs-work';
  } else if (improvedTasks.length > 0) {
    progressHeadline =
      averageDeltaPercentagePoints !== null && averageDeltaPercentagePoints > 0
        ? `+${averageDeltaPercentagePoints} điểm %`
        : `Tiến bộ ở ${improvedTasks.length} nhiệm vụ`;
    changeSummary = `Có tiến bộ ở ${improvedTasks.length}/${comparableTasks.length} nhiệm vụ có ≥ 2 lượt cùng tiêu chí${
      averageDeltaPercentagePoints !== null
        ? ` (trung bình ${formatPercentagePointsDelta(averageDeltaPercentagePoints)})`
        : ''
    }.`;
    changeTone = 'positive';
  } else if (
    comparableTasks.every((t) => t.latestPercent === 100 && t.firstPercent === 100)
  ) {
    progressHeadline = '0 điểm % (Giữ vững 100%)';
    changeSummary = `Giữ vững 100% bước đạt qua các lần thực hành trong cùng nhiệm vụ (${completedTaskKeys.size}/${totalTasksCount} nhiệm vụ hoàn thành).`;
    changeTone = 'steady';
  } else if (averageDeltaPercentagePoints !== null && averageDeltaPercentagePoints < 0) {
    progressHeadline = `${averageDeltaPercentagePoints} điểm %`;
    changeSummary = `Tỷ lệ bước đạt ở lần gần nhất giảm ${Math.abs(
      averageDeltaPercentagePoints
    )} điểm phần trăm so với lần đầu trong cùng nhiệm vụ. Em hãy xem lại các bước chưa đạt nhé!`;
    changeTone = 'needs-work';
  } else {
    progressHeadline = '0 điểm %';
    changeSummary =
      'Chưa có sự thay đổi về tỷ lệ bước đạt giữa lần đầu và lần gần nhất trong cùng nhiệm vụ. Em hãy dùng gợi ý của Bít Bốp để hoàn thiện thêm nhé!';
    changeTone = 'needs-work';
  }

  // Tính kỹ năng đã đạt & kỹ năng cần luyện thêm từ dữ liệu từng bước đã kiểm tra thật
  const skillLatestStatus = new Map<
    string,
    { done: boolean; passedCount: number; lastAchievedAt: string }
  >();

  for (const rec of recordsAsc) {
    const recordedTime = rec.endedAt || rec.recordedAt;
    if (rec.stepResults && rec.stepResults.length > 0) {
      for (const step of rec.stepResults) {
        if (!step.skillKey) continue;
        const prev = skillLatestStatus.get(step.skillKey);
        const nextPassedCount = (prev?.passedCount || 0) + (step.done ? 1 : 0);
        skillLatestStatus.set(step.skillKey, {
          done: step.done,
          passedCount: nextPassedCount,
          lastAchievedAt: step.done
            ? recordedTime
            : prev?.lastAchievedAt || recordedTime,
        });
      }
    } else if (rec.completionStatus === 'Hoàn thành') {
      if (rec.lessonId === 'bai-1') {
        const task1Def = LESSON_1_TASKS.find((t) => t.id === rec.taskId);
        if (task1Def) {
          const evalRes = task1Def.validate(createInitialLesson1WorkspaceState());
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-2') {
        const task2Def = LESSON_2_TASKS.find((t) => t.id === rec.taskId);
        if (task2Def) {
          const evalRes = task2Def.validate(createInitialLesson2WorkspaceState());
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-3') {
        const task3Def = LESSON_3_TASKS.find((t) => t.id === rec.taskId);
        if (task3Def) {
          const evalRes = task3Def.validate(createInitialLesson3WorkspaceState());
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-5') {
        const task5Def = LESSON_5_TASKS.find((t) => t.id === rec.taskId);
        if (task5Def) {
          const evalRes = task5Def.validate(createInitialLesson5WorkspaceState());
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-6') {
        const task6Def = LESSON_6_TASKS.find((t) => t.id === rec.taskId);
        if (task6Def) {
          const evalRes = task6Def.validate(createInitialLesson6WorkspaceState());
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-7') {
        const task7Def = LESSON_7_TASKS.find((t) => t.id === rec.taskId);
        if (task7Def) {
          const evalRes = task7Def.validate(createInitialLesson7WorkspaceState());
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-8a') {
        const task8ADef = LESSON_8A_TASKS.find((t) => t.id === rec.taskId);
        if (task8ADef) {
          const evalRes = task8ADef.validate(
            createInitialLesson8AWorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-9a') {
        const task9ADef = LESSON_9A_TASKS.find((t) => t.id === rec.taskId);
        if (task9ADef) {
          const evalRes = task9ADef.validate(
            createInitialLesson9AWorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-10') {
        const task10Def = LESSON_10_TASKS.find((t) => t.id === rec.taskId);
        if (task10Def) {
          const evalRes = task10Def.validate(
            createInitialLesson10WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-11') {
        const task11Def = LESSON_11_TASKS.find((t) => t.id === rec.taskId);
        if (task11Def) {
          const evalRes = task11Def.validate(
            createInitialLesson11WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-12') {
        const task12Def = LESSON_12_TASKS.find((t) => t.id === rec.taskId);
        if (task12Def) {
          const evalRes = task12Def.validate(
            createInitialLesson12WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-13') {
        const task13Def = LESSON_13_TASKS.find((t) => t.id === rec.taskId);
        if (task13Def) {
          const evalRes = task13Def.validate(
            createInitialLesson13WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-14') {
        const task14Def = LESSON_14_TASKS.find((t) => t.id === rec.taskId);
        if (task14Def) {
          const evalRes = task14Def.validate(
            createInitialLesson14WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-15') {
        const task15Def = LESSON_15_TASKS.find((t) => t.id === rec.taskId);
        if (task15Def) {
          const evalRes = task15Def.validate(
            createInitialLesson15WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-16') {
        const task16Def = LESSON_16_TASKS.find((t) => t.id === rec.taskId);
        if (task16Def) {
          const evalRes = task16Def.validate(
            createInitialLesson16WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'on-tap-hk1') {
        const hk1Def = REVIEW_HK1_TASKS.find((t) => t.id === rec.taskId);
        if (hk1Def) {
          const evalRes = hk1Def.validate(
            createInitialReviewHk1WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'on-tap-hk2') {
        const hk2Def = REVIEW_HK2_TASKS.find((t) => t.id === rec.taskId);
        if (hk2Def) {
          const evalRes = hk2Def.validate(
            createInitialReviewHk2WorkspaceState()
          );
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      } else if (rec.lessonId === 'bai-4') {
        const taskDef = LESSON_4.tasks.find((t) => t.id === rec.taskId);
        if (taskDef) {
          const evalRes = taskDef.validate(taskDef.initialNodes);
          evalRes.steps.forEach((st) => {
            if (st.skillKey) {
              const prev = skillLatestStatus.get(st.skillKey);
              skillLatestStatus.set(st.skillKey, {
                done: true,
                passedCount: (prev?.passedCount || 0) + 1,
                lastAchievedAt: recordedTime,
              });
            }
          });
        }
      }
    }
  }

  const skillCatalog =
    lessonId === 'all' && distinctLessonIdsInRecords.length > 0
      ? (() => {
          const merged = new Map<
            string,
            { key: string; label: string; description: string }
          >();
          for (const lid of distinctLessonIdsInRecords) {
            for (const sk of getLessonAssessmentSpec(lid).skills) {
              if (!merged.has(sk.key)) merged.set(sk.key, sk);
            }
          }
          return Array.from(merged.values());
        })()
      : spec.skills;

  const achievedSkills: AchievedSkillItem[] = [];
  const skillsToPractice: PracticeNeededSkillItem[] = [];

  for (const skill of skillCatalog) {
    const entry = skillLatestStatus.get(skill.key);
    if (!entry) {
      skillsToPractice.push({
        key: skill.key,
        label: skill.label,
        description: skill.description,
        status: 'not-practiced',
        reason: 'Chưa có lượt kiểm tra nhiệm vụ chứa kỹ năng này.',
      });
    } else if (entry.done) {
      achievedSkills.push({
        key: skill.key,
        label: skill.label,
        description: skill.description,
        passedCount: entry.passedCount,
        lastAchievedAt: entry.lastAchievedAt,
      });
    } else {
      skillsToPractice.push({
        key: skill.key,
        label: skill.label,
        description: skill.description,
        status: 'needs-improvement',
        reason: 'Còn bước chưa đạt ở lần thực hành gần nhất có kỹ năng này.',
      });
    }
  }

  const selfCorrectionResult = computeSelfCorrectionRecords(
    recordsAsc,
    studentNameById
  );

  return {
    recordsAsc,
    recordsDesc,
    totalRuns,
    completedTasksCount: completedTaskKeys.size,
    totalTasksCount,
    lessonCompletionPercent,
    firstRecord,
    latestRecord,
    comparableTasksCount: comparableTasks.length,
    improvedTasksCount: improvedTasks.length,
    averageDeltaPercentagePoints,
    progressHeadline,
    changeSummary,
    changeTone,
    totalCorrectActions,
    totalWrongActions,
    totalHintsUsed,
    totalPracticeSeconds,
    perTask,
    achievedSkills,
    skillsToPractice,
    selfCorrections: selfCorrectionResult.entries,
    selfCorrectionSummary: selfCorrectionResult.summary,
  };
}

export function filterPracticeRecords(
  records: PracticeAttemptRecord[],
  filter: TeacherStatsFilter,
  nowMs: number = Date.now()
): PracticeAttemptRecord[] {
  const todayStart = new Date(nowMs);
  todayStart.setHours(0, 0, 0, 0);
  const todayStartMs = todayStart.getTime();
  const sevenDaysStartMs = todayStartMs - 6 * 24 * 60 * 60 * 1000;

  let customFromMs: number | null = null;
  let customToMs: number | null = null;
  if (filter.timeRange === 'custom') {
    if (filter.fromDate) {
      const d = new Date(`${filter.fromDate}T00:00:00`);
      if (!Number.isNaN(d.getTime())) customFromMs = d.getTime();
    }
    if (filter.toDate) {
      const d = new Date(`${filter.toDate}T23:59:59.999`);
      if (!Number.isNaN(d.getTime())) customToMs = d.getTime();
    }
  }

  const envFilter = filter.dataEnvironment || 'all';
  const taskFilter = filter.taskId || 'all';

  return records.filter((rec) => {
    if (filter.classId !== 'all' && rec.classId !== filter.classId) {
      return false;
    }
    if (filter.studentId !== 'all' && rec.studentId !== filter.studentId) {
      return false;
    }
    if (filter.lessonId !== 'all' && rec.lessonId !== filter.lessonId) {
      return false;
    }
    if (taskFilter !== 'all' && rec.taskId !== taskFilter) {
      return false;
    }
    if (envFilter !== 'all' && getRecordDataEnvironment(rec) !== envFilter) {
      return false;
    }

    const tMs = getRecordEndTimeMs(rec);
    if (filter.timeRange === 'today' && tMs < todayStartMs) {
      return false;
    }
    if (filter.timeRange === '7days' && tMs < sevenDaysStartMs) {
      return false;
    }
    if (filter.timeRange === 'custom') {
      if (customFromMs !== null && tMs < customFromMs) return false;
      if (customToMs !== null && tMs > customToMs) return false;
    }
    return true;
  });
}

export function computeTeacherStatistics(
  students: SimulatedStudent[],
  classes: SimulatedClass[],
  records: PracticeAttemptRecord[],
  filter: TeacherStatsFilter,
  nowMs: number = Date.now()
) {
  const classNameMap = new Map(classes.map((c) => [c.id, c.name]));
  const studentNameById: Record<string, string> = {};
  students.forEach((s) => {
    studentNameById[s.id] = s.name;
  });

  const filteredRecords = filterPracticeRecords(records, filter, nowMs).sort(
    (a, b) => getRecordEndTimeMs(a) - getRecordEndTimeMs(b)
  );

  const scopedStudents = students.filter((st) => {
    if (filter.classId !== 'all' && st.classId !== filter.classId) return false;
    if (filter.studentId !== 'all' && st.id !== filter.studentId) return false;
    return true;
  });

  const unfinishedStudents: UnfinishedStudentItem[] = [];
  const improvedStudents: ImprovedStudentItem[] = [];

  for (const st of scopedStudents) {
    const stRecords = filteredRecords.filter((r) => r.studentId === st.id);
    const profile = getStudentProgressProfile(
      st.id,
      stRecords,
      filter.lessonId === 'all' ? 'all' : filter.lessonId,
      studentNameById
    );
    const className = classNameMap.get(st.classId) || st.classId;

    const targetTaskFilter =
      filter.taskId && filter.taskId !== 'all' ? filter.taskId : null;
    const hasSubmittedResults = profile.totalRuns > 0;
    const isUnfinishedInScope = targetTaskFilter
      ? !profile.perTask.find((t) => t.taskId === targetTaskFilter)?.completedEver
      : profile.completedTasksCount < profile.totalTasksCount;

    // Chỉ xếp vào danh sách chưa hoàn thành nhiệm vụ khi học sinh ĐÃ CÓ kết quả thực hành (hoặc giữ tách nhãn rõ nếu chưa có kết quả)
    if (hasSubmittedResults && isUnfinishedInScope) {
      unfinishedStudents.push({
        student: st,
        className,
        hasSubmittedResults,
        completedTasksCount: profile.completedTasksCount,
        totalTasksCount: targetTaskFilter ? 1 : profile.totalTasksCount,
        lessonCompletionPercent: targetTaskFilter
          ? 0
          : profile.lessonCompletionPercent,
        runsCount: profile.totalRuns,
        latestResultText: profile.latestRecord
          ? `${profile.latestRecord.lessonId} · ${profile.latestRecord.taskId}: ${profile.latestRecord.result}`
          : 'Chưa có kết quả',
        lastErrorNote: profile.latestRecord?.errorNote || null,
        statusLabel: targetTaskFilter
          ? `Đã nộp · Chưa hoàn thành ${targetTaskFilter}`
          : `Đã nộp · Chưa hoàn thành (${profile.completedTasksCount}/${profile.totalTasksCount} nhiệm vụ · ${profile.lessonCompletionPercent}%)`,
      });
    }

    // Chỉ đánh giá tiến bộ khi so sánh lần đầu & lần gần nhất của CÙNG HỌC SINH, CÙNG BÀI HỌC, CÙNG NHIỆM VỤ và CÙNG PHIÊN BẢN TIÊU CHÍ (>= 2 lượt)
    const improvedTasks = profile.perTask.filter((t) => {
      if (targetTaskFilter && t.taskId !== targetTaskFilter) return false;
      if (t.comparableRunCount < 2 || !t.firstRun || !t.latestRun) return false;
      if ((t.deltaPercentagePoints ?? 0) > 0) return true;
      if (
        t.firstRun.completionStatus === 'Chưa hoàn thành' &&
        t.latestRun.completionStatus === 'Hoàn thành'
      ) {
        return true;
      }
      const firstErr = getRecordTurnErrors(t.firstRun);
      const latestErr = getRecordTurnErrors(t.latestRun);
      if (
        t.latestRun.completionStatus === 'Hoàn thành' &&
        latestErr < firstErr
      ) {
        return true;
      }
      return false;
    });

    if (improvedTasks.length > 0) {
      const bestImprovedTask = [...improvedTasks].sort(
        (a, b) =>
          (b.deltaPercentagePoints ?? 0) - (a.deltaPercentagePoints ?? 0)
      )[0];

      if (bestImprovedTask.firstRun && bestImprovedTask.latestRun) {
        improvedStudents.push({
          student: st,
          className,
          taskId: bestImprovedTask.taskId,
          taskTitle: bestImprovedTask.taskTitle,
          criteriaVersion:
            bestImprovedTask.criteriaVersion ||
            getRecordCriteriaVersion(bestImprovedTask.latestRun),
          runsCount: profile.totalRuns,
          taskRunsCount: bestImprovedTask.comparableRunCount,
          firstPercent: bestImprovedTask.firstPercent ?? 0,
          latestPercent: bestImprovedTask.latestPercent ?? 0,
          deltaPercentagePoints: bestImprovedTask.deltaPercentagePoints ?? 0,
          firstSummary: `${bestImprovedTask.taskId}: ${bestImprovedTask.firstPercent}% (${bestImprovedTask.firstRun.result})`,
          latestSummary: `${bestImprovedTask.taskId}: ${bestImprovedTask.latestPercent}% (${bestImprovedTask.latestRun.result})`,
          totalHintsUsed: bestImprovedTask.totalTurnHints,
          completedTasksCount: profile.completedTasksCount,
        });
      }
    }
  }

  // Cộng chính xác số thao tác đúng và lỗi phát sinh từng lượt (không cộng trùng)
  const totalCorrectActions = filteredRecords.reduce(
    (sum, r) => sum + getRecordTurnCorrect(r),
    0
  );
  const totalWrongActions = filteredRecords.reduce(
    (sum, r) => sum + getRecordTurnErrors(r),
    0
  );

  const selfCorrection = computeSelfCorrectionRecords(
    filteredRecords,
    studentNameById
  );

  return {
    filteredRecords,
    scopedStudents,
    unfinishedStudents,
    improvedStudents,
    totalCorrectActions,
    totalWrongActions,
    selfCorrectionRecords: selfCorrection.entries,
    selfCorrectionSummary: selfCorrection.summary,
  };
}

export function getRecordLocalDateKey(rec: PracticeAttemptRecord): string {
  const raw = rec.endedAt || rec.recordedAt;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return '';
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function computeSubmissionTracking(
  students: SimulatedStudent[],
  classes: SimulatedClass[],
  records: PracticeAttemptRecord[],
  filter: SubmissionTrackingFilter
): SubmissionTrackingResult {
  const classNameMap = new Map(classes.map((c) => [c.id, c.name]));
  const studentNameById: Record<string, string> = {};
  students.forEach((s) => {
    studentNameById[s.id] = s.name;
  });

  const envFilter = filter.dataEnvironment || 'all';
  const dateFilter = (filter.practiceDate || '').trim();

  const filteredRecords = records.filter((rec) => {
    if (filter.classId !== 'all' && rec.classId !== filter.classId) {
      return false;
    }
    if (filter.lessonId !== 'all' && rec.lessonId !== filter.lessonId) {
      return false;
    }
    if (envFilter !== 'all' && getRecordDataEnvironment(rec) !== envFilter) {
      return false;
    }
    if (dateFilter && getRecordLocalDateKey(rec) !== dateFilter) {
      return false;
    }
    return true;
  });

  const scopedStudents = [...students]
    .filter((st) => filter.classId === 'all' || st.classId === filter.classId)
    .sort((a, b) => {
      const clsCmp = a.classId.localeCompare(b.classId, 'vi');
      if (clsCmp !== 0) return clsCmp;
      return (a.stt ?? 999) - (b.stt ?? 999) || a.id.localeCompare(b.id, 'vi');
    });

  const rows: StudentSubmissionRow[] = scopedStudents.map((st) => {
    const stRecords = filteredRecords.filter((r) => r.studentId === st.id);
    const className = classNameMap.get(st.classId) || st.classId;
    const totalTasksCount =
      filter.lessonId === 'all'
        ? LESSON_4.tasks.length
        : getLessonAssessmentSpec(filter.lessonId).tasks.length;

    if (stRecords.length === 0) {
      return {
        student: st,
        className,
        hasValidSubmission: false,
        submissionStatus: 'no-submission',
        submissionStatusLabel: 'Chưa có kết quả',
        runsCount: 0,
        completedTasksCount: 0,
        totalTasksCount,
        lessonCompletionPercent: 0,
        latestSubmittedAt: null,
        latestResultSummary: 'Chưa nộp / chưa nhập tệp',
        needsSupport: false,
        supportReasons: [],
        skillsToPracticeLabels: [],
      };
    }

    const profile = getStudentProgressProfile(
      st.id,
      stRecords,
      filter.lessonId === 'all' ? 'all' : filter.lessonId,
      studentNameById
    );
    const isAllTasksDone =
      profile.completedTasksCount >= profile.totalTasksCount;
    const skillsNeedsImprovement = profile.skillsToPractice.filter(
      (sk) => sk.status === 'needs-improvement'
    );
    const skillsToPracticeLabels = profile.skillsToPractice.map(
      (sk) => sk.label
    );

    const supportReasons: string[] = [];
    if (!isAllTasksDone) {
      supportReasons.push(
        `Mới đạt ${profile.completedTasksCount}/${profile.totalTasksCount} nhiệm vụ`
      );
    }
    if (skillsNeedsImprovement.length > 0) {
      supportReasons.push(
        `Còn lỗi ở kỹ năng: ${skillsNeedsImprovement
          .map((s) => s.label)
          .join(', ')}`
      );
    }
    if (
      profile.latestRecord?.completionStatus === 'Chưa hoàn thành' &&
      profile.latestRecord.errorNote
    ) {
      supportReasons.push(profile.latestRecord.errorNote);
    }

    const submissionStatus: StudentSubmissionStatus = isAllTasksDone
      ? 'submitted-completed'
      : 'submitted-in-progress';

    return {
      student: st,
      className,
      hasValidSubmission: true,
      submissionStatus,
      submissionStatusLabel: isAllTasksDone
        ? 'Đã nộp · Hoàn thành nhiệm vụ'
        : 'Đã nộp · Chưa hoàn thành hết nhiệm vụ',
      runsCount: profile.totalRuns,
      completedTasksCount: profile.completedTasksCount,
      totalTasksCount: profile.totalTasksCount,
      lessonCompletionPercent: profile.lessonCompletionPercent,
      latestSubmittedAt:
        profile.latestRecord?.endedAt ||
        profile.latestRecord?.recordedAt ||
        null,
      latestResultSummary: profile.latestRecord
        ? `${profile.latestRecord.taskId}: ${profile.latestRecord.result}`
        : '—',
      needsSupport: !isAllTasksDone || skillsNeedsImprovement.length > 0,
      supportReasons,
      skillsToPracticeLabels,
    };
  });

  const submittedStudentsCount = rows.filter((r) => r.hasValidSubmission).length;
  const noSubmissionStudentsCount = rows.length - submittedStudentsCount;
  const completedStudentsCount = rows.filter(
    (r) => r.submissionStatus === 'submitted-completed'
  ).length;
  const inProgressStudentsCount = rows.filter(
    (r) => r.submissionStatus === 'submitted-in-progress'
  ).length;

  const completionRateAmongSubmitted =
    submittedStudentsCount > 0
      ? Math.round((completedStudentsCount / submittedStudentsCount) * 100)
      : null;
  const completionRateOnRoster =
    rows.length > 0
      ? Math.round((completedStudentsCount / rows.length) * 100)
      : 0;

  return {
    filteredRecords,
    scopedStudents,
    totalStudentsInList: rows.length,
    submittedStudentsCount,
    noSubmissionStudentsCount,
    completedStudentsCount,
    inProgressStudentsCount,
    completionRateAmongSubmitted,
    completionRateOnRoster,
    rows,
    studentsNeedingSupport: rows.filter((r) => r.needsSupport),
    studentsWithoutResults: rows.filter((r) => !r.hasValidSubmission),
  };
}
