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

export const LESSON_15_CRITERIA_VERSION = 'bai-15-v1';

export type Lesson15SkillKey =
  | 'l15-arithmetic-expr'
  | 'l15-compare-expr'
  | 'l15-eval-predict'
  | 'l15-expr-in-branch'
  | 'l15-combine-var-expr';

export interface Lesson15SkillDef {
  key: Lesson15SkillKey;
  label: string;
  description: string;
}

export const LESSON_15_SKILLS: Lesson15SkillDef[] = [
  {
    key: 'l15-arithmetic-expr',
    label: 'Sử dụng biểu thức số học (+, −, ×, ÷)',
    description:
      'Tạo và chạy được biểu thức số học với các số hoặc biến số để tính tổng, hiệu, tích, thương.',
  },
  {
    key: 'l15-compare-expr',
    label: 'Nhận biết và sử dụng biểu thức so sánh (>, ≥, <, ≤, =)',
    description:
      'Hiểu biểu thức so sánh luôn cho kết quả Đúng hoặc Sai dựa trên giá trị hai vế.',
  },
  {
    key: 'l15-eval-predict',
    label: 'Tính và dự đoán giá trị biểu thức',
    description:
      'Tính nhẩm chính xác kết quả biểu thức số học và xác định Đúng/Sai của biểu thức so sánh.',
  },
  {
    key: 'l15-expr-in-branch',
    label: 'Đưa biểu thức so sánh vào khối lệnh rẽ nhánh',
    description:
      'Dùng biểu thức so sánh làm điều kiện cho khối Nếu ... thì ... Nếu không để chương trình tự quyết định.',
  },
  {
    key: 'l15-combine-var-expr',
    label: 'Kết hợp biến, biểu thức và rẽ nhánh thành chương trình hoàn chỉnh',
    description:
      'Lập trình tính tổng điểm bằng biểu thức rồi so sánh với mốc điểm thưởng để công bố kết quả.',
  },
];

export interface Lesson15WorkspaceState {
  task1Blocks: ScratchBlock[];
  task1Vars: string[];
  task2Blocks: ScratchBlock[];
  task2Vars: string[];
  task3Blocks: ScratchBlock[];
  task3Vars: string[];
  executedTasks: Record<string, boolean>;
}

export const LESSON_15_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'robot',
  startX: 210,
  startY: 190,
  startAngle: 0,
};

export const LESSON_15_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'cat',
  startX: 210,
  startY: 190,
  startAngle: 0,
  initialVariables: { Điểm: 9 },
};

export const LESSON_15_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'park',
  character: 'bee',
  startX: 160,
  startY: 195,
  startAngle: 0,
  landmarks: [
    { id: 'cung-thuong', label: 'Đài vinh danh', x: 300, y: 195, icon: 'star' },
  ],
};

export function createInitialLesson15Task1Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson15Task2Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson15Task3Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson15WorkspaceState(): Lesson15WorkspaceState {
  return {
    task1Blocks: createInitialLesson15Task1Blocks(),
    task1Vars: ['A', 'B', 'Tổng'],
    task2Blocks: createInitialLesson15Task2Blocks(),
    task2Vars: ['Điểm'],
    task3Blocks: createInitialLesson15Task3Blocks(),
    task3Vars: ['Vòng 1', 'Vòng 2', 'Tổng'],
    executedTasks: {},
  };
}

