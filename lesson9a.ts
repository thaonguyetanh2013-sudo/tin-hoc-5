import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';
import { GraphicsCanvasState } from './lesson8a';

export const LESSON_9A_CRITERIA_VERSION = 'bai-9a-v1';

export type Lesson9ASkillKey =
  | 'l9a-plan-product'
  | 'l9a-combine-shapes'
  | 'l9a-add-text-message'
  | 'l9a-refine-layout'
  | 'l9a-export-save-product';

export interface Lesson9ASkillDef {
  key: Lesson9ASkillKey;
  label: string;
  description: string;
}

export const LESSON_9A_SKILLS: Lesson9ASkillDef[] = [
  {
    key: 'l9a-plan-product',
    label: 'Xác định ý tưởng và bố cục sản phẩm đồ họa số',
    description:
      'Biết chọn màu nền, hình minh họa và thông điệp phù hợp với loại sản phẩm (thiệp chúc mừng, nhãn dán, áp phích).',
  },
  {
    key: 'l9a-combine-shapes',
    label: 'Kết hợp đa dạng hình mẫu và nét vẽ tạo hình sinh động',
    description:
      'Phối hợp nhiều hình cơ bản (chữ nhật, tròn, tam giác, ngôi sao) và nét vẽ tự do thành hình ảnh có ý nghĩa.',
  },
  {
    key: 'l9a-add-text-message',
    label: 'Chèn chữ thông điệp ngắn gọn, nổi bật và dễ đọc',
    description:
      'Sử dụng công cụ Chèn chữ (Text) tạo tiêu đề và lời chúc rõ ràng, tương phản tốt với màu nền.',
  },
  {
    key: 'l9a-refine-layout',
    label: 'Tinh chỉnh kích thước, nhân bản và căn chỉnh bố cục hài hòa',
    description:
      'Biết dùng công cụ Chọn, Nhân bản (Duplicate), Phóng to/Thu nhỏ và phối ≥ 3 màu hài hòa cho sản phẩm.',
  },
  {
    key: 'l9a-export-save-product',
    label: 'Đặt tên tệp khoa học và lưu/xuất sản phẩm đồ họa số',
    description:
      'Đặt tên tệp sản phẩm rõ chủ đề (vd: Thiep_20_11.png, Ap_phich_CN5.png) và lưu trữ đúng cách.',
  },
];

export interface Lesson9AWorkspaceState {
  task1Canvas: GraphicsCanvasState;
  task2Canvas: GraphicsCanvasState;
  task3Canvas: GraphicsCanvasState;
}

// ===== BƯỚC 1: KHÁM PHÁ — QUY TRÌNH TẠO SẢN PHẨM SỐ ĐỒ HỌA =====
export type Lesson9AExploreStepId =
  | 'idea'
  | 'background'
  | 'shapes'
  | 'text-msg'
  | 'save-share';

export interface Lesson9AExploreStep {
  id: Lesson9AExploreStepId;
  order: string;
  shortLabel: string;
  title: string;
  summary: string;
  robotExplain: string;
  tip: string;
}

export const LESSON_9A_EXPLORE_STEPS: Lesson9AExploreStep[] = [
  {
    id: 'idea',
    order: 'Bước 1',
    shortLabel: 'Chọn chủ đề & ý tưởng',
    title: 'Xác định sản phẩm số cần làm cho ai và để làm gì',
    summary:
      'Sản phẩm đồ họa quen thuộc với học sinh lớp 5 gồm: Thiệp chúc mừng, Nhãn dán góc học tập, Biển báo xanh, Áp phích ngày hội.',
    robotExplain:
      'Khi biết rõ sản phẩm tặng thầy cô ngày 20/11 hay cổ động bảo vệ môi trường, em sẽ dễ dàng chọn hình vẽ, màu sắc và câu chữ thật đúng ý!',
    tip: 'Một sản phẩm đồ họa tốt luôn trả lời được 2 câu hỏi: "Hình gì nổi bật?" và "Thông điệp gì muốn gửi gắm?".',
  },
  {
    id: 'background',
    order: 'Bước 2',
    shortLabel: 'Chọn nền & phối màu',
    title: 'Chọn màu nền dịu sáng và 3–4 màu chủ đạo hài hòa',
    summary:
      'Màu nền tạo cảm xúc ngay cho sản phẩm: Hồng phấn/Kem nắng cho thiệp chúc mừng; Xanh lá nhạt/Xanh trời cho áp phích môi trường & công nghệ.',
    robotExplain:
      'Bí quyết thiết kế đẹp là tạo độ tương phản: nền sáng thì dùng chữ màu đậm (Đỏ, Xanh dương, Đen, Tím) để đứng từ xa vẫn đọc rõ!',
    tip: 'Tránh để chữ màu vàng nhạt trên nền trắng hoặc chữ đen trên nền quá tối.',
  },
  {
    id: 'shapes',
    order: 'Bước 3',
    shortLabel: 'Tạo hình & Nhân bản',
    title: 'Kết hợp hình mẫu cơ bản, nét vẽ tự do và Nhân bản chi tiết',
    summary:
      'Ghép nhiều hình khối thành bông hoa, cây xanh, ngôi sao, khung viền; dùng nút Nhân bản (Duplicate) để tạo nhanh các hình giống nhau.',
    robotExplain:
      'Khi muốn trang trí 2–3 ngôi sao hoặc nhiều tán cây đều nhau trên áp phích, em chỉ cần vẽ 1 hình đẹp rồi chọn và bấm nút "Nhân bản" — vừa nhanh vừa đều tăm tắp!',
    tip: 'Dùng các nút Phóng to / Thu nhỏ và Đưa lên trên / Xuống dưới để hình không che mất chữ.',
  },
  {
    id: 'text-msg',
    order: 'Bước 4',
    shortLabel: 'Chèn chữ thông điệp',
    title: 'Dùng công cụ Chèn chữ (Text) thêm Tiêu đề và Lời chúc',
    summary:
      'Chữ trên thiệp và áp phích cần ngắn gọn, cỡ chữ đủ lớn, nổi bật và đặt ở vị trí thoáng đẹp.',
    robotExplain:
      'Trên áp phích, dòng Tiêu đề chính nên để cỡ chữ lớn (24–28), còn dòng tên lớp/trường bên dưới để cỡ nhỏ hơn (16–18) để tạo phân cấp rõ ràng!',
    tip: 'Nhớ kiểm tra dấu tiếng Việt và chính tả trước khi hoàn tất sản phẩm nhé!',
  },
  {
    id: 'save-share',
    order: 'Bước 5',
    shortLabel: 'Rà soát & Lưu sản phẩm',
    title: 'Đặt tên tệp rõ nghĩa, lưu bài và tôn trọng bản quyền',
    summary:
      'Đặt tên tệp gắn với sản phẩm (vd: Thiep_20_11_lop5.png), bấm Lưu sản phẩm (và có thể tải tệp ảnh SVG về máy để chia sẻ cho thầy cô).',
    robotExplain:
      'Sản phẩm em tự vẽ bằng phần mềm đồ họa là tác phẩm sáng tạo của chính em! Khi chia sẻ cùng bạn bè, em có thể ghi tên lớp ở góc nhỏ và tự hào về sản phẩm số do mình tạo ra.',
    tip: 'Luôn bấm Lưu sản phẩm trước khi bấm Kiểm tra kết quả!',
  },
];

