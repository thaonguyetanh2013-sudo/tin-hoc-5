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

export const LESSON_12_CRITERIA_VERSION = 'bai-12-v1';

export type Lesson12SkillKey =
  | 'l12-pen-setup'
  | 'l12-draw-square'
  | 'l12-draw-polygon'
  | 'l12-debug-loop'
  | 'l12-complete-product';

export interface Lesson12SkillDef {
  key: Lesson12SkillKey;
  label: string;
  description: string;
}

export const LESSON_12_SKILLS: Lesson12SkillDef[] = [
  {
    key: 'l12-pen-setup',
    label: 'Sử dụng nhóm lệnh Bút vẽ',
    description:
      'Biết đặt bút vẽ, chọn màu bút trước khi di chuyển và nhấc bút sau khi vẽ xong.',
  },
  {
    key: 'l12-draw-square',
    label: 'Vẽ hình vuông bằng lệnh lặp',
    description:
      'Kết hợp Lặp lại 4 lần với Di chuyển và Xoay 90° để vẽ hình vuông khép kín.',
  },
  {
    key: 'l12-draw-polygon',
    label: 'Tính góc xoay vẽ đa giác đều',
    description:
      'Áp dụng quy tắc Góc xoay = 360° ÷ số cạnh (tam giác 120°, vuông 90°, lục giác 60°).',
  },
  {
    key: 'l12-debug-loop',
    label: 'Phát hiện và sửa lỗi vòng lặp',
    description:
      'Tìm đúng lỗi sai số lần lặp, sai góc xoay hoặc thiếu lệnh đặt bút trong chương trình lặp.',
  },
  {
    key: 'l12-complete-product',
    label: 'Hoàn thiện chương trình vẽ hình',
    description:
      'Kết hợp chọn màu, vẽ hình khép kín, nhấc bút và hiển thị thông điệp hoàn thành.',
  },
];

export interface Lesson12WorkspaceState {
  task1Blocks: ScratchBlock[];
  task2Blocks: ScratchBlock[];
  task3Blocks: ScratchBlock[];
  executedTasks: Record<string, boolean>;
}

export const LESSON_12_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'grid',
  character: 'robot',
  startX: 170,
  startY: 90,
  startAngle: 0,
  guidePolygon: {
    label: 'Mẫu: Hình vuông (4 cạnh · 90°)',
    points: [
      { x: 170, y: 90 },
      { x: 270, y: 90 },
      { x: 270, y: 190 },
      { x: 170, y: 190 },
    ],
  },
};

export const LESSON_12_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'grid',
  character: 'cat',
  startX: 170,
  startY: 140,
  startAngle: 0,
  guidePolygon: {
    label: 'Mẫu: Tam giác đều (3 cạnh · 120°)',
    points: [
      { x: 170, y: 140 },
      { x: 270, y: 140 },
      { x: 220, y: 226.6 },
    ],
  },
};

export const LESSON_12_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'grid',
  character: 'bee',
  startX: 190,
  startY: 140,
  startAngle: 0,
  guidePolygon: {
    label: 'Mẫu: Lục giác đều (6 cạnh · 60°)',
    points: [
      { x: 190, y: 140 },
      { x: 250, y: 140 },
      { x: 280, y: 192 },
      { x: 250, y: 244 },
      { x: 190, y: 244 },
      { x: 160, y: 192 },
    ],
  },
};

export function createInitialLesson12Task1Blocks(): ScratchBlock[] {
  return [createScratchBlock('pen_down')];
}

export function createInitialLesson12Task2Blocks(): ScratchBlock[] {
  // Chương trình CÓ LỖI sẵn: Lặp 4 lần & Xoay 90° (vẽ ra hình vuông thay vì hình tam giác đều!)
  return [
    createScratchBlock('set_pen_color', { color: '#DC2626' }),
    createScratchBlock('pen_down'),
    createScratchBlock('repeat', {
      times: 4,
      children: [
        createScratchBlock('move_steps', { steps: 100 }),
        createScratchBlock('turn_right', { degrees: 90 }),
      ],
    }),
  ];
}

export function createInitialLesson12Task3Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson12WorkspaceState(): Lesson12WorkspaceState {
  return {
    task1Blocks: createInitialLesson12Task1Blocks(),
    task2Blocks: createInitialLesson12Task2Blocks(),
    task3Blocks: createInitialLesson12Task3Blocks(),
    executedTasks: {},
  };
}

