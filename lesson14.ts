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
  simulateScratchProgram,
} from '../utils/scratchEngine';

export const LESSON_14_CRITERIA_VERSION = 'bai-14-v1';

export type Lesson14SkillKey =
  | 'l14-understand-var'
  | 'l14-create-init-var'
  | 'l14-change-var'
  | 'l14-count-with-loop'
  | 'l14-score-game';

export interface Lesson14SkillDef {
  key: Lesson14SkillKey;
  label: string;
  description: string;
}

export const LESSON_14_SKILLS: Lesson14SkillDef[] = [
  {
    key: 'l14-understand-var',
    label: 'Hiểu khái niệm biến trong chương trình',
    description:
      'Biết biến giống như một chiếc hộp có tên dùng để lưu trữ giá trị có thể thay đổi khi chương trình chạy.',
  },
  {
    key: 'l14-create-init-var',
    label: 'Tạo biến và đặt giá trị ban đầu',
    description:
      'Tạo được biến đặt tên rõ nghĩa và dùng lệnh "Đặt biến thành ..." để gán giá trị ban đầu.',
  },
  {
    key: 'l14-change-var',
    label: 'Thay đổi giá trị biến theo sự kiện',
    description:
      'Sử dụng lệnh "Thay đổi biến một lượng ..." để tăng hoặc giảm giá trị biến chính xác.',
  },
  {
    key: 'l14-count-with-loop',
    label: 'Kết hợp biến với vòng lặp để đếm hành động',
    description:
      'Đặt biến đếm về 0 trước vòng lặp và tăng thêm 1 sau mỗi lượt lặp để đếm chính xác.',
  },
  {
    key: 'l14-score-game',
    label: 'Xây dựng chương trình trò chơi tính điểm đơn giản',
    description:
      'Vận dụng biến Điểm kết hợp di chuyển, âm thanh và hiển thị tổng điểm khi kết thúc.',
  },
];

export interface Lesson14WorkspaceState {
  task1Blocks: ScratchBlock[];
  task1Vars: string[];
  task2Blocks: ScratchBlock[];
  task2Vars: string[];
  task3Blocks: ScratchBlock[];
  task3Vars: string[];
  executedTasks: Record<string, boolean>;
}

export const LESSON_14_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'robot',
  startX: 210,
  startY: 190,
  startAngle: 0,
};

export const LESSON_14_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'park',
  character: 'cat',
  startX: 160,
  startY: 195,
  startAngle: 0,
};

export const LESSON_14_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'garden',
  character: 'bee',
  startX: 70,
  startY: 185,
  startAngle: 0,
  landmarks: [
    { id: 'hoa-1', label: 'Hoa 1 (+10đ)', x: 150, y: 185, icon: 'flower' },
    { id: 'hoa-2', label: 'Hoa 2 (+10đ)', x: 230, y: 185, icon: 'flower' },
    { id: 'hoa-3', label: 'Hoa 3 (+10đ)', x: 310, y: 185, icon: 'flower' },
  ],
  guidePath: [
    { x: 70, y: 185 },
    { x: 310, y: 185 },
  ],
};

export function createInitialLesson14Task1Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson14Task2Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson14Task3Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson14WorkspaceState(): Lesson14WorkspaceState {
  return {
    task1Blocks: createInitialLesson14Task1Blocks(),
    task1Vars: [],
    task2Blocks: createInitialLesson14Task2Blocks(),
    task2Vars: ['Số bước'],
    task3Blocks: createInitialLesson14Task3Blocks(),
    task3Vars: ['Điểm'],
    executedTasks: {},
  };
}