export const LESSON_9A_EXPLORE_SITUATION = {
  title: 'Tình huống khởi động: Thiết kế tấm Thiệp 20/11 tặng cô giáo',
  story:
    'Nhân dịp 20/11, bạn Hà vẽ xong 3 bông hoa và 2 ngôi sao trên nền hồng phấn rất xinh, nhưng nhìn vào tấm thiệp mọi người chưa biết đây là thiệp chúc mừng nhân dịp gì và của ai gửi tặng.',
  question: 'Bạn Hà nên bổ sung bước nào để tấm thiệp trở thành sản phẩm số hoàn chỉnh?',
  choices: [
    {
      id: 'l9a-exp-a',
      label:
        'Dùng công cụ Chèn chữ (Text) viết lời chúc ngắn gọn (vd: "Chúc mừng 20/11"), căn chỉnh vị trí thoáng đẹp rồi đặt tên tệp rõ nghĩa để lưu.',
      isCorrect: true,
      feedback:
        'Chính xác! Kết hợp hình ảnh trang trí với lời chúc rõ ràng và lưu tệp đúng tên sẽ hoàn thiện tấm thiệp số ý nghĩa.',
    },
    {
      id: 'l9a-exp-b',
      label: 'Vẽ thêm thật nhiều hình vuông che kín hết các bông hoa cũ.',
      isCorrect: false,
      feedback: 'Vẽ che kín hoa làm mất công sức trước đó và vẫn chưa có lời chúc 20/11.',
    },
    {
      id: 'l9a-exp-c',
      label: 'Để trống không cần chữ và đóng phần mềm mà không lưu.',
      isCorrect: false,
      feedback: 'Nếu không lưu tệp, toàn bộ tấm thiệp em vẽ sẽ bị mất.',
    },
  ],
};

export const LESSON_9A_REAL_PC_ACTIVITY = {
  title: 'Thực hành sáng tạo sản phẩm số trên máy tính phòng Tin học',
  subtitle:
    'Sau khi hoàn thành 3 sản phẩm mẫu (Thiệp 20/11, Biển báo Xanh, Áp phích Ngày hội), em có thể:',
  steps: [
    'Bấm nút "Tải ảnh sản phẩm (.svg)" ngay trên Xưởng vẽ mô phỏng để lưu tác phẩm về máy tính và mở xem bằng trình duyệt.',
    'Thử sáng tạo thêm 1 tấm thiệp sinh nhật hoặc thời khóa biểu trên phần mềm đồ họa của phòng máy (Paint / Inkscape).',
    'Sắp xếp các tệp sản phẩm số vào đúng thư mục "San_pham_do_hoa" trong cây thư mục môn Tin học (ôn lại Bài 4).',
  ],
  note: 'Nhắc em: Giữ bố cục thoáng, chữ dễ đọc và không sao chép hình có bản quyền cấm dùng (Bài 5).',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI) =====
export const LESSON_9A_MATCH_PRODUCTS = [
  {
    id: 'l9a-m1',
    productName: 'Thiệp chúc mừng 20/11',
    targetNeedId: 'n-card',
    explanation: 'Cần màu nền ấm áp, hình hoa/ngôi sao trang trí và lời chúc ngắn gọn trang trọng.',
  },
  {
    id: 'l9a-m2',
    productName: 'Nhãn dán / Biển báo "Lớp học xanh"',
    targetNeedId: 'n-eco',
    explanation: 'Cần hình cây xanh/thùng rác thân thiện và câu nhắc nhở ngắn, dễ đọc từ xa.',
  },
  {
    id: 'l9a-m3',
    productName: 'Áp phích "Ngày hội Công nghệ"',
    targetNeedId: 'n-poster',
    explanation: 'Cần tiêu đề lớn nổi bật, nhiều hình khối sáng tạo và dòng tên trường/lớp rõ ràng.',
  },
  {
    id: 'l9a-m4',
    productName: 'Nút Nhân bản (Duplicate)',
    targetNeedId: 'n-dup',
    explanation: 'Tạo nhanh nhiều chi tiết trang trí giống hệt nhau (ngôi sao, cánh hoa, tán lá).',
  },
  {
    id: 'l9a-m5',
    productName: 'Lưu tệp rõ nghĩa (.png / .svg)',
    targetNeedId: 'n-save',
    explanation: 'Hoàn tất quy trình tạo sản phẩm số để chia sẻ hoặc nộp cho cô giáo.',
  },
];

