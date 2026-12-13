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
  ScratchSensorKey,
  ScratchStageConfig,
  simulateScratchProgram,
} from '../utils/scratchEngine';

export const LESSON_13_CRITERIA_VERSION = 'bai-13-v1';

export type Lesson13SkillKey =
  | 'l13-understand-branch'
  | 'l13-use-if-then'
  | 'l13-use-if-else'
  | 'l13-test-true-false'
  | 'l13-combine-branch-flow';

export interface Lesson13SkillDef {
  key: Lesson13SkillKey;
  label: string;
  description: string;
}

export const LESSON_13_SKILLS: Lesson13SkillDef[] = [
  {
    key: 'l13-understand-branch',
    label: 'Nhận biết cấu trúc rẽ nhánh trong đời sống',
    description:
      'Phân biệt điều kiện đúng/sai và xác định việc cần làm tương ứng trong tình huống thực tế.',
  },
  {
    key: 'l13-use-if-then',
    label: 'Sử dụng khối lệnh Nếu ... thì (dạng thiếu)',
    description:
      'Lắp ghép khối lệnh Nếu ... thì để chỉ thực hiện hành động khi điều kiện đúng.',
  },
  {
    key: 'l13-use-if-else',
    label: 'Sử dụng khối lệnh Nếu ... thì ... Nếu không (dạng đủ)',
    description:
      'Chọn được hai nhánh hành động rõ ràng cho cả hai trường hợp điều kiện Đúng và Sai.',
  },
  {
    key: 'l13-test-true-false',
    label: 'Kiểm thử cả hai trường hợp Đúng và Sai',
    description:
      'Biết đổi trạng thái điều kiện giữa Đúng và Sai để kiểm tra chương trình hoạt động chính xác.',
  },
  {
    key: 'l13-combine-branch-flow',
    label: 'Kết hợp rẽ nhánh với các khối lệnh đã học',
    description:
      'Phối hợp di chuyển/lặp lại với khối rẽ nhánh để nhân vật tự phản ứng khi chạm đích.',
  },
];

export interface Lesson13WorkspaceState {
  task1Blocks: ScratchBlock[];
  task2Blocks: ScratchBlock[];
  task3Blocks: ScratchBlock[];
  executedTasks: Record<string, boolean>;
}

export const LESSON_13_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'cat',
  startX: 140,
  startY: 195,
  startAngle: 0,
  landmarks: [
    { id: 'cong-truong', label: 'Cổng trường', x: 340, y: 195, icon: 'gate' },
  ],
  sensorControls: [
    {
      key: 'weather_rain',
      label: 'Trạng thái thời tiết ngoài sân',
      trueLabel: 'Trời đang mưa (Đúng)',
      falseLabel: 'Trời nắng ráo (Sai)',
      defaultValue: true,
    },
  ],
};

export const LESSON_13_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'park',
  character: 'robot',
  startX: 90,
  startY: 205,
  startAngle: 0,
  landmarks: [
    { id: 'qua-duong', label: 'Bên kia đường', x: 250, y: 205, icon: 'flag' },
  ],
  sensorControls: [
    {
      key: 'traffic_red',
      label: 'Tín hiệu đèn giao thông',
      trueLabel: 'Đèn ĐỎ (Đúng)',
      falseLabel: 'Đèn XANH (Sai)',
      defaultValue: true,
    },
  ],
};

export const LESSON_13_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'garden',
  character: 'bee',
  startX: 90,
  startY: 185,
  startAngle: 0,
  landmarks: [
    { id: 'co-dich', label: 'Cờ đích', x: 250, y: 185, icon: 'flag' },
  ],
  guidePath: [
    { x: 90, y: 185 },
    { x: 250, y: 185 },
  ],
};

export function createInitialLesson13Task1Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson13Task2Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson13Task3Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson13WorkspaceState(): Lesson13WorkspaceState {
  return {
    task1Blocks: createInitialLesson13Task1Blocks(),
    task2Blocks: createInitialLesson13Task2Blocks(),
    task3Blocks: createInitialLesson13Task3Blocks(),
    executedTasks: {},
  };
}

