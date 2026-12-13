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

export const LESSON_16_CRITERIA_VERSION = 'bai-16-v1';

export type Lesson16SkillKey =
  | 'l16-analyze-scenario'
  | 'l16-order-workflow'
  | 'l16-complete-program'
  | 'l16-design-product'
  | 'l16-save-evidence';

export interface Lesson16SkillDef {
  key: Lesson16SkillKey;
  label: string;
  description: string;
}

export const LESSON_16_SKILLS: Lesson16SkillDef[] = [
  {
    key: 'l16-analyze-scenario',
    label: 'Phân tích yêu cầu và xây dựng kịch bản',
    description:
      'Xác định rõ nhân vật, bối cảnh sân khấu và trình tự hành động trước khi lập trình.',
  },
  {
    key: 'l16-order-workflow',
    label: 'Thực hiện đúng quy trình từ kịch bản đến chương trình',
    description:
      'Nắm vững 5 bước: Phân tích → Viết kịch bản → Lắp ghép lệnh → Chạy thử & sửa lỗi → Lưu sản phẩm.',
  },
  {
    key: 'l16-complete-program',
    label: 'Bổ sung và hoàn thiện chương trình còn thiếu',
    description:
      'Đọc hiểu kịch bản, phát hiện khối lệnh còn thiếu (biến, vòng lặp, âm thanh, hiển thị) và bổ sung chính xác.',
  },
  {
    key: 'l16-design-product',
    label: 'Tạo sản phẩm lập trình chủ đề "Em yêu trường em"',
    description:
      'Vận dụng tổng hợp tuần tự, lặp lại, biến/rẽ nhánh và âm thanh/bút vẽ để tạo chương trình hoàn chỉnh.',
  },
  {
    key: 'l16-save-evidence',
    label: 'Lưu và xuất tệp minh chứng sản phẩm',
    description:
      'Biết lưu chương trình (.json) hoặc ảnh sân khấu (.svg) để lưu trữ và nộp bài cho giáo viên.',
  },
];

export interface Lesson16WorkflowStep {
  id: string;
  order: number;
  title: string;
  detail: string;
  example: string;
}

export const LESSON_16_WORKFLOW_STEPS: Lesson16WorkflowStep[] = [
  {
    id: 'step-1',
    order: 1,
    title: 'Xác định yêu cầu, nhân vật và sân khấu',
    detail: 'Làm rõ chương trình kể chuyện gì, cần nhân vật nào và phông nền ở đâu.',
    example: 'Ví dụ: Chủ đề "Em yêu trường em", nhân vật Mèo ở sân Trường Tiểu học Thuận Giao.',
  },
  {
    id: 'step-2',
    order: 2,
    title: 'Viết kịch bản các hành động theo thứ tự',
    detail: 'Liệt kê từng việc nhân vật làm từ đầu đến cuối, chỗ nào lặp lại hoặc cần kiểm tra điều kiện.',
    example: 'Ví dụ: Chào các bạn → đi qua Cổng trường, Thư viện, Cờ đích (lặp 3 lần) → cộng điểm → chúc mừng.',
  },
  {
    id: 'step-3',
    order: 3,
    title: 'Chọn và lắp ghép các khối lệnh Scratch',
    detail: 'Biến từng ý trong kịch bản thành các khối lệnh Di chuyển, Nói, Lặp lại, Biến, Rẽ nhánh tương ứng.',
    example: 'Ví dụ: Ghép Đặt [Điểm] = 0, Lặp lại 3 lần, Di chuyển 80 bước, Thay đổi [Điểm] lượng 10.',
  },
  {
    id: 'step-4',
    order: 4,
    title: 'Chạy thử chương trình và sửa lỗi (nếu có)',
    detail: 'Quan sát nhân vật trên sân khấu, kiểm tra số bước, biến số và điều kiện Đúng/Sai rồi chỉnh sửa.',
    example: 'Ví dụ: Nếu nhân vật đi quá mép hoặc chưa cộng điểm, chỉnh lại số bước và vị trí khối lệnh.',
  },
  {
    id: 'step-5',
    order: 5,
    title: 'Hoàn thiện và lưu sản phẩm làm minh chứng',
    detail: 'Đặt tên sản phẩm, lưu tệp chương trình (.json) hoặc ảnh sân khấu (.svg) để chia sẻ với thầy cô.',
    example: 'Ví dụ: Bấm "Lưu chương trình (.json)" hoặc "Tải ảnh sân khấu (.svg)" ngay trên góc sân khấu.',
  },
];