export function createInitialLesson12TaskProgressMap(): Record<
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

// ===== KHÁM PHÁ BÀI 12 =====
export const LESSON_12_POLYGON_FORMULAS = [
  {
    id: 'triangle',
    name: 'Hình tam giác đều',
    sides: 3,
    angle: 120,
    steps: 100,
    formula: '360° ÷ 3 = 120°',
    summary: 'Lặp lại 3 lần: Di chuyển 100 bước → Xoay 120 độ.',
  },
  {
    id: 'square',
    name: 'Hình vuông',
    sides: 4,
    angle: 90,
    steps: 100,
    formula: '360° ÷ 4 = 90°',
    summary: 'Lặp lại 4 lần: Di chuyển 100 bước → Xoay 90 độ.',
  },
  {
    id: 'pentagon',
    name: 'Hình ngũ giác đều',
    sides: 5,
    angle: 72,
    steps: 70,
    formula: '360° ÷ 5 = 72°',
    summary: 'Lặp lại 5 lần: Di chuyển 70 bước → Xoay 72 độ.',
  },
  {
    id: 'hexagon',
    name: 'Hình lục giác đều',
    sides: 6,
    angle: 60,
    steps: 60,
    formula: '360° ÷ 6 = 60°',
    summary: 'Lặp lại 6 lần: Di chuyển 60 bước → Xoay 60 độ.',
  },
];

