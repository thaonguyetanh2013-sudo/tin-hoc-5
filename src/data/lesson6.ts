import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';

export const LESSON_6_CRITERIA_VERSION = 'bai-6-v1';

export type Lesson6SkillKey =
  | 'l6-font-size'
  | 'l6-style-color'
  | 'l6-alignment'
  | 'l6-insert-image'
  | 'l6-wrap-layout';

export interface Lesson6SkillDef {
  key: Lesson6SkillKey;
  label: string;
  description: string;
}

export const LESSON_6_SKILLS: Lesson6SkillDef[] = [
  {
    key: 'l6-font-size',
    label: 'Chọn phông chữ và cỡ chữ phù hợp',
    description:
      'Biết chọn phông chữ rõ ràng (Times New Roman, Arial) và phân biệt cỡ chữ giữa tiêu đề, nội dung, chú thích.',
  },
  {
    key: 'l6-style-color',
    label: 'Định dạng kiểu chữ (B, I, U) và màu chữ hợp lí',
    description:
      'Sử dụng nút In đậm (B), In nghiêng (I), Gạch chân (U) và chọn màu chữ nổi bật nhưng hài hòa, dễ đọc.',
  },
  {
    key: 'l6-alignment',
    label: 'Căn lề văn bản cân đối',
    description:
      'Áp dụng căn giữa cho tiêu đề, căn trái cho đoạn văn và căn phải cho tên tác giả / ngày tháng.',
  },
  {
    key: 'l6-insert-image',
    label: 'Chèn hình ảnh minh họa vào văn bản',
    description:
      'Thực hiện chèn đúng hình ảnh phù hợp với nội dung bài viết trong trình soạn thảo.',
  },
  {
    key: 'l6-wrap-layout',
    label: 'Bố trí hình ảnh quanh văn bản và chỉnh kích thước',
    description:
      'Chọn kiểu bố trí hình ảnh (Bao quanh chữ trái/phải, Trên và dưới, Trong dòng) và kích thước hài hòa.',
  },
];

// ===== KIỂU DỮ LIỆU TRÌNH SOẠN THẢO MÔ PHỎNG BÀI 6 =====
export type DocFontFamily = 'Times New Roman' | 'Arial' | 'Tahoma';
export type DocAlign = 'left' | 'center' | 'right';
export type DocColorHex = '#0f172a' | '#1d4ed8' | '#be123c' | '#15803d';
export type DocImageWrap =
  | 'inline'
  | 'square-left'
  | 'square-right'
  | 'top-bottom';
export type DocImageSize = 'small' | 'medium' | 'large';
export type DocTargetBlock = 'title' | 'body' | 'footer' | 'image';

export interface DocTextStyle {
  fontFamily: DocFontFamily;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  color: DocColorHex;
  align: DocAlign;
}

export interface DocDocumentState {
  titleStyle: DocTextStyle;
  bodyStyle: DocTextStyle;
  footerStyle: DocTextStyle;
  imageInserted: boolean;
  imageWrap: DocImageWrap;
  imageSize: DocImageSize;
}

export const DOC_COLOR_OPTIONS: { hex: DocColorHex; label: string }[] = [
  { hex: '#0f172a', label: 'Đen' },
  { hex: '#1d4ed8', label: 'Xanh dương' },
  { hex: '#be123c', label: 'Đỏ thẫm' },
  { hex: '#15803d', label: 'Xanh lá' },
];

export const DOC_FONT_OPTIONS: DocFontFamily[] = [
  'Times New Roman',
  'Arial',
  'Tahoma',
];

export const DOC_FONT_SIZES = [12, 14, 16, 20, 24];

export const DOC_WRAP_OPTIONS: {
  id: DocImageWrap;
  label: string;
  shortDesc: string;
}[] = [
  {
    id: 'inline',
    label: 'Trong dòng văn bản (Inline)',
    shortDesc: 'Ảnh nằm chung dòng chữ như một kí tự lớn',
  },
  {
    id: 'square-left',
    label: 'Bao quanh chữ – Bên trái',
    shortDesc: 'Ảnh đặt gọn bên trái, chữ chảy đều bên phải ảnh',
  },
  {
    id: 'square-right',
    label: 'Bao quanh chữ – Bên phải',
    shortDesc: 'Ảnh đặt gọn bên phải, chữ chảy đều bên trái ảnh',
  },
  {
    id: 'top-bottom',
    label: 'Chữ trên và dưới (Căn giữa)',
    shortDesc: 'Ảnh nằm riêng giữa trang, chữ ở phía trên và dưới ảnh',
  },
];

export const DOC_IMAGE_SIZE_OPTIONS: { id: DocImageSize; label: string }[] = [
  { id: 'small', label: 'Nhỏ' },
  { id: 'medium', label: 'Vừa' },
  { id: 'large', label: 'Lớn' },
];

// ===== BƯỚC 1: KHÁM PHÁ — CÔNG CỤ ĐỊNH DẠNG KÍ TỰ & BỐ TRÍ HÌNH ẢNH =====
export type Lesson6ExploreToolId =
  | 'font-size'
  | 'biu'
  | 'color'
  | 'align'
  | 'insert-img'
  | 'wrap-text';

export interface Lesson6ExploreTool {
  id: Lesson6ExploreToolId;
  shortLabel: string;
  title: string;
  summary: string;
  robotExplain: string;
  tip: string;
}