export const LESSON_16_INITIAL_SCRAMBLED_STEP_IDS = [
  'step-3',
  'step-1',
  'step-5',
  'step-2',
  'step-4',
];

export interface Lesson16WorkspaceState {
  task1Order: string[];
  task2Blocks: ScratchBlock[];
  task2Vars: string[];
  task3Blocks: ScratchBlock[];
  task3Vars: string[];
  task3ProductTitle: string;
  task3Exported: boolean;
  task3LastExportFile: string | null;
  executedTasks: Record<string, boolean>;
}

export const LESSON_16_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'robot',
  startX: 70,
  startY: 195,
  startAngle: 0,
  landmarks: [
    { id: 'cong-truong', label: 'Góc 1: Cổng trường', x: 150, y: 195, icon: 'gate' },
    { id: 'thu-vien', label: 'Góc 2: Thư viện', x: 230, y: 195, icon: 'library' },
    { id: 'co-dich', label: 'Góc 3: Cờ đích', x: 310, y: 195, icon: 'flag' },
  ],
  guidePath: [
    { x: 70, y: 195 },
    { x: 310, y: 195 },
  ],
};

export const LESSON_16_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'cat',
  startX: 70,
  startY: 195,
  startAngle: 0,
  landmarks: [
    { id: 'cong-truong', label: 'Cổng trường', x: 150, y: 195, icon: 'gate' },
    { id: 'thu-vien', label: 'Thư viện', x: 230, y: 195, icon: 'library' },
    { id: 'co-dich', label: 'Cờ đích', x: 310, y: 195, icon: 'flag' },
  ],
};

export function createInitialLesson16Task2Blocks(): ScratchBlock[] {
  const sayHello = createScratchBlock('say', {
    text: 'Chào mừng đến ngôi trường thân yêu!',
  });
  const repeatLoop = createScratchBlock('repeat', {
    times: 3,
    children: [createScratchBlock('move_steps', { steps: 80 })],
  });
  return [sayHello, repeatLoop];
}

export function createInitialLesson16Task3Blocks(): ScratchBlock[] {
  return [];
}

export function createInitialLesson16WorkspaceState(): Lesson16WorkspaceState {
  return {
    task1Order: [...LESSON_16_INITIAL_SCRAMBLED_STEP_IDS],
    task2Blocks: createInitialLesson16Task2Blocks(),
    task2Vars: ['Số góc'],
    task3Blocks: createInitialLesson16Task3Blocks(),
    task3Vars: ['Điểm'],
    task3ProductTitle: 'Em yêu trường em',
    task3Exported: false,
    task3LastExportFile: null,
    executedTasks: {},
  };
}