// ===== LUYỆN TẬP BÀI 12 (3 TRÒ CHƠI) =====
export interface Lesson12DebugQuizItem {
  id: string;
  goal: string;
  buggyCode: string[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_12_DEBUG_QUIZ: Lesson12DebugQuizItem[] = [
  {
    id: 'd1',
    goal: 'Vẽ hình vuông 4 cạnh',
    buggyCode: [
      'Lặp lại 4 lần:',
      '   ↳ Di chuyển 100 bước',
      '   ↳ Xoay phải 90°',
    ],
    question: 'Chạy chương trình trên thấy nhân vật đi hết 1 vòng nhưng KHÔNG CÓ NÉT VẼ. Thiếu lệnh gì?',
    options: [
      'Thiếu khối "Đặt bút vẽ" trước vòng lặp',
      'Sai góc xoay 90°',
      'Sai số lần lặp 4',
    ],
    correctIndex: 0,
    explanation:
      'Muốn nhân vật để lại nét vẽ khi di chuyển, bắt buộc phải có khối "Đặt bút vẽ" trước vòng lặp.',
  },
  {
    id: 'd2',
    goal: 'Vẽ hình vuông khép kín',
    buggyCode: [
      'Đặt bút vẽ',
      'Lặp lại 3 lần:',
      '   ↳ Di chuyển 100 bước',
      '   ↳ Xoay phải 90°',
    ],
    question: 'Chương trình trên vẽ ra hình bị hở 1 cạnh. Cần sửa chỗ nào?',
    options: [
      'Đổi góc xoay thành 120°',
      'Đổi số lần lặp từ 3 thành 4 lần',
      'Xóa lệnh Đặt bút vẽ',
    ],
    correctIndex: 1,
    explanation:
      'Hình vuông có 4 cạnh bằng nhau nên cần Lặp lại 4 lần (4 × 90° = 360°).',
  },
  {
    id: 'd3',
    goal: 'Vẽ hình tam giác đều',
    buggyCode: [
      'Đặt bút vẽ',
      'Lặp lại 3 lần:',
      '   ↳ Di chuyển 100 bước',
      '   ↳ Xoay phải 60°',
    ],
    question: 'Nhân vật vẽ 3 đoạn nhưng không khép thành hình tam giác. Phải sửa góc xoay thành bao nhiêu độ?',
    options: ['90°', '120° (vì 360° ÷ 3 = 120°)', '45°'],
    correctIndex: 1,
    explanation:
      'Góc xoay ngoài của hình tam giác đều là 360° ÷ 3 = 120° (không phải 60°).',
  },
];

// ===== THỰC HÀNH BÀI 12 (3 NHIỆM VỤ) =====
export interface Lesson12TaskDef {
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
  validate: (workspace: Lesson12WorkspaceState) => ValidationResult;
}

export const LESSON_12_TASKS: Lesson12TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Vẽ Hình vuông bằng lệnh lặp',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Em hãy dùng nhóm lệnh Bút vẽ kết hợp vòng lặp "Lặp lại 4 lần" với "Di chuyển" và "Xoay 90°" để Robot vẽ trọn vẹn 1 hình vuông khép kín trên sân khấu lưới nhé!',
    objectives: [
      'Bước 1: Giữ (hoặc thêm) khối "Đặt bút vẽ" trước vòng lặp (có thể thêm "Chọn màu bút").',
      'Bước 2: Thêm khối "Lặp lại 4 lần", bên trong đặt "Di chuyển 100 bước" và "Xoay phải 90°" (hoặc Xoay trái 90°).',
      'Bước 3: Bấm Chạy để thấy Robot vẽ hình vuông 4 cạnh khép kín!',
    ],
    guideText:
      'Ghi nhớ quy tắc hình vuông: 4 cạnh bằng nhau, mỗi góc xoay 90° (vì 360° ÷ 4 = 90°). Đặt "Đặt bút vẽ" ở trên khối Lặp lại.',
    stageConfig: LESSON_12_TASK1_STAGE,
    allowedBlockTypes: [
      'pen_down',
      'pen_up',
      'set_pen_color',
      'repeat',
      'move_steps',
      'turn_right',
      'turn_left',
    ],
    sayPresets: ['Xong hình vuông!'],
    hintLevels: {
      level1Direction:
        'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông (90°). Em đặt khối "Đặt bút vẽ" ở trên rồi dùng "Lặp lại 4 lần".',
      level2Focused:
        'Bên trong "Lặp lại 4 lần" phải có đúng 2 lệnh: "Di chuyển 100 bước" (hoặc 80 bước) và "Xoay phải 90°".',
      level3Steps: [
        'Giữ nguyên khối "Đặt bút vẽ" ở đầu chương trình.',
        'Thêm khối "Lặp lại" màu cam và chọn số lần lặp là 4.',
        'Chèn vào trong vòng lặp: "Di chuyển 100 bước" và "Xoay phải 90°", sau đó bấm Chạy.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task1Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_12_TASK1_STAGE);

      const penDownIdx = summary.actionSequence.findIndex(
        (a) => a.type === 'pen_down'
      );
      const firstMoveIdx = summary.actionSequence.findIndex(
        (a) => a.type === 'move_steps'
      );
      const hasPenBeforeMove =
        penDownIdx >= 0 && firstMoveIdx >= 0 && penDownIdx < firstMoveIdx;

      const hasRepeat4 = summary.repeatBlocks.some(
        (r) =>
          r.times === 4 &&
          r.childTypes.includes('move_steps') &&
          (r.childTypes.includes('turn_right') ||
            r.childTypes.includes('turn_left'))
      );

      const drewSquare =
        summary.geometry.shapeDetected === 'square' &&
        summary.geometry.isClosedLoop;

      const steps: ValidationStepResult[] = [
        {
          label: 'Sử dụng lệnh Đặt bút vẽ trước khi di chuyển',
          done: hasPenBeforeMove,
          skillKey: 'l12-pen-setup',
          skillLabel: 'Sử dụng nhóm lệnh Bút vẽ',
          errorFeedback:
            'Cần đặt khối "Đặt bút vẽ" ở phía trên khối Lặp lại để nhân vật để lại nét vẽ.',
          hintStep: 'Thêm khối "Đặt bút vẽ" lên trước vòng lặp.',
        },
        {
          label: 'Dùng khối Lặp lại 4 lần chứa Di chuyển và Xoay 90°',
          done: hasRepeat4,
          skillKey: 'l12-draw-square',
          skillLabel: 'Vẽ hình vuông bằng lệnh lặp',
          errorFeedback:
            'Em cần khối "Lặp lại 4 lần" bên trong chứa "Di chuyển" và "Xoay phải/trái 90°".',
          hintStep: 'Ghép Lặp lại 4 lần → bên trong gồm Di chuyển 100 bước và Xoay phải 90°.',
        },
        {
          label: 'Kết quả trên sân khấu vẽ được Hình vuông 4 cạnh khép kín',
          done: drewSquare,
          skillKey: 'l12-complete-product',
          skillLabel: 'Hoàn thiện chương trình vẽ hình',
          errorFeedback:
            summary.geometry.drawnSegmentCount === 0
              ? 'Chưa có nét vẽ nào trên sân khấu.'
              : `Trên sân khấu mới vẽ ${summary.geometry.drawnSegmentCount} đoạn (${
                  summary.geometry.isClosedLoop ? 'khép kín' : 'chưa khép kín'
                }) — chưa tạo thành Hình vuông 4 cạnh góc 90°.`,
          hintStep: 'Kiểm tra lại số lần lặp = 4, góc xoay = 90° và bấm Chạy xem nét vẽ.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Tuyệt vời! Robot đã vẽ thành công Hình vuông 4 cạnh khép kín bằng vòng lặp 4 lần!'
          : 'Em hãy bấm Chạy quan sát nét vẽ trên sân khấu để điều chỉnh lại vòng lặp nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Phát hiện và sửa lỗi vẽ Hình tam giác đều',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Một bạn nhỏ muốn vẽ Hình tam giác đều (3 cạnh bằng nhau) nhưng viết nhầm chương trình sẵn có! Em hãy bấm Chạy để xem lỗi sai là gì, sau đó sửa lại số lần lặp và góc xoay cho đúng nhé.',
    objectives: [
      'Bước 1: Bấm Chạy chương trình đang có để thấy nó vẽ nhầm thành Hình vuông (4 cạnh, xoay 90°).',
      'Bước 2: Sửa số lần lặp trong khối Lặp lại từ 4 thành 3 lần.',
      'Bước 3: Sửa góc xoay từ 90° thành 120° (vì 360° ÷ 3 = 120°) rồi bấm Chạy xem Hình tam giác đều khép kín!',
    ],
    guideText:
      'Gợi ý toán học nhỏ: Tam giác đều có 3 cạnh bằng nhau nên Lặp lại 3 lần, và mỗi góc xoay ngoài là 360° ÷ 3 = 120°.',
    stageConfig: LESSON_12_TASK2_STAGE,
    allowedBlockTypes: [
      'pen_down',
      'pen_up',
      'set_pen_color',
      'repeat',
      'move_steps',
      'turn_right',
      'turn_left',
    ],
    sayPresets: ['Đã sửa lỗi xong!'],
    hintLevels: {
      level1Direction:
        'Chương trình mẫu đang bị 2 lỗi trong vòng lặp: sai số lần lặp (đang là 4) và sai góc xoay (đang là 90°).',
      level2Focused:
        'Hình tam giác đều có 3 cạnh → đổi số lần lặp thành 3; góc xoay = 360° ÷ 3 = 120°.',
      level3Steps: [
        'Trên khối màu cam "Lặp lại", đổi ô số từ 4 thành 3.',
        'Trên khối "Xoay phải", đổi góc từ 90° thành 120°.',
        'Bấm nút Chạy để kiểm tra Mèo vẽ ra Hình tam giác đều khép kín.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task2Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_12_TASK2_STAGE);

      const repeat3 = summary.repeatBlocks.find((r) => r.times === 3);
      const hasTurn120 = summary.repeatBlocks.some((r) =>
        r.children.some(
          (c) =>
            (c.type === 'turn_right' || c.type === 'turn_left') &&
            c.degrees === 120
        )
      );
      const drewTriangle =
        summary.geometry.shapeDetected === 'triangle' &&
        summary.geometry.isClosedLoop;

      const steps: ValidationStepResult[] = [
        {
          label: 'Sửa đúng số lần lặp thành 3 lần cho hình tam giác',
          done: Boolean(repeat3),
          skillKey: 'l12-debug-loop',
          skillLabel: 'Phát hiện và sửa lỗi vòng lặp',
          errorFeedback:
            'Số lần lặp chưa sửa về 3 lần! Hình tam giác chỉ có 3 cạnh.',
          hintStep: 'Đổi số trên khối "Lặp lại" từ 4 thành 3.',
        },
        {
          label: 'Sửa đúng góc xoay thành 120° (360° ÷ 3 = 120°)',
          done: hasTurn120,
          skillKey: 'l12-draw-polygon',
          skillLabel: 'Tính góc xoay vẽ đa giác đều',
          errorFeedback:
            'Góc xoay chưa đúng 120°! Hãy tính 360° ÷ 3 = 120° và đổi góc xoay nhé.',
          hintStep: 'Đổi góc trên khối Xoay phải (hoặc Xoay trái) thành 120°.',
        },
        {
          label: 'Kết quả trên sân khấu vẽ được Hình tam giác đều khép kín',
          done: drewTriangle,
          skillKey: 'l12-complete-product',
          skillLabel: 'Hoàn thiện chương trình vẽ hình',
          errorFeedback:
            'Hình vẽ trên sân khấu chưa tạo thành Tam giác đều khép kín. Kiểm tra khối Đặt bút vẽ, Lặp lại 3 lần và Xoay 120°.',
          hintStep: 'Đảm bảo có Đặt bút vẽ trước vòng lặp Lặp 3 { Di chuyển 100; Xoay 120° }.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Giỏi lắm! Em đã tự phát hiện và sửa chính xác cả 2 lỗi để vẽ Hình tam giác đều khép kín!'
          : 'Chương trình vẫn còn lỗi ở số lần lặp hoặc góc xoay — em hãy bấm Chạy để quan sát nét vẽ nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Thiết kế chương trình vẽ Hình lục giác đều (6 cạnh)',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Chú Ong muốn xây một ô tổ ong hình lục giác đều (6 cạnh bằng nhau)! Em hãy tự lắp hoàn chỉnh chương trình: chọn màu bút, đặt bút vẽ, dùng vòng lặp 6 lần vẽ lục giác đều, sau đó nhấc bút lên và nói "Xong hình lục giác!".',
    objectives: [
      'Bước 1: Ghép "Chọn màu bút" (chọn màu em thích) và "Đặt bút vẽ" ở đầu chương trình.',
      'Bước 2: Ghép "Lặp lại 6 lần" chứa "Di chuyển 60 bước" và "Xoay phải 60°" (hoặc Xoay trái 60°, vì 360° ÷ 6 = 60°).',
      'Bước 3: Bấm "Ra ngoài" vòng lặp rồi ghép "Nhấc bút lên" và "Nói Xong hình lục giác!".',
    ],
    guideText:
      'Lục giác đều có 6 cạnh bằng nhau → Lặp lại 6 lần, góc xoay = 360° ÷ 6 = 60°, cạnh dài 60 bước sẽ vừa khít hình mẫu tổ ong!',
    stageConfig: LESSON_12_TASK3_STAGE,
    allowedBlockTypes: [
      'set_pen_color',
      'pen_down',
      'pen_up',
      'repeat',
      'move_steps',
      'turn_right',
      'turn_left',
      'say',
      'play_sound',
    ],
    sayPresets: ['Xong hình lục giác!', 'Hoàn thành!', 'Tổ ong đẹp quá!'],
    hintLevels: {
      level1Direction:
        'Áp dụng công thức đa giác đều cho 6 cạnh: 360° ÷ 6 = 60°. Nhớ đặt Chọn màu bút + Đặt bút vẽ trước vòng lặp, và Nhấc bút + Nói sau vòng lặp.',
      level2Focused:
        'Cấu trúc chuẩn: Chọn màu bút → Đặt bút vẽ → Lặp lại 6 lần { Di chuyển 60; Xoay phải 60° } → Nhấc bút lên → Nói "Xong hình lục giác!".',
      level3Steps: [
        'Thêm khối "Chọn màu bút" và "Đặt bút vẽ".',
        'Thêm khối "Lặp lại 6 lần", chèn "Di chuyển 60 bước" và "Xoay phải 60°" vào bên trong.',
        'Bấm "Ra ngoài", rồi thêm khối "Nhấc bút lên" và "Nói Xong hình lục giác!" ở cuối cùng.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task3Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_12_TASK3_STAGE);

      const repeatIdx = blocks.findIndex((b) => b.type === 'repeat');
      const hasPenSetup =
        repeatIdx > 0 &&
        blocks.slice(0, repeatIdx).some((b) => b.type === 'pen_down') &&
        blocks.slice(0, repeatIdx).some((b) => b.type === 'set_pen_color');

      const hasRepeat6With60 = summary.repeatBlocks.some(
        (r) =>
          r.times === 6 &&
          r.childTypes.includes('move_steps') &&
          r.children.some(
            (c) =>
              (c.type === 'turn_right' || c.type === 'turn_left') &&
              c.degrees === 60
          )
      );

      const drewHexagon =
        summary.geometry.shapeDetected === 'hexagon' &&
        summary.geometry.isClosedLoop;

      const hasCleanFinish =
        repeatIdx >= 0 &&
        blocks.slice(repeatIdx + 1).some((b) => b.type === 'say') &&
        blocks.slice(repeatIdx + 1).some((b) => b.type === 'pen_up');

      const steps: ValidationStepResult[] = [
        {
          label: 'Chọn màu bút và Đặt bút vẽ trước vòng lặp',
          done: hasPenSetup,
          skillKey: 'l12-pen-setup',
          skillLabel: 'Sử dụng nhóm lệnh Bút vẽ',
          errorFeedback:
            'Cần đặt cả khối "Chọn màu bút" và "Đặt bút vẽ" phía trên khối Lặp lại.',
          hintStep: 'Thêm Chọn màu bút và Đặt bút vẽ trước khi thêm khối Lặp lại.',
        },
        {
          label: 'Dùng Lặp lại 6 lần với góc xoay 60° (360° ÷ 6 = 60°)',
          done: hasRepeat6With60,
          skillKey: 'l12-draw-polygon',
          skillLabel: 'Tính góc xoay vẽ đa giác đều',
          errorFeedback:
            'Cần khối "Lặp lại 6 lần" chứa "Di chuyển 60 bước" và "Xoay phải/trái 60°".',
          hintStep: 'Chọn Lặp lại 6 lần, bên trong gồm Di chuyển 60 bước và Xoay 60°.',
        },
        {
          label: 'Vẽ được Hình lục giác đều 6 cạnh khép kín trên sân khấu',
          done: drewHexagon,
          skillKey: 'l12-draw-square',
          skillLabel: 'Vẽ hình vuông / đa giác bằng lệnh lặp',
          errorFeedback:
            'Hình vẽ chưa khép kín thành Hình lục giác đều 6 cạnh (chọn cạnh 60 bước để không chạm mép sân khấu).',
          hintStep: 'Chọn Di chuyển 60 bước, Xoay 60° và Lặp 6 lần rồi bấm Chạy.',
        },
        {
          label: 'Nhấc bút lên và Nói lời hoàn thành sau vòng lặp',
          done: hasCleanFinish,
          skillKey: 'l12-complete-product',
          skillLabel: 'Hoàn thiện chương trình vẽ hình',
          errorFeedback:
            'Sau khi vẽ xong, em bấm "Ra ngoài" rồi thêm cả "Nhấc bút lên" và "Nói Xong hình lục giác!".',
          hintStep: 'Bấm "Ra ngoài" vòng lặp, thêm "Nhấc bút lên" và "Nói Xong hình lục giác!".',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Xuất sắc! Chú Ong đã vẽ trọn vẹn Hình lục giác đều 6 cạnh khép kín và hoàn thiện chương trình cực kỳ chuyên nghiệp!'
          : 'Em kiểm tra lại các bước chưa đạt rồi bấm Chạy xem ô tổ ong 6 cạnh nhé!',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ BÀI 12 =====
export interface Lesson12SelfCheckSkill {
  id: string;
  skillKey: Lesson12SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_12_SELF_CHECK_SKILLS: Lesson12SelfCheckSkill[] = [
  {
    id: 'sc12-1',
    skillKey: 'l12-pen-setup',
    statement:
      'Em biết sử dụng các lệnh Chọn màu bút, Đặt bút vẽ và Nhấc bút lên.',
    reviewTab: 'discover',
    reviewLabel: 'Ôn lại Bước 1: Khám phá',
  },
  {
    id: 'sc12-2',
    skillKey: 'l12-draw-square',
    statement:
      'Em tự lập trình được vòng lặp vẽ Hình vuông khép kín trên sân khấu.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'sc12-3',
    skillKey: 'l12-draw-polygon',
    statement:
      'Em vận dụng được quy tắc Góc xoay = 360° ÷ số cạnh cho hình tam giác đều và lục giác đều.',
    reviewTab: 'discover',
    reviewLabel: 'Ôn lại Công thức đa giác đều',
  },
  {
    id: 'sc12-4',
    skillKey: 'l12-debug-loop',
    statement:
      'Em tự phát hiện và sửa được lỗi sai số lần lặp hoặc sai góc xoay khi chạy thử.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'sc12-5',
    skillKey: 'l12-complete-product',
    statement:
      'Em hoàn thiện được chương trình vẽ hình gọn gàng, có thông báo kết thúc.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson12QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson12SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_12_FINAL_QUIZ: Lesson12QuizQuestion[] = [
  {
    id: 'q12-1',
    prompt: 'Để nhân vật vẽ được Hình vuông, em dùng vòng lặp nào sau đây?',
    options: [
      'Lặp lại 3 lần { Di chuyển 100; Xoay 90° }',
      'Lặp lại 4 lần { Di chuyển 100; Xoay 90° }',
      'Lặp lại 4 lần { Di chuyển 100; Xoay 60° }',
      'Lặp lại 6 lần { Di chuyển 100; Xoay 90° }',
    ],
    correctIndex: 1,
    explanation:
      'Hình vuông có 4 cạnh bằng nhau, góc xoay mỗi đỉnh là 360° ÷ 4 = 90°.',
    relatedSkillKey: 'l12-draw-square',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1 (Hình vuông)',
  },
  {
    id: 'q12-2',
    prompt:
      'Quy tắc tính góc xoay ngoài để vẽ một hình đa giác đều có n cạnh bằng nhau là gì?',
    options: [
      'Góc xoay = 360° ÷ n',
      'Góc xoay = 180° × n',
      'Góc xoay = 90° ÷ n',
      'Góc xoay luôn là 90° với mọi hình',
    ],
    correctIndex: 0,
    explanation:
      'Đi hết một vòng khép kín nhân vật xoay tổng cộng 360°, nên mỗi đỉnh xoay 360° ÷ số cạnh.',
    relatedSkillKey: 'l12-draw-polygon',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Công thức đa giác đều',
  },
  {
    id: 'q12-3',
    prompt:
      'Muốn vẽ Hình tam giác đều (3 cạnh bằng nhau), nhân vật cần xoay bao nhiêu độ sau mỗi cạnh?',
    options: ['60°', '90°', '120°', '180°'],
    correctIndex: 2,
    explanation: '360° ÷ 3 = 120°.',
    relatedSkillKey: 'l12-draw-polygon',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2 (Tam giác đều)',
  },
  {
    id: 'q12-4',
    prompt:
      'Vì sao khi chạy chương trình "Lặp lại 6 lần { Di chuyển 60; Xoay 60° }" nhân vật có xoay đủ 6 lần nhưng sân khấu vẫn trắng trơn?',
    options: [
      'Vì góc xoay 60° bị sai',
      'Vì quên chưa ghép lệnh "Đặt bút vẽ" trước vòng lặp',
      'Vì chưa thêm khối Phát âm thanh',
      'Vì số lần lặp 6 là quá nhiều',
    ],
    correctIndex: 1,
    explanation:
      'Không có lệnh "Đặt bút vẽ" thì nhân vật chỉ di chuyển mà không vẽ nét xuống sân khấu.',
    relatedSkillKey: 'l12-pen-setup',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Nhóm lệnh Bút vẽ',
  },
  {
    id: 'q12-5',
    prompt:
      'Một bạn chạy chương trình vẽ Hình lục giác đều nhưng hình bị thiếu mất 1 cạnh chưa khép kín. Nguyên nhân có khả năng cao nhất là gì?',
    options: [
      'Bạn mới đặt số lần lặp là 5 thay vì 6 lần',
      'Bạn chọn màu bút xanh dương',
      'Bạn có đặt lệnh Nhấc bút lên ở cuối chương trình',
      'Bạn dùng tốc độ chạy Nhanh',
    ],
    correctIndex: 0,
    explanation:
      'Hình lục giác có 6 cạnh, nếu chỉ lặp 5 lần thì sẽ vẽ 5 cạnh và bị hở 1 cạnh cuối.',
    relatedSkillKey: 'l12-debug-loop',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Phát hiện lỗi vòng lặp',
  },
];