export const LESSON_6_EXPLORE_TOOLS: Lesson6ExploreTool[] = [
  {
    id: 'font-size',
    shortLabel: 'Phông chữ & Cỡ chữ',
    title: 'Chọn Phông chữ (Font) và Cỡ chữ (Font Size)',
    summary:
      'Giúp văn bản dễ đọc và phân biệt rõ phần Tiêu đề lớn với phần Đoạn nội dung.',
    robotExplain:
      'Trong văn bản tiếng Việt, các phông chữ quen thuộc là Times New Roman hoặc Arial. Tiêu đề nên để cỡ lớn (20–24 pt) để nổi bật, đoạn nội dung để cỡ vừa (14 pt), còn chú thích ảnh để cỡ nhỏ hơn (12 pt).',
    tip: 'Trước khi đổi phông hay cỡ chữ, nhớ chọn (bôi đen) đúng phần văn bản cần định dạng nhé!',
  },
  {
    id: 'biu',
    shortLabel: 'Kiểu chữ B · I · U',
    title: 'In đậm (B), In nghiêng (I) và Gạch chân (U)',
    summary:
      'Nhấn mạnh những ý quan trọng, tiêu đề hoặc tên tác giả, chú thích.',
    robotExplain:
      'Nút B (Bold) làm chữ đậm nổi bật; nút I (Italic) làm chữ nghiêng thanh lịch (thường dùng cho tên tác giả, chú thích ảnh); nút U (Underline) gạch chân dưới từ khóa cần chú ý.',
    tip: 'Không nên in đậm hoặc gạch chân cả bài dài vì sẽ làm người đọc bị rối mắt.',
  },
  {
    id: 'color',
    shortLabel: 'Màu chữ (Font Color)',
    title: 'Chọn Màu chữ hài hòa, dễ nhìn',
    summary: 'Tạo điểm nhấn sinh động cho tiêu đề mà vẫn giữ đoạn văn dễ đọc.',
    robotExplain:
      'Tiêu đề có thể chọn màu xanh dương, đỏ thẫm hoặc xanh lá phù hợp chủ đề; còn đoạn nội dung chính nên để màu đen trên nền giấy trắng để đọc lâu không bị mỏi mắt.',
    tip: 'Tránh chọn chữ màu quá nhạt (như vàng chanh) trên nền trắng vì rất khó đọc.',
  },
  {
    id: 'align',
    shortLabel: 'Căn lề đoạn văn',
    title: 'Căn trái, Căn giữa và Căn phải',
    summary: 'Sắp xếp vị trí chữ gọn gàng trên trang giấy A4.',
    robotExplain:
      'Tiêu đề bài văn hay thông báo thường căn giữa cho trang trọng; đoạn nội dung căn trái cho dễ theo dõi dòng; còn dòng tên tác giả hoặc ngày tháng thường căn phải.',
    tip: 'Nhìn nhanh 3 biểu tượng gạch ngang trên thanh công cụ để chọn đúng kiểu căn lề.',
  },
  {
    id: 'insert-img',
    shortLabel: 'Chèn hình ảnh',
    title: 'Chèn hình ảnh minh họa (Insert → Pictures)',
    summary: 'Làm bài viết sinh động, trực quan và thu hút người đọc hơn.',
    robotExplain:
      'Hình ảnh cần phù hợp chủ đề bài viết và có kích thước vừa phải. Ảnh quá to sẽ chiếm hết trang giấy, còn ảnh quá nhỏ sẽ khó quan sát chi tiết.',
    tip: 'Luôn tôn trọng bản quyền và ghi chú thích ngắn gọn cho hình ảnh minh họa nhé!',
  },
  {
    id: 'wrap-text',
    shortLabel: 'Bố trí ảnh (Wrap Text)',
    title: 'Bố trí hình ảnh với văn bản (Wrap Text)',
    summary:
      'Quyết định cách chữ chảy xung quanh hoặc nằm trên/dưới hình ảnh.',
    robotExplain:
      'Mặc định ảnh nằm "Trong dòng văn bản" tạo khoảng trống lớn. Khi em chọn kiểu "Bao quanh chữ (Square)" bên trái hoặc bên phải, chữ sẽ chảy ôm gọn quanh bức ảnh giống như trang báo đẹp mắt!',
    tip: 'Thử bấm 4 kiểu bố trí ảnh ngay ở khung thử nghiệm bên dưới để thấy chữ thay đổi trực tiếp!',
  },
];

export const LESSON_6_EXPLORE_SITUATION = {
  title: 'Tình huống khởi động: Trang báo tường bị trống nhiều khoảng trắng',
  story:
    'Bạn An chèn một bức ảnh vào bài văn giới thiệu "Ngày hội Đọc sách" nhưng ảnh nằm ngay đầu dòng khiến bên cạnh ảnh bị một khoảng trắng rất rộng, chữ bị đẩy tụt xuống dưới.',
  question: 'Bạn An nên dùng công cụ nào để chữ chảy gọn gàng bên cạnh bức ảnh?',
  choices: [
    {
      id: 'l6-exp-a',
      label: 'Gõ thật nhiều dấu cách (Space) để đẩy từng chữ lên cạnh ảnh.',
      isCorrect: false,
      feedback:
        'Không nên! Dùng dấu cách sẽ làm vỡ bố cục ngay khi đổi cỡ chữ hoặc in ấn.',
    },
    {
      id: 'l6-exp-b',
      label:
        'Chọn hình ảnh và đổi kiểu Bố trí hình ảnh (Wrap Text) sang "Bao quanh chữ" (Square – trái hoặc phải).',
      isCorrect: true,
      feedback:
        'Chính xác! Kiểu Bao quanh chữ (Square) giúp chữ tự động chảy gọn gàng cạnh bức ảnh rất chuyên nghiệp.',
    },
    {
      id: 'l6-exp-c',
      label: 'Xóa hết chữ trong bài đi chỉ để lại hình ảnh.',
      isCorrect: false,
      feedback:
        'Bài văn cần cả nội dung chữ rõ ràng lẫn hình ảnh minh họa hài hòa.',
    },
  ],
};

