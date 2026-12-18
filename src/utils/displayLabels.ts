import { DataEnvironment, SimulatedClass } from '../types/curriculum';

export const CURRENT_SCHOOL_YEAR = '2026–2027';

export const THUAN_GIAO_CLASS_MAP: Record<string, string> = {
  '5A1': 'Lớp 5/1',
  '5A2': 'Lớp 5/2',
  '5A3': 'Lớp 5/3',
  '5A4': 'Lớp 5/4',
  '5A5': 'Lớp 5/5',
  '5A6': 'Lớp 5/6',
  '5A7': 'Lớp 5/7',
  '5A8': 'Lớp 5/8',
};

/**
 * Khi chọn chế độ dữ liệu áp dụng thực tế (`classroom-pilot`),
 * bỏ chữ "(Giả lập)" / "giả lập" khỏi tên lớp hiển thị mà KHÔNG ghi đè LocalStorage.
 */
export function formatClassDisplayName(
  name: string,
  env: DataEnvironment
): string {
  if (env !== 'classroom-pilot') return name;
  const cleaned = name
    .replace(/\s*\(\s*giả\s*lập\s*\)/gi, '')
    .replace(/\s+giả\s*lập\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned || name;
}

/**
 * Khi chọn chế độ dữ liệu áp dụng thực tế (`classroom-pilot`),
 * bỏ chữ "giả lập" khỏi tên hiển thị học sinh mà KHÔNG ghi đè LocalStorage.
 */
export function formatStudentDisplayName(
  name: string,
  env: DataEnvironment
): string {
  if (env !== 'classroom-pilot') return name;
  const cleaned = name
    .replace(/Học\s+sinh\s+giả\s+lập/gi, 'Học sinh')
    .replace(/\s*\(\s*giả\s*lập\s*\)/gi, '')
    .replace(/\s+giả\s*lập\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned || name;
}

/**
 * Kiểm tra còn lớp mặc định 5A1..5A8 nào chưa đổi sang Lớp 5/1..5/8 hoặc năm học 2026–2027 hay không.
 */
export function hasPendingDefaultClassRename(
  classes: SimulatedClass[]
): boolean {
  return classes.some((cls) => {
    const targetName = THUAN_GIAO_CLASS_MAP[cls.id];
    if (!targetName) return false;
    return (
      cls.name.trim() !== targetName ||
      cls.schoolYear.replace(/\s+/g, '') !==
        CURRENT_SCHOOL_YEAR.replace(/\s+/g, '')
    );
  });
}

/**
 * Đổi tên các lớp có mã nội bộ 5A1..5A8 thành Lớp 5/1..Lớp 5/8 (năm học 2026–2027),
 * giữ nguyên 100% mã lớp nội bộ (`id`) và bảo toàn mọi lớp tùy chỉnh khác.
 */
export function applyThuanGiaoClassRename(
  classes: SimulatedClass[]
): SimulatedClass[] {
  return classes.map((cls) => {
    const targetName = THUAN_GIAO_CLASS_MAP[cls.id];
    if (!targetName) return cls;
    return {
      ...cls,
      name: targetName,
      schoolYear: CURRENT_SCHOOL_YEAR,
      note: 'Trường Tiểu học Thuận Giao · Năm học 2026–2027',
    };
  });
}
