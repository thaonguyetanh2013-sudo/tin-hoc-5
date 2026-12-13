import {
  LessonTab,
  QuizQuestion,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';
import {
  ScratchBlock,
  ScratchBlockType,
  ScratchStageConfig,
  createScratchBlock,
  simulateScratchProgram,
} from '../utils/scratchEngine';

export const LESSON_10_CRITERIA_VERSION = 'bai-10-v1';

export type Lesson10SkillKey =
  | 'l10-understand-sequence'
  | 'l10-order-steps'
  | 'l10-move-control'
  | 'l10-say-sound-action'
  | 'l10-debug-sequence';

export interface Lesson10SkillDef {
  key: Lesson10SkillKey;
  label: string;
  description: string;
}

export const LESSON_10_SKILLS: Lesson10SkillDef[] = [
  {
    key: 'l10-understand-sequence',
    label: 'Hiểu cấu trúc tuần tự',
    description:
      'Biết các lệnh trong cấu trúc tuần tự được thực hiện lần lượt từ trên xuống dưới, mỗi lệnh thực hiện một lần.',
  },
  {
    key: 'l10-order-steps',
    label: 'Sắp xếp thứ tự lệnh',
    description:
      'Lắp ghép đúng thứ tự các khối lệnh theo đúng kịch bản yêu cầu.',
  },
  {
    key: 'l10-move-control',
    label: 'Điều khiển di chuyển & xoay',
    description:
      'Sử dụng lệnh Di chuyển và Xoay hướng đưa nhân vật đến đúng vị trí đích trên sân khấu.',
  },
  {
    key: 'l10-say-sound-action',
    label: 'Kết hợp Nói, Âm thanh & Hành động',
    description:
      'Phối hợp khối Nói, Phát âm thanh, Nhảy hoặc Đổi biểu cảm tạo kịch bản sinh động.',
  },
  {
    key: 'l10-debug-sequence',
    label: 'Sửa lỗi sai thứ tự lệnh',
    description:
      'Phát hiện lệnh đặt sai vị trí trong chương trình tuần tự và sắp xếp lại cho đúng.',
  },
];

export interface Lesson10WorkspaceState {
  task1Blocks: ScratchBlock[];
  task2Blocks: ScratchBlock[];
  task3Blocks: ScratchBlock[];
  executedTasks: Record<string, boolean>;
}

export const LESSON_10_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'cat',
  startX: 90,
  startY: 165,
  startAngle: 0,
  guidePath: [
    { x: 90, y: 165 },
    { x: 190, y: 165 },
  ],
  landmarks: [
    { id: 'bang-lop', label: 'Bảng lớp', x: 190, y: 165, icon: 'board' },
  ],
};

export const LESSON_10_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'park',
  character: 'robot',
  startX: 110,
  startY: 95,
  startAngle: 0,
  guidePath: [
    { x: 110, y: 95 },
    { x: 230, y: 95 },
    { x: 230, y: 175 },
  ],
  landmarks: [
    { id: 'co-dich', label: 'Cờ đích', x: 230, y: 175, icon: 'flag' },
  ],
};

export const LESSON_10_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'cat',
  startX: 90,
  startY: 200,
  startAngle: 0,
  guidePath: [
    { x: 90, y: 200 },
    { x: 210, y: 200 },
    { x: 210, y: 100 },
  ],
  landmarks: [
    { id: 'cong-truong', label: 'Cổng trường', x: 210, y: 200, icon: 'gate' },
    { id: 'thu-vien', label: 'Thư viện', x: 210, y: 100, icon: 'library' },
  ],
};

export function createInitialLesson10Task1Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson10Task2Blocks(): ScratchBlock[] {
  // Khởi tạo sẵn 4 khối lệnh bị xáo trộn thứ tự để học sinh sửa lỗi cấu trúc tuần tự
  return [
    createScratchBlock('say', { text: 'Hoàn thành!' }),
    createScratchBlock('turn_right', { degrees: 90 }),
    createScratchBlock('move_steps', { steps: 120 }),
    createScratchBlock('move_steps', { steps: 80 }),
  ];
}

