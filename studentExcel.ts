import * as XLSX from 'xlsx';
import {
  DataEnvironment,
  SimulatedClass,
  SimulatedStudent,
} from '../types/curriculum';
import {
  formatClassDisplayName,
  formatStudentDisplayName,
} from './displayLabels';

export interface ParsedStudentRow {
  rowIndex: number; // Số thứ tự dòng trong file (bắt đầu từ 2 sau dòng tiêu đề)
  stt: number | null;
  studentId: string;
  fullName: string;
  rawClass: string;
  missingFields: string[];
  missingClass: boolean;
  duplicateInFile: boolean;
  duplicateInSystem: boolean;
}

export interface ClassResolution {
  rawClass: string;
  rowCount: number;
  matchType: 'exact' | 'suggested' | 'new';
  suggestedClassId: string | null;
  action: 'map-existing' | 'create-new' | 'skip';
  targetClassId: string | null; // Dùng khi action === 'map-existing'
  newClassName: string; // Dùng khi action === 'create-new'
  confirmed: boolean;
}

export interface StudentImportPreview {
  fileName: string;
  rows: ParsedStudentRow[];
  totalRows: number;
  classResolutions: ClassResolution[];
  duplicateInFileCount: number;
  duplicateInSystemCount: number;
  missingInfoCount: number;
  unknownClassCount: number;
  validNewCount: number;
  updatableExistingCount: number;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

function cleanClassLabel(raw: string): string {
  return normalizeText(raw)
    .replace(/\(gia lap\)/g, '')
    .replace(/^lop\s+/g, '')
    .trim();
}

function extractClassSignature(raw: string): {
  grade: string;
  letter: string;
  number: string;
} | null {
  const cleaned = cleanClassLabel(raw).replace(/\s+/g, '');
  // Hỗ trợ dạng 5A1, 5/1, 5.1, 5-1, 5B2
  const match = cleaned.match(/^(\d+)([a-z]|[/.\\-])?(\d+)$/i);
  if (!match) return null;
  const [, grade, sepOrLetter = '', num] = match;
  const isLetter = /^[a-z]$/i.test(sepOrLetter);
  return {
    grade,
    letter: isLetter ? sepOrLetter.toLowerCase() : '',
    number: String(Number(num)),
  };
}

export function findClassMatch(
  rawClass: string,
  existingClasses: SimulatedClass[]
): {
  matchType: 'exact' | 'suggested' | 'new';
  suggestedClass: SimulatedClass | null;
} {
  const cleanedRaw = cleanClassLabel(rawClass);
  if (!cleanedRaw) {
    return { matchType: 'new', suggestedClass: null };
  }

  // 1. Khớp chính xác mã lớp hoặc tên lớp (đã bỏ chữ "Lớp" và "(Giả lập)")
  const exact = existingClasses.find((cls) => {
    const cleanId = cleanClassLabel(cls.id);
    const cleanName = cleanClassLabel(cls.name);
    return cleanedRaw === cleanId || cleanedRaw === cleanName;
  });
  if (exact) {
    return { matchType: 'exact', suggestedClass: exact };
  }

  // 2. Đối chiếu tương đương (ví dụ 5/1 và 5A1, hoặc 5.1 và 5A1) — KHÔNG tự gộp, chỉ gợi ý để GV xác nhận
  const rawSig = extractClassSignature(rawClass);
  if (rawSig) {
    const suggested = existingClasses.find((cls) => {
      const clsSig = extractClassSignature(cls.id) || extractClassSignature(cls.name);
      if (!clsSig) return false;
      if (rawSig.grade !== clsSig.grade || rawSig.number !== clsSig.number) {
        return false;
      }
      // Nếu cả hai đều có chữ cái khác nhau (vd 5A1 vs 5B1) thì không gợi ý gộp
      if (rawSig.letter && clsSig.letter && rawSig.letter !== clsSig.letter) {
        return false;
      }
      // Một bên dùng dấu / hoặc . (letter === '') và bên kia là 5A1 (hoặc cùng khối + số thứ tự lớp)
      return true;
    });

    if (suggested) {
      return { matchType: 'suggested', suggestedClass: suggested };
    }
  }

  return { matchType: 'new', suggestedClass: null };
}

function parseCsvText(csvText: string): string[][] {
  const cleanText = csvText.replace(/^\uFEFF/, '');
  const lines = cleanText
    .split(/\r\n|\n|\r/)
    .filter((line) => line.trim().length > 0);
  if (lines.length === 0) return [];

  // Tự nhận diện dấu phân cách ',' hoặc ';'
  const firstLine = lines[0];
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const delimiter = semiCount > commaCount ? ';' : ',';

  return lines.map((line) => {
    const cells: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delimiter && !inQuotes) {
        cells.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    cells.push(current.trim());
    return cells;
  });
}

function detectColumnIndices(headerRow: string[]): {
  sttCol: number;
  idCol: number;
  nameCol: number;
  classCol: number;
} {
  let sttCol = -1;
  let idCol = -1;
  let nameCol = -1;
  let classCol = -1;

  headerRow.forEach((cell, idx) => {
    const norm = normalizeText(String(cell || ''));
    if (norm === 'stt' || norm === 'so thu tu') {
      sttCol = idx;
    } else if (
      norm.includes('ma hoc sinh') ||
      norm === 'ma hs' ||
      norm === 'mahs' ||
      norm === 'id'
    ) {
      idCol = idx;
    } else if (
      norm.includes('ho va ten') ||
      norm.includes('ho ten') ||
      norm === 'ten hoc sinh' ||
      norm === 'ten'
    ) {
      nameCol = idx;
    } else if (
      norm === 'lop' ||
      norm === 'ten lop' ||
      norm === 'lop hoc' ||
      norm === 'ma lop'
    ) {
      classCol = idx;
    }
  });

  return { sttCol, idCol, nameCol, classCol };
}

export async function parseStudentFileToRows(file: File): Promise<{
  rawRows: {
    rowIndex: number;
    stt: number | null;
    studentId: string;
    fullName: string;
    rawClass: string;
  }[];
  error?: string;
}> {
  const lowerName = file.name.toLowerCase();
  let matrix: string[][] = [];

  if (lowerName.endsWith('.csv')) {
    const text = await file.text();
    matrix = parseCsvText(text);
  } else if (lowerName.endsWith('.xlsx') || lowerName.endsWith('.xls')) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    if (!firstSheetName) {
      return { rawRows: [], error: 'Tệp Excel không có trang tính (sheet) nào.' };
    }
    const sheet = workbook.Sheets[firstSheetName];
    const aoa = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1,
      defval: '',
    });
    matrix = aoa.map((row) =>
      Array.isArray(row) ? row.map((cell) => String(cell ?? '').trim()) : []
    );
  } else {
    return {
      rawRows: [],
      error: 'Định dạng tệp chưa được hỗ trợ. Vui lòng chọn tệp .xlsx hoặc .csv.',
    };
  }

  // Tìm dòng tiêu đề đầu tiên chứa đủ cột cơ bản
  let headerIdx = -1;
  let cols = { sttCol: -1, idCol: -1, nameCol: -1, classCol: -1 };
  for (let i = 0; i < Math.min(matrix.length, 10); i += 1) {
    const candidate = detectColumnIndices(matrix[i]);
    if (
      candidate.idCol !== -1 &&
      candidate.nameCol !== -1 &&
      candidate.classCol !== -1
    ) {
      headerIdx = i;
      cols = candidate;
      break;
    }
  }

  if (headerIdx === -1) {
    return {
      rawRows: [],
      error:
        'Không tìm thấy đầy đủ các cột bắt buộc: "Mã học sinh", "Họ và tên", "Lớp" (cùng cột "STT"). Em/thầy cô hãy tải file Excel mẫu để đối chiếu cấu trúc cột.',
    };
  }

  const rawRows: {
    rowIndex: number;
    stt: number | null;
    studentId: string;
    fullName: string;
    rawClass: string;
  }[] = [];

  for (let r = headerIdx + 1; r < matrix.length; r += 1) {
    const row = matrix[r];
    if (!row || row.every((c) => !String(c || '').trim())) {
      continue; // Bỏ qua dòng trống hoàn toàn
    }
    const sttRaw = cols.sttCol >= 0 ? String(row[cols.sttCol] || '').trim() : '';
    const sttParsed = sttRaw && !Number.isNaN(Number(sttRaw)) ? Number(sttRaw) : null;
    const studentId = String(row[cols.idCol] || '').trim();
    const fullName = String(row[cols.nameCol] || '').trim();
    const rawClass = String(row[cols.classCol] || '').trim();

    rawRows.push({
      rowIndex: r + 1,
      stt: sttParsed,
      studentId,
      fullName,
      rawClass,
    });
  }

  if (rawRows.length === 0) {
    return {
      rawRows: [],
      error: 'Tệp không có dòng dữ liệu học sinh nào bên dưới dòng tiêu đề.',
    };
  }

  return { rawRows };
}