export const LESSON_9A_MATCH_NEEDS = [
  { id: 'n-dup', label: 'Sao chép nhanh đối tượng đã vẽ cho đều và đẹp' },
  { id: 'n-card', label: 'Nền dịu ấm + hình trang trí + lời chúc gửi thầy cô' },
  { id: 'n-save', label: 'Đặt tên tệp đúng chủ đề để bảo quản và chia sẻ sản phẩm' },
  { id: 'n-poster', label: 'Tiêu đề lớn + hình khối đa dạng + thông tin sự kiện lớp/trường' },
  { id: 'n-eco', label: 'Hình cây xanh/môi trường + thông điệp nhắc nhở ngắn gọn' },
];

export const LESSON_9A_CLASSIFY_BUCKETS: {
  id: 'good-design' | 'bad-design';
  title: string;
  hint: string;
}[] = [
  {
    id: 'good-design',
    title: 'Thiết kế sản phẩm số hài hòa (Nên áp dụng)',
    hint: 'Rõ thông điệp, màu tương phản dễ đọc, bố cục cân đối',
  },
  {
    id: 'bad-design',
    title: 'Lỗi thiết kế cần tránh',
    hint: 'Rối mắt, khó đọc chữ hoặc thiếu bước hoàn thiện',
  },
];

export const LESSON_9A_CLASSIFY_CARDS: {
  id: string;
  text: string;
  correctBucket: 'good-design' | 'bad-design';
  explanation: string;
}[] = [
  {
    id: 'l9a-c1',
    text: 'Đặt chữ tiêu đề màu đỏ thẫm/xanh đậm trên nền kem nắng hoặc xanh trời nhạt.',
    correctBucket: 'good-design',
    explanation: 'Độ tương phản tốt giúp người xem đọc thông điệp ngay lập tức.',
  },
  {
    id: 'l9a-c2',
    text: 'Viết chữ màu vàng nhạt đè lên nền màu trắng hoặc kem nhạt.',
    correctBucket: 'bad-design',
    explanation: 'Màu chữ và màu nền quá gần nhau làm chữ bị mờ, rất khó đọc.',
  },
  {
    id: 'l9a-c3',
    text: 'Dùng nút Nhân bản để tạo 3 ngôi sao đều nhau ở góc trên tấm thiệp.',
    correctBucket: 'good-design',
    explanation: 'Nhân bản giúp tiết kiệm thời gian và giữ kích thước chi tiết đồng đều.',
  },
  {
    id: 'l9a-c4',
    text: 'Vẽ chồng 10 hình khối đè kín lên dòng chữ lời chúc.',
    correctBucket: 'bad-design',
    explanation: 'Hình trang trí không nên che khuất nội dung chữ quan trọng.',
  },
  {
    id: 'l9a-c5',
    text: 'Lưu sản phẩm với tên "Ap_phich_Cong_nghe_5.png" sau khi kiểm tra bố cục.',
    correctBucket: 'good-design',
    explanation: 'Đặt tên rõ nghĩa và kiểm tra lại sản phẩm là bước kết thúc chuẩn mực.',
  },
  {
    id: 'l9a-c6',
    text: 'Bỏ quên không gõ chữ thông điệp trên tấm áp phích tuyên truyền.',
    correctBucket: 'bad-design',
    explanation: 'Áp phích tuyên truyền cần có thông điệp ngắn gọn để người xem hiểu mục đích.',
  },
];

export const LESSON_9A_SITUATION_QUIZ: {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}[] = [
  {
    id: 'l9a-sit-1',
    situation:
      'Tình huống 1: Khi thiết kế Biển báo "Giữ gìn lớp học xanh", em nên viết câu chữ thế nào để bạn nào đi ngang qua cũng đọc kịp?',
    options: [
      'Ngắn gọn, rõ ý, cỡ chữ to và màu đậm nổi bật trên nền sáng.',
      'Viết một bài văn dài 20 dòng với cỡ chữ siêu nhỏ.',
      'Không viết chữ nào cả.',
      'Đặt dòng chữ trùng màu với màu nền.',
    ],
    correctIndex: 0,
    explanation:
      'Thông điệp trên biển báo và áp phích cần ngắn gọn, cỡ chữ lớn và độ tương phản cao.',
  },
  {
    id: 'l9a-sit-2',
    situation:
      'Tình huống 2: Em đã vẽ một ngôi sao vàng rất đẹp và muốn có thêm 2 ngôi sao giống hệt kích thước như thế để trang trí thiệp. Cách nhanh nhất là gì?',
    options: [
      'Chọn ngôi sao đó rồi bấm nút Nhân bản (Duplicate) 2 lần và kéo sang vị trí đẹp.',
      'Tắt máy mở lại.',
      'Dùng Bút vẽ tự do vẽ lại từ đầu cho giống y hệt.',
      'Đổi màu nền sang màu đen.',
    ],
    correctIndex: 0,
    explanation:
      'Nhân bản đối tượng giúp tạo bản sao y hệt nhanh chóng và đều đẹp.',
  },
  {
    id: 'l9a-sit-3',
    situation:
      'Tình huống 3: Nếu một hình chữ nhật khung nền vô tình che mất dòng chữ tiêu đề, em xử lí thế nào trong phần mềm đồ họa?',
    options: [
      'Chọn dòng chữ bấm "Đưa lên trên" (hoặc chọn khung nền bấm "Đưa xuống dưới").',
      'Xóa hết cả áp phích làm lại.',
      'Đổi tên tệp thành "Khong_co_chu.png".',
      'Để nguyên như vậy nộp bài.',
    ],
    correctIndex: 0,
    explanation:
      'Điều chỉnh thứ tự lớp (Đưa lên trên / Xuống dưới) giúp chữ luôn hiển thị rõ phía trước khung nền.',
  },
  {
    id: 'l9a-sit-4',
    situation:
      'Tình huống 4: Điều nào thể hiện em là người sáng tạo sản phẩm số có trách nhiệm?',
    options: [
      'Tự thiết kế hình và lời chúc bằng ý tưởng của mình, lưu tệp rõ tên và không lấy tranh cấm sao chép của người khác.',
      'Lấy nguyên tranh có bản quyền của họa sĩ khác, xóa chữ kí rồi ghi tên mình.',
      'Viết câu chữ trêu chọc bạn bè lên áp phích.',
      'Lưu tệp không đặt tên rõ ràng ở máy dùng chung.',
    ],
    correctIndex: 0,
    explanation:
      'Tự sáng tạo, ứng xử văn minh và tôn trọng bản quyền là phẩm chất quan trọng của công dân số nhỏ tuổi.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ TẠO SẢN PHẨM SỐ TRÊN XƯỞNG VẼ CHUNG) =====
export function createInitialLesson9ATask1Canvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#ffffff',
    shapes: [],
    strokes: [],
    usedTools: [],
    fileName: 'San_pham_1.png',
    saved: false,
  };
}