export const LESSON_6_REAL_PC_ACTIVITY = {
  title: 'Thực hành tương tự trên phần mềm Word / LibreOffice Writer thật',
  subtitle:
    'Sau khi hoàn thành 3 nhiệm vụ trên trình soạn thảo mô phỏng, em có thể thực hành ngay trên máy tính phòng Tin học:',
  steps: [
    'Mở phần mềm soạn thảo văn bản (Microsoft Word), gõ tiêu đề và 1 đoạn ngắn giới thiệu trường em.',
    'Chọn tiêu đề → đổi cỡ chữ 20, bấm nút B (In đậm), đổi màu chữ xanh dương và bấm Căn giữa.',
    'Vào thẻ Insert → Pictures để chèn 1 hình ảnh, sau đó chọn Wrap Text → Square (Vuông bao quanh) và kéo ảnh sang góc phải đoạn văn.',
  ],
  note: 'Nhớ lưu tệp vào đúng thư mục môn Tin học (Bài 4) với tên rõ nghĩa nhé!',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI) =====
export const LESSON_6_MATCH_TOOLS = [
  {
    id: 'mt-1',
    toolName: 'Nút B (Bold)',
    targetUseId: 'u-bold',
    explanation: 'Nút B dùng để in đậm chữ, giúp tiêu đề hoặc từ khóa nổi bật.',
  },
  {
    id: 'mt-2',
    toolName: 'Nút I (Italic)',
    targetUseId: 'u-italic',
    explanation: 'Nút I dùng để in nghiêng chữ, thường dùng cho tên tác giả hoặc chú thích.',
  },
  {
    id: 'mt-3',
    toolName: 'Nút U (Underline)',
    targetUseId: 'u-underline',
    explanation: 'Nút U tạo nét gạch chân bên dưới kí tự cần nhấn mạnh.',
  },
  {
    id: 'mt-4',
    toolName: 'Cỡ chữ (Font Size) & Màu chữ',
    targetUseId: 'u-size-color',
    explanation: 'Thay đổi độ lớn nhỏ của chữ và màu sắc hài hòa cho từng phần văn bản.',
  },
  {
    id: 'mt-5',
    toolName: 'Bố trí ảnh (Wrap Text – Square)',
    targetUseId: 'u-wrap',
    explanation: 'Cho phép chữ chảy bao quanh gọn gàng bên trái hoặc bên phải hình ảnh.',
  },
];

export const LESSON_6_MATCH_USES = [
  { id: 'u-wrap', label: 'Đặt ảnh gọn bên trái/phải để chữ chảy bao quanh ảnh' },
  { id: 'u-italic', label: 'Làm chữ in nghiêng (dùng cho chú thích, tên tác giả)' },
  { id: 'u-bold', label: 'Làm chữ in đậm nổi bật (dùng cho tiêu đề, ý chính)' },
  { id: 'u-size-color', label: 'Điều chỉnh kích thước to/nhỏ và màu sắc của kí tự' },
  { id: 'u-underline', label: 'Tạo đường gạch chân phía dưới chữ' },
];

export const LESSON_6_CLASSIFY_BUCKETS: {
  id: 'char-format' | 'layout-image';
  title: string;
  hint: string;
}[] = [
  {
    id: 'char-format',
    title: 'Định dạng kí tự (Chữ)',
    hint: 'Phông chữ, cỡ chữ, kiểu chữ (B/I/U), màu chữ',
  },
  {
    id: 'layout-image',
    title: 'Bố trí hình ảnh & Căn lề bố cục',
    hint: 'Chèn ảnh, Wrap Text, chỉnh cỡ ảnh, căn lề đoạn',
  },
];

export const LESSON_6_CLASSIFY_CARDS: {
  id: string;
  text: string;
  correctBucket: 'char-format' | 'layout-image';
  explanation: string;
}[] = [
  {
    id: 'cl-1',
    text: 'Đổi phông chữ sang Times New Roman và chọn cỡ chữ 14.',
    correctBucket: 'char-format',
    explanation: 'Phông chữ và cỡ chữ là thao tác định dạng kí tự.',
  },
  {
    id: 'cl-2',
    text: 'Chọn kiểu Wrap Text – Bao quanh chữ bên phải cho hình ảnh.',
    correctBucket: 'layout-image',
    explanation: 'Wrap Text là thao tác bố trí hình ảnh với văn bản.',
  },
  {
    id: 'cl-3',
    text: 'Bấm nút B (In đậm) và đổi màu chữ tiêu đề sang đỏ thẫm.',
    correctBucket: 'char-format',
    explanation: 'Kiểu chữ và màu chữ thuộc nhóm định dạng kí tự.',
  },
  {
    id: 'cl-4',
    text: 'Chèn hình ảnh cây xanh và thu nhỏ kích thước ảnh về mức Vừa.',
    correctBucket: 'layout-image',
    explanation: 'Chèn ảnh và thay đổi kích thước ảnh thuộc nhóm thao tác hình ảnh.',
  },
  {
    id: 'cl-5',
    text: 'Bấm nút I (In nghiêng) cho dòng tên tác giả ở cuối bài.',
    correctBucket: 'char-format',
    explanation: 'In nghiêng là kiểu định dạng kí tự.',
  },
  {
    id: 'cl-6',
    text: 'Căn giữa tiêu đề bài viết và căn phải dòng chú thích.',
    correctBucket: 'layout-image',
    explanation: 'Căn lề giúp sắp xếp vị trí các đoạn văn cân đối trên trang.',
  },
];

