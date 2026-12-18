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

export const LESSON_11_CRITERIA_VERSION = 'bai-11-v1';

export type Lesson11SkillKey =
  | 'l11-recognize-repetition'
  | 'l11-use-repeat-block'
  | 'l11-set-repeat-count'
  | 'l11-optimize-program'
  | 'l11-combine-seq-repeat';

export interface Lesson11SkillDef {
  key: Lesson11SkillKey;
  label: string;
  description: string;
}

export const LESSON_11_SKILLS: Lesson11SkillDef[] = [
  {
    key: 'l11-recognize-repetition',
    label: 'Nhận biết hành động lặp lại',
    description:
      'Nhận ra các thao tác giống nhau được lặp lại nhiều lần có quy luật.',
  },
  {
    key: 'l11-use-repeat-block',
    label: 'Sử dụng khối Lặp lại',
    description:
      'Dùng khối Lặp lại [n] lần và đặt đúng các lệnh cần lặp vào bên trong thân vòng lặp.',
  },
  {
    key: 'l11-set-repeat-count',
    label: 'Xác định đúng số lần lặp',
    description:
      'Tính toán và chọn chính xác số lần lặp để đạt đúng kết quả yêu cầu.',
  },
  {
    key: 'l11-optimize-program',
    label: 'Rút gọn chương trình bằng lệnh lặp',
    description:
      'Thay thế chuỗi nhiều lệnh giống nhau thành một khối Lặp lại ngắn gọn, dễ đọc.',
  },
  {
    key: 'l11-combine-seq-repeat',
    label: 'Kết hợp tuần tự và lặp',
    description:
      'Đặt đúng các lệnh chỉ thực hiện một lần (trước/sau vòng lặp) và các lệnh cần lặp (bên trong vòng lặp).',
  },
];

export interface Lesson11WorkspaceState {
  task1Blocks: ScratchBlock[];
  task2Blocks: ScratchBlock[];
  task3Blocks: ScratchBlock[];
  executedTasks: Record<string, boolean>;
}

export const LESSON_11_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'park',
  character: 'cat',
  startX: 220,
  startY: 165,
  startAngle: 0,
};

export const LESSON_11_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'robot',
  startX: 80,
  startY: 145,
  startAngle: 0,
  guidePath: [
    { x: 80, y: 145 },
    { x: 320, y: 145 },
  ],
  landmarks: [
    { id: 'co-dich', label: 'Cờ đích', x: 320, y: 145, icon: 'flag' },
  ],
};

export const LESSON_11_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'garden',
  character: 'bee',
  startX: 70,
  startY: 145,
  startAngle: 0,
  guidePath: [
    { x: 70, y: 145 },
    { x: 310, y: 145 },
  ],
  landmarks: [
    { id: 'hoa-1', label: 'Hoa 1', x: 150, y: 145, icon: 'flower' },
    { id: 'hoa-2', label: 'Hoa 2', x: 230, y: 145, icon: 'flower' },
    { id: 'hoa-3', label: 'Hoa 3', x: 310, y: 145, icon: 'flower' },
  ],
};

export function createInitialLesson11Task1Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson11Task2Blocks(): ScratchBlock[] {
  // Chương trình viết tay dài 8 khối (lặp đi lặp lại 4 lần) để học sinh rút gọn bằng khối Lặp lại 4 lần
  return [
    createScratchBlock('move_steps', { steps: 60 }),
    createScratchBlock('wait', { seconds: 0.5 }),
    createScratchBlock('move_steps', { steps: 60 }),
    createScratchBlock('wait', { seconds: 0.5 }),
    createScratchBlock('move_steps', { steps: 60 }),
    createScratchBlock('wait', { seconds: 0.5 }),
    createScratchBlock('move_steps', { steps: 60 }),
    createScratchBlock('wait', { seconds: 0.5 }),
  ];
}