export function createInitialLesson9ATask2Canvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#dcfce7',
    shapes: [
      {
        id: 'eco-frame',
        type: 'rect',
        x: 70,
        y: 35,
        w: 500,
        h: 310,
        fill: '#ffffff',
        stroke: '#16a34a',
        strokeWidth: 4,
      },
    ],
    strokes: [],
    usedTools: [],
    fileName: 'Bien_bao_chua_luu.png',
    saved: false,
  };
}

export function createInitialLesson9ATask3Canvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#ffffff',
    shapes: [],
    strokes: [],
    usedTools: [],
    fileName: 'Ap_phich_moi.png',
    saved: false,
  };
}

export function createInitialLesson9AWorkspaceState(): Lesson9AWorkspaceState {
  return {
    task1Canvas: createInitialLesson9ATask1Canvas(),
    task2Canvas: createInitialLesson9ATask2Canvas(),
    task3Canvas: createInitialLesson9ATask3Canvas(),
  };
}

export function createInitialLesson9ATaskProgressMap(): Record<
  string,
  TaskProgress
> {
  const mk = (taskId: string): TaskProgress => ({
    taskId,
    completed: false,
    attempts: 0,
    hintsUsed: 0,
    elapsedSeconds: 0,
    bestTimeSeconds: null,
    lastUpdatedAt: null,
    correctActions: 0,
    wrongActions: 0,
    lastErrorSummary: null,
  });
  return {
    'task-1': mk('task-1'),
    'task-2': mk('task-2'),
    'task-3': mk('task-3'),
  };
}

export interface Lesson9ATaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson9AWorkspaceState) => ValidationResult;
}

