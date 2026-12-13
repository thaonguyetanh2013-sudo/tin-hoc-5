import {
  AnonymousTrialRecord,
  FolderSkillKey,
  FSNode,
  LessonDefinition,
  LessonTask,
  QuizQuestion,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';

export const LESSON_4_CRITERIA_VERSION = 'bai-4-v1';

export const LESSON_4_SKILLS: {
  key: FolderSkillKey;
  label: string;
  description: string;
}[] = [
  {
    key: 'create-folder',
    label: 'Tạo thư mục đúng vị trí',
    description: 'Tạo thư mục mới đúng thư mục mẹ / ổ đĩa được yêu cầu.',
  },
  {
    key: 'create-file',
    label: 'Tạo tệp giả lập đúng định dạng',
    description: 'Tạo tệp văn bản (.docx), trình chiếu (.pptx) đúng tên và đúng chỗ.',
  },
  {
    key: 'move-file',
    label: 'Di chuyển / kéo thả tệp',
    description: 'Kéo thả hoặc chuyển tệp tin vào đúng thư mục đích.',
  },
  {
    key: 'rename-node',
    label: 'Đổi tên tệp / thư mục',
    description: 'Đổi tên tệp hoặc thư mục rõ nghĩa và giữ đúng phần mở rộng.',
  },
  {
    key: 'search-file',
    label: 'Tìm kiếm tệp trong cây thư mục',
    description: 'Dùng ô Tìm tệp để tìm nhanh tệp tin nằm trong các thư mục con.',
  },
];

function stripAccents(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

function findFolderByName(
  nodes: FSNode[],
  parentId: string | null,
  expectedName: string
): FSNode | undefined {
  const target = stripAccents(expectedName);
  return nodes.find(
    (n) =>
      n.type === 'folder' &&
      n.parentId === parentId &&
      stripAccents(n.name) === target
  );
}

function findFolderAnywhere(
  nodes: FSNode[],
  expectedName: string
): FSNode | undefined {
  const target = stripAccents(expectedName);
  return nodes.find(
    (n) => n.type === 'folder' && stripAccents(n.name) === target
  );
}

function findFileInParent(
  nodes: FSNode[],
  parentId: string,
  expectedName: string
): FSNode | undefined {
  const target = stripAccents(expectedName);
  return nodes.find(
    (n) =>
      n.type === 'file' &&
      n.parentId === parentId &&
      stripAccents(n.name) === target
  );
}

function findFileAnywhere(
  nodes: FSNode[],
  expectedName: string
): FSNode | undefined {
  const target = stripAccents(expectedName);
  return nodes.find(
    (n) => n.type === 'file' && stripAccents(n.name) === target
  );
}

function getPathString(nodes: FSNode[], nodeId: string | null): string {
  if (!nodeId) return '';
  const parts: string[] = [];
  let current: FSNode | undefined = nodes.find((n) => n.id === nodeId);
  let guard = 0;
  while (current && guard < 20) {
    parts.unshift(current.name);
    current = current.parentId
      ? nodes.find((n) => n.id === current!.parentId)
      : undefined;
    guard += 1;
  }
  return parts.join(' > ');
}

// --- NHIỆM VỤ 1 (CƠ BẢN) ---
const TASK_1_NODES: FSNode[] = [
  {
    id: 'd-drive',
    name: 'Ổ đĩa D:',
    type: 'drive',
    parentId: null,
    locked: true,
    moveLocked: true,
  },
  {
    id: 'lop-5a',
    name: 'Lớp 5A',
    type: 'folder',
    parentId: 'd-drive',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'thu-muc-tam',
    name: 'Thư mục tạm',
    type: 'folder',
    parentId: 'd-drive',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'file-tkb',
    name: 'Thời khóa biểu.png',
    type: 'file',
    fileKind: 'png',
    parentId: 'lop-5a',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'file-anh-lop',
    name: 'Ảnh lớp học.png',
    type: 'file',
    fileKind: 'png',
    parentId: 'thu-muc-tam',
    locked: false,
    moveLocked: false,
  },
];

function validateTask1(nodes: FSNode[]): ValidationResult {
  const steps: ValidationStepResult[] = [];

  // Bước 1: Tạo thư mục "Tin học 5" bên trong "Ổ đĩa D:"
  const tinHocFolder = findFolderByName(nodes, 'd-drive', 'Tin học 5');
  const tinHocMisplaced = !tinHocFolder
    ? findFolderAnywhere(nodes, 'Tin học 5')
    : undefined;

  if (tinHocFolder) {
    steps.push({
      label: 'Tạo thư mục "Tin học 5" bên trong Ổ đĩa D:',
      done: true,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      hintStep: 'Bước 1: Chọn "Ổ đĩa D:" ở cây thư mục bên trái, nhấn "+ Tạo thư mục" và nhập tên "Tin học 5".',
    });
  } else if (tinHocMisplaced) {
    steps.push({
      label: 'Tạo thư mục "Tin học 5" bên trong Ổ đĩa D:',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: `Em đã tạo thư mục "${tinHocMisplaced.name}" nhưng đang đặt ở "${getPathString(nodes, tinHocMisplaced.parentId)}" thay vì nằm trực tiếp trong "Ổ đĩa D:".`,
      hintStep: 'Bước 1: Kéo thư mục "Tin học 5" thả vào "Ổ đĩa D:", hoặc chọn "Ổ đĩa D:" rồi tạo lại thư mục "Tin học 5".',
    });
  } else {
    steps.push({
      label: 'Tạo thư mục "Tin học 5" bên trong Ổ đĩa D:',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: 'Chưa tìm thấy thư mục "Tin học 5" bên trong "Ổ đĩa D:".',
      hintStep: 'Bước 1: Nhấp vào "Ổ đĩa D:" ở cây thư mục bên trái, bấm nút "+ Tạo thư mục", gõ "Tin học 5" rồi nhấn Tạo.',
    });
  }

  // Bước 2: Tạo tệp giả lập "Bài tập 1.docx" bên trong "Tin học 5"
  const baiTapFile = tinHocFolder
    ? findFileInParent(nodes, tinHocFolder.id, 'Bài tập 1.docx')
    : undefined;
  const baiTapAnywhere = !baiTapFile
    ? findFileAnywhere(nodes, 'Bài tập 1.docx')
    : undefined;

  if (baiTapFile) {
    steps.push({
      label: 'Tạo tệp giả lập "Bài tập 1.docx" trong thư mục "Tin học 5"',
      done: true,
      skillKey: 'create-file',
      skillLabel: 'Tạo tệp giả lập đúng định dạng',
      hintStep: 'Bước 2: Mở thư mục "Tin học 5", bấm "+ Tạo tệp giả lập", nhập tên "Bài tập 1" và chọn loại Văn bản (.docx).',
    });
  } else if (baiTapAnywhere) {
    steps.push({
      label: 'Tạo tệp giả lập "Bài tập 1.docx" trong thư mục "Tin học 5"',
      done: false,
      skillKey: 'create-file',
      skillLabel: 'Tạo tệp giả lập đúng định dạng',
      errorFeedback: `Tệp "${baiTapAnywhere.name}" đã được tạo nhưng đang nằm ở "${getPathString(nodes, baiTapAnywhere.parentId)}", chưa nằm trong "Tin học 5".`,
      hintStep: 'Bước 2: Hãy kéo tệp "Bài tập 1.docx" thả vào thư mục "Tin học 5".',
    });
  } else {
    steps.push({
      label: 'Tạo tệp giả lập "Bài tập 1.docx" trong thư mục "Tin học 5"',
      done: false,
      skillKey: 'create-file',
      skillLabel: 'Tạo tệp giả lập đúng định dạng',
      errorFeedback: 'Chưa có tệp văn bản "Bài tập 1.docx" bên trong thư mục "Tin học 5".',
      hintStep: 'Bước 2: Nhấp chọn thư mục "Tin học 5", bấm "+ Tạo tệp giả lập", gõ tên "Bài tập 1" và chọn loại tệp ".docx".',
    });
  }

  // Bước 3: Tìm tệp "Ảnh lớp học.png" và kéo thả vào "Tin học 5"
  const anhLopInTinHoc = tinHocFolder
    ? findFileInParent(nodes, tinHocFolder.id, 'Ảnh lớp học.png')
    : undefined;
  const anhLopFile = findFileAnywhere(nodes, 'Ảnh lớp học.png');

  if (anhLopInTinHoc) {
    steps.push({
      label: 'Tìm và di chuyển tệp "Ảnh lớp học.png" vào thư mục "Tin học 5"',
      done: true,
      skillKey: 'move-file',
      skillLabel: 'Di chuyển / kéo thả tệp',
      hintStep: 'Bước 3: Gõ "Ảnh lớp học" vào ô Tìm tệp, mở vị trí tệp ở "Thư mục tạm" rồi kéo thả vào "Tin học 5".',
    });
  } else if (anhLopFile) {
    steps.push({
      label: 'Tìm và di chuyển tệp "Ảnh lớp học.png" vào thư mục "Tin học 5"',
      done: false,
      skillKey: 'move-file',
      skillLabel: 'Di chuyển / kéo thả tệp',
      errorFeedback: `Tệp "${anhLopFile.name}" hiện vẫn đang ở "${getPathString(nodes, anhLopFile.parentId)}", chưa được chuyển vào "Tin học 5".`,
      hintStep: 'Bước 3: Dùng ô Tìm tệp gõ "Ảnh lớp học", nhấp vào kết quả để mở "Thư mục tạm", sau đó kéo thả tệp "Ảnh lớp học.png" sang thư mục "Tin học 5" ở cây bên trái.',
    });
  } else {
    steps.push({
      label: 'Tìm và di chuyển tệp "Ảnh lớp học.png" vào thư mục "Tin học 5"',
      done: false,
      skillKey: 'move-file',
      skillLabel: 'Di chuyển / kéo thả tệp',
      errorFeedback: 'Không tìm thấy tệp "Ảnh lớp học.png" trong cây thư mục. Em hãy bấm "Làm lại" nếu lỡ xóa mất tệp này.',
      hintStep: 'Bước 3: Nếu tệp bị xóa, nhấn nút "Làm lại" để khôi phục, sau đó kéo "Ảnh lớp học.png" vào "Tin học 5".',
    });
  }

  const passed = steps.every((s) => s.done);
  return {
    passed,
    steps,
    summaryMessage: passed
      ? 'Tuyệt vời! Em đã tạo nhánh cây thư mục Tin học 5, tạo tệp mới và di chuyển đúng vị trí.'
      : `Còn ${steps.filter((s) => !s.done).length} yêu cầu cần hoàn thiện. Hãy xem gợi ý từng bước của Robot Bít Bốp nhé!`,
  };
}

// --- NHIỆM VỤ 2 (TRUNG BÌNH) ---
const TASK_2_NODES: FSNode[] = [
  {
    id: 'd-drive',
    name: 'Ổ đĩa D:',
    type: 'drive',
    parentId: null,
    locked: true,
    moveLocked: true,
  },
  {
    id: 'tam-2',
    name: 'Thư mục tạm',
    type: 'folder',
    parentId: 'd-drive',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'giai-tri',
    name: 'Giải trí',
    type: 'folder',
    parentId: 'd-drive',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'file-cu',
    name: 'Tài liệu cũ.docx',
    type: 'file',
    fileKind: 'docx',
    parentId: 'tam-2',
    locked: false,
    moveLocked: false,
  },
  {
    id: 'file-nhac',
    name: 'Bài hát lớp 5.mp3',
    type: 'file',
    fileKind: 'mp3',
    parentId: 'giai-tri',
    locked: true,
    moveLocked: true,
  },
];

function validateTask2(nodes: FSNode[]): ValidationResult {
  const steps: ValidationStepResult[] = [];

  // Bước 1: Tạo thư mục "Học tập" trong Ổ đĩa D:
  const hocTapFolder = findFolderByName(nodes, 'd-drive', 'Học tập');
  const hocTapMisplaced = !hocTapFolder
    ? findFolderAnywhere(nodes, 'Học tập')
    : undefined;

  if (hocTapFolder) {
    steps.push({
      label: 'Tạo thư mục "Học tập" trong Ổ đĩa D:',
      done: true,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      hintStep: 'Bước 1: Chọn "Ổ đĩa D:" rồi tạo thư mục mới tên "Học tập".',
    });
  } else if (hocTapMisplaced) {
    steps.push({
      label: 'Tạo thư mục "Học tập" trong Ổ đĩa D:',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: `Thư mục "${hocTapMisplaced.name}" đang nằm trong "${getPathString(nodes, hocTapMisplaced.parentId)}" thay vì "Ổ đĩa D:".`,
      hintStep: 'Bước 1: Chọn "Ổ đĩa D:" và đặt thư mục "Học tập" trực tiếp trong "Ổ đĩa D:".',
    });
  } else {
    steps.push({
      label: 'Tạo thư mục "Học tập" trong Ổ đĩa D:',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: 'Chưa có thư mục "Học tập" bên trong "Ổ đĩa D:".',
      hintStep: 'Bước 1: Nhấp "Ổ đĩa D:" ở cây bên trái -> nhấn "+ Tạo thư mục" -> đặt tên "Học tập".',
    });
  }

  // Bước 2: Tạo 2 thư mục con "Toán" và "Tiếng Việt" trong "Học tập"
  const toanFolder = hocTapFolder
    ? findFolderByName(nodes, hocTapFolder.id, 'Toán')
    : undefined;
  const tiengVietFolder = hocTapFolder
    ? findFolderByName(nodes, hocTapFolder.id, 'Tiếng Việt')
    : undefined;

  if (toanFolder && tiengVietFolder) {
    steps.push({
      label: 'Tạo 2 thư mục con "Toán" và "Tiếng Việt" bên trong "Học tập"',
      done: true,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      hintStep: 'Bước 2: Mở thư mục "Học tập", lần lượt tạo 2 thư mục con tên "Toán" và "Tiếng Việt".',
    });
  } else {
    const missingNames: string[] = [];
    if (!toanFolder) missingNames.push('"Toán"');
    if (!tiengVietFolder) missingNames.push('"Tiếng Việt"');
    steps.push({
      label: 'Tạo 2 thư mục con "Toán" và "Tiếng Việt" bên trong "Học tập"',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: hocTapFolder
        ? `Bên trong thư mục "Học tập" hiện còn thiếu thư mục con: ${missingNames.join(' và ')}.`
        : 'Em cần tạo thư mục "Học tập" trước, rồi mới tạo "Toán" và "Tiếng Việt" bên trong.',
      hintStep: 'Bước 2: Nhấp vào thư mục "Học tập" ở cây bên trái, rồi dùng "+ Tạo thư mục" để tạo thư mục "Toán" và thư mục "Tiếng Việt".',
    });
  }

  // Bước 3: Đổi tên "Tài liệu cũ.docx" thành "Đề cương ôn tập.docx" và đưa vào "Toán"
  const deCuongInToan = toanFolder
    ? findFileInParent(nodes, toanFolder.id, 'Đề cương ôn tập.docx')
    : undefined;
  const deCuongAnywhere = findFileAnywhere(nodes, 'Đề cương ôn tập.docx');
  const oldFileStillThere = findFileAnywhere(nodes, 'Tài liệu cũ.docx');

  if (deCuongInToan) {
    steps.push({
      label: 'Đổi tên "Tài liệu cũ.docx" thành "Đề cương ôn tập.docx" và chuyển vào "Toán"',
      done: true,
      skillKey: 'rename-node',
      skillLabel: 'Đổi tên tệp / thư mục',
      hintStep: 'Bước 3: Đổi tên tệp "Tài liệu cũ.docx" trong "Thư mục tạm" thành "Đề cương ôn tập.docx", sau đó kéo vào "Toán".',
    });
  } else if (deCuongAnywhere) {
    steps.push({
      label: 'Đổi tên "Tài liệu cũ.docx" thành "Đề cương ôn tập.docx" và chuyển vào "Toán"',
      done: false,
      skillKey: 'rename-node',
      skillLabel: 'Đổi tên tệp / thư mục',
      errorFeedback: `Em đã đổi tên thành "${deCuongAnywhere.name}" rất tốt, nhưng tệp đang ở "${getPathString(nodes, deCuongAnywhere.parentId)}" chứ chưa vào thư mục "Toán".`,
      hintStep: 'Bước 3: Kéo thả tệp "Đề cương ôn tập.docx" vào thư mục "Toán" (nằm bên trong "Học tập").',
    });
  } else if (oldFileStillThere) {
    steps.push({
      label: 'Đổi tên "Tài liệu cũ.docx" thành "Đề cương ôn tập.docx" và chuyển vào "Toán"',
      done: false,
      skillKey: 'rename-node',
      skillLabel: 'Đổi tên tệp / thư mục',
      errorFeedback: `Tệp "Tài liệu cũ.docx" ở "${getPathString(nodes, oldFileStillThere.parentId)}" chưa được đổi tên thành "Đề cương ôn tập.docx".`,
      hintStep: 'Bước 3: Mở "Thư mục tạm", nhấp chọn tệp "Tài liệu cũ.docx", bấm nút "Đổi tên" trên thanh công cụ, đổi thành "Đề cương ôn tập" rồi kéo vào "Toán".',
    });
  } else {
    steps.push({
      label: 'Đổi tên "Tài liệu cũ.docx" thành "Đề cương ôn tập.docx" và chuyển vào "Toán"',
      done: false,
      skillKey: 'rename-node',
      skillLabel: 'Đổi tên tệp / thư mục',
      errorFeedback: 'Chưa thấy tệp "Đề cương ôn tập.docx" trong thư mục "Toán". Hãy kiểm tra lại tên tệp và đuôi .docx.',
      hintStep: 'Bước 3: Chọn tệp cũ, bấm "Đổi tên" thành "Đề cương ôn tập.docx", rồi di chuyển vào thư mục "Toán".',
    });
  }

  // Bước 4: Tạo tệp trình chiếu "Kể chuyện.pptx" bên trong "Tiếng Việt"
  const keChuyenInTV = tiengVietFolder
    ? findFileInParent(nodes, tiengVietFolder.id, 'Kể chuyện.pptx')
    : undefined;
  const keChuyenAnywhere = !keChuyenInTV
    ? findFileAnywhere(nodes, 'Kể chuyện.pptx')
    : undefined;

  if (keChuyenInTV) {
    steps.push({
      label: 'Tạo tệp trình chiếu "Kể chuyện.pptx" trong thư mục "Tiếng Việt"',
      done: true,
      skillKey: 'create-file',
      skillLabel: 'Tạo tệp giả lập đúng định dạng',
      hintStep: 'Bước 4: Chọn thư mục "Tiếng Việt", bấm "+ Tạo tệp giả lập", gõ tên "Kể chuyện" và chọn loại Trình chiếu (.pptx).',
    });
  } else if (keChuyenAnywhere) {
    steps.push({
      label: 'Tạo tệp trình chiếu "Kể chuyện.pptx" trong thư mục "Tiếng Việt"',
      done: false,
      skillKey: 'create-file',
      skillLabel: 'Tạo tệp giả lập đúng định dạng',
      errorFeedback: `Tệp "${keChuyenAnywhere.name}" đang nằm ở "${getPathString(nodes, keChuyenAnywhere.parentId)}", chưa nằm trong thư mục "Tiếng Việt".`,
      hintStep: 'Bước 4: Kéo thả tệp "Kể chuyện.pptx" vào thư mục "Tiếng Việt".',
    });
  } else {
    steps.push({
      label: 'Tạo tệp trình chiếu "Kể chuyện.pptx" trong thư mục "Tiếng Việt"',
      done: false,
      skillKey: 'create-file',
      skillLabel: 'Tạo tệp giả lập đúng định dạng',
      errorFeedback: 'Chưa thấy tệp trình chiếu "Kể chuyện.pptx" bên trong thư mục "Tiếng Việt".',
      hintStep: 'Bước 4: Chọn thư mục "Tiếng Việt", nhấn "+ Tạo tệp giả lập", nhập "Kể chuyện" và chọn loại tệp Trình chiếu (.pptx).',
    });
  }

  const passed = steps.every((s) => s.done);
  return {
    passed,
    steps,
    summaryMessage: passed
      ? 'Xuất sắc! Em đã xây dựng cây thư mục nhiều cấp, đổi tên tệp chuẩn xác và sắp xếp đúng môn học.'
      : `Còn ${steps.filter((s) => !s.done).length} bước cần chỉnh lại. Hãy xem gợi ý từng bước bên dưới nhé!`,
  };
}

// --- NHIỆM VỤ 3 (NÂNG CAO) ---
const TASK_3_NODES: FSNode[] = [
  {
    id: 'd-drive',
    name: 'Ổ đĩa D:',
    type: 'drive',
    parentId: null,
    locked: true,
    moveLocked: true,
  },
  {
    id: 'tl-chung',
    name: 'Tài liệu chung',
    type: 'folder',
    parentId: 'd-drive',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'kho-anh',
    name: 'Kho ảnh cũ',
    type: 'folder',
    parentId: 'tl-chung',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'tam-3',
    name: 'Thư mục tạm',
    type: 'folder',
    parentId: 'd-drive',
    locked: true,
    moveLocked: true,
  },
  {
    id: 'f-cay-xanh',
    name: 'Cây xanh.png',
    type: 'file',
    fileKind: 'png',
    parentId: 'kho-anh',
    locked: false,
    moveLocked: false,
  },
  {
    id: 'f-rac-nhua',
    name: 'Rác thải nhựa.png',
    type: 'file',
    fileKind: 'png',
    parentId: 'tam-3',
    locked: false,
    moveLocked: false,
  },
  {
    id: 'f-ke-hoach',
    name: 'Kế hoạch xanh.docx',
    type: 'file',
    fileKind: 'docx',
    parentId: 'tl-chung',
    locked: false,
    moveLocked: false,
  },
  {
    id: 'f-thuyet-trinh',
    name: 'Thuyết trình xanh.pptx',
    type: 'file',
    fileKind: 'pptx',
    parentId: 'tam-3',
    locked: false,
    moveLocked: false,
  },
  {
    id: 'f-nhieu',
    name: 'Lịch trực nhật.docx',
    type: 'file',
    fileKind: 'docx',
    parentId: 'tl-chung',
    locked: true,
    moveLocked: true,
  },
];

function validateTask3(nodes: FSNode[]): ValidationResult {
  const steps: ValidationStepResult[] = [];

  // Bước 1: Tạo thư mục "Dự án Xanh" trong Ổ đĩa D:
  const duAnFolder = findFolderByName(nodes, 'd-drive', 'Dự án Xanh');
  const duAnMisplaced = !duAnFolder
    ? findFolderAnywhere(nodes, 'Dự án Xanh')
    : undefined;

  if (duAnFolder) {
    steps.push({
      label: 'Tạo thư mục gốc dự án "Dự án Xanh" trong Ổ đĩa D:',
      done: true,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      hintStep: 'Bước 1: Chọn "Ổ đĩa D:" rồi tạo thư mục mới tên "Dự án Xanh".',
    });
  } else if (duAnMisplaced) {
    steps.push({
      label: 'Tạo thư mục gốc dự án "Dự án Xanh" trong Ổ đĩa D:',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: `Thư mục "Dự án Xanh" đang nằm ở "${getPathString(nodes, duAnMisplaced.parentId)}" thay vì đặt trực tiếp trong "Ổ đĩa D:".`,
      hintStep: 'Bước 1: Kéo thư mục "Dự án Xanh" ra "Ổ đĩa D:" hoặc tạo mới trực tiếp trong "Ổ đĩa D:".',
    });
  } else {
    steps.push({
      label: 'Tạo thư mục gốc dự án "Dự án Xanh" trong Ổ đĩa D:',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: 'Chưa tạo thư mục "Dự án Xanh" bên trong "Ổ đĩa D:".',
      hintStep: 'Bước 1: Nhấp vào "Ổ đĩa D:", nhấn "+ Tạo thư mục" và đặt tên là "Dự án Xanh".',
    });
  }

  // Bước 2: Tạo 2 thư mục con "Hình ảnh" và "Báo cáo" bên trong "Dự án Xanh"
  const hinhAnhFolder = duAnFolder
    ? findFolderByName(nodes, duAnFolder.id, 'Hình ảnh')
    : undefined;
  const baoCaoFolder = duAnFolder
    ? findFolderByName(nodes, duAnFolder.id, 'Báo cáo')
    : undefined;

  if (hinhAnhFolder && baoCaoFolder) {
    steps.push({
      label: 'Tạo 2 thư mục con "Hình ảnh" và "Báo cáo" bên trong "Dự án Xanh"',
      done: true,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      hintStep: 'Bước 2: Mở "Dự án Xanh" và tạo 2 thư mục con: "Hình ảnh" và "Báo cáo".',
    });
  } else {
    const missing: string[] = [];
    if (!hinhAnhFolder) missing.push('"Hình ảnh"');
    if (!baoCaoFolder) missing.push('"Báo cáo"');
    steps.push({
      label: 'Tạo 2 thư mục con "Hình ảnh" và "Báo cáo" bên trong "Dự án Xanh"',
      done: false,
      skillKey: 'create-folder',
      skillLabel: 'Tạo thư mục đúng vị trí',
      errorFeedback: duAnFolder
        ? `Bên trong "Dự án Xanh" còn thiếu thư mục con: ${missing.join(' và ')}.`
        : 'Cần tạo thư mục "Dự án Xanh" trước rồi tạo 2 thư mục con "Hình ảnh" và "Báo cáo" bên trong.',
      hintStep: 'Bước 2: Chọn "Dự án Xanh" ở cây bên trái, rồi tạo hai thư mục con là "Hình ảnh" và "Báo cáo".',
    });
  }

  // Bước 3: Tìm 2 tệp ảnh "Cây xanh.png" & "Rác thải nhựa.png" và đưa vào "Hình ảnh"
  const cayXanhInImg = hinhAnhFolder
    ? findFileInParent(nodes, hinhAnhFolder.id, 'Cây xanh.png')
    : undefined;
  const racNhuaInImg = hinhAnhFolder
    ? findFileInParent(nodes, hinhAnhFolder.id, 'Rác thải nhựa.png')
    : undefined;

  if (cayXanhInImg && racNhuaInImg) {
    steps.push({
      label: 'Tìm và đưa 2 tệp ảnh "Cây xanh.png" và "Rác thải nhựa.png" vào "Hình ảnh"',
      done: true,
      skillKey: 'search-file',
      skillLabel: 'Tìm kiếm tệp trong cây thư mục',
      hintStep: 'Bước 3: Tìm hai tệp ảnh bằng ô Tìm tệp rồi kéo thả vào "Dự án Xanh > Hình ảnh".',
    });
  } else {
    const misplacedImgs: string[] = [];
    if (!cayXanhInImg) {
      const f = findFileAnywhere(nodes, 'Cây xanh.png');
      misplacedImgs.push(
        f
          ? `"Cây xanh.png" (đang ở ${getPathString(nodes, f.parentId)})`
          : '"Cây xanh.png" (chưa thấy)'
      );
    }
    if (!racNhuaInImg) {
      const f = findFileAnywhere(nodes, 'Rác thải nhựa.png');
      misplacedImgs.push(
        f
          ? `"Rác thải nhựa.png" (đang ở ${getPathString(nodes, f.parentId)})`
          : '"Rác thải nhựa.png" (chưa thấy)'
      );
    }
    steps.push({
      label: 'Tìm và đưa 2 tệp ảnh "Cây xanh.png" và "Rác thải nhựa.png" vào "Hình ảnh"',
      done: false,
      skillKey: 'search-file',
      skillLabel: 'Tìm kiếm tệp trong cây thư mục',
      errorFeedback: `Các tệp ảnh chưa nằm đúng trong "Hình ảnh": ${misplacedImgs.join('; ')}.`,
      hintStep: 'Bước 3: Gõ tên ".png" vào ô Tìm tệp để thấy "Cây xanh.png" (trong Kho ảnh cũ) và "Rác thải nhựa.png" (trong Thư mục tạm), rồi kéo cả 2 vào "Hình ảnh".',
    });
  }

  // Bước 4: Đổi tên "Kế hoạch xanh.docx" -> "Báo cáo nhóm.docx"
  const baoCaoNhomAnywhere = findFileAnywhere(nodes, 'Báo cáo nhóm.docx');
  const keHoachOld = findFileAnywhere(nodes, 'Kế hoạch xanh.docx');

  if (baoCaoNhomAnywhere) {
    steps.push({
      label: 'Đổi tên tệp "Kế hoạch xanh.docx" thành "Báo cáo nhóm.docx"',
      done: true,
      skillKey: 'rename-node',
      skillLabel: 'Đổi tên tệp / thư mục',
      hintStep: 'Bước 4: Chọn tệp "Kế hoạch xanh.docx" trong "Tài liệu chung" và đổi tên thành "Báo cáo nhóm.docx".',
    });
  } else {
    steps.push({
      label: 'Đổi tên tệp "Kế hoạch xanh.docx" thành "Báo cáo nhóm.docx"',
      done: false,
      skillKey: 'rename-node',
      skillLabel: 'Đổi tên tệp / thư mục',
      errorFeedback: keHoachOld
        ? `Tệp "Kế hoạch xanh.docx" (ở "${getPathString(nodes, keHoachOld.parentId)}") chưa được đổi tên thành "Báo cáo nhóm.docx".`
        : 'Chưa tìm thấy tệp "Báo cáo nhóm.docx". Hãy kiểm tra lại tên đã đổi.',
      hintStep: 'Bước 4: Mở "Tài liệu chung", chọn "Kế hoạch xanh.docx", bấm nút "Đổi tên" và gõ "Báo cáo nhóm".',
    });
  }

  // Bước 5: Di chuyển "Báo cáo nhóm.docx" và "Thuyết trình xanh.pptx" vào "Báo cáo"
  const baoCaoNhomInBC = baoCaoFolder
    ? findFileInParent(nodes, baoCaoFolder.id, 'Báo cáo nhóm.docx')
    : undefined;
  const thuyetTrinhInBC = baoCaoFolder
    ? findFileInParent(nodes, baoCaoFolder.id, 'Thuyết trình xanh.pptx')
    : undefined;

  if (baoCaoNhomInBC && thuyetTrinhInBC) {
    steps.push({
      label: 'Đưa "Báo cáo nhóm.docx" và "Thuyết trình xanh.pptx" vào thư mục "Báo cáo"',
      done: true,
      skillKey: 'move-file',
      skillLabel: 'Di chuyển / kéo thả tệp',
      hintStep: 'Bước 5: Kéo thả "Báo cáo nhóm.docx" và "Thuyết trình xanh.pptx" vào "Dự án Xanh > Báo cáo".',
    });
  } else {
    const missingDocs: string[] = [];
    if (!baoCaoNhomInBC) missingDocs.push('"Báo cáo nhóm.docx"');
    if (!thuyetTrinhInBC) missingDocs.push('"Thuyết trình xanh.pptx"');
    steps.push({
      label: 'Đưa "Báo cáo nhóm.docx" và "Thuyết trình xanh.pptx" vào thư mục "Báo cáo"',
      done: false,
      skillKey: 'move-file',
      skillLabel: 'Di chuyển / kéo thả tệp',
      errorFeedback: `Thư mục "Báo cáo" hiện chưa có: ${missingDocs.join(' và ')}.`,
      hintStep: 'Bước 5: Dùng ô Tìm tệp tìm "Thuyết trình xanh.pptx" (trong Thư mục tạm) và "Báo cáo nhóm.docx", rồi kéo cả 2 vào thư mục "Báo cáo".',
    });
  }

  const passed = steps.every((s) => s.done);
  return {
    passed,
    steps,
    summaryMessage: passed
      ? 'Chúc mừng chiến thắng! Em đã làm chủ toàn bộ kỹ năng tổ chức cây thư mục, tìm kiếm, đổi tên và phân loại tệp tin.'
      : `Còn ${steps.filter((s) => !s.done).length} yêu cầu chưa đạt. Robot Bít Bốp đã chuẩn bị gợi ý từng bước cho em!`,
  };
}

export const LESSON_4_TASKS: LessonTask[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Tạo nhánh thư mục Tin học 5',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Năm học mới bắt đầu! Em hãy tạo một thư mục riêng cho môn Tin học, tạo tệp bài tập đầu tiên và thu gom tấm ảnh lớp học đang để lạc trong Thư mục tạm.',
    objectives: [
      'Trong "Ổ đĩa D:", tạo thư mục mới tên "Tin học 5".',
      'Bên trong "Tin học 5", tạo tệp giả lập "Bài tập 1.docx" (loại Văn bản).',
      'Tìm tệp "Ảnh lớp học.png" trong "Thư mục tạm" và kéo thả vào "Tin học 5".',
    ],
    hintLevels: {
      level1:
        'Em cần hoàn thành 3 việc: (1) Tạo thư mục "Tin học 5" nằm trực tiếp trong "Ổ đĩa D:"; (2) Tạo tệp văn bản "Bài tập 1.docx" bên trong "Tin học 5"; (3) Đưa tệp "Ảnh lớp học.png" từ "Thư mục tạm" vào "Tin học 5".',
      level2:
        'Gợi ý thao tác: Trước khi bấm "+ Tạo thư mục" hoặc "+ Tạo tệp giả lập", hãy chú ý thư mục đang mở trên thanh Đường dẫn. Để chuyển "Ảnh lớp học.png", em có thể dùng ô Tìm tệp rồi kéo thả sang cây bên trái hoặc bấm "Di chuyển tới...".',
      level3:
        'Hướng dẫn từng bước chi tiết cho các phần em chưa hoàn thành:',
    },
    initialNodes: TASK_1_NODES,
    initialSelectedFolderId: 'd-drive',
    validate: validateTask1,
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Tổ chức cây thư mục nhiều cấp',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Trung bình',
    story:
      'Để tìm bài vở nhanh hơn, em hãy xây dựng nhánh thư mục "Học tập" gồm hai môn Toán và Tiếng Việt, đồng thời sửa lại tên tệp đề cương cũ cho rõ nghĩa.',
    objectives: [
      'Trong "Ổ đĩa D:", tạo thư mục "Học tập".',
      'Bên trong "Học tập", tạo 2 thư mục con: "Toán" và "Tiếng Việt".',
      'Tìm tệp "Tài liệu cũ.docx" ở "Thư mục tạm", đổi tên thành "Đề cương ôn tập.docx" rồi kéo thả vào "Toán".',
      'Bên trong "Tiếng Việt", tạo tệp trình chiếu giả lập "Kể chuyện.pptx".',
    ],
    hintLevels: {
      level1:
        'Em cần dựng cây "Ổ đĩa D: > Học tập" chứa 2 thư mục con "Toán" và "Tiếng Việt"; đổi tên "Tài liệu cũ.docx" thành "Đề cương ôn tập.docx" đưa vào "Toán"; và tạo tệp "Kể chuyện.pptx" trong "Tiếng Việt".',
      level2:
        'Gợi ý thao tác: Nháy đúp hoặc bấm vào "Học tập" ở cây bên trái trước khi tạo "Toán" và "Tiếng Việt". Khi tạo tệp "Kể chuyện.pptx", nhớ chọn loại tệp "Trình chiếu (.pptx)". Khi đổi tên tệp chỉ cần gõ phần tên chính, hệ thống tự giữ đuôi ".docx".',
      level3:
        'Hướng dẫn từng bước chi tiết cho các phần em chưa hoàn thành:',
    },
    initialNodes: TASK_2_NODES,
    initialSelectedFolderId: 'd-drive',
    validate: validateTask2,
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Sắp xếp dự án "Bảo vệ môi trường"',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Nhóm em đang làm dự án "Dự án Xanh" nhưng các tệp ảnh và bài viết đang nằm rải rác ở nhiều thư mục sâu. Hãy tìm, đổi tên và phân loại thật khoa học!',
    objectives: [
      'Trong "Ổ đĩa D:", tạo thư mục gốc "Dự án Xanh".',
      'Bên trong "Dự án Xanh", tạo 2 thư mục con: "Hình ảnh" và "Báo cáo".',
      'Dùng ô Tìm tệp để tìm "Cây xanh.png" và "Rác thải nhựa.png", sau đó kéo thả cả 2 vào "Hình ảnh".',
      'Tìm "Kế hoạch xanh.docx" (trong "Tài liệu chung"), đổi tên thành "Báo cáo nhóm.docx".',
      'Kéo thả "Báo cáo nhóm.docx" và "Thuyết trình xanh.pptx" vào thư mục "Báo cáo".',
    ],
    hintLevels: {
      level1:
        'Em cần tạo cây "Dự án Xanh" (có 2 thư mục con "Hình ảnh" và "Báo cáo"); gom 2 tệp ảnh ".png" vào "Hình ảnh"; đổi tên "Kế hoạch xanh.docx" thành "Báo cáo nhóm.docx" rồi đưa cùng "Thuyết trình xanh.pptx" vào "Báo cáo".',
      level2:
        'Gợi ý thao tác: Gõ ".png" hoặc ".pptx" vào ô Tìm tệp ở góc trên bên phải để tìm nhanh các tệp nằm ở "Kho ảnh cũ" hay "Thư mục tạm", bấm "Mở vị trí" rồi kéo thả vào đúng thư mục con của "Dự án Xanh".',
      level3:
        'Hướng dẫn từng bước chi tiết cho các phần em chưa hoàn thành:',
    },
    initialNodes: TASK_3_NODES,
    initialSelectedFolderId: 'd-drive',
    validate: validateTask3,
  },
];

export const LESSON_4: LessonDefinition = {
  id: 'bai-4-cay-thu-muc',
  numberLabel: 'Bài 4',
  title: 'Cây thư mục',
  textbook: 'Tin học 5 · Kết nối tri thức với cuộc sống',
  topic: 'Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
  summary:
    'Biết cách tổ chức thông tin dạng cây thư mục, thao tác tạo mới, đổi tên, di chuyển kéo thả và tìm kiếm tệp tin khoa học trên máy tính.',
  status: 'ready',
  tasks: LESSON_4_TASKS,
};

export const CURRICULUM_LESSONS: LessonDefinition[] = [
  {
    id: 'bai-1-may-tinh-giup-em',
    numberLabel: 'Bài 1',
    title: 'Máy tính có thể làm những gì?',
    textbook: 'Tin học 5 · Kết nối tri thức với cuộc sống',
    topic: 'Chủ đề 1: Máy tính và em',
    summary: 'Nhận biết những việc máy tính làm tốt và ứng dụng máy tính trong học tập, đời sống.',
    status: 'upcoming',
    tasks: [],
  },
  {
    id: 'bai-3-thong-tin-giai-quyet-van-de',
    numberLabel: 'Bài 3',
    title: 'Thông tin trong giải quyết vấn đề',
    textbook: 'Tin học 5 · Kết nối tri thức với cuộc sống',
    topic: 'Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    summary: 'Tìm kiếm, chọn lọc thông tin tin cậy để giải quyết vấn đề học tập.',
    status: 'upcoming',
    tasks: [],
  },
  LESSON_4,
  {
    id: 'bai-5-tim-kiem-thong-tin',
    numberLabel: 'Bài 5',
    title: 'Tìm kiếm thông tin trên website',
    textbook: 'Tin học 5 · Kết nối tri thức với cuộc sống',
    topic: 'Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    summary: 'Thực hành tìm kiếm thông tin bằng từ khóa chính xác trên trang web học tập.',
    status: 'upcoming',
    tasks: [],
  },
  {
    id: 'bai-6-ban-quyen-noi-dung',
    numberLabel: 'Bài 6',
    title: 'Bảo vệ thông tin và tôn trọng bản quyền',
    textbook: 'Tin học 5 · Kết nối tri thức với cuộc sống',
    topic: 'Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số',
    summary: 'Hình thành thói quen ghi nguồn và bảo vệ tài sản số cá nhân.',
    status: 'upcoming',
    tasks: [],
  },
];

export const SANDBOX_INITIAL_NODES: FSNode[] = [
  {
    id: 'd-drive',
    name: 'Ổ đĩa D:',
    type: 'drive',
    parentId: null,
    locked: true,
    moveLocked: true,
  },
  {
    id: 'sb-hoc-tap',
    name: 'Học tập Lớp 5',
    type: 'folder',
    parentId: 'd-drive',
  },
  {
    id: 'sb-tin-hoc',
    name: 'Tin học',
    type: 'folder',
    parentId: 'sb-hoc-tap',
  },
  {
    id: 'sb-my-thuat',
    name: 'Mĩ thuật',
    type: 'folder',
    parentId: 'sb-hoc-tap',
  },
  {
    id: 'sb-file-1',
    name: 'Ghi chú Bài 4.docx',
    type: 'file',
    fileKind: 'docx',
    parentId: 'sb-tin-hoc',
  },
  {
    id: 'sb-file-2',
    name: 'Tranh phong cảnh.png',
    type: 'file',
    fileKind: 'png',
    parentId: 'sb-my-thuat',
  },
  {
    id: 'sb-file-3',
    name: 'Bài trình chiếu mẫu.pptx',
    type: 'file',
    fileKind: 'pptx',
    parentId: 'd-drive',
  },
];

export const SELF_CHECK_SKILLS = [
  {
    id: 'sk-1',
    statement: 'Em hiểu được cấu trúc phân cấp của cây thư mục (thư mục gốc, thư mục mẹ, thư mục con).',
  },
  {
    id: 'sk-2',
    statement: 'Em biết cách tạo thư mục mới và tạo tệp giả lập đúng vị trí yêu cầu.',
  },
  {
    id: 'sk-3',
    statement: 'Em thực hiện được thao tác kéo thả để di chuyển tệp hoặc thư mục.',
  },
  {
    id: 'sk-4',
    statement: 'Em biết đổi tên tệp hoặc thư mục rõ ràng, dễ nhớ và phù hợp nội dung.',
  },
  {
    id: 'sk-5',
    statement: 'Em sử dụng được công cụ Tìm tệp để tìm nhanh tệp tin nằm trong nhiều thư mục con.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    prompt:
      'Trong đường dẫn "Ổ đĩa D: > Học tập > Toán > Đề cương ôn tập.docx", thư mục nào là thư mục mẹ trực tiếp của tệp "Đề cương ôn tập.docx"?',
    options: ['Ổ đĩa D:', 'Học tập', 'Toán', 'Tin học'],
    correctIndex: 2,
    explanation:
      'Thư mục đứng ngay trước tệp trong đường dẫn chính là thư mục mẹ chứa trực tiếp tệp đó, vậy đáp án đúng là "Toán".',
  },
  {
    id: 'q-2',
    prompt: 'Vì sao chúng ta nên sắp xếp các tệp tin vào từng thư mục theo chủ đề hoặc môn học?',
    options: [
      'Để máy tính chạy nhanh gấp đôi ngay lập tức',
      'Để dễ quản lí, dễ tìm kiếm và tránh thất lạc tệp tin',
      'Vì máy tính không cho phép lưu quá 2 tệp ở cùng một chỗ',
      'Để tự động đổi màu màn hình máy tính',
    ],
    correctIndex: 1,
    explanation:
      'Sắp xếp tệp theo cây thư mục giúp chúng ta quản lí khoa học, nhìn rõ cấu trúc và tìm lại tệp rất nhanh chóng.',
  },
  {
    id: 'q-3',
    prompt: 'Khi đặt tên thư mục hoặc tệp tin học tập, cách đặt tên nào sau đây là hợp lí nhất?',
    options: [
      'abc123',
      'moi_moi_moi',
      'Bao cao nhom Xanh.docx',
      'khongbietten',
    ],
    correctIndex: 2,
    explanation:
      'Tên tệp nên ngắn gọn, rõ ràng và thể hiện đúng nội dung bên trong như "Bao cao nhom Xanh.docx".',
  },
  {
    id: 'q-4',
    prompt: 'Khi cần tìm một tệp ảnh bị quên mất vị trí lưu trong nhiều thư mục con, em nên làm gì nhanh nhất?',
    options: [
      'Gõ từ khóa tên tệp hoặc phần mở rộng (.png) vào ô Tìm tệp',
      'Tạo lại một bức ảnh mới từ đầu',
      'Xóa bớt các thư mục khác đi cho trống',
      'Tắt máy tính và khởi động lại',
    ],
    correctIndex: 0,
    explanation:
      'Công cụ Tìm tệp giúp rà soát toàn bộ các thư mục con và hiển thị ngay đường dẫn nơi tệp đang nằm.',
  },
];

export function createInitialTaskProgressMap(): Record<string, TaskProgress> {
  return {
    'task-1': {
      taskId: 'task-1',
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    },
    'task-2': {
      taskId: 'task-2',
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    },
    'task-3': {
      taskId: 'task-3',
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    },
  };
}

export function createInitialTaskTrees(): Record<string, FSNode[]> {
  return {
    'task-1': TASK_1_NODES.map((n) => ({ ...n })),
    'task-2': TASK_2_NODES.map((n) => ({ ...n })),
    'task-3': TASK_3_NODES.map((n) => ({ ...n })),
  };
}

// Dữ liệu mẫu ẩn danh phục vụ chế độ giáo viên xem thử nghiệm
export const ANONYMOUS_SAMPLE_TRIALS: AnonymousTrialRecord[] = [
  {
    sessionId: 'sample-01',
    studentLabel: 'Học sinh ẩn danh #01',
    isCurrentBrowser: false,
    recordedDate: 'Mẫu thử nghiệm · Nhóm A',
    selfQuizScore: 4,
    tasks: {
      'task-1': {
        taskId: 'task-1',
        attempts: 1,
        hintsUsed: 0,
        elapsedSeconds: 74,
        completed: true,
        bestTimeSeconds: 74,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-2': {
        taskId: 'task-2',
        attempts: 2,
        hintsUsed: 1,
        elapsedSeconds: 132,
        completed: true,
        bestTimeSeconds: 132,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-3': {
        taskId: 'task-3',
        attempts: 2,
        hintsUsed: 2,
        elapsedSeconds: 205,
        completed: true,
        bestTimeSeconds: 205,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
    },
  },
  {
    sessionId: 'sample-02',
    studentLabel: 'Học sinh ẩn danh #02',
    isCurrentBrowser: false,
    recordedDate: 'Mẫu thử nghiệm · Nhóm A',
    selfQuizScore: 3,
    tasks: {
      'task-1': {
        taskId: 'task-1',
        attempts: 2,
        hintsUsed: 1,
        elapsedSeconds: 98,
        completed: true,
        bestTimeSeconds: 98,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-2': {
        taskId: 'task-2',
        attempts: 3,
        hintsUsed: 2,
        elapsedSeconds: 175,
        completed: true,
        bestTimeSeconds: 175,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-3': {
        taskId: 'task-3',
        attempts: 3,
        hintsUsed: 3,
        elapsedSeconds: 240,
        completed: false,
        bestTimeSeconds: null,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: 'Chưa đổi tên "Kế hoạch xanh.docx" thành "Báo cáo nhóm.docx".',
      },
    },
  },
  {
    sessionId: 'sample-03',
    studentLabel: 'Học sinh ẩn danh #03',
    isCurrentBrowser: false,
    recordedDate: 'Mẫu thử nghiệm · Nhóm B',
    selfQuizScore: 4,
    tasks: {
      'task-1': {
        taskId: 'task-1',
        attempts: 1,
        hintsUsed: 0,
        elapsedSeconds: 61,
        completed: true,
        bestTimeSeconds: 61,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-2': {
        taskId: 'task-2',
        attempts: 1,
        hintsUsed: 1,
        elapsedSeconds: 118,
        completed: true,
        bestTimeSeconds: 118,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-3': {
        taskId: 'task-3',
        attempts: 2,
        hintsUsed: 1,
        elapsedSeconds: 189,
        completed: true,
        bestTimeSeconds: 189,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
    },
  },
  {
    sessionId: 'sample-04',
    studentLabel: 'Học sinh ẩn danh #04',
    isCurrentBrowser: false,
    recordedDate: 'Mẫu thử nghiệm · Nhóm B',
    selfQuizScore: 2,
    tasks: {
      'task-1': {
        taskId: 'task-1',
        attempts: 3,
        hintsUsed: 2,
        elapsedSeconds: 145,
        completed: true,
        bestTimeSeconds: 145,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: null,
      },
      'task-2': {
        taskId: 'task-2',
        attempts: 2,
        hintsUsed: 2,
        elapsedSeconds: 162,
        completed: false,
        bestTimeSeconds: null,
        lastUpdatedAt: 'Dữ liệu mẫu',
        lastErrorSummary: 'Tạo nhầm thư mục "Toán" nằm ngoài thư mục "Học tập".',
      },
      'task-3': {
        taskId: 'task-3',
        attempts: 0,
        hintsUsed: 0,
        elapsedSeconds: 0,
        completed: false,
        bestTimeSeconds: null,
        lastUpdatedAt: null,
        lastErrorSummary: null,
      },
    },
  },
];