export function createInitialLesson11Task3Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson11WorkspaceState(): Lesson11WorkspaceState {
  return {
    task1Blocks: createInitialLesson11Task1Blocks(),
    task2Blocks: createInitialLesson11Task2Blocks(),
    task3Blocks: createInitialLesson11Task3Blocks(),
    executedTasks: {},
  };
}

export function createInitialLesson11TaskProgressMap(): Record<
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

// ===== KHÁM PHÁ BÀI 11 =====
export const LESSON_11_EXPLORE_CONCEPTS = [
  {
    id: 'rep-what',
    title: '1. Khi nào cần cấu trúc lặp?',
    summary:
      'Khi một hành động hoặc nhóm hành động giống nhau được thực hiện lặp đi lặp lại nhiều lần (ví dụ: vỗ tay 4 nhịp, bước 5 bước đều nhau, tưới 3 chậu hoa).',
    example:
      'Thay vì viết 4 lần giống hệt nhau, ta đặt vào trong khối "Lặp lại 4 lần".',
  },
  {
    id: 'rep-block',
    title: '2. Cấu tạo khối lệnh Lặp lại [n] lần',
    summary:
      'Khối Lặp lại có hình chữ C màu cam (nhóm Điều khiển). Ta nhập số lần lặp ở ô số phía trên và đặt các lệnh cần lặp vào bên trong khung.',
    example:
      'Những lệnh nằm NGOÀI vòng lặp chỉ chạy 1 lần; những lệnh nằm TRONG vòng lặp sẽ chạy đủ n lần.',
  },
  {
    id: 'rep-compare',
    title: '3. So sánh viết dài và dùng lệnh lặp',
    summary:
      'Cả hai cách cho kết quả giống nhau, nhưng dùng lệnh lặp giúp chương trình ngắn gọn hơn rất nhiều, ít nhầm lẫn và chỉ cần đổi 1 con số khi muốn thay đổi số lần thực hiện.',
    example:
      'Đi 4 chặng 60 bước: Viết tay tốn 8 khối ↔ Dùng Lặp lại chỉ cần 3 khối!',
  },
];

// ===== LUYỆN TẬP BÀI 11 (3 TRÒ CHƠI) =====
export interface Lesson11IdentifyItem {
  id: string;
  statement: string;
  isRepetitive: boolean;
  reason: string;
}

export const LESSON_11_IDENTIFY_ITEMS: Lesson11IdentifyItem[] = [
  {
    id: 'id-1',
    statement: 'Nhân vật nhảy lên cao và vỗ tay giống hệt nhau 5 nhịp liên tiếp.',
    isRepetitive: true,
    reason: 'Hành động "Nhảy + Vỗ tay" lặp lại giống nhau 5 lần → rất phù hợp dùng Lặp lại 5 lần.',
  },
  {
    id: 'id-2',
    statement: 'Nhân vật chỉ nói một câu "Xin chào!" duy nhất khi bắt đầu.',
    isRepetitive: false,
    reason: 'Chỉ thực hiện đúng 1 lần nên dùng cấu trúc tuần tự, không cần vòng lặp.',
  },
  {
    id: 'id-3',
    statement: 'Chú Ong bay 80 bước rồi hút mật ở 4 bông hoa cách đều nhau.',
    isRepetitive: true,
    reason: 'Nhóm hành động "Bay 80 bước + Hút mật" lặp lại 4 lần đều nhau.',
  },
  {
    id: 'id-4',
    statement: 'Robot đi 60 bước và đổi biểu cảm liên tiếp 6 lần.',
    isRepetitive: true,
    reason: 'Cặp lệnh lặp lại 6 lần giống hệt nhau → dùng khối Lặp lại 6 lần.',
  },
];