export function createInitialLesson10Task3Blocks(): ScratchBlock[] {
  return [createScratchBlock('move_steps', { steps: 120 })];
}

export function createInitialLesson10WorkspaceState(): Lesson10WorkspaceState {
  return {
    task1Blocks: createInitialLesson10Task1Blocks(),
    task2Blocks: createInitialLesson10Task2Blocks(),
    task3Blocks: createInitialLesson10Task3Blocks(),
    executedTasks: {},
  };
}

export function createInitialLesson10TaskProgressMap(): Record<
  string,
  TaskProgress
> {
  return {
    'task-1': {
      taskId: 'task-1',
      completed: false,
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      correctActions: 0,
      wrongActions: 0,
      lastErrorSummary: null,
    },
    'task-2': {
      taskId: 'task-2',
      completed: false,
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      correctActions: 0,
      wrongActions: 0,
      lastErrorSummary: null,
    },
    'task-3': {
      taskId: 'task-3',
      completed: false,
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      correctActions: 0,
      wrongActions: 0,
      lastErrorSummary: null,
    },
  };
}

// ===== KHÁM PHÁ BÀI 10 =====
export interface Lesson10ExploreConcept {
  id: string;
  title: string;
  summary: string;
  example: string;
}

export const LESSON_10_EXPLORE_CONCEPTS: Lesson10ExploreConcept[] = [
  {
    id: 'seq-meaning',
    title: '1. Cấu trúc tuần tự là gì?',
    summary:
      'Là cách sắp xếp các lệnh nối tiếp nhau thành một hàng dọc. Máy tính thực hiện từng lệnh từ trên xuống dưới, xong lệnh này mới đến lệnh tiếp theo.',
    example:
      'Ví dụ đời sống: Đánh răng → Ăn sáng → Đeo cặp → Đi học.',
  },
  {
    id: 'seq-order-matters',
    title: '2. Thứ tự lệnh rất quan trọng!',
    summary:
      'Nếu đảo ngược thứ tự các khối lệnh (ví dụ xoay hướng trước khi đi thẳng, hoặc nói "Hoàn thành!" trước khi di chuyển), nhân vật sẽ đi sai đường hoặc hành động ngược kịch bản.',
    example:
      'Muốn đi thẳng rồi rẽ phải, khối "Di chuyển" bắt buộc phải xếp trên khối "Xoay phải".',
  },
  {
    id: 'seq-blocks',
    title: '3. Phân biệt màu sắc nhóm lệnh Scratch',
    summary:
      'Mỗi nhóm lệnh có một màu riêng: Chuyển động (Xanh dương), Hiển thị (Tím), Âm thanh (Hồng), Điều khiển (Cam) giúp em tìm và ghép lệnh thật nhanh.',
    example:
      'Mọi chương trình đều bắt đầu từ khối Sự kiện "Khi bấm vào Cờ xanh".',
  },
];

// ===== LUYỆN TẬP BÀI 10 (3 TRÒ CHƠI) =====
export interface Lesson10OrderScenario {
  id: string;
  title: string;
  stepsInCorrectOrder: string[];
  scrambledOrder: string[];
}

export const LESSON_10_ORDER_SCENARIOS: Lesson10OrderScenario[] = [
  {
    id: 'morning',
    title: 'Kịch bản: Mèo Bít chuẩn bị vào tiết Tin học',
    stepsInCorrectOrder: [
      'Ngồi ngay ngắn trước máy tính',
      'Khởi động phần mềm lập trình',
      'Lắp ghép các khối lệnh theo thứ tự',
      'Bấm Cờ xanh để chạy thử chương trình',
    ],
    scrambledOrder: [
      'Bấm Cờ xanh để chạy thử chương trình',
      'Ngồi ngay ngắn trước máy tính',
      'Lắp ghép các khối lệnh theo thứ tự',
      'Khởi động phần mềm lập trình',
    ],
  },
];