export function createInitialLesson13TaskProgressMap(): Record<string, TaskProgress> {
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

// ===== DỮ LIỆU LUYỆN TẬP BÀI 13 =====
export interface Lesson13TrueFalseScenario {
  id: string;
  situation: string;
  conditionText: string;
  factText: string;
  isConditionTrue: boolean;
  resultingAction: string;
  explanation: string;
}

export const LESSON_13_TRUE_FALSE_GAME: Lesson13TrueFalseScenario[] = [
  {
    id: 'l13-tf-1',
    situation: 'Quy tắc: "Nếu trời đang mưa thì mặc áo mưa khi đi học."',
    conditionText: 'Trời đang mưa',
    factText: 'Hiện tại ngoài sân có mưa rơi lất phất.',
    isConditionTrue: true,
    resultingAction: 'Mặc áo mưa trước khi ra sân.',
    explanation: 'Ngoài sân đang có mưa nên điều kiện "Trời đang mưa" là ĐÚNG → thực hiện việc mặc áo mưa.',
  },
  {
    id: 'l13-tf-2',
    situation: 'Quy tắc: "Nếu đèn giao thông ĐỎ thì dừng lại; nếu không thì đi qua đường."',
    conditionText: 'Đèn giao thông ĐỎ',
    factText: 'Hiện tại đèn giao thông đang bật màu XANH.',
    isConditionTrue: false,
    resultingAction: 'Thực hiện nhánh Nếu không: đi qua đường an toàn.',
    explanation: 'Đèn đang màu xanh nên điều kiện "Đèn giao thông ĐỎ" là SAI → chuyển sang nhánh Nếu không.',
  },
  {
    id: 'l13-tf-3',
    situation: 'Quy tắc: "Nếu đã làm xong bài tập thì được chơi cờ vua."',
    conditionText: 'Đã làm xong bài tập',
    factText: 'Nam vẫn còn 2 bài Toán chưa làm xong.',
    isConditionTrue: false,
    resultingAction: 'Không thực hiện việc chơi cờ vua (tiếp tục làm bài).',
    explanation: 'Nam chưa làm xong hết bài tập nên điều kiện là SAI → không chạy hành động trong nhánh Thì.',
  },
  {
    id: 'l13-tf-4',
    situation: 'Quy tắc: "Nếu nhân vật chạm Cờ đích thì phát tiếng Vỗ tay."',
    conditionText: 'Nhân vật chạm Cờ đích',
    factText: 'Chú Ong vừa bay tới đúng vị trí Cờ đích.',
    isConditionTrue: true,
    resultingAction: 'Phát âm thanh Vỗ tay chúc mừng.',
    explanation: 'Chú Ong đã đứng ngay Cờ đích nên điều kiện là ĐÚNG → nhánh Thì được thực hiện.',
  },
];

export interface Lesson13BranchChoiceItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_13_BRANCH_CHOICE_GAME: Lesson13BranchChoiceItem[] = [
  {
    id: 'l13-bc-1',
    prompt: 'Tình huống chỉ cần làm một việc khi điều kiện đúng ("Nếu trời lạnh thì mặc áo ấm", trời ấm thì không cần làm gì thêm). Em nên chọn cấu trúc nào?',
    options: [
      'Cấu trúc rẽ nhánh dạng thiếu: Nếu ... thì ...',
      'Cấu trúc lặp lại 10 lần',
      'Chỉ dùng lệnh Di chuyển tuần tự',
    ],
    correctIndex: 0,
    explanation: 'Khi chỉ có một hành động ứng với điều kiện Đúng (không cần nhánh Sai riêng), ta dùng khối Nếu ... thì (dạng thiếu).',
  },
  {
    id: 'l13-bc-2',
    prompt: 'Tình huống có 2 cách xử lý rõ ràng: "Nếu đèn đỏ thì dừng lại; ngược lại (đèn xanh) thì đi qua đường". Em chọn khối lệnh nào?',
    options: [
      'Khối Nếu ... thì (dạng thiếu)',
      'Khối Nếu ... thì ... Nếu không (dạng đủ)',
      'Khối Chờ 1 giây',
    ],
    correctIndex: 1,
    explanation: 'Vì có cả việc làm khi Đúng (dừng lại) và việc làm khi Sai (đi qua đường), em cần khối Nếu ... thì ... Nếu không.',
  },
  {
    id: 'l13-bc-3',
    prompt: 'Trong khối lệnh "Nếu <Đèn đỏ> thì [Nói: Dừng lại!] Nếu không [Di chuyển 80 bước]", khi đèn chuyển sang XANH, máy tính sẽ làm gì?',
    options: [
      'Thực hiện cả hai nhánh cùng lúc',
      'Chỉ nói "Dừng lại!"',
      'Bỏ qua nhánh Thì và thực hiện Di chuyển 80 bước',
    ],
    correctIndex: 2,
    explanation: 'Khi điều kiện <Đèn đỏ> nhận giá trị SAI, máy tính bỏ qua nhánh Thì và chạy nhánh Nếu không.',
  },
  {
    id: 'l13-bc-4',
    prompt: 'Để chắc chắn chương trình có khối rẽ nhánh chạy đúng hoàn toàn, em cần kiểm thử như thế nào?',
    options: [
      'Chỉ cần chạy thử lúc điều kiện Đúng là đủ',
      'Thử chạy cả trường hợp điều kiện Đúng và trường hợp điều kiện Sai',
      'Không cần chạy thử, chỉ cần nhìn khối lệnh',
    ],
    correctIndex: 1,
    explanation: 'Kiểm thử cả hai trường hợp Đúng và Sai giúp phát hiện ngay lỗi đặt nhầm lệnh vào sai nhánh.',
  },
];

// ===== 3 NHIỆM VỤ THỰC HÀNH BÀI 13 =====
export interface Lesson13TaskDef {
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
  allowedSensors: ScratchSensorKey[];
  sayPresets: string[];
  hintLevels: {
    level1Direction: string;
    level2Focused: string;
    level3Steps: string[];
  };
  validate: (workspace: Lesson13WorkspaceState) => ValidationResult;
}

export const LESSON_13_TASKS: Lesson13TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Trời mưa mang áo mưa (Nếu ... thì)',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Mèo Scratch chuẩn bị ra cổng trường. Hãy lập trình dùng cấu trúc rẽ nhánh dạng thiếu: NẾU "Trời đang mưa" THÌ Mèo nói nhắc mang áo mưa (hoặc phát âm thanh cảnh báo). Khi trời nắng ráo (Sai), Mèo sẽ không nhắc mang áo mưa.',
    objectives: [
      'Bước 1: Thêm khối "Nếu ... thì" và chọn điều kiện "Trời đang mưa".',
      'Bước 2: Bấm "+ Vào nhánh Thì" rồi đặt lệnh Nói lời nhắc (hoặc Phát âm thanh) vào BÊN TRONG nhánh Thì.',
      'Bước 3: Bật/tắt công tắc Mưa / Nắng trên sân khấu và bấm Chạy để kiểm thử cả 2 trường hợp Đúng – Sai!',
    ],
    guideText:
      'Đặt lệnh Nói/Âm thanh BÊN TRONG khối "Nếu <Trời đang mưa> thì" để trời nắng ráo nhân vật sẽ tự bỏ qua lời nhắc mưa.',
    stageConfig: LESSON_13_TASK1_STAGE,
    allowedBlockTypes: ['if_then', 'say', 'play_sound', 'jump', 'wait'],
    allowedSensors: ['weather_rain'],
    sayPresets: [
      'Trời mưa rồi, mang áo mưa nhé!',
      'Nhớ mang theo ô khi ra sân!',
      'Xin chào các bạn!',
    ],
    hintLevels: {
      level1Direction:
        'Em hãy chọn khối "Nếu ... thì" trong nhóm Điều khiển, sau đó bấm "+ Vào nhánh Thì" để chèn lệnh Nói vào bên trong khối rẽ nhánh nhé!',
      level2Focused:
        'Cấu trúc chuẩn: Nếu <Trời đang mưa> thì { Nói "Trời mưa rồi, mang áo mưa nhé!" }. Đừng đặt lệnh Nói ở ngoài khối Nếu ... thì kẻo trời nắng Mèo vẫn nói!',
      level3Steps: [
        'Thêm khối "Nếu ... thì" màu cam và kiểm tra điều kiện là "Trời đang mưa".',
        'Bấm nút "+ Vào nhánh Thì" trên khối đó để chèn khối "Nói ..." vào bên trong.',
        'Thử bật công tắc Mưa (Đúng) và Nắng (Sai) trên sân khấu rồi bấm Chạy để kiểm tra.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task1Blocks;
      const runTrue = simulateScratchProgram(blocks, LESSON_13_TASK1_STAGE, {
        sensors: { weather_rain: true },
      });
      const runFalse = simulateScratchProgram(blocks, LESSON_13_TASK1_STAGE, {
        sensors: { weather_rain: false },
      });

      const hasRainIf = runTrue.ifBlocks.some(
        (b) =>
          (b.type === 'if_then' || b.type === 'if_then_else') &&
          b.condition.kind === 'sensor' &&
          b.condition.sensor === 'weather_rain' &&
          b.thenCount > 0
      );

      const trueBranchActs =
        runTrue.branchExecutions.some(
          (e) => e.result === true && e.branchTaken === 'then'
        ) &&
        (runTrue.speechHistory.length > 0 || runTrue.soundsPlayed.length > 0);

      const falseBranchQuiet =
        runFalse.branchExecutions.some(
          (e) => e.result === false && e.branchTaken === 'none'
        ) &&
        runFalse.speechHistory.length === 0 &&
        runFalse.soundsPlayed.length === 0;

      const steps: ValidationStepResult[] = [
        {
          label: 'Dùng khối "Nếu <Trời đang mưa> thì" có lệnh bên trong',
          done: hasRainIf,
          skillKey: 'l13-use-if-then',
          skillLabel: 'Sử dụng khối lệnh Nếu ... thì',
          errorFeedback:
            'Hãy thêm khối "Nếu ... thì" với điều kiện "Trời đang mưa" và đặt lệnh vào bên trong nhánh Thì.',
          hintStep: 'Thêm khối "Nếu ... thì" (điều kiện: Trời đang mưa) và bấm "+ Vào nhánh Thì".',
        },
        {
          label: 'Trường hợp ĐÚNG (Trời đang mưa): nhân vật nói nhắc hoặc phát âm thanh',
          done: trueBranchActs,
          skillKey: 'l13-understand-branch',
          skillLabel: 'Nhận biết cấu trúc rẽ nhánh',
          errorFeedback:
            'Khi Trời đang mưa (Đúng), bên trong nhánh "Thì" cần có lệnh Nói nhắc mang áo mưa hoặc Phát âm thanh.',
          hintStep: 'Chèn khối "Nói: Trời mưa rồi, mang áo mưa nhé!" vào bên trong nhánh Thì.',
        },
        {
          label: 'Trường hợp SAI (Trời nắng ráo): bỏ qua nhánh Thì, không chạy lời nhắc mưa',
          done: falseBranchQuiet,
          skillKey: 'l13-test-true-false',
          skillLabel: 'Kiểm thử Đúng và Sai',
          errorFeedback:
            'Khi Trời nắng ráo (Sai), nhân vật vẫn nói/phát âm thanh — hãy kiểm tra xem có khối lệnh nào đang đặt ngoài khối Nếu ... thì không nhé!',
          hintStep: 'Xóa lệnh Nói nằm ngoài khối Nếu ... thì để trời nắng nhân vật không nhắc mưa.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Chương trình Nếu ... thì đã vượt qua cả 2 kịch bản Trời mưa (Đúng) và Trời nắng (Sai)!'
          : 'Em hãy kiểm tra lại các bước chưa đạt để hoàn chỉnh khối lệnh Nếu ... thì nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Đèn giao thông an toàn (Nếu ... thì ... Nếu không)',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Robot Bít Bốp chuẩn bị băng qua vạch kẻ đường. Hãy dùng khối rẽ nhánh dạng đủ: NẾU "Đèn giao thông ĐỎ" THÌ đứng yên và nói "Đèn đỏ! Dừng lại!"; NẾU KHÔNG (đèn xanh) THÌ di chuyển qua đường (≥ 80 bước) và nói "Đèn xanh, đi qua đường!".',
    objectives: [
      'Bước 1: Thêm khối "Nếu ... thì ... Nếu không" với điều kiện "Đèn giao thông ĐỎ".',
      'Bước 2: Trong nhánh "Thì" (Đèn ĐỎ): chỉ đặt lệnh Nói nhắc dừng lại (không di chuyển).',
      'Bước 3: Trong nhánh "Nếu không" (Đèn XANH): đặt lệnh Di chuyển (80–120 bước) và Nói thông báo đi qua đường.',
    ],
    guideText:
      'Gạt công tắc Đèn ĐỎ / Đèn XANH trên sân khấu rồi bấm Chạy để quan sát Robot dừng khi đèn đỏ và đi qua đường khi đèn xanh!',
    stageConfig: LESSON_13_TASK2_STAGE,
    allowedBlockTypes: ['if_then_else', 'move_steps', 'say', 'play_sound', 'wait'],
    allowedSensors: ['traffic_red'],
    sayPresets: [
      'Đèn đỏ! Dừng lại!',
      'Đèn xanh, đi qua đường!',
      'Đi an toàn nhé!',
    ],
    hintLevels: {
      level1Direction:
        'Em hãy chọn khối "Nếu ... thì ... Nếu không" và đặt điều kiện là "Đèn giao thông ĐỎ". Sau đó điền lệnh cho cả 2 nhánh.',
      level2Focused:
        'Nhánh Thì (đèn ĐỎ): chỉ đặt Nói "Đèn đỏ! Dừng lại!". Nhánh Nếu không (đèn XANH): đặt Di chuyển 100 bước + Nói "Đèn xanh, đi qua đường!".',
      level3Steps: [
        'Thêm khối "Nếu ... thì ... Nếu không" và chọn điều kiện "Đèn giao thông ĐỎ".',
        'Bấm "+ Vào nhánh Thì" → thêm Nói "Đèn đỏ! Dừng lại!".',
        'Bấm "+ Vào Nếu không" → thêm Di chuyển 100 bước và Nói "Đèn xanh, đi qua đường!".',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task2Blocks;
      const runRed = simulateScratchProgram(blocks, LESSON_13_TASK2_STAGE, {
        sensors: { traffic_red: true },
      });
      const runGreen = simulateScratchProgram(blocks, LESSON_13_TASK2_STAGE, {
        sensors: { traffic_red: false },
      });

      const hasIfElse = runRed.ifBlocks.some(
        (b) =>
          b.type === 'if_then_else' &&
          b.condition.kind === 'sensor' &&
          b.condition.sensor === 'traffic_red' &&
          b.thenCount > 0 &&
          b.elseCount > 0
      );

      const redPassed =
        runRed.branchExecutions.some(
          (e) => e.result === true && e.branchTaken === 'then'
        ) &&
        runRed.totalDistanceMoved === 0 &&
        runRed.speechHistory.length > 0;

      const greenPassed =
        runGreen.branchExecutions.some(
          (e) => e.result === false && e.branchTaken === 'else'
        ) &&
        runGreen.totalDistanceMoved >= 60 &&
        runGreen.speechHistory.length > 0;

      const steps: ValidationStepResult[] = [
        {
          label: 'Dùng khối "Nếu <Đèn giao thông ĐỎ> thì ... Nếu không" đủ cả 2 nhánh',
          done: hasIfElse,
          skillKey: 'l13-use-if-else',
          skillLabel: 'Sử dụng khối Nếu ... thì ... Nếu không',
          errorFeedback:
            'Hãy chọn khối "Nếu ... thì ... Nếu không" với điều kiện "Đèn giao thông ĐỎ" và thêm lệnh cho cả nhánh Thì lẫn nhánh Nếu không.',
          hintStep: 'Thêm khối "Nếu ... thì ... Nếu không" (điều kiện: Đèn giao thông ĐỎ).',
        },
        {
          label: 'Trường hợp ĐÚNG (Đèn ĐỎ): Robot đứng yên (0 bước) và nói nhắc dừng lại',
          done: redPassed,
          skillKey: 'l13-test-true-false',
          skillLabel: 'Kiểm thử Đúng và Sai',
          errorFeedback:
            'Khi đèn ĐỎ, Robot không được di chuyển và cần nói lời nhắc dừng lại.',
          hintStep: 'Trong nhánh Thì, chỉ đặt lệnh Nói "Đèn đỏ! Dừng lại!" (không đặt Di chuyển).',
        },
        {
          label: 'Trường hợp SAI (Đèn XANH): Robot di chuyển qua đường (≥ 60 bước) và nói thông báo',
          done: greenPassed,
          skillKey: 'l13-use-if-else',
          skillLabel: 'Sử dụng khối Nếu ... thì ... Nếu không',
          errorFeedback:
            'Ở nhánh "Nếu không", hãy thêm lệnh Di chuyển (80–120 bước) và lệnh Nói thông báo đi qua đường.',
          hintStep: 'Trong nhánh Nếu không, thêm Di chuyển 100 bước và Nói "Đèn xanh, đi qua đường!".',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Robot Bít Bốp đã biết dừng khi đèn ĐỎ và băng qua đường an toàn khi đèn XANH!'
          : 'Em hãy gạt công tắc Đèn ĐỎ / Đèn XANH và kiểm tra lại hai nhánh hành động nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Chú Ong bay tới Cờ đích và tự kiểm tra kết quả',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Chú Ong xuất phát cách Cờ đích 160 bước. Hãy kết hợp khối lệnh Di chuyển (hoặc Lặp lại) với khối "Nếu <Chạm Cờ đích> thì ... Nếu không": sau khi bay về phía Cờ đích, nếu đã chạm Cờ đích thì nhảy lên (hoặc phát tiếng Vỗ tay) và nói "Chúc mừng về đích!"; nếu chưa chạm thì nói "Chưa tới đích, cố lên!".',
    objectives: [
      'Bước 1: Đặt lệnh Di chuyển (hoặc Lặp lại 2 lần { Di chuyển 80 bước }) ở phía trên để Chú Ong bay đủ 160 bước tới Cờ đích.',
      'Bước 2: Ghép khối "Nếu <Chạm Cờ đích> thì ... Nếu không" ngay phía dưới phần di chuyển.',
      'Bước 3: Nhánh Thì: thêm Nhảy hoặc Phát âm thanh kèm Nói chúc mừng; Nhánh Nếu không: thêm Nói động viên.',
    ],
    guideText:
      'Khoảng cách từ Chú Ong đến Cờ đích là 160 bước. Phải đặt lệnh Di chuyển Ở PHÍA TRÊN khối Nếu <Chạm Cờ đích> để Ong bay tới nơi rồi mới kiểm tra!',
    stageConfig: LESSON_13_TASK3_STAGE,
    allowedBlockTypes: [
      'move_steps',
      'repeat',
      'if_then_else',
      'say',
      'jump',
      'play_sound',
      'wait',
    ],
    allowedSensors: ['touching_flag'],
    sayPresets: [
      'Chúc mừng về đích!',
      'Chưa tới đích, cố lên!',
      'Hoàn thành!',
    ],
    hintLevels: {
      level1Direction:
        'Em hãy đặt lệnh Di chuyển tới Cờ đích (160 bước) ở trên cùng, sau đó mới đặt khối "Nếu <Chạm Cờ đích> thì ... Nếu không" ở bên dưới!',
      level2Focused:
        'Gợi ý: Lặp lại 2 lần { Di chuyển 80 bước } → Nếu <Chạm Cờ đích> thì { Nhảy lên cao, Phát âm thanh Vỗ tay, Nói "Chúc mừng về đích!" } Nếu không { Nói "Chưa tới đích, cố lên!" }.',
      level3Steps: [
        'Thêm khối "Lặp lại 2 lần", bên trong đặt "Di chuyển 80 bước" (tổng 160 bước chạm Cờ đích).',
        'Bấm "Ra ngoài" rồi thêm khối "Nếu ... thì ... Nếu không" với điều kiện "Chạm Cờ đích".',
        'Vào nhánh Thì: thêm Nhảy lên cao + Phát âm thanh Vỗ tay + Nói "Chúc mừng về đích!".',
        'Vào nhánh Nếu không: thêm Nói "Chưa tới đích, cố lên!" rồi bấm Chạy kiểm tra.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task3Blocks;
      const runReal = simulateScratchProgram(blocks, LESSON_13_TASK3_STAGE);
      const runNotTouching = simulateScratchProgram(blocks, LESSON_13_TASK3_STAGE, {
        sensors: { touching_flag: false },
      });

      const reachedFlag =
        runReal.totalDistanceMoved >= 120 &&
        runReal.visitedLandmarksOrder.includes('co-dich');

      const hasTouchingBranch = runReal.ifBlocks.some(
        (b) =>
          b.type === 'if_then_else' &&
          b.condition.kind === 'sensor' &&
          b.condition.sensor === 'touching_flag' &&
          b.thenCount > 0 &&
          b.elseCount > 0
      );

      const trueCelebrates =
        runReal.branchExecutions.some(
          (e) => e.result === true && e.branchTaken === 'then'
        ) &&
        runReal.speechHistory.length > 0 &&
        (runReal.soundsPlayed.length > 0 || runReal.jumpCount > 0);

      const falseHandled =
        runNotTouching.branchExecutions.some(
          (e) => e.result === false && e.branchTaken === 'else'
        ) && runNotTouching.speechHistory.length > 0;

      const steps: ValidationStepResult[] = [
        {
          label: 'Chú Ong di chuyển đủ khoảng cách và chạm tới Cờ đích',
          done: reachedFlag,
          skillKey: 'l13-combine-branch-flow',
          skillLabel: 'Kết hợp rẽ nhánh với di chuyển/lặp',
          errorFeedback:
            'Khoảng cách tới Cờ đích là 160 bước (vd: Lặp lại 2 lần Di chuyển 80 bước) và cần đặt phía trước khối Nếu ... thì.',
          hintStep: 'Thêm Lặp lại 2 lần { Di chuyển 80 bước } ở đầu chương trình.',
        },
        {
          label: 'Có khối "Nếu <Chạm Cờ đích> thì ... Nếu không" với đủ 2 nhánh',
          done: hasTouchingBranch,
          skillKey: 'l13-use-if-else',
          skillLabel: 'Sử dụng khối Nếu ... thì ... Nếu không',
          errorFeedback:
            'Hãy thêm khối "Nếu ... thì ... Nếu không", chọn điều kiện "Chạm Cờ đích" và điền lệnh vào cả 2 nhánh.',
          hintStep: 'Ghép khối "Nếu <Chạm Cờ đích> thì ... Nếu không" ngay dưới khối di chuyển.',
        },
        {
          label: 'Khi chạm Cờ đích (Đúng): có lời chúc mừng kèm Nhảy hoặc Phát âm thanh',
          done: trueCelebrates,
          skillKey: 'l13-combine-branch-flow',
          skillLabel: 'Kết hợp rẽ nhánh với di chuyển/lặp',
          errorFeedback:
            'Trong nhánh Thì, hãy thêm Nói chúc mừng kèm Nhảy lên cao hoặc Phát âm thanh nhé!',
          hintStep: 'Trong nhánh Thì, thêm Nhảy lên cao + Phát âm thanh Vỗ tay + Nói chúc mừng.',
        },
        {
          label: 'Khi chưa chạm đích (Sai): nhánh Nếu không có lời nói động viên phù hợp',
          done: falseHandled,
          skillKey: 'l13-test-true-false',
          skillLabel: 'Kiểm thử Đúng và Sai',
          errorFeedback:
            'Trong nhánh Nếu không, hãy thêm lệnh Nói động viên (ví dụ: "Chưa tới đích, cố lên!").',
          hintStep: 'Trong nhánh Nếu không, thêm khối Nói "Chưa tới đích, cố lên!".',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt đỉnh! Em đã kết hợp thành thạo di chuyển/lặp với cấu trúc rẽ nhánh và vượt qua cả kiểm thử Đúng – Sai!'
          : 'Em hãy xem lại từng bước chưa đạt và hoàn thiện chương trình nhé!',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & TRẮC NGHIỆM BÀI 13 =====
export interface Lesson13SelfCheckSkill {
  id: string;
  skillKey: Lesson13SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_13_SELF_CHECK_SKILLS: Lesson13SelfCheckSkill[] = [
  {
    id: 'l13-sc-1',
    skillKey: 'l13-understand-branch',
    statement: 'Em nêu được ví dụ về cấu trúc rẽ nhánh (nếu... thì...) trong đời sống hằng ngày.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l13-sc-2',
    skillKey: 'l13-use-if-then',
    statement: 'Em biết dùng khối lệnh Nếu ... thì khi chỉ cần làm một hành động lúc điều kiện Đúng.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l13-sc-3',
    skillKey: 'l13-use-if-else',
    statement: 'Em phân biệt và dùng đúng khối Nếu ... thì ... Nếu không cho hai trường hợp Đúng và Sai.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l13-sc-4',
    skillKey: 'l13-test-true-false',
    statement: 'Em biết thay đổi điều kiện để kiểm thử chương trình ở cả trường hợp Đúng và Sai.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Bước 2: Luyện tập',
  },
  {
    id: 'l13-sc-5',
    skillKey: 'l13-combine-branch-flow',
    statement: 'Em biết kết hợp khối rẽ nhánh với các khối di chuyển, lặp lại và âm thanh.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson13QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson13SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_13_FINAL_QUIZ: Lesson13QuizQuestion[] = [
  {
    id: 'l13-q1',
    prompt: 'Cấu trúc rẽ nhánh dùng để làm gì trong lập trình?',
    options: [
      'Lặp đi lặp lại một việc mãi mãi',
      'Giúp chương trình chọn hành động phù hợp dựa trên việc kiểm tra một điều kiện đúng hay sai',
      'Chỉ để vẽ hình vuông trên sân khấu',
      'Chỉ để tắt âm thanh máy tính',
    ],
    correctIndex: 1,
    explanation: 'Cấu trúc rẽ nhánh kiểm tra điều kiện (Đúng hoặc Sai) để quyết định nhánh hành động sẽ được thực hiện.',
    relatedSkillKey: 'l13-understand-branch',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l13-q2',
    prompt: 'Với khối lệnh "Nếu <Trời đang mưa> thì [Nói: Mang áo mưa!]", điều gì xảy ra khi trời KHÔNG mưa (điều kiện Sai)?',
    options: [
      'Nhân vật vẫn nói "Mang áo mưa!"',
      'Nhân vật bỏ qua lệnh Nói bên trong nhánh Thì',
      'Máy tính báo lỗi và dừng hẳn',
      'Nhân vật tự động nhảy 5 lần',
    ],
    correctIndex: 1,
    explanation: 'Ở cấu trúc rẽ nhánh dạng thiếu (Nếu ... thì), khi điều kiện Sai thì các lệnh trong nhánh Thì sẽ được bỏ qua.',
    relatedSkillKey: 'l13-use-if-then',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 1',
  },
  {
    id: 'l13-q3',
    prompt: 'Khi muốn chương trình làm việc A nếu điều kiện Đúng và làm việc B nếu điều kiện Sai, em dùng khối lệnh nào?',
    options: [
      'Khối Lặp lại 4 lần',
      'Khối Nếu ... thì (dạng thiếu)',
      'Khối Nếu ... thì ... Nếu không (dạng đủ)',
      'Khối Đặt bút vẽ',
    ],
    correctIndex: 2,
    explanation: 'Khối Nếu ... thì ... Nếu không có đủ hai nhánh cho cả trường hợp Đúng (nhánh Thì) và trường hợp Sai (nhánh Nếu không).',
    relatedSkillKey: 'l13-use-if-else',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 2',
  },
  {
    id: 'l13-q4',
    prompt: 'Khi kiểm tra chương trình Đèn giao thông có dùng khối Nếu ... thì ... Nếu không, cách kiểm thử đầy đủ nhất là gì?',
    options: [
      'Chỉ thử lúc Đèn ĐỎ',
      'Chỉ thử lúc Đèn XANH',
      'Chạy thử cả hai trường hợp: Đèn ĐỎ (Đúng) và Đèn XANH (Sai)',
      'Chỉ đổi màu nền sân khấu',
    ],
    correctIndex: 2,
    explanation: 'Cần kiểm thử cả điều kiện Đúng lẫn điều kiện Sai để chắc chắn cả hai nhánh hành động đều đúng yêu cầu.',
    relatedSkillKey: 'l13-test-true-false',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'l13-q5',
    prompt: 'Trong Nhiệm vụ 3, vì sao ta cần đặt lệnh Di chuyển tới Cờ đích Ở PHÍA TRÊN khối "Nếu <Chạm Cờ đích> thì ..."?',
    options: [
      'Để nhân vật kịp di chuyển đến vị trí Cờ đích rồi máy tính mới kiểm tra điều kiện đã chạm đích hay chưa',
      'Vì Scratch không cho đặt lệnh Di chuyển ở đâu khác',
      'Để nhân vật đổi màu nhanh hơn',
      'Không quan trọng thứ tự đặt khối lệnh',
    ],
    correctIndex: 0,
    explanation: 'Chương trình chạy từ trên xuống dưới: nếu kiểm tra Chạm Cờ đích trước khi di chuyển, nhân vật vẫn ở vạch xuất phát nên điều kiện sẽ luôn Sai.',
    relatedSkillKey: 'l13-combine-branch-flow',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 3',
  },
];