export function createInitialLesson15TaskProgressMap(): Record<string, TaskProgress> {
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

// ===== DỮ LIỆU LUYỆN TẬP BÀI 15 =====
export interface Lesson15ExprGameItem {
  id: string;
  expressionText: string;
  contextText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_15_ARITHMETIC_GAME: Lesson15ExprGameItem[] = [
  {
    id: 'l15-ag-1',
    expressionText: '12 + 8',
    contextText: 'Biểu thức số học với hai số tự nhiên',
    options: ['18', '20', '22', '4'],
    correctIndex: 1,
    explanation: '12 + 8 = 20.',
  },
  {
    id: 'l15-ag-2',
    expressionText: 'Số hoa × 5',
    contextText: 'Biết biến [Số hoa] = 4',
    options: ['9', '20', '15', '25'],
    correctIndex: 1,
    explanation: 'Thay [Số hoa] = 4 vào biểu thức: 4 × 5 = 20.',
  },
  {
    id: 'l15-ag-3',
    expressionText: 'Tổng - 6',
    contextText: 'Biết biến [Tổng] = 15',
    options: ['21', '9', '10', '8'],
    correctIndex: 1,
    explanation: 'Thay [Tổng] = 15: 15 − 6 = 9.',
  },
  {
    id: 'l15-ag-4',
    expressionText: '24 ÷ 3',
    contextText: 'Chia đều 24 ngôi sao cho 3 nhóm',
    options: ['6', '7', '8', '9'],
    correctIndex: 2,
    explanation: '24 ÷ 3 = 8.',
  },
];

export interface Lesson15CompareGameItem {
  id: string;
  expressionText: string;
  contextText: string;
  isTrue: boolean;
  explanation: string;
}

export const LESSON_15_COMPARE_GAME: Lesson15CompareGameItem[] = [
  {
    id: 'l15-cg-1',
    expressionText: 'Điểm ≥ 8',
    contextText: 'Biết biến [Điểm] = 9',
    isTrue: true,
    explanation: 'Vì 9 lớn hơn hoặc bằng 8 nên biểu thức nhận giá trị ĐÚNG.',
  },
  {
    id: 'l15-cg-2',
    expressionText: 'Điểm ≥ 8',
    contextText: 'Biết biến [Điểm] = 8',
    isTrue: true,
    explanation: 'Dấu ≥ nghĩa là "lớn hơn hoặc bằng": 8 = 8 nên biểu thức vẫn ĐÚNG!',
  },
  {
    id: 'l15-cg-3',
    expressionText: 'Tổng > 10',
    contextText: 'Biết biến [Tổng] = 10',
    isTrue: false,
    explanation: 'Dấu > yêu cầu lớn hơn hẳn 10; vì 10 không lớn hơn 10 nên biểu thức SAI.',
  },
  {
    id: 'l15-cg-4',
    expressionText: 'Số lỗi = 0',
    contextText: 'Biết biến [Số lỗi] = 2',
    isTrue: false,
    explanation: 'Vì 2 khác 0 nên biểu thức so sánh bằng (=) nhận giá trị SAI.',
  },
];

function cloneWithLowRoundScores(blocks: ScratchBlock[]): ScratchBlock[] {
  return blocks.map((b) => {
    const next: ScratchBlock = { ...b };
    if (b.type === 'set_var' && b.varName) {
      const normalized = b.varName.trim().toLowerCase();
      if (normalized.includes('vòng 1') || normalized === 'a') {
        next.varValue = 2;
      } else if (normalized.includes('vòng 2') || normalized === 'b') {
        next.varValue = 3;
      } else if ((b.varValue ?? 0) >= 5) {
        next.varValue = 2;
      }
    }
    if (b.children) next.children = cloneWithLowRoundScores(b.children);
    if (b.elseChildren) next.elseChildren = cloneWithLowRoundScores(b.elseChildren);
    return next;
  });
}

// ===== 3 NHIỆM VỤ THỰC HÀNH BÀI 15 =====
export interface Lesson15TaskDef {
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
  sayPresets: string[];
  hintLevels: {
    level1Direction: string;
    level2Focused: string;
    level3Steps: string[];
  };
  validate: (workspace: Lesson15WorkspaceState) => ValidationResult;
}

export const LESSON_15_TASKS: Lesson15TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Máy tính mini tính tổng 12 + 8 bằng biểu thức số học',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Em hãy lập trình một máy tính mini giúp Robot Bít Bốp tính tổng 12 + 8 bằng khối biểu thức số học (nhóm Các phép toán), sau đó nói kết quả 20 ra sân khấu!',
    objectives: [
      'Bước 1: Sử dụng khối biểu thức số học "Đặt [Tổng] = ..." hoặc "Nói kết quả biểu thức ...".',
      'Bước 2: Thiết lập phép cộng cho kết quả đúng bằng 20 (vd: 12 + 8 hoặc A + B với A = 12, B = 8).',
      'Bước 3: Cho Robot nói kết quả 20 ra sân khấu rồi bấm Chạy kiểm tra!',
    ],
    guideText:
      'Chọn các khối màu xanh lá trong nhóm Các phép toán để máy tính tự động tính kết quả 12 + 8 = 20.',
    stageConfig: LESSON_15_TASK1_STAGE,
    allowedBlockTypes: [
      'set_var',
      'set_var_expr',
      'say_var',
      'say_expr',
      'play_sound',
    ],
    suggestedVariableNames: ['A', 'B', 'Tổng'],
    sayPresets: ['Kết quả là:'],
    hintLevels: {
      level1Direction:
        'Em có thể dùng khối "Nói kết quả biểu thức" (nhập 12 + 8), hoặc dùng "Đặt [Tổng] = 12 + 8" rồi thêm "Nói giá trị biến [Tổng]".',
      level2Focused:
        'Cách 1: Đặt [Tổng] = 12 + 8 → Nói giá trị biến [Tổng]. Cách 2: Đặt [A] = 12 → Đặt [B] = 8 → Đặt [Tổng] = A + B → Nói giá trị biến [Tổng].',
      level3Steps: [
        'Thêm khối "Đặt [Tổng] = biểu thức" (hoặc "Nói kết quả biểu thức").',
        'Nhập vế trái là 12, chọn dấu +, nhập vế phải là 8.',
        'Nếu dùng "Đặt [Tổng] = ...", thêm "Nói giá trị biến [Tổng]" ở dưới cùng rồi bấm Chạy.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task1Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_15_TASK1_STAGE);

      const usedExpr =
        summary.hasExpressionBlock && summary.computedResults.length > 0;
      const computed20 = summary.computedResults.some((c) => c.value === 20);
      const spoke20 = summary.speechHistory.some((msg) => msg.includes('20'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Có sử dụng khối lệnh biểu thức số học trong nhóm Các phép toán',
          done: usedExpr,
          skillKey: 'l15-arithmetic-expr',
          skillLabel: 'Sử dụng biểu thức số học',
          errorFeedback:
            'Hãy chọn khối "Đặt [biến] = biểu thức" hoặc "Nói kết quả biểu thức" màu xanh lá.',
          hintStep: 'Thêm khối "Đặt [Tổng] = ..." hoặc "Nói kết quả biểu thức" màu xanh lá.',
        },
        {
          label: 'Biểu thức tính toán ra đúng giá trị 20 (12 + 8 = 20)',
          done: computed20,
          skillKey: 'l15-eval-predict',
          skillLabel: 'Tính và dự đoán giá trị biểu thức',
          errorFeedback: `Giá trị biểu thức hiện tính được là: ${
            summary.computedResults.map((c) => `${c.expression} = ${c.value}`).join(', ') ||
            'chưa có'
          }. Hãy nhập đúng 12 + 8 (hoặc A + B với A=12, B=8).`,
          hintStep: 'Đặt hai vế biểu thức là 12 + 8 (hoặc A + B với A=12, B=8).',
        },
        {
          label: 'Nhân vật nói hiển thị kết quả 20 trên sân khấu',
          done: spoke20,
          skillKey: 'l15-arithmetic-expr',
          skillLabel: 'Sử dụng biểu thức số học',
          errorFeedback:
            'Nếu dùng "Đặt [Tổng] = ...", đừng quên thêm khối "Nói giá trị biến [Tổng]" ở bên dưới nhé!',
          hintStep: 'Thêm khối "Nói giá trị biến [Tổng]" ngay dưới khối tính biểu thức.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Chính xác! Máy tính mini đã tính đúng biểu thức số học 12 + 8 = 20 và hiển thị kết quả trên sân khấu!'
          : 'Em hãy kiểm tra lại phép tính và lệnh nói kết quả nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Xét thưởng bằng biểu thức so sánh (Điểm ≥ 8)',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Sân khấu đang có sẵn biến "Điểm" (mặc định bằng 9). Hãy dùng khối "Nếu ... thì ... Nếu không" với điều kiện biểu thức so sánh "Điểm ≥ 8": nếu Đúng thì Mèo nói lời khen thưởng; nếu Sai (Điểm < 8) thì nói lời động viên "Cố gắng thêm nhé!".',
    objectives: [
      'Bước 1: Thêm khối "Nếu ... thì ... Nếu không" và chọn kiểu điều kiện "So sánh".',
      'Bước 2: Đặt biểu thức so sánh là "Điểm ≥ 8" (hoặc "Điểm > 7").',
      'Bước 3: Điền lời khen ở nhánh Thì và lời động viên ở nhánh Nếu không (hệ thống tự kiểm thử cả Điểm = 9 và Điểm = 5).',
    ],
    guideText:
      'Không cần đặt cố định "Điểm = 9" lên đầu để chương trình tự xét thưởng linh hoạt cho mọi mức Điểm (hệ thống sẽ tự thử cả Điểm = 9 và Điểm = 5)!',
    stageConfig: LESSON_15_TASK2_STAGE,
    allowedBlockTypes: [
      'if_then_else',
      'say',
      'say_var',
      'play_sound',
      'jump',
      'wait',
    ],
    suggestedVariableNames: ['Điểm'],
    sayPresets: [
      'Xuất sắc! Em được thưởng sao!',
      'Cố gắng thêm nhé!',
      'Chúc mừng em đạt điểm giỏi!',
    ],
    hintLevels: {
      level1Direction:
        'Thêm khối "Nếu ... thì ... Nếu không", đảm bảo điều kiện là chế độ "So sánh": Điểm ≥ 8.',
      level2Focused:
        'Bấm "+ Vào nhánh Thì" → thêm Nói "Xuất sắc! Em được thưởng sao!". Bấm "+ Vào Nếu không" → thêm Nói "Cố gắng thêm nhé!".',
      level3Steps: [
        'Thêm khối "Nếu ... thì ... Nếu không", chọn vế trái "Điểm", dấu "≥", vế phải "8".',
        'Vào nhánh Thì: thêm khối Nói "Xuất sắc! Em được thưởng sao!" (có thể thêm Phát âm thanh).',
        'Vào nhánh Nếu không: thêm khối Nói "Cố gắng thêm nhé!" rồi bấm Kiểm tra kết quả.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task2Blocks;
      const runHigh = simulateScratchProgram(blocks, LESSON_15_TASK2_STAGE, {
        initialVariables: { Điểm: 9 },
      });
      const runLow = simulateScratchProgram(blocks, LESSON_15_TASK2_STAGE, {
        initialVariables: { Điểm: 5 },
      });

      const hasCompareBranch = runHigh.ifBlocks.some(
        (b) =>
          b.type === 'if_then_else' &&
          b.condition.kind === 'compare' &&
          b.thenCount > 0 &&
          b.elseCount > 0
      );

      const highPassed =
        runHigh.branchExecutions.some(
          (e) => e.result === true && e.branchTaken === 'then'
        ) && runHigh.speechHistory.length > 0;

      const lowPassed =
        runLow.branchExecutions.some(
          (e) => e.result === false && e.branchTaken === 'else'
        ) && runLow.speechHistory.length > 0;

      const steps: ValidationStepResult[] = [
        {
          label: 'Dùng khối "Nếu ... thì ... Nếu không" với điều kiện biểu thức so sánh đủ 2 nhánh',
          done: hasCompareBranch,
          skillKey: 'l15-compare-expr',
          skillLabel: 'Biểu thức so sánh',
          errorFeedback:
            'Hãy chọn khối "Nếu ... thì ... Nếu không", dùng điều kiện "So sánh" (Điểm ≥ 8) và thêm lệnh cho cả 2 nhánh.',
          hintStep: 'Thêm khối "Nếu <Điểm ≥ 8> thì ... Nếu không" với lệnh ở cả 2 nhánh.',
        },
        {
          label: 'Kiểm thử Điểm = 9 (ĐÚNG): chạy nhánh Thì và nói lời khen thưởng',
          done: highPassed,
          skillKey: 'l15-expr-in-branch',
          skillLabel: 'Biểu thức so sánh trong rẽ nhánh',
          errorFeedback:
            'Với Điểm = 9, biểu thức "Điểm ≥ 8" phải Đúng và nhân vật nói lời khen ở nhánh Thì.',
          hintStep: 'Đặt lệnh Nói lời khen vào nhánh Thì.',
        },
        {
          label: 'Kiểm thử Điểm = 5 (SAI): chạy nhánh Nếu không và nói lời động viên',
          done: lowPassed,
          skillKey: 'l15-expr-in-branch',
          skillLabel: 'Biểu thức so sánh trong rẽ nhánh',
          errorFeedback:
            'Với Điểm = 5, biểu thức "Điểm ≥ 8" phải Sai và nhân vật chạy nhánh Nếu không.',
          hintStep: 'Đặt lệnh Nói động viên vào nhánh Nếu không và kiểm tra dấu so sánh là ≥ 8.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Biểu thức so sánh "Điểm ≥ 8" đã hoạt động chính xác cho cả Điểm = 9 (Đạt) và Điểm = 5 (Cố gắng thêm)!'
          : 'Em hãy kiểm tra lại biểu thức so sánh và hai nhánh lệnh nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Tính tổng điểm 2 vòng thi và xét giải thưởng',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Chú Ong tham gia thi Tin học gồm 2 vòng. Hãy lập trình: (1) Đặt [Vòng 1] thành 6 và [Vòng 2] thành 5; (2) Dùng biểu thức số học đặt [Tổng] = Vòng 1 + Vòng 2; (3) Dùng khối "Nếu <Tổng ≥ 10> thì ... Nếu không": nếu Đạt (≥ 10) thì Nhảy/Phát âm thanh và nói chúc mừng; nếu chưa đạt thì nói lời động viên!',
    objectives: [
      'Bước 1: Đặt [Vòng 1] thành 6 và Đặt [Vòng 2] thành 5.',
      'Bước 2: Dùng "Đặt [Tổng] = Vòng 1 + Vòng 2" để máy tính tự cộng bằng tên biến.',
      'Bước 3: Ghép "Nếu <Tổng ≥ 10> thì ... Nếu không" với Nhảy/Âm thanh + Nói ở nhánh Thì và Nói động viên ở nhánh Nếu không.',
    ],
    guideText:
      'Hãy dùng đúng tên biến "Vòng 1" và "Vòng 2" trong biểu thức tính Tổng để khi đổi điểm hai vòng, chương trình tự tính lại và chọn đúng nhánh!',
    stageConfig: LESSON_15_TASK3_STAGE,
    allowedBlockTypes: [
      'set_var',
      'set_var_expr',
      'say_var',
      'say_expr',
      'if_then_else',
      'say',
      'play_sound',
      'jump',
      'move_steps',
    ],
    suggestedVariableNames: ['Vòng 1', 'Vòng 2', 'Tổng'],
    sayPresets: [
      'Chúc mừng đạt giải Nhất!',
      'Cố gắng ở lần thi sau nhé!',
      'Tổng điểm đã đủ nhận thưởng!',
    ],
    hintLevels: {
      level1Direction:
        'Lắp lần lượt 4 khối từ trên xuống: Đặt [Vòng 1] = 6 → Đặt [Vòng 2] = 5 → Đặt [Tổng] = Vòng 1 + Vòng 2 → Nếu <Tổng ≥ 10> thì ... Nếu không ...',
      level2Focused:
        'Trong "Đặt [Tổng] = ...", gõ đúng tên biến "Vòng 1" ở ô trái, chọn dấu "+", gõ "Vòng 2" ở ô phải (không gõ số cứng).',
      level3Steps: [
        'Thêm "Đặt [Vòng 1] thành 6" và "Đặt [Vòng 2] thành 5".',
        'Thêm "Đặt [Tổng] = Vòng 1 + Vòng 2" (nhóm Các phép toán).',
        'Thêm "Nếu <Tổng ≥ 10> thì ... Nếu không" ở dưới cùng.',
        'Vào nhánh Thì: thêm Nhảy/Phát âm thanh + Nói; Vào nhánh Nếu không: thêm Nói động viên.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task3Blocks;
      const runMain = simulateScratchProgram(blocks, LESSON_15_TASK3_STAGE);
      const lowBlocks = cloneWithLowRoundScores(blocks);
      const runLow = simulateScratchProgram(lowBlocks, LESSON_15_TASK3_STAGE);

      const usedTwoVarsAndSumExpr =
        runMain.computedResults.some((c) => c.assignedVar && c.value >= 10) &&
        runMain.actionSequence.filter((a) => a.type === 'set_var').length >= 2;

      const hasCompareIfElse = runMain.ifBlocks.some(
        (b) =>
          b.type === 'if_then_else' &&
          b.condition.kind === 'compare' &&
          b.thenCount > 0 &&
          b.elseCount > 0
      );

      const mainBranchWin =
        runMain.branchExecutions.some(
          (e) => e.result === true && e.branchTaken === 'then'
        ) &&
        runMain.speechHistory.length > 0 &&
        (runMain.soundsPlayed.length > 0 || runMain.jumpCount > 0);

      const lowBranchEncourage =
        runLow.branchExecutions.some(
          (e) => e.result === false && e.branchTaken === 'else'
        ) && runLow.speechHistory.length > 0;

      const steps: ValidationStepResult[] = [
        {
          label: 'Đặt 2 biến điểm vòng thi và tính biến [Tổng] bằng biểu thức số học (≥ 10)',
          done: usedTwoVarsAndSumExpr,
          skillKey: 'l15-combine-var-expr',
          skillLabel: 'Kết hợp biến, biểu thức và rẽ nhánh',
          errorFeedback:
            'Hãy đặt [Vòng 1] = 6, [Vòng 2] = 5 và dùng khối "Đặt [Tổng] = Vòng 1 + Vòng 2".',
          hintStep: 'Thêm Đặt [Vòng 1] = 6, Đặt [Vòng 2] = 5 và Đặt [Tổng] = Vòng 1 + Vòng 2.',
        },
        {
          label: 'Dùng khối "Nếu <Tổng ≥ 10> thì ... Nếu không" đủ cả 2 nhánh',
          done: hasCompareIfElse,
          skillKey: 'l15-expr-in-branch',
          skillLabel: 'Biểu thức so sánh trong rẽ nhánh',
          errorFeedback:
            'Thêm khối "Nếu ... thì ... Nếu không" ở dưới lệnh tính Tổng, chọn điều kiện So sánh "Tổng ≥ 10".',
          hintStep: 'Thêm khối "Nếu <Tổng ≥ 10> thì ... Nếu không" đủ 2 nhánh.',
        },
        {
          label: 'Khi Tổng ≥ 10 (6 + 5 = 11): chạy nhánh Thì với Nói và Nhảy/Âm thanh',
          done: mainBranchWin,
          skillKey: 'l15-combine-var-expr',
          skillLabel: 'Kết hợp biến, biểu thức và rẽ nhánh',
          errorFeedback:
            'Trong nhánh Thì, thêm lệnh Nói (hoặc Nói giá trị biến Tổng) kèm Nhảy lên cao hoặc Phát âm thanh.',
          hintStep: 'Vào nhánh Thì: thêm Nhảy lên cao + Phát âm thanh + Nói chúc mừng.',
        },
        {
          label: 'Khi thử giảm điểm 2 vòng (2 + 3 = 5 < 10): chương trình tự chạy nhánh Nếu không',
          done: lowBranchEncourage,
          skillKey: 'l15-compare-expr',
          skillLabel: 'Biểu thức so sánh',
          errorFeedback:
            'Hãy dùng tên biến "Vòng 1 + Vòng 2" (không gõ số cứng) trong biểu thức Tổng, và thêm Nói động viên trong nhánh Nếu không.',
          hintStep: 'Dùng tên biến "Vòng 1 + Vòng 2" và thêm Nói động viên ở nhánh Nếu không.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Em đã phối hợp trọn vẹn Biến + Biểu thức số học + Biểu thức so sánh + Rẽ nhánh trong cùng một chương trình!'
          : 'Em hãy kiểm tra lại từng bước để hoàn thiện chương trình nhé!',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & TRẮC NGHIỆM BÀI 15 =====
export interface Lesson15SelfCheckSkill {
  id: string;
  skillKey: Lesson15SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_15_SELF_CHECK_SKILLS: Lesson15SelfCheckSkill[] = [
  {
    id: 'l15-sc-1',
    skillKey: 'l15-arithmetic-expr',
    statement: 'Em biết sử dụng các phép toán số học (+, −, ×, ÷) với số hoặc biến để tính toán tự động.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l15-sc-2',
    skillKey: 'l15-compare-expr',
    statement: 'Em hiểu biểu thức so sánh (>, ≥, <, ≤, =) luôn cho kết quả là Đúng hoặc Sai.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l15-sc-3',
    skillKey: 'l15-eval-predict',
    statement: 'Em tự tính nhẩm và dự đoán đúng kết quả của biểu thức trước khi chạy chương trình.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Bước 2: Luyện tập',
  },
  {
    id: 'l15-sc-4',
    skillKey: 'l15-expr-in-branch',
    statement: 'Em biết ghép biểu thức so sánh vào khối lệnh Nếu ... thì ... Nếu không.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l15-sc-5',
    skillKey: 'l15-combine-var-expr',
    statement: 'Em kết hợp được Biến, Biểu thức số học và Rẽ nhánh so sánh để giải bài toán thực tế.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson15QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson15SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_15_FINAL_QUIZ: Lesson15QuizQuestion[] = [
  {
    id: 'l15-q1',
    prompt: 'Nhóm phép toán nào sau đây tạo thành biểu thức SỐ HỌC?',
    options: [
      'Cộng (+), Trừ (−), Nhân (×), Chia (÷)',
      'Lớn hơn (>), Nhỏ hơn (<), Bằng (=)',
      'Đặt bút vẽ, Nhấc bút vẽ',
      'Nói, Đổi trang phục',
    ],
    correctIndex: 0,
    explanation: 'Biểu thức số học gồm các số/biến kết hợp với phép toán +, −, ×, ÷ và trả về một giá trị số.',
    relatedSkillKey: 'l15-arithmetic-expr',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l15-q2',
    prompt: 'Biểu thức so sánh (như Điểm ≥ 8 hoặc A = B) trả về kết quả thuộc loại nào?',
    options: [
      'Một hình vẽ đa giác',
      'Một giá trị ĐÚNG hoặc SAI',
      'Một bản nhạc nền',
      'Tên một nhân vật',
    ],
    correctIndex: 1,
    explanation: 'Mọi biểu thức so sánh đều đánh giá ra Đúng hoặc Sai để làm điều kiện cho khối lệnh rẽ nhánh.',
    relatedSkillKey: 'l15-compare-expr',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l15-q3',
    prompt: 'Cho biến [A] = 7 và biến [B] = 4. Giá trị của biểu thức (A + B) là bao nhiêu?',
    options: ['3', '11', '28', '74'],
    correctIndex: 1,
    explanation: 'Thay A = 7 và B = 4 vào biểu thức A + B ta được 7 + 4 = 11.',
    relatedSkillKey: 'l15-eval-predict',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'l15-q4',
    prompt: 'Trong khối "Nếu <Điểm ≥ 8> thì [Nói: Xuất sắc!] Nếu không [Nói: Cố gắng thêm!]", nếu [Điểm] = 8 thì nhân vật sẽ nói gì?',
    options: [
      'Nói: "Cố gắng thêm!"',
      'Nói: "Xuất sắc!"',
      'Không nói gì cả',
      'Nói cả hai câu liên tiếp',
    ],
    correctIndex: 1,
    explanation: 'Vì 8 ≥ 8 là ĐÚNG nên máy tính thực hiện nhánh Thì và nói "Xuất sắc!".',
    relatedSkillKey: 'l15-expr-in-branch',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 2',
  },
  {
    id: 'l15-q5',
    prompt: 'Vì sao nên viết "Đặt [Tổng] = Vòng 1 + Vòng 2" thay vì viết cố định "Đặt [Tổng] = 11"?',
    options: [
      'Để chương trình dài hơn',
      'Để khi giá trị của Vòng 1 hoặc Vòng 2 thay đổi, biến Tổng tự động tính ra kết quả mới chính xác',
      'Vì Scratch không cho nhập số 11',
      'Chỉ để trang trí cho đẹp',
    ],
    correctIndex: 1,
    explanation: 'Dùng tên biến trong biểu thức giúp chương trình linh hoạt, tự tính đúng với mọi bộ điểm đầu vào khác nhau.',
    relatedSkillKey: 'l15-combine-var-expr',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 3',
  },
];