function normVn(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export const LESSON_9A_TASKS: Lesson9ATaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Thiết kế Thiệp chúc mừng Ngày Nhà giáo Việt Nam 20/11',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Hãy tự tay thiết kế một tấm Thiệp chúc mừng 20/11 thật ý nghĩa tặng cô giáo! Em chọn màu nền ấm áp, trang trí bằng các hình mẫu (có ít nhất 1 Ngôi sao), chèn dòng chữ lời chúc 20/11 và lưu tệp sản phẩm rõ tên.',
    objectives: [
      'Chọn màu nền thiệp dịu ấm (Hồng phấn, Kem nắng, Xanh trời hoặc Xanh lá nhạt).',
      'Trang trí thiệp bằng ít nhất 2 hình mẫu cơ bản, trong đó có ít nhất 1 Hình ngôi sao.',
      'Dùng công cụ Chèn chữ (Text) thêm lời chúc có chứa "20/11" hoặc "Chúc mừng".',
      'Đặt tên tệp rõ chủ đề (có "thiep" hoặc "20_11" / "2011") và bấm Lưu tệp.',
    ],
    guideText:
      'Bước 1: Chọn Màu nền "Hồng phấn" hoặc "Kem nắng". Bước 2: Vẽ ít nhất 2 hình trang trí (nhớ thêm 1 "Ngôi sao"). Bước 3: Chọn công cụ "Chèn chữ (Text)", gõ "Chúc mừng ngày 20/11" rồi nhấp vào thiệp. Bước 4: Đổi tên tệp thành "Thiep_20_11.png" rồi bấm "Lưu tệp".',
    hintLevels: {
      level1:
        'Kiểm tra đủ 4 phần của tấm thiệp: (1) Đã đổi màu nền khỏi màu Trắng; (2) Có ít nhất 2 hình cơ bản và có ít nhất 1 Ngôi sao; (3) Có dòng chữ lời chúc chứa "20/11" hoặc "Chúc mừng"; (4) Tên tệp chứa "Thiep" hoặc "20_11" và đã bấm Lưu tệp.',
      level2:
        'Bấm công cụ "Chèn chữ (Text)" → gõ "Chúc mừng ngày 20/11!" vào ô nhập chữ trên thanh công cụ → nhấp lên vùng trống giữa thiệp để đặt chữ! Sau đó gõ "Thiep_20_11.png" vào ô Tên tệp và bấm "Lưu tệp".',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 1:',
    },
    validate: (state: Lesson9AWorkspaceState): ValidationResult => {
      const c = state.task1Canvas;
      const bgOk = c.backgroundColor !== '#ffffff';
      const nonTextShapes = c.shapes.filter((s) => s.type !== 'text');
      const shapesOk =
        nonTextShapes.length >= 2 &&
        nonTextShapes.some((s) => s.type === 'star');
      const textOk = c.shapes.some((s) => {
        if (s.type !== 'text' || !s.text) return false;
        const t = normVn(s.text);
        return (
          t.includes('20/11') ||
          t.includes('20-11') ||
          t.includes('chuc mung') ||
          t.includes('nha giao') ||
          t.includes('thay co')
        );
      });
      const nf = normVn(c.fileName);
      const saveOk =
        c.saved &&
        (nf.includes('thiep') || nf.includes('20_11') || nf.includes('2011'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Chọn màu nền ấm áp cho tấm thiệp (khác màu trắng)',
          done: bgOk,
          skillKey: 'l9a-plan-product',
          skillLabel: 'Xác định ý tưởng và bố cục sản phẩm đồ họa số',
          errorFeedback:
            'Em hãy chọn một màu nền ấm áp như "Hồng phấn" hoặc "Kem nắng" ở mục Màu nền tranh nhé.',
          hintStep:
            'Bước 1: Ở dòng "Màu nền tranh", bấm chọn "Hồng phấn" hoặc "Kem nắng".',
        },
        {
          label: 'Trang trí ít nhất 2 hình mẫu, trong đó có ít nhất 1 Hình ngôi sao',
          done: shapesOk,
          skillKey: 'l9a-combine-shapes',
          skillLabel: 'Kết hợp đa dạng hình mẫu và nét vẽ tạo hình sinh động',
          errorFeedback:
            'Tấm thiệp cần ít nhất 2 hình trang trí và phải có ít nhất 1 Hình ngôi sao nhé.',
          hintStep:
            'Bước 2: Chọn công cụ "Ngôi sao" và thêm ít nhất 1 hình khác (Hình tròn hoặc Hình chữ nhật làm khung).',
        },
        {
          label: 'Chèn chữ lời chúc có chứa "20/11" hoặc "Chúc mừng"',
          done: textOk,
          skillKey: 'l9a-add-text-message',
          skillLabel: 'Chèn chữ thông điệp ngắn gọn, nổi bật và dễ đọc',
          errorFeedback:
            'Tấm thiệp chưa có lời chúc 20/11. Em chọn công cụ "Chèn chữ (Text)", gõ "Chúc mừng ngày 20/11" rồi bấm lên thiệp nhé.',
          hintStep:
            'Bước 3: Chọn công cụ "Chèn chữ (Text)" → gõ "Chúc mừng ngày 20/11" → nhấp đặt vào giữa thiệp.',
        },
        {
          label: 'Đặt tên tệp có "Thiep" hoặc "20_11" và bấm Lưu tệp',
          done: saveOk,
          skillKey: 'l9a-export-save-product',
          skillLabel: 'Đặt tên tệp khoa học và lưu/xuất sản phẩm đồ họa số',
          errorFeedback: !c.saved
            ? 'Em hãy sửa tên tệp thành "Thiep_20_11.png" rồi bấm nút "Lưu tệp" nhé.'
            : 'Tên tệp cần nêu rõ chủ đề (chứa "Thiep" hoặc "20_11") rồi bấm Lưu tệp lại.',
          hintStep:
            'Bước 4: Gõ "Thiep_20_11.png" vào ô Tên tệp trên cùng rồi bấm "Lưu tệp".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Thật tuyệt vời! Tấm Thiệp chúc mừng 20/11 của em vừa đẹp mắt vừa giàu ý nghĩa!'
          : `Em đã đạt ${passedCount}/${steps.length} yêu cầu. Xem gợi ý bên dưới để hoàn thiện tấm thiệp nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Tạo Biển báo "Giữ gìn lớp học xanh – sạch – đẹp"',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Trên khung biển báo màu xanh lá có sẵn, em hãy vẽ thêm hình cây xanh (gồm ít nhất 3 hình khối kết hợp), phối từ 3 màu trở lên cho sinh động, thêm câu thông điệp bảo vệ môi trường lớp học và lưu sản phẩm.',
    objectives: [
      'Tạo hình minh họa gồm ít nhất 3 hình mới bên trong biển báo (vd: thân cây hình chữ nhật nâu, tán cây hình tròn/tam giác xanh lá, ông mặt trời...).',
      'Phối ít nhất 3 màu khác nhau (khác màu trắng) trên các hình và chữ.',
      'Chèn câu thông điệp ngắn gọn (có từ "Xanh", "Sạch", "Rác" hoặc "Môi trường").',
      'Đặt tên tệp rõ chủ đề (có "xanh" hoặc "bien_bao" / "moi_truong") và bấm Lưu tệp.',
    ],
    guideText:
      'Vẽ thân cây bằng Hình chữ nhật màu Nâu, tán cây bằng Hình tròn hoặc Hình tam giác màu Xanh lá (có thể bấm Nhân bản để thêm tán cây/cây thứ 2!). Chọn "Chèn chữ (Text)" gõ "Giữ gìn lớp học xanh – sạch – đẹp" đặt vào biển báo, đặt tên tệp "Bien_bao_lop_xanh.png" rồi bấm Lưu tệp.',
    hintLevels: {
      level1:
        'Kiểm tra đủ 4 tiêu chí: (1) Tổng số hình vẽ trên tranh ≥ 4 (gồm khung có sẵn + ít nhất 3 hình em tự vẽ); (2) Có ít nhất 3 màu khác nhau; (3) Có dòng chữ thông điệp chứa "Xanh"/"Sạch"/"Rác"/"Môi trường"; (4) Lưu tên tệp có "xanh" hoặc "bien_bao".',
      level2:
        'Em có thể chọn 1 hình tán cây màu Xanh lá đã vẽ, chuyển sang công cụ "Chọn" rồi bấm nút "Nhân bản" để tạo nhanh thêm tán cây thứ 2! Đừng quên chèn chữ thông điệp và bấm "Lưu tệp".',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 2:',
    },
    validate: (state: Lesson9AWorkspaceState): ValidationResult => {
      const c = state.task2Canvas;
      const nonTextShapes = c.shapes.filter((s) => s.type !== 'text');
      const shapesCountOk = nonTextShapes.length >= 4; // 1 khung có sẵn + ≥ 3 hình em vẽ
      const distinctColors = new Set(
        c.shapes
          .filter((s) => s.type !== 'line' && s.fill !== '#ffffff')
          .map((s) => s.fill)
      );
      const colorsOk = distinctColors.size >= 3;
      const textOk = c.shapes.some((s) => {
        if (s.type !== 'text' || !s.text) return false;
        const t = normVn(s.text);
        return (
          t.includes('xanh') ||
          t.includes('sach') ||
          t.includes('rac') ||
          t.includes('moi truong') ||
          t.includes('cay')
        );
      });
      const nf = normVn(c.fileName);
      const saveOk =
        c.saved &&
        (nf.includes('xanh') ||
          nf.includes('bien_bao') ||
          nf.includes('bienbao') ||
          nf.includes('moi_truong'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Vẽ thêm ít nhất 3 hình minh họa bên trong khung biển báo',
          done: shapesCountOk,
          skillKey: 'l9a-combine-shapes',
          skillLabel: 'Kết hợp đa dạng hình mẫu và nét vẽ tạo hình sinh động',
          errorFeedback:
            'Biển báo mới có ít hình minh họa quá. Em hãy vẽ thêm ít nhất 3 hình (vd: thân cây chữ nhật, tán cây tròn/tam giác, mặt trời...).',
          hintStep:
            'Bước 1: Vẽ thêm ít nhất 3 hình (vd: Hình chữ nhật nâu + Hình tròn xanh lá + Hình tam giác/ngôi sao).',
        },
        {
          label: 'Phối ít nhất 3 màu khác nhau (khác màu trắng) hài hòa',
          done: colorsOk,
          skillKey: 'l9a-refine-layout',
          skillLabel: 'Tinh chỉnh kích thước, nhân bản và căn chỉnh bố cục hài hòa',
          errorFeedback:
            'Hãy phối thêm màu sắc để biển báo có ít nhất 3 màu khác nhau (vd: Xanh lá, Nâu, Vàng/Xanh dương).',
          hintStep:
            'Bước 2: Chọn các màu khác nhau (Xanh lá, Nâu, Vàng, Đỏ...) để tô cho các hình và dòng chữ.',
        },
        {
          label: 'Chèn chữ thông điệp ("Xanh", "Sạch", "Rác" hoặc "Môi trường")',
          done: textOk,
          skillKey: 'l9a-add-text-message',
          skillLabel: 'Chèn chữ thông điệp ngắn gọn, nổi bật và dễ đọc',
          errorFeedback:
            'Em chọn công cụ "Chèn chữ (Text)", gõ câu thông điệp như "Giữ gìn lớp học xanh – sạch – đẹp" rồi nhấp đặt vào biển báo.',
          hintStep:
            'Bước 3: Chọn công cụ "Chèn chữ (Text)" → gõ "Lớp học xanh – sạch – đẹp" → đặt vào biển báo.',
        },
        {
          label: 'Đặt tên tệp rõ chủ đề (có "Xanh" / "Bien_bao") và bấm Lưu tệp',
          done: saveOk,
          skillKey: 'l9a-export-save-product',
          skillLabel: 'Đặt tên tệp khoa học và lưu/xuất sản phẩm đồ họa số',
          errorFeedback: !c.saved
            ? 'Em hãy sửa tên tệp thành "Bien_bao_lop_xanh.png" rồi bấm "Lưu tệp".'
            : 'Đặt tên tệp có từ "Xanh" hoặc "Bien_bao" rồi bấm Lưu tệp lại nhé.',
          hintStep:
            'Bước 4: Gõ "Bien_bao_lop_xanh.png" vào ô Tên tệp rồi bấm "Lưu tệp".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Biển báo "Giữ gìn lớp học xanh" của em rất sinh động và dễ hiểu!'
          : `Em đã đạt ${passedCount}/${steps.length} tiêu chí. Hãy kiểm tra các mục chưa đạt bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Thiết kế Áp phích "Ngày hội Em làm chủ Công nghệ"',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Thử thách thiết kế sản phẩm số trọn vẹn! Em hãy tự thiết kế tấm Áp phích "Ngày hội Em làm chủ Công nghệ – Trường Tiểu học Thuận Giao" với màu nền nổi bật, ít nhất 4 hình thuộc tối thiểu 3 loại hình khác nhau, có ít nhất 2 dòng chữ (Tiêu đề lớn + Thông tin lớp/trường), phối màu hài hòa và lưu tệp sản phẩm.',
    objectives: [
      'Chọn màu nền cho Áp phích (khác màu trắng).',
      'Kết hợp ít nhất 4 đối tượng hình thuộc tối thiểu 3 loại hình khác nhau (vd: Chữ nhật, Tròn, Tam giác, Ngôi sao).',
      'Chèn ít nhất 2 dòng chữ bằng công cụ Text: (1) Tiêu đề sự kiện và (2) Thông tin Lớp 5 / Trường Tiểu học Thuận Giao.',
      'Phối từ 3 màu trở lên hài hòa và có ít nhất 1 nét vẽ tự do hoặc Ngôi sao trang trí.',
      'Đặt tên tệp rõ nghĩa (có "ap_phich" hoặc "cong_nghe" / "ngay_hoi") và bấm Lưu tệp.',
    ],
    guideText:
      'Chọn màu nền "Xanh trời" hoặc "Kem nắng". Vẽ khung và các hình minh họa (tối thiểu 4 hình thuộc ≥ 3 loại như Chữ nhật, Tròn, Tam giác, Ngôi sao). Chèn 2 dòng chữ (Tiêu đề cỡ lớn 24 + Dòng "Lớp 5 – Tiểu học Thuận Giao" cỡ 16). Đặt tên tệp "Ap_phich_Cong_nghe_5.png" và bấm Lưu tệp (có thể tải ảnh SVG về máy!).',
    hintLevels: {
      level1:
        'Đủ 5 tiêu chí áp phích chuẩn: (1) Màu nền dịu đẹp; (2) ≥ 4 hình thuộc ≥ 3 loại khác nhau; (3) ≥ 2 dòng chữ (Tiêu đề + Thông tin lớp/trường); (4) ≥ 3 màu khác nhau và có Ngôi sao hoặc nét vẽ tự do; (5) Lưu tệp có "Ap_phich" hoặc "Cong_nghe".',
      level2:
        'Chú ý cần đủ 2 đối tượng Chữ riêng biệt (bấm Chèn chữ 2 lần với 2 nội dung khác nhau: dòng 1 là Tiêu đề Ngày hội Công nghệ, dòng 2 là Lớp 5 – Tiểu học Thuận Giao) và ít nhất 3 loại hình khác nhau (vd: Hình chữ nhật + Hình tròn + Hình ngôi sao).',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 3:',
    },
    validate: (state: Lesson9AWorkspaceState): ValidationResult => {
      const c = state.task3Canvas;
      const bgOk = c.backgroundColor !== '#ffffff';
      const graphicShapes = c.shapes.filter((s) => s.type !== 'text');
      const shapeKinds = new Set(graphicShapes.map((s) => s.type));
      const shapesVarietyOk =
        graphicShapes.length >= 4 && shapeKinds.size >= 3;

      const textShapes = c.shapes.filter(
        (s) => s.type === 'text' && (s.text || '').trim().length >= 3
      );
      const textsOk = textShapes.length >= 2;

      const distinctColors = new Set(
        c.shapes
          .filter((s) => s.type !== 'line' && s.fill !== '#ffffff')
          .map((s) => s.fill)
      );
      const hasDecor =
        c.strokes.length >= 1 || graphicShapes.some((s) => s.type === 'star');
      const polishOk = distinctColors.size >= 3 && hasDecor;

      const nf = normVn(c.fileName);
      const saveOk =
        c.saved &&
        (nf.includes('ap_phich') ||
          nf.includes('apphich') ||
          nf.includes('cong_nghe') ||
          nf.includes('ngay_hoi') ||
          nf.includes('poster'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Chọn màu nền phù hợp cho Áp phích (khác màu trắng)',
          done: bgOk,
          skillKey: 'l9a-plan-product',
          skillLabel: 'Xác định ý tưởng và bố cục sản phẩm đồ họa số',
          errorFeedback:
            'Hãy chọn một màu nền cho Áp phích (vd: Xanh trời hoặc Kem nắng) để sản phẩm nổi bật hơn.',
          hintStep: 'Bước 1: Chọn một màu ở dòng "Màu nền tranh".',
        },
        {
          label: 'Vẽ ít nhất 4 hình thuộc tối thiểu 3 loại hình khác nhau',
          done: shapesVarietyOk,
          skillKey: 'l9a-combine-shapes',
          skillLabel: 'Kết hợp đa dạng hình mẫu và nét vẽ tạo hình sinh động',
          errorFeedback: `Hiện có ${graphicShapes.length} hình thuộc ${shapeKinds.size} loại. Em hãy vẽ đủ tối thiểu 4 hình thuộc ít nhất 3 loại (vd: Chữ nhật, Tròn, Tam giác, Ngôi sao).`,
          hintStep:
            'Bước 2: Kết hợp ít nhất 4 hình từ 3 công cụ khác nhau (Chữ nhật, Tròn, Tam giác hoặc Ngôi sao).',
        },
        {
          label: 'Chèn ít nhất 2 dòng chữ (Tiêu đề lớn + Thông tin lớp/trường)',
          done: textsOk,
          skillKey: 'l9a-add-text-message',
          skillLabel: 'Chèn chữ thông điệp ngắn gọn, nổi bật và dễ đọc',
          errorFeedback: `Hiện có ${textShapes.length}/2 dòng chữ. Em dùng công cụ "Chèn chữ (Text)" đặt đủ 2 dòng (Tiêu đề Ngày hội và Tên lớp/trường).`,
          hintStep:
            'Bước 3: Dùng "Chèn chữ (Text)" tạo dòng 1 "NGÀY HỘI CÔNG NGHỆ" và dòng 2 "Lớp 5 – Tiểu học Thuận Giao".',
        },
        {
          label: 'Phối ≥ 3 màu hài hòa và có Ngôi sao hoặc nét vẽ tự do trang trí',
          done: polishOk,
          skillKey: 'l9a-refine-layout',
          skillLabel: 'Tinh chỉnh kích thước, nhân bản và căn chỉnh bố cục hài hòa',
          errorFeedback: !hasDecor
            ? 'Hãy thêm ít nhất 1 Hình ngôi sao hoặc 1 nét Bút vẽ tự do trang trí cho áp phích sinh động nhé.'
            : 'Hãy phối thêm màu sắc để áp phích có ít nhất 3 màu khác nhau.',
          hintStep:
            'Bước 4: Tô ít nhất 3 màu hài hòa và thêm 1 Ngôi sao (hoặc nét Bút vẽ tự do).',
        },
        {
          label: 'Đặt tên tệp rõ nghĩa ("Ap_phich" / "Cong_nghe") và bấm Lưu tệp',
          done: saveOk,
          skillKey: 'l9a-export-save-product',
          skillLabel: 'Đặt tên tệp khoa học và lưu/xuất sản phẩm đồ họa số',
          errorFeedback: !c.saved
            ? 'Em hãy sửa tên tệp thành "Ap_phich_Cong_nghe_5.png" rồi bấm "Lưu tệp".'
            : 'Tên tệp cần chứa "Ap_phich", "Cong_nghe" hoặc "Ngay_hoi" rồi bấm Lưu tệp lại.',
          hintStep:
            'Bước 5: Nhập "Ap_phich_Cong_nghe_5.png" vào ô Tên tệp rồi bấm nút "Lưu tệp".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt đỉnh sáng tạo! Em đã thiết kế hoàn chỉnh tấm Áp phích Ngày hội Công nghệ cực kỳ ấn tượng — em có thể bấm "Tải ảnh (.svg)" để lưu giữ kỷ niệm nhé!'
          : `Em đã đạt ${passedCount}/${steps.length} tiêu chí áp phích. Xem gợi ý từng bước bên dưới để hoàn thiện nốt nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson9ASelfCheckSkill {
  id: string;
  skillKey: Lesson9ASkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_9A_SELF_CHECK_SKILLS: Lesson9ASelfCheckSkill[] = [
  {
    id: 'l9a-sc-1',
    skillKey: 'l9a-plan-product',
    statement:
      'Em biết chọn ý tưởng, màu nền và bố cục phù hợp với mục đích sản phẩm số.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Quy trình 5 bước',
  },
  {
    id: 'l9a-sc-2',
    skillKey: 'l9a-combine-shapes',
    statement:
      'Em kết hợp được nhiều hình mẫu cơ bản và nét vẽ tự do thành hình ảnh sinh động.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2 & 3',
  },
  {
    id: 'l9a-sc-3',
    skillKey: 'l9a-add-text-message',
    statement:
      'Em biết dùng công cụ Chèn chữ (Text) tạo tiêu đề và lời chúc rõ ràng, dễ đọc.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l9a-sc-4',
    skillKey: 'l9a-refine-layout',
    statement:
      'Em biết căn chỉnh vị trí, kích thước, thứ tự lớp và nhân bản chi tiết cho hài hòa.',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'l9a-sc-5',
    skillKey: 'l9a-export-save-product',
    statement:
      'Em biết đặt tên tệp khoa học và lưu/xuất sản phẩm đồ họa số do mình tạo ra.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson9AQuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson9ASkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_9A_FINAL_QUIZ: Lesson9AQuizQuestion[] = [
  {
    id: 'l9a-q1',
    prompt:
      'Để tạo một sản phẩm đồ họa số (thiệp chúc mừng, áp phích) đẹp và đúng ý, em nên bắt đầu từ bước nào?',
    options: [
      'Xác định mục đích, đối tượng nhận sản phẩm và lên ý tưởng bố cục hình – chữ',
      'Vẽ thật nhiều hình ngẫu nhiên che kín hết trang vẽ',
      'Lưu một trang giấy trắng tinh không có gì',
      'Xóa hết bảng màu trước khi vẽ',
    ],
    correctIndex: 0,
    explanation:
      'Lên ý tưởng và bố cục trước giúp em chọn màu nền, hình minh họa và lời chúc thật đồng bộ.',
    relatedSkillKey: 'l9a-plan-product',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Quy trình tạo sản phẩm số',
  },
  {
    id: 'l9a-q2',
    prompt:
      'Cách phối màu nào giúp dòng chữ lời chúc trên thiệp hoặc áp phích dễ đọc nhất?',
    options: [
      'Chữ màu đậm (Đỏ, Xanh dương, Đen) trên nền dịu sáng (Kem nắng, Xanh trời nhạt)',
      'Chữ màu trắng trên nền trắng',
      'Chữ màu vàng nhạt trên nền vàng nhạt',
      'Đặt nhiều hình khối đen đè kín lên chữ',
    ],
    correctIndex: 0,
    explanation:
      'Sự tương phản giữa nền sáng dịu và chữ màu đậm giúp thông điệp nổi bật, dễ đọc.',
    relatedSkillKey: 'l9a-add-text-message',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Phân loại thiết kế hài hòa',
  },
  {
    id: 'l9a-q3',
    prompt:
      'Tính năng Nhân bản (Duplicate) trong phần mềm đồ họa giúp ích gì khi thiết kế áp phích?',
    options: [
      'Tạo nhanh nhiều chi tiết trang trí giống hệt nhau và đều kích thước',
      'Xóa toàn bộ bài vẽ ngay lập tức',
      'Đổi tên tệp tự động thành số ngẫu nhiên',
      'Khóa không cho gõ chữ lên áp phích',
    ],
    correctIndex: 0,
    explanation:
      'Nhân bản đối tượng giúp vẽ nhanh hàng cây, nhiều ngôi sao hoặc họa tiết trang trí cân đối.',
    relatedSkillKey: 'l9a-refine-layout',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l9a-q4',
    prompt:
      'Một tấm Áp phích cổ động "Ngày hội Em làm chủ Công nghệ" cần có những thành phần chính nào?',
    options: [
      'Màu nền hài hòa, hình ảnh minh họa sinh động, tiêu đề nổi bật và thông tin lớp/trường',
      'Chỉ cần 1 chấm tròn nhỏ ở góc trang giấy',
      'Chỉ cần gõ mật khẩu cá nhân của học sinh',
      'Chỉ cần tô 1 màu nền duy nhất không có chữ và hình',
    ],
    correctIndex: 0,
    explanation:
      'Áp phích cần đủ cả phần Hình thu hút lẫn phần Chữ truyền đạt thông điệp và đơn vị tổ chức.',
    relatedSkillKey: 'l9a-combine-shapes',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
  {
    id: 'l9a-q5',
    prompt:
      'Sau khi thiết kế xong Thiệp chúc mừng 20/11, tên tệp nào dưới đây đặt hợp lí nhất?',
    options: [
      'Thiep_chuc_mung_20_11_lop5.png',
      'xyz123.png',
      'khongten.png',
      '111.png',
    ],
    correctIndex: 0,
    explanation:
      'Tên tệp nêu rõ nội dung và lớp học giúp dễ quản lí, tìm kiếm và chia sẻ với thầy cô.',
    relatedSkillKey: 'l9a-export-save-product',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1',
  },
];