export function createInitialLesson14TaskProgressMap(): Record<string, TaskProgress> {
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

// ===== DỮ LIỆU LUYỆN TẬP BÀI 14 =====
export interface Lesson14TraceItem {
  id: string;
  stepsText: string[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_14_TRACE_GAME: Lesson14TraceItem[] = [
  {
    id: 'l14-tr-1',
    stepsText: [
      '1. Đặt [Điểm] thành 0',
      '2. Thay đổi [Điểm] một lượng 5',
      '3. Thay đổi [Điểm] một lượng 5',
    ],
    question: 'Sau khi chạy xong 3 lệnh trên, giá trị của biến [Điểm] là bao nhiêu?',
    options: ['5', '10', '0', '15'],
    correctIndex: 1,
    explanation: 'Ban đầu Điểm = 0, cộng thêm 5 thành 5, cộng thêm 5 lần nữa thành 10.',
  },
  {
    id: 'l14-tr-2',
    stepsText: [
      '1. Đặt [Số sao] thành 10',
      '2. Thay đổi [Số sao] một lượng -3',
      '3. Thay đổi [Số sao] một lượng 2',
    ],
    question: 'Giá trị cuối cùng của biến [Số sao] là bao nhiêu?',
    options: ['15', '7', '9', '5'],
    correctIndex: 2,
    explanation: '10 - 3 = 7, sau đó 7 + 2 = 9.',
  },
  {
    id: 'l14-tr-3',
    stepsText: [
      '1. Đặt [Số bước] thành 0',
      '2. Lặp lại 4 lần { Thay đổi [Số bước] một lượng 2 }',
    ],
    question: 'Sau vòng lặp, biến [Số bước] lưu giá trị nào?',
    options: ['4', '6', '8', '2'],
    correctIndex: 2,
    explanation: 'Mỗi vòng lặp cộng thêm 2; lặp 4 lần nên 0 + 2 + 2 + 2 + 2 = 8.',
  },
  {
    id: 'l14-tr-4',
    stepsText: [
      '1. Đặt [Điểm] thành 20',
      '2. Đặt [Điểm] thành 5',
    ],
    question: 'Lệnh thứ 2 là "Đặt thành 5" (không phải Thay đổi). Vậy [Điểm] cuối cùng bằng bao nhiêu?',
    options: ['25', '5', '15', '20'],
    correctIndex: 1,
    explanation: 'Khối "Đặt [biến] thành 5" thay thế hoàn toàn giá trị cũ bằng số 5 mới!',
  },
];

export interface Lesson14BlockMatchItem {
  id: string;
  need: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_14_BLOCK_MATCH_GAME: Lesson14BlockMatchItem[] = [
  {
    id: 'l14-bm-1',
    need: 'Muốn đặt lại số điểm về 0 mỗi khi bắt đầu chơi ván mới',
    options: [
      'Đặt [Điểm] thành 0',
      'Thay đổi [Điểm] một lượng 0',
      'Nói giá trị biến [Điểm]',
    ],
    correctIndex: 0,
    explanation: 'Trước khi bắt đầu trò chơi, ta luôn dùng "Đặt [Điểm] thành 0" để xóa điểm của ván cũ.',
  },
  {
    id: 'l14-bm-2',
    need: 'Mỗi lần Chú Ong hái thêm một bông hoa, điểm số tăng thêm 10 điểm',
    options: [
      'Đặt [Điểm] thành 10',
      'Thay đổi [Điểm] một lượng 10',
      'Đợi 10 giây',
    ],
    correctIndex: 1,
    explanation: '"Thay đổi [Điểm] một lượng 10" cộng dồn thêm 10 vào số điểm hiện có; còn "Đặt thành 10" sẽ giữ mãi ở 10.',
  },
  {
    id: 'l14-bm-3',
    need: 'Cho nhân vật nói to tổng điểm hiện đang lưu trong biến ra sân khấu',
    options: [
      'Nói giá trị biến [Điểm]',
      'Đổi trang phục',
      'Đặt [Điểm] thành 10',
    ],
    correctIndex: 0,
    explanation: 'Khối "Nói giá trị biến [Điểm]" đọc giá trị hiện tại trong chiếc hộp biến và hiển thị lên bong bóng lời nói.',
  },
];

// ===== 3 NHIỆM VỤ THỰC HÀNH BÀI 14 =====
export interface Lesson14TaskDef {
  id: 'task-1' | 'task-2' | 'task-3';
  order: number;
  title: string;
  difficulty: 'basic' | 'medium' | 'advanced';
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  stageConfig: ScratchStageConfig;
  allowedBlockTypes: ScratchBlockType[];
  suggestedVariableNames: string[];
  hintLevels: {
    level1Direction: string;
    level2Focused: string;
    level3Steps: string[];
  };
  validate: (workspace: Lesson14WorkspaceState) => ValidationResult;
}

export const LESSON_14_TASKS: Lesson14TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Tạo biến và gán giá trị ban đầu',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Robot Bít Bốp muốn lưu số điểm thưởng ban đầu của em vào một chiếc hộp biến. Hãy tạo một biến mới (gợi ý tên: "Điểm"), đặt giá trị ban đầu cho biến thành 10, rồi cho Robot nói giá trị biến đó ra sân khấu!',
    objectives: [
      'Bước 1: Tạo ít nhất 1 biến mới ở thanh "Quản lý biến số" phía trên (bấm "+ Điểm" hoặc tự nhập tên).',
      'Bước 2: Ghép khối "Đặt [biến] thành 10" để lưu giá trị ban đầu bằng 10.',
      'Bước 3: Ghép khối "Nói giá trị biến [biến]" rồi bấm Chạy để thấy hộp biến màu cam hiện 10 trên sân khấu!',
    ],
    guideText:
      'Tạo biến trước ở thanh màu cam phía trên, sau đó ghép "Đặt [biến] thành 10" và "Nói giá trị biến [biến]".',
    stageConfig: LESSON_14_TASK1_STAGE,
    allowedBlockTypes: ['set_var', 'say_var', 'say', 'play_sound', 'wait'],
    suggestedVariableNames: ['Điểm', 'Số táo', 'Số sao'],
    hintLevels: {
      level1Direction:
        'Em hãy bấm vào nút gợi ý "+ Điểm" (hoặc gõ tên biến và bấm "Tạo biến") ở thanh màu cam phía trên khu vực khối lệnh nhé!',
      level2Focused:
        'Sau khi tạo biến "Điểm", em thêm 2 khối lệnh: 1) Đặt [Điểm] thành 10; 2) Nói giá trị biến [Điểm].',
      level3Steps: [
        'Bấm nút "+ Điểm" ở thanh "Quản lý biến số" màu cam.',
        'Thêm khối "Đặt [Điểm] thành ..." và nhập số 10.',
        'Thêm khối "Nói giá trị biến [Điểm]" ở bên dưới rồi bấm Chạy chương trình.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task1Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_14_TASK1_STAGE);

      const createdVar = workspace.task1Vars.length > 0;
      const setVarAction = summary.actionSequence.find(
        (a) => a.type === 'set_var' && a.varName
      );
      const targetVarName = setVarAction?.varName || workspace.task1Vars[0] || 'Điểm';
      const setTo10 =
        Boolean(setVarAction) && summary.finalVariables[targetVarName] === 10;

      const spokeVar =
        summary.actionSequence.some(
          (a) => a.type === 'say_var' && a.varName === targetVarName
        ) && summary.speechHistory.some((msg) => msg.includes('10'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Đã tạo ít nhất 1 biến mới trong chương trình',
          done: createdVar,
          skillKey: 'l14-create-init-var',
          skillLabel: 'Tạo biến và đặt giá trị ban đầu',
          errorFeedback:
            'Hãy nhập tên biến (hoặc bấm nút "+ Điểm") ở thanh "Quản lý biến số" phía trên nhé!',
          hintStep: 'Bấm nút "+ Điểm" ở thanh quản lý biến màu cam.',
        },
        {
          label: 'Dùng khối "Đặt [biến] thành 10" để gán giá trị ban đầu bằng 10',
          done: setTo10,
          skillKey: 'l14-create-init-var',
          skillLabel: 'Tạo biến và đặt giá trị ban đầu',
          errorFeedback:
            'Hãy thêm khối "Đặt [biến] thành ..." và đổi giá trị thành số 10.',
          hintStep: 'Thêm khối "Đặt [Điểm] thành 10".',
        },
        {
          label: 'Dùng khối "Nói giá trị biến" để hiển thị giá trị 10 trên sân khấu',
          done: spokeVar,
          skillKey: 'l14-understand-var',
          skillLabel: 'Hiểu khái niệm biến',
          errorFeedback:
            'Hãy thêm khối "Nói giá trị biến" ngay bên dưới lệnh Đặt biến và chọn đúng tên biến vừa đặt.',
          hintStep: 'Thêm khối "Nói giá trị biến [Điểm]" rồi bấm Chạy.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? `Tuyệt vời! Em đã tạo biến "${targetVarName}", gán giá trị 10 và hiển thị trực tiếp lên sân khấu!`
          : 'Em hãy xem các bước chưa đạt ở bên dưới để hoàn thiện nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Đếm 4 lần nhảy bằng biến và vòng lặp',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Mèo Scratch tập thể dục nhảy 4 lần. Hãy dùng biến "Số bước" để đếm số lần Mèo đã nhảy: đầu tiên đặt "Số bước" thành 0, sau đó lặp lại 4 lần việc Mèo nhảy lên cao và tăng "Số bước" thêm 1, cuối cùng nói tổng số lần đã nhảy!',
    objectives: [
      'Bước 1: Đặt "Số bước" thành 0 ở đầu chương trình (bên ngoài vòng lặp).',
      'Bước 2: Dùng khối "Lặp lại 4 lần", bên trong chứa "Nhảy lên cao" (hoặc Di chuyển) và "Thay đổi [Số bước] một lượng 1".',
      'Bước 3: Sau vòng lặp, thêm "Nói giá trị biến [Số bước]" để báo kết quả bằng 4.',
    ],
    guideText:
      'Khởi tạo "Đặt [Số bước] thành 0" TRƯỚC vòng lặp, rồi đặt "Thay đổi [Số bước] lượng 1" BÊN TRONG khối Lặp lại 4 lần.',
    stageConfig: LESSON_14_TASK2_STAGE,
    allowedBlockTypes: [
      'set_var',
      'change_var',
      'say_var',
      'repeat',
      'jump',
      'move_steps',
      'wait',
    ],
    suggestedVariableNames: ['Số bước', 'Số lần'],
    hintLevels: {
      level1Direction:
        'Nhớ đặt biến "Số bước" về 0 TRƯỚC khối Lặp lại, rồi mới tăng biến thêm 1 ở BÊN TRONG khối Lặp lại 4 lần nhé!',
      level2Focused:
        'Cấu trúc gợi ý: 1) Đặt [Số bước] thành 0 → 2) Lặp lại 4 lần { Nhảy lên cao, Thay đổi [Số bước] lượng 1 } → 3) Nói giá trị biến [Số bước].',
      level3Steps: [
        'Thêm khối "Đặt [Số bước] thành 0" lên đầu tiên.',
        'Thêm khối "Lặp lại 4 lần", bấm "+ Vào vòng lặp" để chèn "Nhảy lên cao" và "Thay đổi [Số bước] lượng 1".',
        'Bấm "Ra ngoài" rồi thêm "Nói giá trị biến [Số bước]" ở dưới cùng.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task2Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_14_TASK2_STAGE);

      const firstSetZero = summary.actionSequence.find(
        (a) => a.type === 'set_var' && !a.insideRepeat && a.varValue === 0
      );
      const countVar = firstSetZero?.varName || workspace.task2Vars[0] || 'Số bước';

      const repeatWithChangeAndAction = summary.repeatBlocks.some(
        (rb) =>
          rb.times === 4 &&
          rb.childTypes.includes('change_var') &&
          (rb.childTypes.includes('jump') || rb.childTypes.includes('move_steps'))
      );

      const finalValIs4 = summary.finalVariables[countVar] === 4;

      const spokeFinal4 =
        summary.actionSequence.some(
          (a) => a.type === 'say_var' && a.varName === countVar && !a.insideRepeat
        ) && summary.speechHistory.some((msg) => msg.includes('4'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Đặt biến đếm thành 0 ở đầu chương trình (bên ngoài vòng lặp)',
          done: Boolean(firstSetZero),
          skillKey: 'l14-create-init-var',
          skillLabel: 'Tạo biến và đặt giá trị ban đầu',
          errorFeedback:
            'Hãy đặt khối "Đặt [Số bước] thành 0" lên vị trí đầu tiên trước khối Lặp lại.',
          hintStep: 'Thêm "Đặt [Số bước] thành 0" lên trên khối Lặp lại.',
        },
        {
          label: 'Dùng "Lặp lại 4 lần" chứa cả Nhảy/Di chuyển và "Thay đổi biến lượng 1"',
          done: repeatWithChangeAndAction,
          skillKey: 'l14-count-with-loop',
          skillLabel: 'Đếm hành động trong vòng lặp',
          errorFeedback:
            'Trong khối "Lặp lại 4 lần", hãy ghép cả khối Nhảy lên cao (hoặc Di chuyển) và khối "Thay đổi [Số bước] lượng 1".',
          hintStep: 'Chèn "Nhảy lên cao" và "Thay đổi [Số bước] lượng 1" vào bên trong "Lặp lại 4 lần".',
        },
        {
          label: 'Giá trị cuối cùng của biến đếm bằng đúng 4',
          done: finalValIs4,
          skillKey: 'l14-change-var',
          skillLabel: 'Thay đổi giá trị biến',
          errorFeedback: `Hiện tại biến "${countVar}" có giá trị là ${summary.finalVariables[countVar] ?? 'chưa đặt'}. Cần đặt về 0 và cộng 1 trong 4 lần lặp để bằng 4.`,
          hintStep: 'Kiểm tra số lượng tăng là 1 và số lần lặp là 4 để kết quả bằng 4.',
        },
        {
          label: 'Sau vòng lặp, nói giá trị biến (hiển thị số 4)',
          done: spokeFinal4,
          skillKey: 'l14-count-with-loop',
          skillLabel: 'Đếm hành động trong vòng lặp',
          errorFeedback:
            'Hãy thêm khối "Nói giá trị biến [Số bước]" ở dưới cùng (bên ngoài vòng lặp).',
          hintStep: 'Bấm "Ra ngoài" và thêm "Nói giá trị biến [Số bước]".',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Quá chuẩn! Mèo Scratch vừa nhảy đủ 4 lần, vừa tự đếm chính xác nhờ biến trong vòng lặp!'
          : 'Em hãy kiểm tra lại các bước chưa đạt để hoàn thành bộ đếm nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Trò chơi Chú Ong hái hoa tính điểm',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Trên sân khấu có 3 bông hoa thẳng hàng, mỗi bông cách nhau 80 bước và mang lại +10 điểm. Hãy lập trình trò chơi hái hoa: đặt biến "Điểm" thành 0, dùng vòng lặp 3 lần để Chú Ong bay qua từng bông hoa (Di chuyển 80 bước), phát âm thanh vui và cộng thêm 10 vào biến "Điểm". Cuối cùng hiển thị tổng điểm 30!',
    objectives: [
      'Bước 1: Đặt biến "Điểm" thành 0 khi bắt đầu trò chơi.',
      'Bước 2: Dùng "Lặp lại 3 lần" chứa: Di chuyển 80 bước + Phát âm thanh (hoặc Nhảy) + "Thay đổi [Điểm] một lượng 10".',
      'Bước 3: Sau vòng lặp, dùng "Nói giá trị biến [Điểm]" để thông báo tổng 30 điểm!',
    ],
    guideText:
      'Mỗi bông hoa cách nhau đúng 80 bước. Lặp lại 3 lần × 10 điểm/bông = 30 điểm!',
    stageConfig: LESSON_14_TASK3_STAGE,
    allowedBlockTypes: [
      'set_var',
      'change_var',
      'say_var',
      'repeat',
      'move_steps',
      'play_sound',
      'jump',
      'wait',
    ],
    suggestedVariableNames: ['Điểm', 'Số hoa'],
    hintLevels: {
      level1Direction:
        'Mỗi bông hoa cách nhau đúng 80 bước. Em hãy dùng vòng lặp 3 lần để hái cả 3 bông và cộng 10 điểm mỗi lần nhé!',
      level2Focused:
        'Khung chương trình: 1) Đặt [Điểm] thành 0 → 2) Lặp lại 3 lần { Di chuyển 80 bước, Phát âm thanh Chuông vui, Thay đổi [Điểm] lượng 10 } → 3) Nói giá trị biến [Điểm].',
      level3Steps: [
        'Thêm khối "Đặt [Điểm] thành 0" ở trên cùng.',
        'Thêm khối "Lặp lại 3 lần", bấm "+ Vào vòng lặp" để ghép: Di chuyển 80 bước, Phát âm thanh Chuông vui, Thay đổi [Điểm] lượng 10.',
        'Bấm "Ra ngoài" và thêm khối "Nói giá trị biến [Điểm]" ở cuối cùng.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task3Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_14_TASK3_STAGE);

      const initScore = summary.actionSequence.find(
        (a) => a.type === 'set_var' && !a.insideRepeat && a.varValue === 0
      );
      const scoreVar = initScore?.varName || workspace.task3Vars[0] || 'Điểm';

      const visitedAllFlowers =
        summary.visitedLandmarksOrder.includes('hoa-1') &&
        summary.visitedLandmarksOrder.includes('hoa-2') &&
        summary.visitedLandmarksOrder.includes('hoa-3');

      const hasScoreLoop = summary.repeatBlocks.some(
        (rb) =>
          rb.times === 3 &&
          rb.childTypes.includes('move_steps') &&
          rb.childTypes.includes('change_var') &&
          (rb.childTypes.includes('play_sound') || rb.childTypes.includes('jump'))
      );

      const finalScore30 = summary.finalVariables[scoreVar] === 30;
      const spokeScore30 =
        summary.actionSequence.some(
          (a) => a.type === 'say_var' && a.varName === scoreVar && !a.insideRepeat
        ) && summary.speechHistory.some((msg) => msg.includes('30'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Khởi tạo biến Điểm bằng 0 ở đầu trò chơi',
          done: Boolean(initScore),
          skillKey: 'l14-create-init-var',
          skillLabel: 'Tạo biến và đặt giá trị ban đầu',
          errorFeedback:
            'Hãy đặt khối "Đặt [Điểm] thành 0" ở trên cùng để bắt đầu ván mới từ 0 điểm.',
          hintStep: 'Thêm "Đặt [Điểm] thành 0" ở vị trí đầu tiên.',
        },
        {
          label: 'Dùng "Lặp lại 3 lần" gồm Di chuyển 80 bước, Âm thanh/Nhảy và cộng điểm đi qua đủ 3 bông hoa',
          done: hasScoreLoop && visitedAllFlowers,
          skillKey: 'l14-score-game',
          skillLabel: 'Trò chơi tính điểm đơn giản',
          errorFeedback:
            'Trong "Lặp lại 3 lần", hãy ghép: Di chuyển 80 bước + Phát âm thanh (hoặc Nhảy) + Thay đổi [Điểm] lượng 10 để Ong đi qua đủ 3 bông hoa.',
          hintStep: 'Trong "Lặp lại 3 lần", chèn Di chuyển 80 bước, Phát âm thanh và Thay đổi [Điểm] lượng 10.',
        },
        {
          label: 'Tổng điểm cuối cùng trong hộp biến đạt đúng 30',
          done: finalScore30,
          skillKey: 'l14-change-var',
          skillLabel: 'Thay đổi giá trị biến',
          errorFeedback: `Hiện tại biến "${scoreVar}" đang bằng ${summary.finalVariables[scoreVar] ?? 'chưa có'}. Mỗi bông hoa cộng 10 điểm × 3 bông = 30 điểm nhé!`,
          hintStep: 'Kiểm tra khối "Thay đổi [Điểm] một lượng 10" nằm trong "Lặp lại 3 lần".',
        },
        {
          label: 'Hiển thị tổng điểm 30 bằng khối "Nói giá trị biến" sau vòng lặp',
          done: spokeScore30,
          skillKey: 'l14-score-game',
          skillLabel: 'Trò chơi tính điểm đơn giản',
          errorFeedback:
            'Thêm khối "Nói giá trị biến [Điểm]" ở cuối chương trình (bên ngoài vòng lặp).',
          hintStep: 'Bấm "Ra ngoài" và thêm "Nói giá trị biến [Điểm]" ở cuối.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Trò chơi Chú Ong hái hoa tính điểm chạy mượt mà, hái đủ 3 bông và đạt trọn vẹn 30 điểm!'
          : 'Em hãy kiểm tra lại hộp biến và các lệnh bên trong vòng lặp nhé!',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & TRẮC NGHIỆM BÀI 14 =====
export interface Lesson14SelfCheckSkill {
  id: string;
  skillKey: Lesson14SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_14_SELF_CHECK_SKILLS: Lesson14SelfCheckSkill[] = [
  {
    id: 'l14-sc-1',
    skillKey: 'l14-understand-var',
    statement: 'Em giải thích được biến là gì và vì sao cần dùng biến để lưu số điểm, số lượt trong chương trình.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l14-sc-2',
    skillKey: 'l14-create-init-var',
    statement: 'Em biết tạo biến mới, đặt tên dễ hiểu và đặt giá trị ban đầu bằng lệnh "Đặt ... thành ...".',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l14-sc-3',
    skillKey: 'l14-change-var',
    statement: 'Em phân biệt được lệnh "Đặt thành" (gán giá trị mới) và lệnh "Thay đổi một lượng" (cộng/trừ thêm).',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Bước 2: Luyện tập',
  },
  {
    id: 'l14-sc-4',
    skillKey: 'l14-count-with-loop',
    statement: 'Em biết kết hợp biến với khối Lặp lại để đếm chính xác số hành động của nhân vật.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l14-sc-5',
    skillKey: 'l14-score-game',
    statement: 'Em lập trình được trò chơi tính điểm đơn giản và hiển thị tổng điểm trên sân khấu.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson14QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson14SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_14_FINAL_QUIZ: Lesson14QuizQuestion[] = [
  {
    id: 'l14-q1',
    prompt: 'Trong lập trình Scratch, "biến" dùng để làm gì?',
    options: [
      'Để lưu trữ một giá trị (như điểm số, số lượt) có thể thay đổi trong lúc chương trình chạy',
      'Chỉ để vẽ màu cho phông nền',
      'Để xóa hết các khối lệnh đã ghép',
      'Chỉ dùng để phát nhạc',
    ],
    correctIndex: 0,
    explanation: 'Biến giống như một chiếc hộp có nhãn tên, giúp lưu và cập nhật dữ liệu trong suốt quá trình chạy chương trình.',
    relatedSkillKey: 'l14-understand-var',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l14-q2',
    prompt: 'Khi bắt đầu một ván chơi mới, vì sao ta thường đặt lệnh "Đặt [Điểm] thành 0" ở đầu chương trình?',
    options: [
      'Để nhân vật di chuyển nhanh hơn',
      'Để xóa điểm của lần chơi trước và bắt đầu tính lại từ 0',
      'Để ẩn nhân vật khỏi sân khấu',
      'Để lặp lại chương trình vô hạn',
    ],
    correctIndex: 1,
    explanation: 'Nếu không đặt lại về 0, điểm của ván mới sẽ bị cộng dồn tiếp từ điểm cũ của ván trước.',
    relatedSkillKey: 'l14-create-init-var',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 1',
  },
  {
    id: 'l14-q3',
    prompt: 'Biến [Điểm] đang có giá trị là 15. Sau khi thực hiện lệnh "Thay đổi [Điểm] một lượng 5", giá trị mới của [Điểm] là bao nhiêu?',
    options: ['5', '10', '20', '15'],
    correctIndex: 2,
    explanation: 'Lệnh "Thay đổi ... một lượng 5" cộng thêm 5 vào giá trị hiện tại: 15 + 5 = 20.',
    relatedSkillKey: 'l14-change-var',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'l14-q4',
    prompt: 'Cho đoạn lệnh: Đặt [Số bước] thành 0 → Lặp lại 5 lần { Thay đổi [Số bước] một lượng 1 }. Giá trị cuối cùng của [Số bước] là:',
    options: ['1', '4', '5', '0'],
    correctIndex: 2,
    explanation: 'Bắt đầu từ 0, mỗi vòng lặp tăng 1, sau 5 vòng lặp biến [Số bước] có giá trị là 5.',
    relatedSkillKey: 'l14-count-with-loop',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 2',
  },
  {
    id: 'l14-q5',
    prompt: 'Trong trò chơi hái 3 bông hoa (mỗi hoa +10 điểm), nếu đặt nhầm "Đặt [Điểm] thành 10" thay vì "Thay đổi [Điểm] một lượng 10" trong vòng lặp thì kết quả cuối cùng là bao nhiêu?',
    options: ['30 điểm', '10 điểm (vì mỗi lần đều gán lại thành 10, không cộng dồn)', '0 điểm', '40 điểm'],
    correctIndex: 1,
    explanation: 'Lệnh "Đặt thành 10" luôn thay giá trị bằng 10 nên dù hái bao nhiêu hoa tổng điểm vẫn chỉ là 10!',
    relatedSkillKey: 'l14-score-game',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 3',
  },
];