export function createInitialLesson16TaskProgressMap(): Record<string, TaskProgress> {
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

// ===== DỮ LIỆU LUYỆN TẬP BÀI 16 =====
export interface Lesson16MatchScenarioItem {
  id: string;
  scenarioLine: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_16_SCENARIO_MATCH_GAME: Lesson16MatchScenarioItem[] = [
  {
    id: 'l16-sm-1',
    scenarioLine: 'Kịch bản: "Mèo đi qua 3 góc học tập giống hệt nhau, mỗi góc cách nhau 80 bước."',
    options: [
      'Cấu trúc lặp (Lặp lại 3 lần { Di chuyển 80 bước })',
      'Chỉ dùng khối Đợi 1 giây',
      'Chỉ dùng khối Nhấc bút vẽ',
    ],
    correctIndex: 0,
    explanation: 'Hành động di chuyển 80 bước lặp lại giống nhau 3 lần nên dùng khối Lặp lại cho gọn và dễ sửa.',
  },
  {
    id: 'l16-sm-2',
    scenarioLine: 'Kịch bản: "Mỗi khi thăm xong một góc học tập, cộng thêm 1 vào số góc đã tham quan."',
    options: [
      'Nhóm Chuyển động (Xoay phải 90°)',
      'Nhóm Các biến số (Thay đổi [Số góc] một lượng 1)',
      'Nhóm Bút vẽ (Chọn màu bút)',
    ],
    correctIndex: 1,
    explanation: 'Để ghi nhớ và tăng số lượng góc đã đi qua, ta dùng biến số kết hợp lệnh Thay đổi một lượng 1.',
  },
  {
    id: 'l16-sm-3',
    scenarioLine: 'Kịch bản: "Nếu nhân vật đã chạm Cờ đích thì vỗ tay chúc mừng; nếu chưa thì nhắc đi tiếp."',
    options: [
      'Cấu trúc rẽ nhánh (Nếu <Chạm Cờ đích> thì ... Nếu không ...)',
      'Cấu trúc tuần tự không có điều kiện',
      'Khối Đặt bút vẽ',
    ],
    correctIndex: 0,
    explanation: 'Có kiểm tra điều kiện Đúng/Sai để chọn giữa hai hành động nên dùng cấu trúc rẽ nhánh dạng đủ.',
  },
  {
    id: 'l16-sm-4',
    scenarioLine: 'Kịch bản: "Tính tổng điểm 2 phần thi bằng phép cộng rồi so sánh với mốc 10 điểm."',
    options: [
      'Nhóm Các phép toán (Biểu thức số học + Biểu thức so sánh)',
      'Chỉ dùng lệnh Đổi trang phục',
      'Chỉ dùng lệnh Nhảy lên cao',
    ],
    correctIndex: 0,
    explanation: 'Nhóm Các phép toán cung cấp cả biểu thức số học để tính tổng và biểu thức so sánh để xét mốc điểm.',
  },
];

// ===== 3 NHIỆM VỤ THỰC HÀNH BÀI 16 =====
export interface Lesson16TaskDef {
  id: 'task-1' | 'task-2' | 'task-3';
  order: number;
  title: string;
  difficulty: 'basic' | 'medium' | 'advanced';
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  stageConfig?: ScratchStageConfig;
  allowedBlockTypes?: ScratchBlockType[];
  suggestedVariableNames?: string[];
  sayPresets?: string[];
  hintLevels: {
    level1Direction: string;
    level2Focused: string;
    level3Steps: string[];
  };
  validate: (workspace: Lesson16WorkspaceState) => ValidationResult;
}

export const LESSON_16_TASKS: Lesson16TaskDef[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Sắp xếp đúng 5 bước từ kịch bản đến chương trình',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Trước khi bắt tay lập trình một sản phẩm hay, lập trình viên nhí cần thực hiện đúng trình tự các bước từ ý tưởng đến sản phẩm hoàn chỉnh. Hãy dùng nút Lên / Xuống để sắp xếp 5 thẻ bước dưới đây theo đúng thứ tự từ 1 đến 5 nhé!',
    objectives: [
      'Bước 1 và Bước 2: Xác định yêu cầu/nhân vật/sân khấu → Viết kịch bản chi tiết.',
      'Bước 3 và Bước 4: Chọn lắp ghép khối lệnh theo kịch bản → Chạy thử và sửa lỗi.',
      'Bước 5: Hoàn thiện và lưu tệp sản phẩm làm minh chứng.',
    ],
    guideText:
      'Bấm nút mũi tên Lên / Xuống ở bên phải từng thẻ để đưa 5 bước về đúng thứ tự từ 1 đến 5, rồi bấm Kiểm tra kết quả!',
    hintLevels: {
      level1Direction:
        'Hãy nghĩ xem mình phải làm gì ĐẦU TIÊN trước khi viết kịch bản và làm gì CUỐI CÙNG sau khi chạy thử xong nhé!',
      level2Focused:
        '3 bước đầu: 1. Xác định yêu cầu, nhân vật và sân khấu → 2. Viết kịch bản → 3. Chọn và lắp ghép khối lệnh Scratch.',
      level3Steps: [
        'Đưa "Xác định yêu cầu, nhân vật và sân khấu" lên vị trí 1 và "Viết kịch bản" lên vị trí 2.',
        'Đưa "Chọn và lắp ghép các khối lệnh Scratch" vào vị trí 3 và "Chạy thử chương trình và sửa lỗi" vào vị trí 4.',
        'Đưa "Hoàn thiện và lưu sản phẩm làm minh chứng" xuống vị trí số 5.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const order = workspace.task1Order;
      const step12Ok = order[0] === 'step-1' && order[1] === 'step-2';
      const step34Ok = order[2] === 'step-3' && order[3] === 'step-4';
      const step5Ok = order[4] === 'step-5';

      const steps: ValidationStepResult[] = [
        {
          label: 'Bước 1 (Xác định yêu cầu) và Bước 2 (Viết kịch bản) đúng vị trí đầu',
          done: step12Ok,
          skillKey: 'l16-analyze-scenario',
          skillLabel: 'Phân tích yêu cầu & viết kịch bản',
          errorFeedback:
            'Hãy đưa "Xác định yêu cầu, nhân vật và sân khấu" lên vị trí 1 và "Viết kịch bản" lên vị trí 2.',
          hintStep: 'Xếp Bước 1 (Xác định yêu cầu) rồi đến Bước 2 (Viết kịch bản).',
        },
        {
          label: 'Bước 3 (Lắp ghép khối lệnh) và Bước 4 (Chạy thử & sửa lỗi) đúng thứ tự',
          done: step34Ok,
          skillKey: 'l16-order-workflow',
          skillLabel: 'Quy trình 5 bước lập trình',
          errorFeedback:
            'Phải lắp ghép khối lệnh ở vị trí 3 rồi mới chạy thử và sửa lỗi ở vị trí 4 nhé!',
          hintStep: 'Xếp Bước 3 (Lắp ghép khối lệnh) trước Bước 4 (Chạy thử & sửa lỗi).',
        },
        {
          label: 'Bước 5 (Hoàn thiện và lưu sản phẩm) nằm ở vị trí cuối cùng',
          done: step5Ok,
          skillKey: 'l16-save-evidence',
          skillLabel: 'Lưu tệp minh chứng sản phẩm',
          errorFeedback:
            'Hãy chuyển bước "Hoàn thiện và lưu sản phẩm làm minh chứng" xuống vị trí số 5.',
          hintStep: 'Chuyển thẻ "Hoàn thiện và lưu sản phẩm" xuống cuối cùng.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Chính xác tuyệt đối! Em đã nắm vững quy trình 5 bước chuẩn từ kịch bản đến chương trình!'
          : 'Em hãy điều chỉnh lại các thẻ bước còn lệch vị trí nhé!',
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Hoàn thiện chương trình còn thiếu theo kịch bản',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Kịch bản: "Robot đặt biến [Số góc] = 0, chào các bạn, rồi lặp lại 3 lần việc đi tới từng góc trường (Di chuyển 80 bước, Phát âm thanh Chuông vui và tăng [Số góc] thêm 1). Sau vòng lặp, Robot nói giá trị biến [Số góc] (bằng 3)!" Hiện chương trình mới có lời chào và lệnh Di chuyển trong vòng lặp — em hãy bổ sung các khối lệnh còn thiếu!',
    objectives: [
      'Bước 1: Thêm "Đặt [Số góc] thành 0" ở phía trên vòng lặp (bên ngoài vòng lặp).',
      'Bước 2: Bấm "+ Vào vòng lặp" trên khối "Lặp lại 3 lần" để bổ sung "Phát âm thanh" và "Thay đổi [Số góc] một lượng 1".',
      'Bước 3: Thêm "Nói giá trị biến [Số góc]" ở cuối chương trình (bên ngoài vòng lặp) để báo đúng số 3.',
    ],
    guideText:
      'Đọc kỹ kịch bản và so sánh với 2 khối lệnh có sẵn để bổ sung đúng 4 khối còn thiếu!',
    stageConfig: LESSON_16_TASK2_STAGE,
    allowedBlockTypes: [
      'set_var',
      'change_var',
      'say_var',
      'repeat',
      'move_steps',
      'say',
      'play_sound',
      'jump',
      'wait',
    ],
    suggestedVariableNames: ['Số góc'],
    sayPresets: ['Chào mừng đến ngôi trường thân yêu!', 'Đã thăm đủ 3 góc trường!'],
    hintLevels: {
      level1Direction:
        'Chương trình đang thiếu 3 chỗ: (1) Đặt [Số góc] = 0 ở đầu; (2) Phát âm thanh + Thay đổi [Số góc] lượng 1 bên trong vòng lặp; (3) Nói giá trị biến [Số góc] ở cuối.',
      level2Focused:
        'Bấm nút "+ Vào vòng lặp" trên khối "Lặp lại 3 lần" có sẵn rồi chọn "Phát âm thanh" và "Thay đổi [Số góc] lượng 1".',
      level3Steps: [
        'Thêm "Đặt [Số góc] thành 0" và bấm mũi tên Lên để đưa lên phía trên khối Lặp lại 3 lần.',
        'Bấm "+ Vào vòng lặp" trên khối "Lặp lại 3 lần" rồi thêm "Phát âm thanh" và "Thay đổi [Số góc] lượng 1".',
        'Bấm "Ra ngoài" và thêm "Nói giá trị biến [Số góc]" ở dưới cùng rồi bấm Chạy kiểm tra.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task2Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_16_TASK2_STAGE);

      const hasInitZero = summary.actionSequence.some(
        (a) => a.type === 'set_var' && !a.insideRepeat && a.varValue === 0
      );
      const countVar =
        summary.actionSequence.find((a) => a.type === 'set_var')?.varName ||
        workspace.task2Vars[0] ||
        'Số góc';

      const loopComplete =
        summary.repeatBlocks.some(
          (rb) =>
            rb.times === 3 &&
            rb.childTypes.includes('move_steps') &&
            rb.childTypes.includes('change_var') &&
            (rb.childTypes.includes('play_sound') || rb.childTypes.includes('jump'))
        ) && summary.visitedLandmarksOrder.length >= 3;

      const finalIs3 = summary.finalVariables[countVar] === 3;
      const spoke3 =
        summary.actionSequence.some(
          (a) => a.type === 'say_var' && a.varName === countVar && !a.insideRepeat
        ) && summary.speechHistory.some((msg) => msg.includes('3'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Đã bổ sung "Đặt [Số góc] thành 0" phía trước vòng lặp',
          done: hasInitZero,
          skillKey: 'l16-complete-program',
          skillLabel: 'Hoàn thiện chương trình còn thiếu',
          errorFeedback:
            'Hãy thêm khối "Đặt [Số góc] thành 0" và đưa lên trên khối Lặp lại 3 lần.',
          hintStep: 'Thêm "Đặt [Số góc] thành 0" phía trên khối Lặp lại.',
        },
        {
          label: 'Trong "Lặp lại 3 lần" có đủ Di chuyển, Âm thanh/Nhảy, Tăng biến và đi qua 3 góc trường',
          done: loopComplete,
          skillKey: 'l16-complete-program',
          skillLabel: 'Hoàn thiện chương trình còn thiếu',
          errorFeedback:
            'Bấm "+ Vào vòng lặp" trên khối Lặp lại 3 lần để thêm "Phát âm thanh" và "Thay đổi [Số góc] lượng 1".',
          hintStep: 'Chèn "Phát âm thanh" và "Thay đổi [Số góc] lượng 1" vào trong "Lặp lại 3 lần".',
        },
        {
          label: 'Giá trị biến [Số góc] sau khi chạy đạt đúng 3',
          done: finalIs3,
          skillKey: 'l16-complete-program',
          skillLabel: 'Hoàn thiện chương trình còn thiếu',
          errorFeedback: `Hiện tại biến "${countVar}" có giá trị là ${summary.finalVariables[countVar] ?? 'chưa đặt'}. Hãy kiểm tra khởi tạo = 0 và cộng 1 mỗi vòng lặp.`,
          hintStep: 'Kiểm tra khởi tạo = 0 và tăng 1 mỗi vòng lặp để đạt đúng 3.',
        },
        {
          label: 'Cuối chương trình có "Nói giá trị biến [Số góc]" hiển thị số 3',
          done: spoke3,
          skillKey: 'l16-complete-program',
          skillLabel: 'Hoàn thiện chương trình còn thiếu',
          errorFeedback:
            'Thêm khối "Nói giá trị biến [Số góc]" ở dưới cùng (bên ngoài vòng lặp).',
          hintStep: 'Bấm "Ra ngoài" và thêm "Nói giá trị biến [Số góc]" ở cuối cùng.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã phát hiện và bổ sung đầy đủ các khối lệnh còn thiếu để hoàn thiện đúng kịch bản!'
          : 'Em hãy xem lại các khối còn thiếu theo gợi ý nhé!',
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Tạo sản phẩm lập trình chủ đề "Em yêu trường em"',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Hãy tự sáng tạo một chương trình Scratch hoàn chỉnh chủ đề "Em yêu trường em" tại sân trường: Mèo Scratch giới thiệu ngôi trường, thực hiện hành trình khám phá (dùng Lặp lại), kết hợp Biến số hoặc Rẽ nhánh/Biểu thức, có Âm thanh/Bút vẽ/Đổi trang phục sinh động, và bấm Lưu tệp sản phẩm (.json hoặc .svg) để làm minh chứng nộp cho cô giáo!',
    objectives: [
      'Bước 1: Có lời giới thiệu của nhân vật về trường lớp (khối Nói).',
      'Bước 2: Có khối "Lặp lại" (≥ 2 lần) kết hợp di chuyển / nhảy / vẽ và ít nhất 1 cấu trúc Biến số, Rẽ nhánh hoặc Biểu thức.',
      'Bước 3: Có hiệu ứng sinh động (Âm thanh / Đổi trang phục / Bút vẽ) và bấm Lưu minh chứng (.json hoặc .svg).',
    ],
    guideText:
      'Thỏa sức sáng tạo chương trình "Em yêu trường em" và đừng quên bấm nút "Lưu chương trình (.json)" hoặc "Tải ảnh sân khấu (.svg)" ngay dưới sân khấu nhé!',
    stageConfig: LESSON_16_TASK3_STAGE,
    allowedBlockTypes: [
      'move_steps',
      'turn_right',
      'turn_left',
      'jump',
      'say',
      'say_var',
      'say_expr',
      'change_costume',
      'play_sound',
      'pen_down',
      'pen_up',
      'set_pen_color',
      'wait',
      'repeat',
      'if_then',
      'if_then_else',
      'set_var',
      'change_var',
      'set_var_expr',
    ],
    suggestedVariableNames: ['Điểm', 'Ngôi sao', 'Số góc'],
    sayPresets: [
      'Em yêu Trường Tiểu học Thuận Giao!',
      'Chào mừng các bạn đến sân trường em!',
      'Cùng khám phá thư viện và sân trường nhé!',
      'Chúc mừng hành trình khám phá hoàn thành!',
    ],
    hintLevels: {
      level1Direction:
        'Gợi ý kịch bản mẫu: Đặt [Điểm] = 0 → Nói "Em yêu Trường Tiểu học Thuận Giao!" → Lặp lại 3 lần { Di chuyển 80 bước, Phát âm thanh Chuông vui, Thay đổi [Điểm] lượng 10 } → Nói giá trị biến [Điểm].',
      level2Focused:
        'Đảm bảo đủ 4 phần trong chương trình (Lời nói + Lặp lại có di chuyển/nhảy/vẽ + Biến/Rẽ nhánh/Biểu thức + Âm thanh/Trang phục/Bút vẽ) rồi bấm Lưu minh chứng (.json hoặc .svg).',
      level3Steps: [
        'Thêm "Đặt [Điểm] thành 0" và "Nói: Em yêu Trường Tiểu học Thuận Giao!".',
        'Thêm "Lặp lại 3 lần", bên trong ghép: Di chuyển 80 bước, Phát âm thanh Chuông vui, Thay đổi [Điểm] lượng 10.',
        'Bấm "Ra ngoài", thêm "Nói giá trị biến [Điểm]" rồi bấm Chạy xem kết quả.',
        'Bấm nút "Lưu chương trình (.json)" hoặc "Tải ảnh sân khấu (.svg)" ở khung dưới sân khấu để lưu minh chứng.',
      ],
    },
    validate: (workspace): ValidationResult => {
      const blocks = workspace.task3Blocks;
      const summary = simulateScratchProgram(blocks, LESSON_16_TASK3_STAGE);

      const hasGreeting = summary.speechHistory.length >= 1;
      const hasActiveLoop =
        summary.hasRepeatBlock &&
        summary.repeatBlocks.some((rb) => rb.times >= 2 && rb.childCount >= 1) &&
        (summary.totalDistanceMoved >= 60 ||
          summary.geometry.drawnSegmentCount >= 2 ||
          summary.jumpCount >= 2);
      const hasAdvancedStructure =
        summary.hasVariableBlock ||
        summary.hasIfBlock ||
        summary.hasIfElseBlock ||
        summary.hasExpressionBlock;
      const hasVividEffect =
        summary.soundsPlayed.length >= 1 ||
        summary.costumeChanges >= 1 ||
        summary.geometry.drawnSegmentCount >= 1;
      const hasSavedEvidence = workspace.task3Exported;

      const steps: ValidationStepResult[] = [
        {
          label: 'Có lời giới thiệu / thông điệp của nhân vật về chủ đề "Em yêu trường em"',
          done: hasGreeting,
          skillKey: 'l16-design-product',
          skillLabel: 'Tạo sản phẩm "Em yêu trường em"',
          errorFeedback:
            'Hãy thêm ít nhất 1 khối Nói lời chào/giới thiệu trường lớp của em.',
          hintStep: 'Thêm khối Nói "Em yêu Trường Tiểu học Thuận Giao!".',
        },
        {
          label: 'Có khối Lặp lại (≥ 2 lần) kết hợp di chuyển, nhảy hoặc vẽ trên sân khấu',
          done: hasActiveLoop,
          skillKey: 'l16-design-product',
          skillLabel: 'Tạo sản phẩm "Em yêu trường em"',
          errorFeedback:
            'Hãy ghép khối "Lặp lại" với lệnh Di chuyển, Nhảy hoặc Bút vẽ bên trong.',
          hintStep: 'Thêm "Lặp lại 3 lần" chứa Di chuyển 80 bước.',
        },
        {
          label: 'Có vận dụng Biến số, Cấu trúc rẽ nhánh hoặc Biểu thức đã học',
          done: hasAdvancedStructure,
          skillKey: 'l16-design-product',
          skillLabel: 'Tạo sản phẩm "Em yêu trường em"',
          errorFeedback:
            'Hãy thêm ít nhất 1 khối Biến (Đặt/Thay đổi biến), Rẽ nhánh (Nếu... thì) hoặc Biểu thức số học.',
          hintStep: 'Thêm khối Biến (Đặt/Thay đổi [Điểm]) hoặc khối Nếu ... thì.',
        },
        {
          label: 'Có yếu tố sinh động: Âm thanh, Đổi trang phục hoặc Bút vẽ',
          done: hasVividEffect,
          skillKey: 'l16-design-product',
          skillLabel: 'Tạo sản phẩm "Em yêu trường em"',
          errorFeedback:
            'Thêm khối Phát âm thanh, Đổi trang phục hoặc Đặt bút vẽ để sản phẩm thêm sinh động nhé!',
          hintStep: 'Thêm khối "Phát âm thanh" hoặc "Đổi trang phục".',
        },
        {
          label: 'Đã bấm lưu minh chứng sản phẩm (.json hoặc ảnh sân khấu .svg)',
          done: hasSavedEvidence,
          skillKey: 'l16-save-evidence',
          skillLabel: 'Lưu tệp minh chứng sản phẩm',
          errorFeedback:
            'Hãy bấm nút "Lưu chương trình (.json)" hoặc "Tải ảnh sân khấu (.svg)" ở khung dưới sân khấu để lưu bài nộp nhé!',
          hintStep: 'Bấm nút "Lưu chương trình (.json)" hoặc "Tải ảnh sân khấu (.svg)" dưới sân khấu.',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? `Chúc mừng em đã hoàn thiện xuất sắc sản phẩm "${workspace.task3ProductTitle || 'Em yêu trường em'}" và lưu minh chứng đầy đủ!`
          : 'Sản phẩm của em đã có nhiều điểm hay — hãy hoàn thiện các tiêu chí còn lại nhé!',
      };
    },
  },
];

// ===== TỰ ĐÁNH GIÁ & TRẮC NGHIỆM BÀI 16 =====
export interface Lesson16SelfCheckSkill {
  id: string;
  skillKey: Lesson16SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_16_SELF_CHECK_SKILLS: Lesson16SelfCheckSkill[] = [
  {
    id: 'l16-sc-1',
    skillKey: 'l16-analyze-scenario',
    statement: 'Em biết xác định nhân vật, bối cảnh và liệt kê kịch bản hành động trước khi lập trình.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l16-sc-2',
    skillKey: 'l16-order-workflow',
    statement: 'Em nhớ và thực hiện đúng 5 bước từ kịch bản đến chương trình hoàn chỉnh.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l16-sc-3',
    skillKey: 'l16-complete-program',
    statement: 'Em đọc được chương trình có sẵn, phát hiện khối lệnh còn thiếu và bổ sung chính xác.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l16-sc-4',
    skillKey: 'l16-design-product',
    statement: 'Em tự thiết kế được chương trình chủ đề "Em yêu trường em" kết hợp tuần tự, lặp và biến/rẽ nhánh.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
  {
    id: 'l16-sc-5',
    skillKey: 'l16-save-evidence',
    statement: 'Em biết chạy thử, sửa lỗi và lưu tệp chương trình (.json) hoặc ảnh sân khấu (.svg) làm minh chứng.',
    reviewTab: 'tasks',
    reviewLabel: 'Kiểm tra lại Nhiệm vụ 3',
  },
];

export interface Lesson16QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson16SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_16_FINAL_QUIZ: Lesson16QuizQuestion[] = [
  {
    id: 'l16-q1',
    prompt: 'Khi bắt đầu tạo một chương trình mới theo chủ đề, việc đầu tiên em nên làm là gì?',
    options: [
      'Kéo ngẫu nhiên thật nhiều khối lệnh vào vùng lập trình',
      'Xác định yêu cầu, nhân vật, sân khấu và viết kịch bản hành động theo thứ tự',
      'Lưu tệp trắng ngay lập tức',
      'Tắt âm thanh máy tính',
    ],
    correctIndex: 1,
    explanation: 'Phân tích yêu cầu và viết kịch bản rõ ràng giúp việc chọn khối lệnh nhanh, đúng và ít sai sót.',
    relatedSkillKey: 'l16-analyze-scenario',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l16-q2',
    prompt: 'Thứ tự nào sau đây đúng với quy trình từ kịch bản đến chương trình?',
    options: [
      'Lưu sản phẩm → Chạy thử → Viết kịch bản → Lắp ghép lệnh',
      'Xác định yêu cầu → Viết kịch bản → Lắp ghép khối lệnh → Chạy thử & sửa lỗi → Lưu sản phẩm',
      'Lắp ghép khối lệnh → Xóa hết → Xác định yêu cầu',
      'Chạy thử → Viết kịch bản → Lắp ghép khối lệnh',
    ],
    correctIndex: 1,
    explanation: 'Quy trình chuẩn đi từ phân tích yêu cầu, viết kịch bản, lắp ghép lệnh, chạy thử sửa lỗi rồi mới hoàn thiện và lưu sản phẩm.',
    relatedSkillKey: 'l16-order-workflow',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 1',
  },
  {
    id: 'l16-q3',
    prompt: 'Khi chạy thử chương trình theo kịch bản mà thấy nhân vật chưa đếm đúng số góc đã đi qua, em nên làm gì?',
    options: [
      'Bỏ qua không cần kiểm tra',
      'So sánh lại các khối lệnh biến (Đặt = 0, Thay đổi +1 trong vòng lặp) với kịch bản để sửa lỗi',
      'Đổi màu áo nhân vật',
      'Xóa toàn bộ sân khấu',
    ],
    correctIndex: 1,
    explanation: 'Đối chiếu chương trình với kịch bản giúp tìm đúng khối còn thiếu hoặc đặt sai vị trí để sửa kịp thời.',
    relatedSkillKey: 'l16-complete-program',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 2',
  },
  {
    id: 'l16-q4',
    prompt: 'Để tạo sản phẩm "Em yêu trường em" sinh động và ngắn gọn khi nhân vật đi qua 3 điểm giống nhau, em nên kết hợp những cấu trúc nào?',
    options: [
      'Tuần tự, Lặp lại, Biến số hoặc Rẽ nhánh cùng Lời nói và Âm thanh',
      'Chỉ dùng duy nhất 1 khối Đợi 1 giây',
      'Không cần dùng bất kỳ khối Chuyển động hay Hiển thị nào',
      'Chỉ dùng khối Nhấc bút vẽ',
    ],
    correctIndex: 0,
    explanation: 'Kết hợp các cấu trúc đã học ở Chủ đề 6 giúp chương trình vừa ngắn gọn, thông minh vừa sinh động.',
    relatedSkillKey: 'l16-design-product',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 3',
  },
  {
    id: 'l16-q5',
    prompt: 'Vì sao bước cuối cùng em nên lưu tệp chương trình (.json) hoặc ảnh sân khấu (.svg)?',
    options: [
      'Để có minh chứng lưu trữ sản phẩm học tập, dễ chia sẻ và nộp cho giáo viên',
      'Để xóa hết kết quả thực hành cũ',
      'Vì nếu không lưu thì máy tính sẽ tắt ngay',
      'Không có tác dụng gì',
    ],
    correctIndex: 0,
    explanation: 'Lưu tệp chương trình và ảnh sân khấu giúp lưu giữ thành quả sáng tạo và cung cấp minh chứng thực hành rõ ràng.',
    relatedSkillKey: 'l16-save-evidence',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Nhiệm vụ 3',
  },
];