export function buildStudentImportPreview(
  fileName: string,
  rawRows: {
    rowIndex: number;
    stt: number | null;
    studentId: string;
    fullName: string;
    rawClass: string;
  }[],
  existingClasses: SimulatedClass[],
  existingStudents: SimulatedStudent[],
  recordingEnvironment: DataEnvironment = 'sample-test'
): StudentImportPreview {
  const isPilotMode = recordingEnvironment === 'classroom-pilot';
  const existingIds = new Set(
    existingStudents.map((s) => s.id.trim().toLowerCase())
  );

  // Đếm tần suất Mã học sinh trong chính file Excel
  const idCountsInFile = new Map<string, number>();
  for (const r of rawRows) {
    if (r.studentId) {
      const key = r.studentId.trim().toLowerCase();
      idCountsInFile.set(key, (idCountsInFile.get(key) || 0) + 1);
    }
  }

  const rows: ParsedStudentRow[] = rawRows.map((r) => {
    const missingFields: string[] = [];
    if (!r.studentId) missingFields.push('Mã học sinh');
    if (!r.fullName) missingFields.push('Họ và tên');
    const missingClass = !r.rawClass;

    const idKey = r.studentId.trim().toLowerCase();
    const duplicateInFile = Boolean(r.studentId) && (idCountsInFile.get(idKey) || 0) > 1;
    const duplicateInSystem = Boolean(r.studentId) && existingIds.has(idKey);

    return {
      ...r,
      missingFields,
      missingClass,
      duplicateInFile,
      duplicateInSystem,
    };
  });

  // Tổng hợp theo từng tên lớp gốc xuất hiện trong file
  const classCounts = new Map<string, number>();
  for (const row of rows) {
    if (!row.missingClass) {
      classCounts.set(row.rawClass, (classCounts.get(row.rawClass) || 0) + 1);
    }
  }

  const classResolutions: ClassResolution[] = Array.from(classCounts.entries()).map(
    ([rawClass, rowCount]) => {
      const match = findClassMatch(rawClass, existingClasses);
      if (match.matchType === 'exact' && match.suggestedClass) {
        return {
          rawClass,
          rowCount,
          matchType: 'exact',
          suggestedClassId: match.suggestedClass.id,
          action: 'map-existing',
          targetClassId: match.suggestedClass.id,
          newClassName: rawClass,
          confirmed: true,
        };
      }
      if (match.matchType === 'suggested' && match.suggestedClass) {
        // Yêu cầu giáo viên xác nhận rõ ràng, KHÔNG tự gộp lớp
        return {
          rawClass,
          rowCount,
          matchType: 'suggested',
          suggestedClassId: match.suggestedClass.id,
          action: 'map-existing',
          targetClassId: match.suggestedClass.id,
          newClassName: isPilotMode
            ? rawClass.toLowerCase().startsWith('lớp')
              ? rawClass
              : `Lớp ${rawClass}`
            : `Lớp ${rawClass} (Giả lập)`,
          confirmed: false,
        };
      }
      return {
        rawClass,
        rowCount,
        matchType: 'new',
        suggestedClassId: null,
        action: 'create-new',
        targetClassId: null,
        newClassName: rawClass.toLowerCase().startsWith('lớp')
          ? rawClass
          : isPilotMode
          ? `Lớp ${rawClass}`
          : `Lớp ${rawClass} (Giả lập)`,
        confirmed: false,
      };
    }
  );

  const duplicateInFileCount = rows.filter((r) => r.duplicateInFile).length;
  const duplicateInSystemCount = rows.filter((r) => r.duplicateInSystem).length;
  const missingInfoCount = rows.filter((r) => r.missingFields.length > 0).length;
  const unknownClassCount = rows.filter((r) => r.missingClass).length;

  const validNewCount = rows.filter(
    (r) =>
      r.missingFields.length === 0 &&
      !r.missingClass &&
      !r.duplicateInFile &&
      !r.duplicateInSystem
  ).length;

  const updatableExistingCount = rows.filter(
    (r) =>
      r.missingFields.length === 0 &&
      !r.missingClass &&
      !r.duplicateInFile &&
      r.duplicateInSystem
  ).length;

  return {
    fileName,
    rows,
    totalRows: rows.length,
    classResolutions,
    duplicateInFileCount,
    duplicateInSystemCount,
    missingInfoCount,
    unknownClassCount,
    validNewCount,
    updatableExistingCount,
  };
}

