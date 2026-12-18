import { CURRICULUM_ITEMS, SCHOOL_CONTEXT } from '../data/curriculum16';
import { LocalAppState } from '../types/curriculum';
import { buildAttemptFingerprint } from './studentResultTransfer';

export interface LocalBackupBundle {
  schema: 'tinhoc5-local-backup-v1';
  exportedAt: string;
  schoolName: string;
  teacherName: string;
  isSampleData: boolean;
  state: LocalAppState;
}

export interface LocalBackupPreview {
  valid: boolean;
  error?: string;
  exportedAt?: string;
  counts?: {
    classes: number;
    students: number;
    practiceRecords: number;
    approvedPpct: number;
  };
  backupState?: LocalAppState;
}

export interface BackupMergeSummary {
  nextState: LocalAppState;
  addedClasses: number;
  addedStudents: number;
  addedRecords: number;
  skippedDuplicateRecords: number;
}

export interface BackupMergePreview {
  newClassesCount: number;
  existingClassesCount: number;
  newStudentsCount: number;
  existingStudentsCount: number;
  newRecordsCount: number;
  duplicateRecordsCount: number;
}

export function exportLocalBackupJson(state: LocalAppState): void {
  const isSample = state.recordingEnvironment !== 'classroom-pilot';
  const bundle: LocalBackupBundle = {
    schema: 'tinhoc5-local-backup-v1',
    exportedAt: new Date().toISOString(),
    schoolName: SCHOOL_CONTEXT.schoolName,
    teacherName: SCHOOL_CONTEXT.teacherName,
    isSampleData: isSample,
    state,
  };

  const today = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(bundle, null, 2)], {
    type: 'application/json;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `saoluu_tinhoc5_thuangiao_${today}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseLocalBackupJson(rawText: string): LocalBackupPreview {
  try {
    const parsed = JSON.parse(rawText.replace(/^\uFEFF/, ''));
    const candidate: Partial<LocalAppState> | undefined =
      parsed?.schema === 'tinhoc5-local-backup-v1' && parsed?.state
        ? parsed.state
        : parsed &&
          Array.isArray(parsed.simulatedClasses) &&
          Array.isArray(parsed.simulatedStudents)
        ? parsed
        : undefined;

    if (
      !candidate ||
      !Array.isArray(candidate.simulatedClasses) ||
      !Array.isArray(candidate.simulatedStudents) ||
      !Array.isArray(candidate.practiceRecords)
    ) {
      return {
        valid: false,
        error:
          'Tệp không đúng định dạng sao lưu cục bộ của ứng dụng TIN HỌC 5 – EM LÀM CHỦ CÔNG NGHỆ.',
      };
    }

    const ppctMap = candidate.ppctByItemId || {};
    const approvedPpct = Object.values(ppctMap).filter(
      (meta) => meta?.approved
    ).length;

    return {
      valid: true,
      exportedAt:
        typeof parsed.exportedAt === 'string' ? parsed.exportedAt : undefined,
      counts: {
        classes: candidate.simulatedClasses.length,
        students: candidate.simulatedStudents.length,
        practiceRecords: candidate.practiceRecords.length,
        approvedPpct,
      },
      backupState: candidate as LocalAppState,
    };
  } catch {
    return {
      valid: false,
      error: 'Không đọc được nội dung JSON của tệp sao lưu.',
    };
  }
}

export function mergeBackupIntoState(
  current: LocalAppState,
  backup: LocalAppState
): BackupMergeSummary {
  const existingClassIds = new Set(
    current.simulatedClasses.map((c) => c.id.trim().toLowerCase())
  );
  const newClasses = backup.simulatedClasses.filter(
    (c) => !existingClassIds.has(c.id.trim().toLowerCase())
  );

  const existingStudentIds = new Set(
    current.simulatedStudents.map((s) => s.id.trim().toLowerCase())
  );
  const newStudents = backup.simulatedStudents.filter(
    (s) => !existingStudentIds.has(s.id.trim().toLowerCase())
  );

  const existingRecordIds = new Set(
    current.practiceRecords.map((r) => r.recordId.trim().toLowerCase())
  );
  const existingFingerprints = new Set(
    current.practiceRecords.map((r) => buildAttemptFingerprint(r))
  );

  const addedRecordsList = [];
  let skippedDuplicateRecords = 0;

  for (const rec of backup.practiceRecords) {
    const idKey = rec.recordId.trim().toLowerCase();
    const fp = buildAttemptFingerprint(rec);
    if (existingRecordIds.has(idKey) || existingFingerprints.has(fp)) {
      skippedDuplicateRecords += 1;
      continue;
    }
    existingRecordIds.add(idKey);
    existingFingerprints.add(fp);
    addedRecordsList.push(rec);
  }

  const mergedPpct = { ...current.ppctByItemId };
  for (const item of CURRICULUM_ITEMS) {
    if (!mergedPpct[item.id] && backup.ppctByItemId?.[item.id]) {
      mergedPpct[item.id] = backup.ppctByItemId[item.id];
    }
  }

  return {
    nextState: {
      ...current,
      simulatedClasses: [...current.simulatedClasses, ...newClasses],
      simulatedStudents: [...current.simulatedStudents, ...newStudents],
      practiceRecords: [...current.practiceRecords, ...addedRecordsList],
      ppctByItemId: mergedPpct,
    },
    addedClasses: newClasses.length,
    addedStudents: newStudents.length,
    addedRecords: addedRecordsList.length,
    skippedDuplicateRecords,
  };
}

export function previewBackupMerge(
  current: LocalAppState,
  backup: LocalAppState
): BackupMergePreview {
  const summary = mergeBackupIntoState(current, backup);
  return {
    newClassesCount: summary.addedClasses,
    existingClassesCount: Math.max(
      0,
      backup.simulatedClasses.length - summary.addedClasses
    ),
    newStudentsCount: summary.addedStudents,
    existingStudentsCount: Math.max(
      0,
      backup.simulatedStudents.length - summary.addedStudents
    ),
    newRecordsCount: summary.addedRecords,
    duplicateRecordsCount: summary.skippedDuplicateRecords,
  };
}