export interface Lesson11CountQuizItem {
  id: string;
  codeLines: string[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_11_COUNT_QUIZ: Lesson11CountQuizItem[] = [
  {
    id: 'c1',
    codeLines: ['Lặp lại 4 lần:', '   ↳ Di chuyển 50 bước'],
    question: 'Sau khi chạy xong vòng lặp trên, nhân vật đã đi tổng cộng bao nhiêu bước?',
    options: ['50 bước', '150 bước', '200 bước', '250 bước'],
    correctIndex: 2,
    explanation: '4 lần × 50 bước = 200 bước.',
  },
  {
    id: 'c2',
    codeLines: [
      'Nói "Bắt đầu!"',
      'Lặp lại 3 lần:',
      '   ↳ Nhảy lên cao',
      'Nói "Xong rồi!"',
    ],
    question: 'Nhân vật nhảy bao nhiêu lần và nói "Bắt đầu!" bao nhiêu lần?',
    options: [
      'Nhảy 3 lần, nói "Bắt đầu!" 1 lần',
      'Nhảy 3 lần, nói "Bắt đầu!" 3 lần',
      'Nhảy 1 lần, nói "Bắt đầu!" 3 lần',
      'Nhảy 4 lần, nói "Bắt đầu!" 1 lần',
    ],
    correctIndex: 0,
    explanation:
      'Chỉ khối "Nhảy lên cao" nằm trong vòng lặp (chạy 3 lần); 2 khối Nói nằm ngoài nên chỉ chạy 1 lần.',
  },
  {
    id: 'c3',
    codeLines: [
      'Cách A: 10 khối (5 lần lặp tay: Di chuyển 40 + Đợi 0.5s)',
      'Cách B: Lặp lại 5 lần { Di chuyển 40; Đợi 0.5s } (3 khối)',
    ],
    question: 'Nhận xét nào ĐÚNG nhất khi so sánh Cách A và Cách B?',
    options: [
      'Cách A luôn chạy nhanh hơn Cách B',
      'Hai cách cho kết quả giống nhau, nhưng Cách B ngắn gọn và dễ sửa hơn',
      'Cách B chỉ đi được 40 bước',
      'Cách A tiết kiệm khối lệnh hơn Cách B',
    ],
    correctIndex: 1,
    explanation:
      'Dùng lệnh lặp giữ nguyên kết quả nhưng giảm số khối từ 10 xuống chỉ còn 3 khối!',
  },
];

// ===== THỰC HÀNH BÀI 11 (3 NHIỆM VỤ) =====
export interface Lesson11TaskDef {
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
  validate: (workspace: Lesson11WorkspaceState) => ValidationResult;
}

export const LESSON_11_TASKS: Lesson11TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Vũ điệu nhảy vui 4 nhịp bằng lệnh lặp',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Thay vì ghép 4 khối "Nhảy lên cao" rời rạc, em hãy dùng khối "Lặp lại 4 lần" để Mèo Bít nhảy vui 4 nhịp kèm âm thanh (hoặc đổi biểu cảm) thật gọn gàng nhé!',
    objectives: [
      'Bước 1: Thêm khối "Lặp lại [n] lần" màu cam và chọn đúng 4 lần.',
      'Bước 2: Đặt bên trong khối Lặp lại 2 khối: "Nhảy lên cao" và "Phát âm thanh" (hoặc "Đổi biểu cảm").',
      'Bước 3: Bấm Chạy để xem Mèo Bít nhảy đủ 4 nhịp!',
    ],
    guideText:
      'Khi bấm thêm khối "Lặp lại", hệ thống tự bật chế độ chèn lệnh vào bên trong vòng lặp. Em chỉ cần bấm tiếp "Nhảy lên cao" và "Phát âm thanh" rồi bấm Chạy.',
    stageConfig: LESSON_11_TASK1_STAGE,
    allowedBlockTypes: ['repeat', 'jump', 'play_sound', 'change_costume', 'wait'],
    sayPresets: ['Vui quá!', 'Hoàn thành!'],
    hintLevels: {
      level1Direction:
        'Em cần dùng khối Lặp lại màu cam đặt số 4, rồi cho hành động Nhảy và Âm thanh/Biểu cảm vào bên trong.',
      level2Focused:
        'Kiểm tra xem khối "Nhảy lên cao" có nằm thụt vào trong khung cam của "Lặp lại 4 lần" hay chưa (không đặt bên ngoài).',
      level3Steps: [
        'Bấm thêm khối "Lặp lại [n] lần" và chọn số lần là 4.',
        'Khi nút "Đang chọn chèn vào" sáng lên, bấm thêm khối "Nhảy lên cao".',
        'Bấm thêm khối "Phát âm thanh" (hoặc "Đổi biểu cảm") vào trong vòng lặp rồi bấm Chạy.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task1Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_11_TASK1_STAGE);

      const repeat4 = summary.repeatBlocks.find((r) => r.times === 4);
      const hasRepeatWithJump = summary.repeatBlocks.some(
        (r) => r.childTypes.includes('jump')
      );
      const hasEffectInside = summary.repeatBlocks.some(
        (r) =>
          r.childTypes.includes('play_sound') ||
          r.childTypes.includes('change_costume')
      );
      const jumped4Times = summary.jumpCount === 4;

      const steps: ValidationStepResult[] = [
        {
          label: 'Sử dụng khối lệnh Lặp lại với số lần là 4',
          done: Boolean(repeat4),
          skillKey: 'l11-set-repeat-count',
          skillLabel: 'Xác định đúng số lần lặp',
          errorFeedback: !summary.hasRepeatBlock
            ? 'Em chưa sử dụng khối "Lặp lại [n] lần".'
            : 'Số lần lặp chưa đúng 4 lần. Em hãy chọn số 4 trên khối Lặp lại.',
          hintStep: 'Thêm khối "Lặp lại" màu cam và chọn đúng 4 lần.',
        },
        {
          label: 'Đặt lệnh Nhảy lên cao và Âm thanh (hoặc Đổi biểu cảm) bên trong vòng lặp',
          done: hasRepeatWithJump && hasEffectInside,
          skillKey: 'l11-use-repeat-block',
          skillLabel: 'Sử dụng khối Lặp lại',
          errorFeedback:
            'Bên trong vòng lặp cần có cả "Nhảy lên cao" và "Phát âm thanh" (hoặc "Đổi biểu cảm").',
          hintStep: 'Bấm "+ Thêm vào lặp" rồi chọn Nhảy lên cao và Phát âm thanh.',
        },
        {
          label: 'Kết quả thực thi: Mèo Bít nhảy đúng 4 nhịp (dùng chương trình gọn ≤ 4 khối)',
          done: jumped4Times && summary.totalBlocksCount <= 4,
          skillKey: 'l11-recognize-repetition',
          skillLabel: 'Nhận biết hành động lặp lại',
          errorFeedback:
            summary.jumpCount !== 4
              ? `Nhân vật đang nhảy ${summary.jumpCount} lần (cần đúng 4 lần).`
              : 'Chương trình còn khối thừa bên ngoài, hãy chỉ dùng 1 khối Lặp lại gọn gàng nhé!',
          hintStep: 'Xóa các khối thừa bên ngoài để Mèo Bít nhảy đúng 4 nhịp bằng vòng lặp.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Tuyệt vời! Chỉ với 3 khối lệnh, Mèo Bít đã nhảy vui đúng 4 nhịp thật sinh động.'
          : 'Em hãy kiểm tra lại số lần lặp (4) và các khối nằm bên trong vòng lặp nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Rút gọn chương trình 8 khối thành lệnh lặp',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Hiện tại có một chương trình dài 8 khối lặp tay giúp Robot đi tới Cờ đích. Em hãy bấm Chạy xem thử, sau đó xóa bớt các khối lặp tay và thay bằng 1 khối "Lặp lại 4 lần" thật ngắn gọn (tổng ≤ 4 khối) mà Robot vẫn đi tới đúng Cờ đích!',
    objectives: [
      'Bước 1: Quan sát 8 khối đang có: cặp lệnh (Di chuyển 60 bước + Đợi 0.5 giây) bị lặp lại 4 lần.',
      'Bước 2: Bấm "Xóa hết khối" rồi lắp 1 khối "Lặp lại 4 lần" chứa "Di chuyển 60 bước" và "Đợi 0.5 giây" (chỉ còn 3 khối!).',
      'Bước 3: Bấm Chạy để kiểm chứng Robot vẫn đi đúng 240 bước chạm Cờ đích.',
    ],
    guideText:
      'So sánh trước và sau: từ 8 khối dài dòng rút xuống chỉ còn 3 khối mà kết quả Robot tới Cờ đích hoàn toàn giống nhau!',
    stageConfig: LESSON_11_TASK2_STAGE,
    allowedBlockTypes: ['repeat', 'move_steps', 'wait', 'change_costume'],
    sayPresets: ['Ngắn gọn quá!', 'Hoàn thành!'],
    hintLevels: {
      level1Direction:
        'Tìm cặp lệnh bị viết lặp lại 4 lần trong 8 khối ban đầu, sau đó chỉ giữ 1 cặp lệnh đó và bọc trong khối "Lặp lại 4 lần".',
      level2Focused:
        'Bấm "Xóa hết khối" → thêm "Lặp lại 4 lần" → đặt bên trong "Di chuyển 60 bước" và "Đợi 0.5 giây" (tổng đúng 3 khối).',
      level3Steps: [
        'Bấm nút "Xóa hết khối" ở góc trên khu vực lắp ghép.',
        'Thêm khối "Lặp lại" và chọn 4 lần.',
        'Chèn vào trong khối lặp: "Di chuyển 60 bước" và "Đợi 0.5 giây", rồi bấm Chạy.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task2Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_11_TASK2_STAGE);

      const hasRepeatWithMove = summary.repeatBlocks.some(
        (r) => r.times >= 2 && r.childTypes.includes('move_steps')
      );
      const isCompact = summary.totalBlocksCount <= 4;
      const reachedFlag = summary.visitedLandmarksOrder.includes('co-dich');
      const totalMovedOk =
        summary.totalDistanceMoved >= 220 && summary.totalDistanceMoved <= 260;

      const steps: ValidationStepResult[] = [
        {
          label: 'Thay chuỗi lặp tay bằng khối Lặp lại chứa lệnh Di chuyển',
          done: hasRepeatWithMove,
          skillKey: 'l11-use-repeat-block',
          skillLabel: 'Sử dụng khối Lặp lại',
          errorFeedback:
            'Chương trình chưa dùng khối "Lặp lại" bọc lệnh "Di chuyển".',
          hintStep: 'Thêm khối Lặp lại 4 lần và đặt lệnh Di chuyển 60 bước vào bên trong.',
        },
        {
          label: 'Rút gọn số khối lệnh từ 8 khối xuống còn tối đa 4 khối',
          done: isCompact && summary.hasRepeatBlock,
          skillKey: 'l11-optimize-program',
          skillLabel: 'Rút gọn chương trình bằng lệnh lặp',
          errorFeedback: `Chương trình hiện có ${summary.totalBlocksCount} khối — em hãy xóa bớt các khối lặp tay để còn tối đa 4 khối nhé!`,
          hintStep: 'Bấm "Xóa hết khối" rồi chỉ ghép 1 khối Lặp lại 4 lần chứa 1–2 lệnh bên trong.',
        },
        {
          label: 'Robot vẫn đi đủ quãng đường và chạm đúng Cờ đích',
          done: reachedFlag && totalMovedOk,
          skillKey: 'l11-set-repeat-count',
          skillLabel: 'Xác định đúng số lần lặp',
          errorFeedback: `Robot mới đi được ${summary.totalDistanceMoved} bước và chưa dừng đúng Cờ đích (cần 4 × 60 = 240 bước).`,
          hintStep: 'Chọn Lặp lại 4 lần với Di chuyển 60 bước (4 × 60 = 240 bước tới Cờ đích).',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? `Xuất sắc! Em đã rút gọn chương trình từ 8 khối xuống chỉ còn ${summary.totalBlocksCount} khối mà Robot vẫn tới đúng Cờ đích!`
          : 'Em hãy rút gọn bằng khối Lặp lại và chạy thử xem Robot có tới đúng Cờ đích không nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Chú Ong hái 3 bông hoa rồi báo cáo',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Kết hợp cấu trúc tuần tự và cấu trúc lặp! Em hãy lập trình để Chú Ong: (1) Nói "Bắt đầu hái hoa!" 1 lần trước khi bay, (2) Dùng vòng lặp 3 lần bay mỗi lần 80 bước qua cả 3 bông hoa và phát âm thanh "Chuông vui", (3) Sau vòng lặp nói "Đủ 3 bông hoa rồi!".',
    objectives: [
      'Trước vòng lặp (tuần tự): ghép khối Nói "Bắt đầu hái hoa!".',
      'Trong vòng lặp: ghép khối Lặp lại 3 lần chứa "Di chuyển 80 bước" và "Phát âm thanh Chuông vui" (hoặc "Đổi biểu cảm").',
      'Sau vòng lặp (tuần tự): bấm "Ra ngoài" rồi ghép khối Nói "Đủ 3 bông hoa rồi!" ở cuối cùng.',
    ],
    guideText:
      'Chú ý: Lệnh chỉ làm 1 lần (chào đầu và báo cáo cuối) phải đặt BÊN NGOÀI khối Lặp lại. Khi thêm xong lệnh trong vòng lặp, nhớ bấm nút "Ra ngoài" trước khi thêm khối Nói cuối cùng!',
    stageConfig: LESSON_11_TASK3_STAGE,
    allowedBlockTypes: [
      'say',
      'repeat',
      'move_steps',
      'play_sound',
      'change_costume',
      'wait',
    ],
    sayPresets: ['Bắt đầu hái hoa!', 'Đủ 3 bông hoa rồi!', 'Hoàn thành!'],
    hintLevels: {
      level1Direction:
        'Chương trình gồm 3 phần nối tiếp nhau: [Nói mở đầu] → [Lặp lại 3 lần: Bay 80 bước + Chuông vui] → [Nói kết thúc].',
      level2Focused:
        'Đừng đặt khối Nói vào bên trong vòng lặp, nếu không Chú Ong sẽ nói tới 3 lần! Sau khi thêm xong lệnh trong vòng lặp, bấm nút "Ra ngoài" để ghép khối Nói cuối.',
      level3Steps: [
        'Ghép khối Nói "Bắt đầu hái hoa!" ở vị trí đầu tiên.',
        'Thêm khối "Lặp lại 3 lần", chèn "Di chuyển 80 bước" và "Phát âm thanh Chuông vui" vào trong.',
        'Bấm nút "Ra ngoài" (trên hộp cam) rồi ghép khối Nói "Đủ 3 bông hoa rồi!" ở dưới cùng.',
      ],
    },
    validate: (workspace) => {
      const blocks = workspace.task3Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_11_TASK3_STAGE);

      const repeatIdx = blocks.findIndex((b) => b.type === 'repeat');
      const hasGreetingBefore =
        repeatIdx > 0 && blocks.slice(0, repeatIdx).some((b) => b.type === 'say');
      const hasClosingAfter =
        repeatIdx >= 0 &&
        blocks.slice(repeatIdx + 1).some((b) => b.type === 'say');

      const repeat3 = summary.repeatBlocks.find(
        (r) =>
          r.times === 3 &&
          r.childTypes.includes('move_steps') &&
          (r.childTypes.includes('play_sound') ||
            r.childTypes.includes('change_costume'))
      );

      const visitedAll3Flowers =
        summary.visitedLandmarksOrder.includes('hoa-1') &&
        summary.visitedLandmarksOrder.includes('hoa-2') &&
        summary.visitedLandmarksOrder.includes('hoa-3');

      const steps: ValidationStepResult[] = [
        {
          label: 'Có lời chào trước vòng lặp và lời báo cáo sau vòng lặp (ngoài vòng lặp)',
          done: hasGreetingBefore && hasClosingAfter,
          skillKey: 'l11-combine-seq-repeat',
          skillLabel: 'Kết hợp tuần tự và lặp',
          errorFeedback: !hasGreetingBefore
            ? 'Thiếu khối Nói mở đầu đặt TRƯỚC khối Lặp lại.'
            : 'Thiếu khối Nói báo cáo đặt SAU (bên ngoài) khối Lặp lại. Hãy bấm "Ra ngoài" rồi thêm khối Nói.',
          hintStep: 'Đặt 1 khối Nói trước khối Lặp lại và 1 khối Nói sau khối Lặp lại.',
        },
        {
          label: 'Dùng Lặp lại 3 lần với Di chuyển 80 bước và Phát âm thanh / Đổi biểu cảm',
          done: Boolean(repeat3),
          skillKey: 'l11-use-repeat-block',
          skillLabel: 'Sử dụng khối Lặp lại',
          errorFeedback:
            'Cần khối "Lặp lại 3 lần" chứa "Di chuyển 80 bước" và "Phát âm thanh" (hoặc "Đổi biểu cảm").',
          hintStep: 'Chọn Lặp lại 3 lần, bên trong gồm Di chuyển 80 bước và Phát âm thanh Chuông vui.',
        },
        {
          label: 'Chú Ong bay qua đủ cả 3 bông hoa (Hoa 1 → Hoa 2 → Hoa 3)',
          done: visitedAll3Flowers,
          skillKey: 'l11-set-repeat-count',
          skillLabel: 'Xác định đúng số lần lặp',
          errorFeedback: `Chú Ong mới ghé được ${summary.visitedLandmarksOrder.length}/3 bông hoa. Kiểm tra khoảng cách mỗi lần bay là 80 bước và lặp 3 lần.`,
          hintStep: 'Đặt Di chuyển 80 bước trong Lặp lại 3 lần rồi bấm Chạy kiểm tra.',
        },
      ];

      return {
        passed: steps.every((s) => s.done),
        steps,
        summaryMessage: steps.every((s) => s.done)
          ? 'Tuyệt vời! Em đã kết hợp chuẩn xác cấu trúc tuần tự và cấu trúc lặp giúp Chú Ong hái đủ 3 bông hoa!'
          : 'Em xem lại các bước chưa đạt — chú ý phân biệt lệnh nào đặt TRONG vòng lặp và lệnh nào đặt NGOÀI vòng lặp nhé.',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ BÀI 11 =====
export interface Lesson11SelfCheckSkill {
  id: string;
  skillKey: Lesson11SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_11_SELF_CHECK_SKILLS: Lesson11SelfCheckSkill[] = [
  {
    id: 'sc11-1',
    skillKey: 'l11-recognize-repetition',
    statement:
      'Em nhận biết được những công việc, hành động có tính lặp lại trong thực tế và lập trình.',
    reviewTab: 'discover',
    reviewLabel: 'Ôn lại Bước 1: Khám phá',
  },
  {
    id: 'sc11-2',
    skillKey: 'l11-use-repeat-block',
    statement:
      'Em biết sử dụng khối lệnh "Lặp lại [n] lần" trong nhóm Điều khiển.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'sc11-3',
    skillKey: 'l11-set-repeat-count',
    statement:
      'Em tính và chọn đúng số lần lặp để nhân vật hoàn thành mục tiêu.',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'sc11-4',
    skillKey: 'l11-optimize-program',
    statement:
      'Em rút gọn được chương trình có nhiều lệnh giống nhau thành chương trình dùng lệnh lặp.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'sc11-5',
    skillKey: 'l11-combine-seq-repeat',
    statement:
      'Em phân biệt được lệnh nào đặt trong vòng lặp và lệnh nào đặt ngoài vòng lặp.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson11QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson11SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_11_FINAL_QUIZ: Lesson11QuizQuestion[] = [
  {
    id: 'q11-1',
    prompt: 'Cấu trúc lặp với số lần biết trước được dùng khi nào?',
    options: [
      'Khi muốn một nhóm lệnh giống nhau thực hiện lặp đi lặp lại đúng n lần',
      'Khi chương trình chỉ có duy nhất 1 lệnh',
      'Khi muốn xóa toàn bộ chương trình',
      'Khi các hành động hoàn toàn khác nhau',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc lặp dùng khi một lệnh hoặc dãy lệnh giống nhau cần thực hiện nhiều lần.',
    relatedSkillKey: 'l11-recognize-repetition',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Khi nào dùng lệnh lặp',
  },
  {
    id: 'q11-2',
    prompt:
      'Lợi ích lớn nhất của việc dùng khối "Lặp lại" thay vì ghép tay nhiều lệnh giống nhau là gì?',
    options: [
      'Làm chương trình dài hơn và khó đọc hơn',
      'Chương trình ngắn gọn, dễ kiểm tra và dễ thay đổi số lần thực hiện',
      'Nhân vật không cần di chuyển nữa',
      'Không cần bấm Cờ xanh vẫn tự chạy',
    ],
    correctIndex: 1,
    explanation:
      'Vòng lặp giúp giảm số khối lệnh, tránh nhầm lẫn và chỉnh sửa rất nhanh.',
    relatedSkillKey: 'l11-optimize-program',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: So sánh ghép tay & vòng lặp',
  },
  {
    id: 'q11-3',
    prompt:
      'Nếu bên trong khối "Lặp lại 5 lần" có lệnh "Di chuyển 40 bước", nhân vật sẽ đi tổng cộng bao nhiêu bước?',
    options: ['45 bước', '160 bước', '200 bước', '240 bước'],
    correctIndex: 2,
    explanation: '5 × 40 = 200 bước.',
    relatedSkillKey: 'l11-set-repeat-count',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Tính số bước trong vòng lặp',
  },
  {
    id: 'q11-4',
    prompt:
      'Em muốn nhân vật chỉ nói "Bắt đầu!" MỘT lần rồi mới nhảy 4 lần. Em đặt khối "Nói Bắt đầu!" ở đâu?',
    options: [
      'Đặt bên trong khối Lặp lại 4 lần',
      'Đặt phía TRÊN (bên ngoài) khối Lặp lại 4 lần',
      'Đặt phía DƯỚI khối Lặp lại 4 lần',
      'Không cần khối Lặp lại',
    ],
    correctIndex: 1,
    explanation:
      'Lệnh chỉ chạy 1 lần lúc bắt đầu phải đặt phía trên, bên ngoài vòng lặp.',
    relatedSkillKey: 'l11-combine-seq-repeat',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
  {
    id: 'q11-5',
    prompt:
      'Nếu đặt khối "Lặp lại 4 lần" nhưng quên không bỏ khối lệnh nào vào bên trong thì điều gì xảy ra?',
    options: [
      'Nhân vật tự vẽ hình vuông',
      'Không có hành động nào được thực hiện trong vòng lặp đó',
      'Nhân vật tự nhảy 4 lần',
      'Máy tính tự thêm lệnh Di chuyển',
    ],
    correctIndex: 1,
    explanation:
      'Khối Lặp lại rỗng sẽ không thực hiện hành động nào; cần đặt lệnh cần lặp vào bên trong thân khối.',
    relatedSkillKey: 'l11-use-repeat-block',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1',
  },
];