export const LESSON_6_SITUATION_QUIZ: {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}[] = [
  {
    id: 'l6-sit-1',
    situation:
      'Tình huống 1: Em muốn định dạng dòng tiêu đề "Cây phượng sân trường" to và đậm hơn nhưng bấm nút B mà chữ không thay đổi. Nguyên nhân thường gặp nhất là gì?',
    options: [
      'Chưa chọn (bôi đen) dòng tiêu đề trước khi bấm nút B.',
      'Máy tính bị hết mực in.',
      'Chưa chèn hình ảnh vào bài.',
      'Phải đổi màu nền màn hình trước.',
    ],
    correctIndex: 0,
    explanation:
      'Nguyên tắc vàng khi định dạng văn bản: luôn chọn (bôi đen) phần chữ cần sửa trước khi bấm nút lệnh.',
  },
  {
    id: 'l6-sit-2',
    situation:
      'Tình huống 2: Cách kết hợp cỡ chữ nào sau đây giúp tờ thông báo lớp 5 rõ ràng và dễ đọc nhất?',
    options: [
      'Tiêu đề cỡ 24 đậm; Đoạn nội dung cỡ 14 thường; Chú thích cỡ 12 nghiêng.',
      'Cả tiêu đề lẫn đoạn nội dung đều cỡ 10 và in đậm hết.',
      'Tiêu đề cỡ 12, còn chú thích cỡ 28.',
      'Mỗi chữ một màu cầu vồng và một phông chữ khác nhau.',
    ],
    correctIndex: 0,
    explanation:
      'Phân cấp cỡ chữ rõ ràng (Tiêu đề lớn → Nội dung vừa → Chú thích nhỏ) giúp người đọc nắm ý ngay.',
  },
  {
    id: 'l6-sit-3',
    situation:
      'Tình huống 3: Khi chèn ảnh minh họa vào bài văn tả cảnh, kích thước ảnh thế nào là hợp lí?',
    options: [
      'Phóng to che kín toàn bộ trang giấy.',
      'Thu nhỏ li ti không nhìn rõ hình gì.',
      'Chỉnh kích thước vừa phải, cân đối với đoạn văn và chọn kiểu bố trí gọn đẹp.',
      'Để ảnh đè lên che mất dòng tiêu đề.',
    ],
    correctIndex: 2,
    explanation:
      'Ảnh có kích thước vừa phải và bố trí hợp lí giúp hài hòa giữa chữ và hình.',
  },
  {
    id: 'l6-sit-4',
    situation:
      'Tình huống 4: Nếu em muốn bức ảnh nằm ở giữa trang, tách biệt hẳn giữa đoạn văn trên và đoạn văn dưới, em chọn kiểu bố trí nào?',
    options: [
      'Chữ trên và dưới (Top and Bottom – Căn giữa).',
      'Xóa bớt đoạn văn bên dưới.',
      'Chỉ bấm nút In nghiêng (I).',
      'Thu cỡ chữ xuống 8 pt.',
    ],
    correctIndex: 0,
    explanation:
      'Kiểu "Chữ trên và dưới (Top and Bottom)" đặt ảnh riêng một hàng ở giữa, chữ nằm ở phía trên và phía dưới.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ TRÊN TRÌNH SOẠN THẢO MÔ PHỎNG) =====
export interface Lesson6WorkspaceState {
  task1Doc: DocDocumentState;
  task2Doc: DocDocumentState;
  task3Doc: DocDocumentState;
}

export function createInitialTask1Doc(): DocDocumentState {
  return {
    titleStyle: {
      fontFamily: 'Times New Roman',
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    bodyStyle: {
      fontFamily: 'Times New Roman',
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    footerStyle: {
      fontFamily: 'Times New Roman',
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    imageInserted: false,
    imageWrap: 'inline',
    imageSize: 'large',
  };
}

export function createInitialTask2Doc(): DocDocumentState {
  return {
    titleStyle: {
      fontFamily: 'Arial',
      fontSize: 20,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'center',
    },
    bodyStyle: {
      fontFamily: 'Arial',
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    footerStyle: {
      fontFamily: 'Arial',
      fontSize: 12,
      bold: false,
      italic: true,
      underline: false,
      color: '#0f172a',
      align: 'right',
    },
    imageInserted: false,
    imageWrap: 'inline',
    imageSize: 'large',
  };
}

export function createInitialTask3Doc(): DocDocumentState {
  return {
    titleStyle: {
      fontFamily: 'Tahoma',
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    bodyStyle: {
      fontFamily: 'Tahoma',
      fontSize: 20,
      bold: true,
      italic: false,
      underline: false,
      color: '#be123c',
      align: 'left',
    },
    footerStyle: {
      fontFamily: 'Tahoma',
      fontSize: 16,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    imageInserted: false,
    imageWrap: 'inline',
    imageSize: 'large',
  };
}

export function createInitialLesson6WorkspaceState(): Lesson6WorkspaceState {
  return {
    task1Doc: createInitialTask1Doc(),
    task2Doc: createInitialTask2Doc(),
    task3Doc: createInitialTask3Doc(),
  };
}

export function createInitialLesson6TaskProgressMap(): Record<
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

export interface Lesson6TaskContent {
  docTitle: string;
  docParagraphs: string[];
  docFooter: string;
  imageLabel: string;
  imageTheme: 'phoenix' | 'green' | 'books';
}

export const LESSON_6_TASK_CONTENTS: Record<string, Lesson6TaskContent> = {
  'task-1': {
    docTitle: 'CÂY PHƯỢNG SÂN TRƯỜNG EM',
    docParagraphs: [
      'Giữa sân Trường Tiểu học Thuận Giao có một cây phượng vĩ tỏa bóng mát quanh năm. Mỗi khi hè về, từng chùm hoa phượng nở đỏ rực như những ngọn lửa nhỏ báo hiệu mùa chia tay sắp đến.',
      'Giờ ra chơi, chúng em thường ngồi dưới gốc phượng ôn bài và trò chuyện cùng nhau thật vui vẻ.',
    ],
    docFooter: 'Tác giả: Học sinh lớp 5 – Trường Tiểu học Thuận Giao',
    imageLabel: 'Minh họa hoa phượng sân trường',
    imageTheme: 'phoenix',
  },
  'task-2': {
    docTitle: 'BẢO VỆ MÔI TRƯỜNG XANH',
    docParagraphs: [
      'Trồng thêm cây xanh và bỏ rác đúng nơi quy định giúp sân trường luôn sạch đẹp, không khí trong lành. Mỗi bạn học sinh lớp 5 có thể bắt đầu từ việc nhỏ như tắt quạt, tắt đèn khi ra khỏi lớp và mang bình nước cá nhân thay cho chai nhựa dùng một lần.',
      'Hãy cùng nhau giữ gìn màu xanh tươi mát cho ngôi trường thân yêu của chúng mình nhé!',
    ],
    docFooter: 'Ảnh minh họa: Tự vẽ · Chi đội lớp 5',
    imageLabel: 'Tranh minh họa Trồng cây xanh bảo vệ môi trường',
    imageTheme: 'green',
  },
  'task-3': {
    docTitle: 'THÔNG BÁO: NGÀY HỘI ĐỌC SÁCH LỚP 5',
    docParagraphs: [
      'Nhằm khuyến khích phong trào đọc sách và chia sẻ tri thức, khối 5 tổ chức "Ngày hội Đọc sách" vào sáng Thứ Sáu tuần này tại thư viện xanh của trường. Mỗi lớp chuẩn bị 1 góc trưng bày sách thiếu nhi và 1 bài giới thiệu cuốn sách em yêu thích nhất.',
      'Các bạn nhớ giữ gìn sách sạch đẹp và sắp xếp ngay ngắn sau khi đọc xong nhé!',
    ],
    docFooter: 'Nguồn ảnh: Thư viện trường · Ban tổ chức Khối 5',
    imageLabel: 'Minh họa Ngày hội Đọc sách lớp 5',
    imageTheme: 'books',
  },
};

export interface Lesson6TaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson6WorkspaceState) => ValidationResult;
}

export const LESSON_6_TASKS: Lesson6TaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Định dạng kí tự cho Tiêu đề và Tên tác giả',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Bài văn "Cây phượng sân trường em" hiện đang để cùng một kiểu chữ đều nhau nên chưa nổi bật. Em hãy dùng trình soạn thảo mô phỏng bên trái để định dạng Tiêu đề thật đẹp và chỉnh lại dòng Tên tác giả ở cuối bài.',
    objectives: [
      'Chọn vùng Tiêu đề: đổi Cỡ chữ lên 20 hoặc 24 pt và bật In đậm (B).',
      'Đổi Màu chữ Tiêu đề sang Đỏ thẫm hoặc Xanh dương và chọn Căn giữa.',
      'Chọn vùng Tên tác giả (cuối bài): bật In nghiêng (I).',
      'Chọn Căn phải cho dòng Tên tác giả ở cuối bài.',
    ],
    guideText:
      'Nhấp trực tiếp vào dòng "CÂY PHƯỢNG SÂN TRƯỜNG EM" trên trang giấy A4 mô phỏng → chỉnh Cỡ chữ, bấm B, chọn Màu và Căn giữa. Sau đó nhấp vào dòng "Tác giả..." → bấm I và chọn Căn phải.',
    hintLevels: {
      level1:
        'Em kiểm tra đủ 2 vùng trên trang giấy: (1) Tiêu đề đã cỡ 20/24, In đậm, Màu đỏ thẫm hoặc xanh dương và Căn giữa chưa? (2) Dòng Tác giả đã In nghiêng và Căn phải chưa?',
      level2:
        'Bấm vào nút chọn "Tiêu đề" (hoặc bấm thẳng dòng tiêu đề trên giấy) → chọn Cỡ 20, bấm nút B, bấm ô màu Đỏ thẫm, bấm Căn giữa. Tiếp theo bấm "Tác giả / Chú thích" → bấm nút I và bấm Căn phải.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 1:',
    },
    validate: (state: Lesson6WorkspaceState): ValidationResult => {
      const t = state.task1Doc.titleStyle;
      const f = state.task1Doc.footerStyle;

      const titleSizeBold = t.fontSize >= 20 && t.bold;
      const titleColorAlign =
        (t.color === '#be123c' || t.color === '#1d4ed8') &&
        t.align === 'center';
      const footerItalic = f.italic;
      const footerRight = f.align === 'right';

      const steps: ValidationStepResult[] = [
        {
          label: 'Tiêu đề có Cỡ chữ ≥ 20 pt và In đậm (B)',
          done: titleSizeBold,
          skillKey: 'l6-font-size',
          skillLabel: 'Chọn phông chữ và cỡ chữ phù hợp',
          errorFeedback:
            'Em hãy nhấp chọn vùng Tiêu đề, đổi cỡ chữ lên 20 hoặc 24 rồi bấm nút B (In đậm).',
          hintStep:
            'Bước 1: Nhấp vào dòng "CÂY PHƯỢNG SÂN TRƯỜNG EM", chọn cỡ chữ 20 (hoặc 24) và bấm nút B.',
        },
        {
          label: 'Tiêu đề có Màu Đỏ thẫm hoặc Xanh dương và Căn giữa',
          done: titleColorAlign,
          skillKey: 'l6-style-color',
          skillLabel: 'Định dạng kiểu chữ (B, I, U) và màu chữ hợp lí',
          errorFeedback:
            'Tiêu đề cần đổi màu chữ sang Đỏ thẫm (hoặc Xanh dương) và bấm nút Căn giữa trên thanh công cụ.',
          hintStep:
            'Bước 2: Khi đang chọn Tiêu đề, bấm chọn màu Đỏ thẫm (hoặc Xanh dương) và bấm nút Căn giữa.',
        },
        {
          label: 'Dòng Tên tác giả được bật In nghiêng (I)',
          done: footerItalic,
          skillKey: 'l6-style-color',
          skillLabel: 'Định dạng kiểu chữ (B, I, U) và màu chữ hợp lí',
          errorFeedback:
            'Em hãy nhấp chọn dòng "Tác giả: Học sinh lớp 5..." ở cuối bài rồi bấm nút I (In nghiêng).',
          hintStep:
            'Bước 3: Nhấp chọn dòng Tên tác giả ở cuối trang giấy và bấm nút I.',
        },
        {
          label: 'Dòng Tên tác giả được Căn phải',
          done: footerRight,
          skillKey: 'l6-alignment',
          skillLabel: 'Căn lề văn bản cân đối',
          errorFeedback:
            'Dòng Tên tác giả chưa căn lề phải. Em chọn dòng đó rồi bấm nút Căn phải nhé.',
          hintStep:
            'Bước 4: Khi đang chọn dòng Tên tác giả, bấm nút Căn phải trên thanh công cụ.',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Bài văn của em đã có tiêu đề nổi bật, cân đối và dòng tên tác giả trình bày rất đẹp mắt.'
          : `Em đã hoàn thành ${passedCount}/${steps.length} yêu cầu định dạng. Hãy xem lại các dòng chưa đạt bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Chèn hình ảnh và bố trí bao quanh chữ',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Bài viết "Bảo vệ môi trường xanh" chưa có hình minh họa. Em hãy chèn hình ảnh cây xanh vào bài, bố trí ảnh ở kiểu "Bao quanh chữ – Bên trái" kích thước Vừa để chữ chảy gọn sang bên phải, đồng thời làm nổi bật tiêu đề bằng In đậm (B), Gạch chân (U) và màu Xanh lá.',
    objectives: [
      'Bấm nút Chèn ảnh minh họa vào bài viết.',
      'Chọn kiểu bố trí hình ảnh (Wrap Text): "Bao quanh chữ – Bên trái".',
      'Điều chỉnh kích thước hình ảnh về mức "Vừa".',
      'Định dạng Tiêu đề: bật In đậm (B), Gạch chân (U) và đổi màu Xanh lá (hoặc Xanh dương).',
    ],
    guideText:
      'Trên thanh công cụ Hình ảnh, bấm "Chèn ảnh minh họa" → chọn kiểu "Bao quanh chữ – Bên trái" → chọn cỡ "Vừa". Sau đó nhấp vào Tiêu đề để bật B, U và chọn màu Xanh lá.',
    hintLevels: {
      level1:
        'Nhiệm vụ 2 gồm 4 bước: Chèn ảnh → Bố trí ảnh Bao quanh chữ bên trái → Chỉnh cỡ ảnh Vừa → Tiêu đề có B + U + Màu xanh lá (hoặc xanh dương).',
      level2:
        'Bấm nút màu xanh "Chèn ảnh minh họa", sau đó chọn mục "Bao quanh chữ – Bên trái" và nút cỡ ảnh "Vừa". Cuối cùng bấm vào dòng tiêu đề "BẢO VỆ MÔI TRƯỜNG XANH", bật cả B và U rồi bấm ô màu Xanh lá.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 2:',
    },
    validate: (state: Lesson6WorkspaceState): ValidationResult => {
      const doc = state.task2Doc;
      const t = doc.titleStyle;
      const inserted = doc.imageInserted;
      const wrapOk = inserted && doc.imageWrap === 'square-left';
      const sizeOk = inserted && doc.imageSize === 'medium';
      const titleOk =
        t.bold &&
        t.underline &&
        (t.color === '#15803d' || t.color === '#1d4ed8');

      const steps: ValidationStepResult[] = [
        {
          label: 'Chèn hình ảnh minh họa vào bài viết',
          done: inserted,
          skillKey: 'l6-insert-image',
          skillLabel: 'Chèn hình ảnh minh họa vào văn bản',
          errorFeedback:
            'Bài viết chưa có hình ảnh. Em hãy bấm nút "Chèn ảnh minh họa" trên thanh công cụ hình ảnh nhé.',
          hintStep:
            'Bước 1: Bấm nút "Chèn ảnh minh họa" trên thanh công cụ phía trên trang giấy.',
        },
        {
          label: 'Bố trí hình ảnh theo kiểu "Bao quanh chữ – Bên trái"',
          done: wrapOk,
          skillKey: 'l6-wrap-layout',
          skillLabel: 'Bố trí hình ảnh quanh văn bản và chỉnh kích thước',
          errorFeedback: !inserted
            ? 'Hãy chèn ảnh trước rồi chọn kiểu "Bao quanh chữ – Bên trái".'
            : 'Kiểu bố trí ảnh chưa đúng. Em hãy chọn "Bao quanh chữ – Bên trái" để chữ chảy đều bên phải ảnh.',
          hintStep:
            'Bước 2: Ở mục "Bố trí ảnh (Wrap Text)", chọn "Bao quanh chữ – Bên trái".',
        },
        {
          label: 'Chỉnh kích thước hình ảnh về mức "Vừa"',
          done: sizeOk,
          skillKey: 'l6-wrap-layout',
          skillLabel: 'Bố trí hình ảnh quanh văn bản và chỉnh kích thước',
          errorFeedback:
            'Ảnh đang quá to (hoặc quá nhỏ). Em hãy chọn kích thước ảnh là "Vừa" để cân đối với đoạn văn.',
          hintStep: 'Bước 3: Ở mục "Cỡ ảnh", bấm chọn nút "Vừa".',
        },
        {
          label: 'Định dạng Tiêu đề: In đậm (B), Gạch chân (U) và Màu Xanh lá',
          done: titleOk,
          skillKey: 'l6-style-color',
          skillLabel: 'Định dạng kiểu chữ (B, I, U) và màu chữ hợp lí',
          errorFeedback:
            'Em hãy nhấp chọn Tiêu đề, bật cả nút B (In đậm) và U (Gạch chân), rồi chọn màu Xanh lá (hoặc Xanh dương).',
          hintStep:
            'Bước 4: Chọn Tiêu đề "BẢO VỆ MÔI TRƯỜNG XANH" → bật B, bật U và bấm màu Xanh lá.',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Hình ảnh cây xanh đã được bố trí gọn gàng bên trái với chữ chảy bao quanh rất hài hòa.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy điều chỉnh lại hình ảnh hoặc tiêu đề theo gợi ý bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Trình bày hoàn chỉnh Tờ thông báo "Ngày hội Đọc sách"',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Bản thảo thông báo "Ngày hội Đọc sách lớp 5" đang bị lỗi định dạng lung tung (đoạn nội dung bị chữ đỏ quá to, tiêu đề lại bé xíu, chưa có ảnh). Em hãy biên tập lại toàn bộ 3 vùng văn bản và chèn bố trí ảnh cho thật chuyên nghiệp!',
    objectives: [
      'Tiêu đề: Cỡ chữ 24 pt, In đậm (B), Màu Đỏ thẫm và Căn giữa.',
      'Đoạn nội dung: Phông Times New Roman hoặc Arial, Cỡ chữ 14 pt, Màu Đen và tắt In đậm.',
      'Chú thích cuối trang: Cỡ chữ 12 pt, In nghiêng (I) và Căn phải (hoặc Căn giữa).',
      'Chèn hình ảnh Ngày hội Đọc sách, bố trí "Bao quanh chữ – Bên phải" và chỉnh cỡ "Vừa".',
    ],
    guideText:
      'Lần lượt nhấp vào từng vùng trên trang giấy (Tiêu đề → Đoạn nội dung → Chú thích cuối trang) để sửa lại phông, cỡ, kiểu, màu, căn lề; sau đó bấm Chèn ảnh và chọn "Bao quanh chữ – Bên phải", cỡ "Vừa".',
    hintLevels: {
      level1:
        'Em kiểm tra đủ 4 phần: (1) Tiêu đề cỡ 24, đậm, đỏ thẫm, căn giữa; (2) Nội dung Times New Roman/Arial cỡ 14, màu đen, không đậm; (3) Chú thích cỡ 12, nghiêng, căn phải/giữa; (4) Ảnh đã chèn, bao quanh bên phải, cỡ vừa.',
      level2:
        'Chú ý vùng "Đoạn nội dung" đang bị bật sẵn chữ Đậm và màu Đỏ thẫm cỡ 20 — em cần bấm vào Đoạn nội dung, đổi phông sang Times New Roman (hoặc Arial), cỡ 14, tắt B và chọn màu Đen!',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 3:',
    },
    validate: (state: Lesson6WorkspaceState): ValidationResult => {
      const doc = state.task3Doc;
      const t = doc.titleStyle;
      const b = doc.bodyStyle;
      const f = doc.footerStyle;

      const titleOk =
        t.fontSize === 24 &&
        t.bold &&
        t.color === '#be123c' &&
        t.align === 'center';
      const bodyOk =
        (b.fontFamily === 'Times New Roman' || b.fontFamily === 'Arial') &&
        b.fontSize === 14 &&
        b.color === '#0f172a' &&
        !b.bold;
      const footerOk =
        f.fontSize === 12 &&
        f.italic &&
        (f.align === 'right' || f.align === 'center');
      const imgInsertOk = doc.imageInserted;
      const imgLayoutOk =
        doc.imageInserted &&
        doc.imageWrap === 'square-right' &&
        doc.imageSize === 'medium';

      const steps: ValidationStepResult[] = [
        {
          label: 'Tiêu đề: Cỡ 24 pt, In đậm (B), Màu Đỏ thẫm, Căn giữa',
          done: titleOk,
          skillKey: 'l6-style-color',
          skillLabel: 'Định dạng kiểu chữ (B, I, U) và màu chữ hợp lí',
          errorFeedback:
            'Kiểm tra lại vùng Tiêu đề: cần Cỡ chữ đúng 24, bật In đậm (B), Màu Đỏ thẫm và Căn giữa.',
          hintStep:
            'Bước 1: Chọn Tiêu đề → đặt cỡ 24, bật B, chọn màu Đỏ thẫm, chọn Căn giữa.',
        },
        {
          label:
            'Đoạn nội dung: Phông Times New Roman/Arial, Cỡ 14 pt, Màu Đen, không In đậm',
          done: bodyOk,
          skillKey: 'l6-font-size',
          skillLabel: 'Chọn phông chữ và cỡ chữ phù hợp',
          errorFeedback:
            'Đoạn nội dung cần đổi phông Times New Roman (hoặc Arial), giảm cỡ về 14, chọn Màu Đen và bấm tắt nút B (In đậm).',
          hintStep:
            'Bước 2: Chọn Đoạn nội dung → chọn phông Times New Roman (hoặc Arial), cỡ 14, màu Đen, tắt B.',
        },
        {
          label: 'Chú thích cuối trang: Cỡ 12 pt, In nghiêng (I), Căn phải/giữa',
          done: footerOk,
          skillKey: 'l6-alignment',
          skillLabel: 'Căn lề văn bản cân đối',
          errorFeedback:
            'Chọn dòng Chú thích ở cuối bài, đổi cỡ chữ xuống 12, bật I (In nghiêng) và chọn Căn phải (hoặc Căn giữa).',
          hintStep:
            'Bước 3: Chọn dòng Chú thích cuối trang → cỡ 12, bật I, chọn Căn phải.',
        },
        {
          label: 'Chèn ảnh minh họa Ngày hội Đọc sách vào thông báo',
          done: imgInsertOk,
          skillKey: 'l6-insert-image',
          skillLabel: 'Chèn hình ảnh minh họa vào văn bản',
          errorFeedback:
            'Thông báo chưa có hình ảnh minh họa. Em bấm nút "Chèn ảnh minh họa" nhé.',
          hintStep: 'Bước 4: Bấm nút "Chèn ảnh minh họa" trên thanh công cụ.',
        },
        {
          label: 'Bố trí ảnh "Bao quanh chữ – Bên phải" và chỉnh cỡ "Vừa"',
          done: imgLayoutOk,
          skillKey: 'l6-wrap-layout',
          skillLabel: 'Bố trí hình ảnh quanh văn bản và chỉnh kích thước',
          errorFeedback:
            'Hình ảnh cần đặt kiểu "Bao quanh chữ – Bên phải" và kích thước "Vừa" để tờ thông báo cân đối.',
          hintStep:
            'Bước 5: Chọn kiểu bố trí ảnh "Bao quanh chữ – Bên phải" và cỡ ảnh "Vừa".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã trình bày hoàn chỉnh tờ thông báo Ngày hội Đọc sách đẹp như một biên tập viên chuyên nghiệp!'
          : `Em đã đạt ${passedCount}/${steps.length} tiêu chí trình bày. Hãy rà soát từng vùng văn bản theo gợi ý bên dưới nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson6SelfCheckSkill {
  id: string;
  skillKey: Lesson6SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_6_SELF_CHECK_SKILLS: Lesson6SelfCheckSkill[] = [
  {
    id: 'l6-sc-1',
    skillKey: 'l6-font-size',
    statement:
      'Em biết chọn phông chữ và cỡ chữ phù hợp cho tiêu đề, đoạn nội dung và chú thích.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1 & 3',
  },
  {
    id: 'l6-sc-2',
    skillKey: 'l6-style-color',
    statement:
      'Em sử dụng thành thạo các nút In đậm (B), In nghiêng (I), Gạch chân (U) và Màu chữ.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Trò chơi 1',
  },
  {
    id: 'l6-sc-3',
    skillKey: 'l6-alignment',
    statement:
      'Em biết căn giữa tiêu đề, căn trái đoạn văn và căn phải tên tác giả hợp lí.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l6-sc-4',
    skillKey: 'l6-insert-image',
    statement:
      'Em thực hiện được thao tác chèn hình ảnh minh họa phù hợp vào văn bản.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l6-sc-5',
    skillKey: 'l6-wrap-layout',
    statement:
      'Em biết thay đổi kích thước ảnh và chọn kiểu bố trí ảnh (Wrap Text) gọn đẹp.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2 & 3',
  },
];

export interface Lesson6QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson6SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_6_FINAL_QUIZ: Lesson6QuizQuestion[] = [
  {
    id: 'l6-q1',
    prompt:
      'Trước khi đổi phông chữ, cỡ chữ hoặc màu chữ cho một câu văn đã gõ, thao tác đầu tiên cần làm là gì?',
    options: [
      'Chọn (bôi đen) phần văn bản cần định dạng',
      'Xóa hết văn bản đi gõ lại từ đầu',
      'Tắt phần mềm soạn thảo rồi mở lại',
      'Chèn thêm một hình ảnh mới',
    ],
    correctIndex: 0,
    explanation:
      'Cần chọn (bôi đen) đúng phần chữ cần định dạng thì các nút lệnh mới tác dụng lên phần đó.',
    relatedSkillKey: 'l6-font-size',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Khám phá công cụ định dạng',
  },
  {
    id: 'l6-q2',
    prompt:
      'Tổ hợp nút lệnh nào trên thanh công cụ tương ứng với In đậm, In nghiêng và Gạch chân?',
    options: ['A, B, C', 'B, I, U', 'X, Y, Z', 'P, Q, R'],
    correctIndex: 1,
    explanation: 'B (Bold – In đậm), I (Italic – In nghiêng), U (Underline – Gạch chân).',
    relatedSkillKey: 'l6-style-color',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Ghép nút lệnh',
  },
  {
    id: 'l6-q3',
    prompt:
      'Để dòng tiêu đề của tờ thông báo nằm cân đối ở chính giữa trang giấy, em dùng nút lệnh nào?',
    options: ['Căn trái', 'Căn giữa', 'Căn phải', 'In nghiêng'],
    correctIndex: 1,
    explanation: 'Nút Căn giữa giúp tiêu đề nằm cân đối chính giữa trang văn bản.',
    relatedSkillKey: 'l6-alignment',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1',
  },
  {
    id: 'l6-q4',
    prompt:
      'Để văn bản tự động chảy gọn gàng bao quanh bên cạnh một bức ảnh minh họa, em chọn kiểu bố trí (Wrap Text) nào?',
    options: [
      'Trong dòng văn bản (In Line with Text)',
      'Bao quanh chữ dạng vuông (Square)',
      'Tăng cỡ chữ lên 36 pt',
      'Gạch chân toàn bộ đoạn văn',
    ],
    correctIndex: 1,
    explanation:
      'Kiểu Bao quanh chữ (Square) giúp chữ chảy đều bên trái hoặc bên phải bức ảnh mà không để lại khoảng trống lớn.',
    relatedSkillKey: 'l6-wrap-layout',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l6-q5',
    prompt:
      'Cách trình bày nào dưới đây giúp một văn bản học tập lớp 5 đẹp, rõ ràng và dễ đọc nhất?',
    options: [
      'Tiêu đề lớn in đậm căn giữa; đoạn nội dung cỡ vừa màu đen dễ đọc; ảnh kích thước vừa và bố trí gọn gàng',
      'Mỗi dòng một phông chữ và một màu sáng chói khác nhau',
      'Chèn ảnh thật to che kín hết đoạn nội dung',
      'Gạch chân và in đậm tất cả mọi chữ trong toàn bộ bài văn',
    ],
    correctIndex: 0,
    explanation:
      'Sự hài hòa giữa phân cấp cỡ chữ, màu sắc dễ đọc và bố cục hình ảnh gọn gàng tạo nên văn bản đẹp và chuyên nghiệp.',
    relatedSkillKey: 'l6-insert-image',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
];