export function generateClassIdFromRaw(
  rawClass: string,
  existingClasses: SimulatedClass[]
): string {
  const base = rawClass
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/^lop\s+/i, '')
    .replace(/[^a-zA-Z0-9/.-]/g, '')
    .toUpperCase();

  let candidate = base || `LOP-${existingClasses.length + 1}`;
  let suffix = 2;
  const existingIds = new Set(existingClasses.map((c) => c.id.toUpperCase()));
  while (existingIds.has(candidate.toUpperCase())) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export function downloadSampleStudentExcel(): void {
  // Tạo file Excel mẫu thật (.xlsx) gồm dữ liệu giả lập của cả 8 lớp khối 5
  const headers = ['STT', 'Mã học sinh', 'Họ và tên', 'Lớp'];
  const sampleClasses = [
    '5A1',
    '5/2',
    '5A3',
    '5A4',
    '5/5',
    '5A6',
    '5A7',
    '5A8',
  ];

  const rows: (string | number)[][] = [headers];
  let stt = 1;
  sampleClasses.forEach((clsLabel, classIdx) => {
    for (let i = 1; i <= 2; i += 1) {
      const numCode = String(stt).padStart(2, '0');
      const cleanClsCode = clsLabel.replace('/', 'A');
      rows.push([
        stt,
        `HS-${cleanClsCode}-M${numCode}`,
        `Học sinh giả lập mẫu ${numCode} (Khối 5)`,
        clsLabel,
      ]);
      stt += 1;
    }
    if (classIdx === 0) {
      // Thêm 1 dòng ví dụ cách ghi tương đương 5/1 để giáo viên thử tính năng xác nhận đối chiếu lớp
      rows.push([
        stt,
        `HS-5A1-M${String(stt).padStart(2, '0')}`,
        `Học sinh giả lập mẫu ${String(stt).padStart(2, '0')} (Khối 5)`,
        '5/1',
      ]);
      stt += 1;
    }
  });

  const worksheet = XLSX.utils.aoa_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 8 },
    { wch: 18 },
    { wch: 36 },
    { wch: 12 },
  ];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'DanhSachMau8Lop');

  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mau_nhap_hoc_sinh_8_lop_khoi5_gia_lap.xlsx';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportStudentListToExcel(
  students: SimulatedStudent[],
  classes: SimulatedClass[],
  scopeLabel: string,
  recordingEnvironment: DataEnvironment = 'sample-test'
): boolean {
  if (students.length === 0) return false;
  const isPilotMode = recordingEnvironment === 'classroom-pilot';
  const classNameMap = new Map(
    classes.map((c) => [c.id, formatClassDisplayName(c.name, recordingEnvironment)])
  );

  const rows: (string | number)[][] = [
    ['STT', 'Mã học sinh', 'Họ và tên', 'Lớp', 'Mã lớp', 'Ghi chú'],
  ];

  students.forEach((st, idx) => {
    rows.push([
      st.stt ?? idx + 1,
      st.id,
      formatStudentDisplayName(st.name, recordingEnvironment),
      classNameMap.get(st.classId) || st.classId,
      st.classId,
      isPilotMode
        ? 'Năm học 2026–2027'
        : st.isSimulated
        ? 'Dữ liệu giả lập kiểm thử'
        : '',
    ]);
  });

  const worksheet = XLSX.utils.aoa_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 8 },
    { wch: 18 },
    { wch: 32 },
    { wch: 20 },
    { wch: 14 },
    { wch: 24 },
  ];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'DanhSachHocSinh');

  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const safeScope = scopeLabel.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  link.download = `danh_sach_hoc_sinh_${safeScope}.xlsx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}