export interface Lesson10PredictItem {
  id: string;
  blocksPreview: string[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_10_PREDICT_ITEMS: Lesson10PredictItem[] = [
  {
    id: 'p1',
    blocksPreview: [
      '1. Nói "Xin chào!"',
      '2. Di chuyển 100 bước',
      '3. Phát âm thanh "Vỗ tay"',
    ],
    question: 'Nhân vật sẽ thực hiện hành động nào ĐẦU TIÊN?',
    options: [
      'Phát âm thanh "Vỗ tay"',
      'Nói "Xin chào!"',
      'Di chuyển 100 bước rồi mới nói',
    ],
    correctIndex: 1,
    explanation:
      'Trong cấu trúc tuần tự, máy tính luôn thực hiện lệnh trên cùng trước: Nói "Xin chào!".',
  },
  {
    id: 'p2',
    blocksPreview: [
      '1. Xoay phải 90 độ',
      '2. Di chuyển 80 bước',
    ],
    question:
      'Ban đầu nhân vật đang hướng sang PHẢI (0°). Sau khi chạy 2 lệnh trên, nhân vật đi theo hướng nào?',
    options: [
      'Đi thẳng sang phải',
      'Đi xuống phía dưới (hướng 90°)',
      'Đi lên phía trên',
    ],
    correctIndex: 1,
    explanation:
      'Nhân vật xoay phải 90° trước (quay mặt xuống dưới), rồi mới di chuyển 80 bước đi xuống.',
  },
  {
    id: 'p3',
    blocksPreview: [
      '1. Di chuyển 100 bước',
      '2. Nói "Hoàn thành!"',
      '3. Xoay trái 90 độ',
      '4. Di chuyển 80 bước tới đích',
    ],
    question: 'Chương trình trên bị lỗi thứ tự ở khối lệnh nào?',
    options: [
      'Khối số 2: Nói "Hoàn thành!" đặt quá sớm trước khi tới đích',
      'Khối số 1: Di chuyển 100 bước',
      'Không có lỗi nào',
    ],
    correctIndex: 0,
    explanation:
      'Phải đi đến đích xong (sau khối 4) nhân vật mới nên nói "Hoàn thành!".',
  },
];

// ===== THỰC HÀNH BÀI 10 (3 NHIỆM VỤ) =====
export interface Lesson10TaskDef {
  id: string;
  order: number;
  title: string;
  difficulty: 'basic' | 'medium' | 'advanced';
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  stageConfig: ScratchStageConfig;
  allowedBlockTypes: ScratchBlockType[];
  sayPresets: string[];
  hintLevels: {
    level1Direction: string;
    level2Focused: string;
    level3Steps: string[];
  };
  validate: (workspace: Lesson10WorkspaceState) => ValidationResult;
}

export const LESSON_10_TASKS: Lesson10TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Lời chào buổi sáng của Mèo Bít',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Em hãy lắp ghép một chương trình tuần tự gồm 3 khối lệnh để Mèo Bít chào lớp học, tiến tới Bảng lớp rồi phát âm thanh chúc mừng nhé!',
    objectives: [
      'Bước 1: Ghép khối Nói "Xin chào các bạn!" ở trên cùng.',
      'Bước 2: Ghép khối Di chuyển 100 bước để Mèo Bít đi tới Bảng lớp.',
      'Bước 3: Ghép khối Phát âm thanh ("Vỗ tay" hoặc "Chuông vui") ở dưới cùng rồi bấm Chạy xem kết quả.',
    ],
    guideText:
      'Nhấp vào các khối ở Kho khối lệnh theo đúng thứ tự: Nói → Di chuyển (chọn 100 bước) → Phát âm thanh. Sau đó bấm nút Chạy màu xanh lá để quan sát Mèo Bít biểu diễn.',
    stageConfig: LESSON_10_TASK1_STAGE,
    allowedBlockTypes: [
      'move_steps',
      'say',
      'play_sound',
      'jump',
      'change_costume',
      'wait',
    ],
    sayPresets: ['Xin chào các bạn!', 'Chào buổi sáng!', 'Học Tin học thật vui!'],
    hintLevels: {
      level1Direction:
        'Em cần ghép đủ 3 khối lệnh theo thứ tự tuần tự từ trên xuống: Chào trước → Đi tới Bảng lớp → Phát âm thanh sau cùng.',
      level2Focused:
        'Đặt khối Nói (tím) ở vị trí 1, khối Di chuyển 100 bước (xanh dương) ở vị trí 2 và khối Phát âm thanh (hồng) ở vị trí 3.',
      level3Steps: [
        'Bấm thêm khối Nói "Xin chào các bạn!" từ Kho khối lệnh.',
        'Bấm thêm khối Di chuyển và chọn giá trị 100 bước.',
        'Bấm thêm khối Phát âm thanh rồi bấm Chạy để kiểm tra trên sân khấu.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task1Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_10_TASK1_STAGE);
      const seq = summary.actionSequence;

      const sayIdx = seq.findIndex((a) => a.type === 'say');
      const moveIdx = seq.findIndex((a) => a.type === 'move_steps');
      const soundIdx = seq.findIndex((a) => a.type === 'play_sound');

      const hasSayFirst = sayIdx >= 0 && (moveIdx < 0 || sayIdx < moveIdx);
      const reachedBoard =
        summary.visitedLandmarksOrder.includes('bang-lop') && moveIdx >= 0;
      const soundAfterMove =
        soundIdx >= 0 && moveIdx >= 0 && soundIdx > moveIdx;

      const steps: ValidationStepResult[] = [
        {
          label: 'Có khối lệnh Nói chào đặt trước khi di chuyển',
          done: hasSayFirst,
          skillKey: 'l10-understand-sequence',
          skillLabel: 'Hiểu cấu trúc tuần tự',
          errorFeedback:
            sayIdx < 0
              ? 'Chưa có khối Nói lời chào.'
              : 'Khối Nói đang đặt sau khối Di chuyển — cần xếp Nói lên trước nhé!',
          hintStep: 'Thêm khối Nói "Xin chào các bạn!" và xếp lên vị trí đầu tiên.',
        },
        {
          label: 'Điều khiển Mèo Bít di chuyển 100 bước tới đúng Bảng lớp',
          done: reachedBoard,
          skillKey: 'l10-move-control',
          skillLabel: 'Điều khiển di chuyển & xoay',
          errorFeedback:
            'Mèo Bít chưa tới Bảng lớp. Em hãy chọn khối Di chuyển 100 bước.',
          hintStep: 'Thêm khối Di chuyển và chọn 100 bước ngay dưới khối Nói.',
        },
        {
          label: 'Phát âm thanh chúc mừng sau khi tới Bảng lớp',
          done: soundAfterMove,
          skillKey: 'l10-say-sound-action',
          skillLabel: 'Kết hợp Nói, Âm thanh & Hành động',
          errorFeedback:
            soundIdx < 0
              ? 'Chưa có khối Phát âm thanh.'
              : 'Khối Phát âm thanh đang đặt trước khi đi tới bảng — hãy chuyển xuống cuối cùng.',
          hintStep: 'Thêm khối Phát âm thanh ở cuối chương trình rồi bấm Chạy.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Tuyệt vời! Mèo Bít đã chào lớp, đi đúng tới Bảng lớp và phát âm thanh theo đúng cấu trúc tuần tự.'
          : 'Em hãy kiểm tra lại thứ tự 3 khối lệnh: Nói → Di chuyển 100 bước → Phát âm thanh nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Sửa lỗi thứ tự đưa Robot tới Cờ đích',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Bốn khối lệnh trong khu vực lắp ghép đang bị xáo trộn thứ tự nên Robot đi nhầm hướng! Em hãy sắp xếp lại đúng thứ tự tuần tự để Robot đi thẳng sang phải 120 bước, rẽ phải 90°, đi tiếp 80 bước tới Cờ đích rồi mới nói "Hoàn thành!".',
    objectives: [
      'Bước 1: Bấm Chạy để phát hiện vì sao chương trình hiện tại bị sai thứ tự.',
      'Bước 2: Dùng mũi tên ↑ ↓ (hoặc kéo thả) sắp xếp lại: Di chuyển 120 bước → Xoay phải 90° → Di chuyển 80 bước.',
      'Bước 3: Chuyển khối Nói "Hoàn thành!" xuống vị trí cuối cùng rồi bấm Chạy kiểm chứng.',
    ],
    guideText:
      'Quan sát đường nét đứt trên sân khấu: Robot phải đi ngang 120 bước trước, xoay phải 90° (hướng xuống), đi tiếp 80 bước chạm Cờ đích rồi mới nói "Hoàn thành!".',
    stageConfig: LESSON_10_TASK2_STAGE,
    allowedBlockTypes: [
      'move_steps',
      'turn_right',
      'turn_left',
      'say',
      'play_sound',
      'wait',
    ],
    sayPresets: ['Hoàn thành!', 'Tới Cờ đích rồi!', 'Xin chào các bạn!'],
    hintLevels: {
      level1Direction:
        'Em không cần xóa hết lệnh — chỉ cần đổi lại vị trí 4 khối sẵn có theo đúng đường đi nét đứt trên sân khấu.',
      level2Focused:
        'Thứ tự đúng: (1) Di chuyển 120 bước → (2) Xoay phải 90° → (3) Di chuyển 80 bước → (4) Nói "Hoàn thành!".',
      level3Steps: [
        'Bấm mũi tên ↑ đưa "Di chuyển 120 bước" lên vị trí số 1.',
        'Đưa "Xoay phải 90°" vào vị trí số 2 và "Di chuyển 80 bước" vào vị trí số 3.',
        'Đưa "Nói Hoàn thành!" xuống cuối cùng (vị trí số 4) rồi bấm Chạy.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task2Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_10_TASK2_STAGE);
      const seq = summary.actionSequence;

      const firstMoveIdx = seq.findIndex(
        (a) => a.type === 'move_steps' && (a.steps ?? 0) >= 100
      );
      const turnIdx = seq.findIndex(
        (a) => a.type === 'turn_right' && a.degrees === 90
      );
      const secondMoveIdx = seq.findIndex(
        (a, i) => i > turnIdx && a.type === 'move_steps'
      );
      const sayIdx = seq.findIndex((a) => a.type === 'say');

      const moveBeforeTurn =
        firstMoveIdx >= 0 && turnIdx > firstMoveIdx;
      const reachedFlag = summary.visitedLandmarksOrder.includes('co-dich');
      const sayAtEnd =
        sayIdx >= 0 &&
        secondMoveIdx >= 0 &&
        sayIdx > secondMoveIdx &&
        sayIdx === seq.length - 1;

      const steps: ValidationStepResult[] = [
        {
          label: 'Sửa lỗi thứ tự: đi thẳng 120 bước trước khi Xoay phải 90°',
          done: moveBeforeTurn,
          skillKey: 'l10-debug-sequence',
          skillLabel: 'Sửa lỗi sai thứ tự lệnh',
          errorFeedback:
            'Robot đang xoay hướng trước khi đi ngang! Hãy xếp "Di chuyển 120 bước" lên trên "Xoay phải 90°".',
          hintStep: 'Đưa khối "Di chuyển 120 bước" lên trên khối "Xoay phải 90°".',
        },
        {
          label: 'Robot đi đúng đường và chạm tới Cờ đích trên sân khấu',
          done: reachedFlag,
          skillKey: 'l10-move-control',
          skillLabel: 'Điều khiển di chuyển & xoay',
          errorFeedback:
            'Robot chưa đi tới Cờ đích. Sau khi xoay phải 90°, cần thêm/đặt khối Di chuyển 80 bước.',
          hintStep: 'Đặt "Di chuyển 80 bước" ngay sau "Xoay phải 90°" rồi bấm Chạy.',
        },
        {
          label: 'Đặt khối Nói "Hoàn thành!" ở cuối cùng sau khi tới đích',
          done: sayAtEnd,
          skillKey: 'l10-order-steps',
          skillLabel: 'Sắp xếp thứ tự lệnh',
          errorFeedback:
            sayIdx < 0
              ? 'Thiếu khối Nói "Hoàn thành!" ở cuối chương trình.'
              : 'Khối Nói "Hoàn thành!" phải nằm ở cuối cùng sau khi Robot tới đích.',
          hintStep: 'Chuyển khối Nói "Hoàn thành!" xuống dưới cùng.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Xuất sắc! Em đã sửa đúng lỗi thứ tự lệnh tuần tự để Robot đi chính xác tới Cờ đích.'
          : 'Vẫn còn lệnh bị đặt sai vị trí. Em hãy bấm "Từng bước" để xem Robot đi đến đâu nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Chuyến thăm Cổng trường và Thư viện',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Em hãy tự xây dựng chương trình tuần tự điều khiển Mèo Bít đi từ sân trường qua Cổng trường (chào "Chào trường em!"), sau đó rẽ trái 90° đi thẳng lên Thư viện, rồi Nhảy lên cao và nói "Em yêu trường học!".',
    objectives: [
      'Chặng 1: Di chuyển 120 bước tới Cổng trường và nói "Chào trường em!" (hoặc Đổi biểu cảm).',
      'Chặng 2: Xoay trái 90° (hướng lên trên) rồi Di chuyển 100 bước tới Thư viện.',
      'Chặng 3: Tại Thư viện, thực hiện Nhảy lên cao và Nói "Em yêu trường học!".',
    ],
    guideText:
      'Theo đường nét đứt chữ L ngược: đi sang phải 120 bước chạm Cổng trường → chào → Xoay trái 90° → đi lên 100 bước chạm Thư viện → Nhảy lên cao → Nói kết thúc.',
    stageConfig: LESSON_10_TASK3_STAGE,
    allowedBlockTypes: [
      'move_steps',
      'turn_left',
      'turn_right',
      'say',
      'jump',
      'change_costume',
      'play_sound',
    ],
    sayPresets: ['Chào trường em!', 'Em yêu trường học!', 'Hoàn thành!'],
    hintLevels: {
      level1Direction:
        'Chia kịch bản làm 2 chặng rõ ràng: Chặng 1 đi ngang 120 bước qua Cổng trường; Chặng 2 xoay trái 90° rồi đi lên 100 bước tới Thư viện.',
      level2Focused:
        'Ghép theo thứ tự: Di chuyển 120 → Nói "Chào trường em!" → Xoay trái 90° → Di chuyển 100 → Nhảy lên cao → Nói "Em yêu trường học!".',
      level3Steps: [
        'Giữ khối Di chuyển 120 bước ở đầu tiên rồi thêm khối Nói "Chào trường em!".',
        'Thêm khối Xoay trái 90° và khối Di chuyển 100 bước để lên tới Thư viện.',
        'Thêm khối Nhảy lên cao và khối Nói "Em yêu trường học!" ở cuối cùng rồi bấm Chạy.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task3Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_10_TASK3_STAGE);
      const seq = summary.actionSequence;

      const gateIdx = summary.visitedLandmarksOrder.indexOf('cong-truong');
      const libIdx = summary.visitedLandmarksOrder.indexOf('thu-vien');
      const visitedInOrder = gateIdx >= 0 && libIdx > gateIdx;

      const turnLeftIdx = seq.findIndex(
        (a) => a.type === 'turn_left' && a.degrees === 90
      );
      const hasMoveAfterTurn =
        turnLeftIdx >= 0 &&
        seq.some((a, i) => i > turnLeftIdx && a.type === 'move_steps');

      const jumpIdx = seq.findIndex((a) => a.type === 'jump');
      const lastSayIdx = [...seq]
        .map((a, i) => ({ a, i }))
        .filter((item) => item.a.type === 'say')
        .map((item) => item.i)
        .pop();

      const hasClosingActions =
        jumpIdx >= 0 &&
        typeof lastSayIdx === 'number' &&
        turnLeftIdx >= 0 &&
        jumpIdx > turnLeftIdx &&
        lastSayIdx > turnLeftIdx;

      const steps: ValidationStepResult[] = [
        {
          label: 'Mèo Bít đi qua Cổng trường trước rồi mới đến Thư viện',
          done: visitedInOrder,
          skillKey: 'l10-order-steps',
          skillLabel: 'Sắp xếp thứ tự lệnh',
          errorFeedback:
            gateIdx < 0
              ? 'Mèo Bít chưa đi qua Cổng trường (cần Di chuyển 120 bước đầu tiên).'
              : 'Mèo Bít chưa lên tới Thư viện sau khi qua Cổng trường.',
          hintStep: 'Đi thẳng 120 bước tới Cổng trường trước, sau đó mới rẽ lên Thư viện.',
        },
        {
          label: 'Dùng lệnh Xoay trái 90° và Di chuyển 100 bước lên Thư viện',
          done: turnLeftIdx >= 0 && hasMoveAfterTurn && libIdx >= 0,
          skillKey: 'l10-move-control',
          skillLabel: 'Điều khiển di chuyển & xoay',
          errorFeedback:
            'Cần dùng "Xoay trái 90°" (hướng lên trên) rồi "Di chuyển 100 bước" để tới Thư viện.',
          hintStep: 'Ghép khối Xoay trái 90° ngay trước khối Di chuyển 100 bước.',
        },
        {
          label: 'Thực hiện Nhảy lên cao và Nói lời kết thúc khi đến Thư viện',
          done: hasClosingActions,
          skillKey: 'l10-say-sound-action',
          skillLabel: 'Kết hợp Nói, Âm thanh & Hành động',
          errorFeedback:
            'Tại Thư viện (cuối chương trình), em hãy thêm cả khối "Nhảy lên cao" và khối "Nói".',
          hintStep: 'Thêm khối Nhảy lên cao và khối Nói "Em yêu trường học!" ở cuối cùng.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Tuyệt vời! Em đã làm chủ cấu trúc tuần tự cho cả hành trình 2 chặng qua Cổng trường và Thư viện!'
          : 'Em kiểm tra lại các bước chưa đạt rồi bấm Chạy xem Mèo Bít di chuyển nhé.',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ BÀI 10 =====
export interface Lesson10SelfCheckSkill {
  id: string;
  skillKey: Lesson10SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_10_SELF_CHECK_SKILLS: Lesson10SelfCheckSkill[] = [
  {
    id: 'sc10-1',
    skillKey: 'l10-understand-sequence',
    statement:
      'Em hiểu cấu trúc tuần tự thực hiện các lệnh lần lượt từ trên xuống dưới.',
    reviewTab: 'discover',
    reviewLabel: 'Ôn lại Bước 1: Khám phá',
  },
  {
    id: 'sc10-2',
    skillKey: 'l10-order-steps',
    statement:
      'Em phân biệt được màu sắc các nhóm khối lệnh và sắp xếp đúng thứ tự công việc.',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'sc10-3',
    skillKey: 'l10-move-control',
    statement:
      'Em ghép được khối lệnh điều khiển nhân vật di chuyển, xoay hướng tới đúng cột mốc.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
  {
    id: 'sc10-4',
    skillKey: 'l10-say-sound-action',
    statement:
      'Em biết thêm lệnh Nói, Phát âm thanh và Nhảy đúng thời điểm trên sân khấu.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'sc10-5',
    skillKey: 'l10-debug-sequence',
    statement:
      'Em phát hiện và sửa được lỗi khi các khối lệnh bị sắp xếp sai thứ tự.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
];

export interface Lesson10QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson10SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_10_FINAL_QUIZ: Lesson10QuizQuestion[] = [
  {
    id: 'q10-1',
    prompt:
      'Trong cấu trúc tuần tự, máy tính thực hiện các lệnh theo trình tự nào?',
    options: [
      'Thực hiện ngẫu nhiên khối nào trước cũng được',
      'Thực hiện lần lượt từ trên xuống dưới, mỗi lệnh một lần',
      'Thực hiện từ dưới lên trên',
      'Chỉ thực hiện khối lệnh đầu tiên và khối cuối cùng',
    ],
    correctIndex: 1,
    explanation:
      'Cấu trúc tuần tự luôn chạy lần lượt từng lệnh theo thứ tự từ trên xuống dưới.',
    relatedSkillKey: 'l10-understand-sequence',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Khám phá cấu trúc tuần tự',
  },
  {
    id: 'q10-2',
    prompt:
      'Khối lệnh "Di chuyển 100 bước" thuộc nhóm lệnh màu gì trong lập trình trực quan Scratch?',
    options: [
      'Nhóm Chuyển động (màu xanh dương)',
      'Nhóm Hiển thị (màu tím)',
      'Nhóm Âm thanh (màu hồng)',
      'Nhóm Bút vẽ (màu xanh lá)',
    ],
    correctIndex: 0,
    explanation:
      'Các lệnh di chuyển, xoay hướng thuộc nhóm Chuyển động (màu xanh dương).',
    relatedSkillKey: 'l10-move-control',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Các nhóm khối lệnh',
  },
  {
    id: 'q10-3',
    prompt:
      'Nhân vật đang đứng ở đầu sân khấu. Nếu đặt lệnh "Nói Hoàn thành!" lên TRÊN lệnh "Di chuyển 100 bước", điều gì xảy ra?',
    options: [
      'Nhân vật đi xong mới nói "Hoàn thành!"',
      'Nhân vật nói "Hoàn thành!" ngay khi chưa di chuyển tới đích',
      'Chương trình tự động đổi lại thứ tự cho đúng',
      'Nhân vật đứng yên không chạy',
    ],
    correctIndex: 1,
    explanation:
      'Máy tính làm đúng theo thứ tự em ghép, nên sẽ nói trước rồi mới đi.',
    relatedSkillKey: 'l10-order-steps',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Dự đoán thứ tự lệnh',
  },
  {
    id: 'q10-4',
    prompt:
      'Muốn nhân vật đang hướng sang phải (0°) rẽ hướng đi LÊN TRÊN, em dùng khối lệnh nào?',
    options: [
      'Xoay phải 90 độ',
      'Xoay trái 90 độ',
      'Xoay phải 180 độ',
      'Nhảy lên cao',
    ],
    correctIndex: 1,
    explanation:
      'Đang hướng sang phải, xoay trái 90° (ngược chiều kim đồng hồ) sẽ quay mặt lên trên.',
    relatedSkillKey: 'l10-move-control',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
  {
    id: 'q10-5',
    prompt:
      'Khi chương trình chạy ra kết quả chưa đúng yêu cầu, em nên làm gì trước tiên?',
    options: [
      'Đóng máy tính ngay không sửa nữa',
      'Chạy thử hoặc chạy từng bước để tìm khối lệnh đặt sai thứ tự rồi sắp xếp lại',
      'Xóa luôn nhân vật trên sân khấu',
      'Thêm thật nhiều lệnh ngẫu nhiên',
    ],
    correctIndex: 1,
    explanation:
      'Chạy từng bước giúp em nhìn rõ lệnh nào chạy sai vị trí để tự sửa lỗi chính xác.',
    relatedSkillKey: 'l10-debug-sequence',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2 (Sửa lỗi)',
  },
];
