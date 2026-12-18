import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';
import { DocDocumentState } from './lesson6';

export const LESSON_7_CRITERIA_VERSION = 'bai-7-v1';

export type Lesson7SkillKey =
  | 'l7-type-edit'
  | 'l7-format-hierarchy'
  | 'l7-copy-paste'
  | 'l7-insert-layout-img'
  | 'l7-save-review';

export interface Lesson7SkillDef {
  key: Lesson7SkillKey;
  label: string;
  description: string;
}

export const LESSON_7_SKILLS: Lesson7SkillDef[] = [
  {
    key: 'l7-type-edit',
    label: 'Gõ, chỉnh sửa nội dung văn bản rõ ràng, đúng chính tả',
    description:
      'Biết nhập, bổ sung và sửa lỗi nội dung tiêu đề, đoạn văn và chú thích đúng yêu cầu sản phẩm.',
  },
  {
    key: 'l7-format-hierarchy',
    label: 'Định dạng phân cấp Tiêu đề – Nội dung – Chú thích hài hòa',
    description:
      'Phối hợp phông chữ, cỡ chữ, kiểu chữ (B, I, U), màu chữ và căn lề tạo bố cục rõ ràng, dễ đọc.',
  },
  {
    key: 'l7-copy-paste',
    label: 'Sao chép, dán và sắp xếp đoạn văn bản hợp lí',
    description:
      'Biết sao chép, dán nội dung khẩu hiệu/ý chính hoặc bật danh sách gạch đầu dòng để tiết kiệm thời gian.',
  },
  {
    key: 'l7-insert-layout-img',
    label: 'Chọn, chèn và bố trí hình ảnh minh họa phù hợp chủ đề',
    description:
      'Chọn đúng hình ảnh gắn với nội dung bài viết, chỉnh kích thước vừa phải và chọn kiểu Wrap Text cân đối.',
  },
  {
    key: 'l7-save-review',
    label: 'Rà soát lỗi và đặt tên tệp lưu sản phẩm văn bản khoa học',
    description:
      'Kiểm tra tổng thể văn bản trước khi nộp và lưu tệp với tên rõ nghĩa, đúng chủ đề.',
  },
];

export type Lesson7ImageTheme =
  | 'phoenix'
  | 'green'
  | 'books'
  | 'card'
  | 'traffic'
  | 'lab';

export interface Lesson7DocState extends DocDocumentState {
  docTitleText: string;
  docBodyText: string;
  docFooterText: string;
  imageTheme: Lesson7ImageTheme;
  imageLabel: string;
  pastedSnippetIds: string[];
  bulletListEnabled: boolean;
  fileName: string;
  saved: boolean;
}

export interface Lesson7WorkspaceState {
  task1Doc: Lesson7DocState;
  task2Doc: Lesson7DocState;
  task3Doc: Lesson7DocState;
}

// ===== BƯỚC 1: KHÁM PHÁ — QUY TRÌNH 5 BƯỚC TẠO SẢN PHẨM VĂN BẢN =====
export type Lesson7ExploreStepId =
  | 'plan'
  | 'type-edit'
  | 'format'
  | 'image'
  | 'review-save';

export interface Lesson7ExploreStep {
  id: Lesson7ExploreStepId;
  order: string;
  shortLabel: string;
  title: string;
  summary: string;
  robotExplain: string;
  tip: string;
}

export const LESSON_7_EXPLORE_STEPS: Lesson7ExploreStep[] = [
  {
    id: 'plan',
    order: 'Bước 1',
    shortLabel: 'Xác định mục đích',
    title: 'Xác định mục đích và nội dung chính của văn bản',
    summary:
      'Trước khi gõ chữ, cần biết mình đang tạo thiệp mời, bản tin hay bảng nội quy để chọn ý ngắn gọn, đủ thông tin.',
    robotExplain:
      'Ví dụ khi làm Thiệp mời Ngày hội Công nghệ, em cần đủ 4 thông tin: Tên sự kiện, Thời gian, Địa điểm và Người mời. Có dàn ý rõ thì gõ bài sẽ rất nhanh!',
    tip: 'Đọc kĩ yêu cầu đề bài và gạch ra 3 phần: Tiêu đề – Nội dung – Chú thích/Người gửi.',
  },
  {
    id: 'type-edit',
    order: 'Bước 2',
    shortLabel: 'Gõ & chỉnh sửa chữ',
    title: 'Gõ nội dung, sửa lỗi chính tả và sao chép – dán hợp lí',
    summary:
      'Gõ văn bản tiếng Việt có dấu rõ ràng, xóa chữ thừa, sửa lỗi gõ sai và tận dụng Sao chép – Dán cho đoạn khẩu hiệu lặp lại.',
    robotExplain:
      'Trong soạn thảo văn bản, em nên gõ xong nội dung và rà soát chữ viết trước rồi mới định dạng màu sắc, cỡ chữ — làm như vậy vừa nhanh vừa ít bị lỗi định dạng!',
    tip: 'Nhớ quy tắc dấu câu: dấu chấm, dấu phẩy đặt sát chữ đứng trước và cách 1 dấu cách trước chữ tiếp theo.',
  },
  {
    id: 'format',
    order: 'Bước 3',
    shortLabel: 'Định dạng văn bản',
    title: 'Định dạng kí tự, căn lề và trình bày danh sách rõ ràng',
    summary:
      'Phân cấp rõ Tiêu đề lớn nổi bật, Đoạn nội dung dễ đọc, Chú thích nhỏ gọn nghiêng ở cuối trang.',
    robotExplain:
      'Kết hợp kiến thức Bài 6: Tiêu đề cỡ 20–24 đậm căn giữa, Đoạn văn cỡ 14 màu đen căn trái, các quy tắc có thể trình bày dạng danh sách gạch đầu dòng cho dễ nhìn.',
    tip: 'Chỉ dùng tối đa 1–2 phông chữ và 2 màu hài hòa trong cùng một trang văn bản nhé!',
  },
  {
    id: 'image',
    order: 'Bước 4',
    shortLabel: 'Chèn & bố trí ảnh',
    title: 'Chọn hình ảnh đúng chủ đề và bố trí Wrap Text cân đối',
    summary:
      'Chèn hình ảnh phù hợp nội dung bài viết (và nhớ tôn trọng bản quyền Bài 5), chỉnh cỡ Vừa và chọn kiểu Wrap Text đẹp mắt.',
    robotExplain:
      'Một tờ bản tin An toàn giao thông cần ảnh minh họa giao thông thay vì ảnh hoa phượng. Chọn đúng ảnh và đặt Wrap Text (Bao quanh trái/phải hoặc Trên – Dưới) giúp bài viết chuyên nghiệp hơn hẳn!',
    tip: 'Kiểm tra lại xem ảnh có che chữ hoặc bị quá to không trước khi hoàn tất.',
  },
  {
    id: 'review-save',
    order: 'Bước 5',
    shortLabel: 'Rà soát & lưu tệp',
    title: 'Kiểm tra tổng thể sản phẩm và đặt tên tệp khoa học',
    summary:
      'Đọc lại toàn bộ trang văn bản một lượt, sau đó bấm Lưu và đặt tên tệp rõ nghĩa vào đúng thư mục môn Tin học.',
    robotExplain:
      'Đặt tên tệp kiểu "Thiep_moi_lop_5.docx" hoặc "Noi_quy_Tin_hoc_5.docx" giúp em và cô giáo tìm thấy ngay trên cây thư mục (Bài 4), tránh đặt tên chung chung kiểu "123" hay "abc"!',
    tip: 'Luôn bấm Lưu tệp sau khi chỉnh sửa xong để không bị mất công sức của mình.',
  },
];

export const LESSON_7_EXPLORE_SITUATION = {
  title: 'Tình huống khởi động: Làm sao để hoàn thành tờ Thiệp mời thật nhanh và đẹp?',
  story:
    'Lớp 5A tổ chức "Ngày hội Em làm chủ Công nghệ" và nhờ bạn Minh soạn một tờ thiệp mời gửi các thầy cô. Minh mở phần mềm soạn thảo lên nhưng chưa biết nên bắt đầu từ việc chèn ảnh trước hay gõ nội dung trước, và lưu tệp tên gì cho dễ tìm.',
  question: 'Trình tự nào giúp bạn Minh tạo sản phẩm văn bản khoa học nhất?',
  choices: [
    {
      id: 'l7-exp-a',
      label:
        'Gõ và sửa đủ nội dung → Định dạng kí tự & căn lề → Chèn và bố trí ảnh phù hợp → Rà soát và đặt tên tệp rõ nghĩa để lưu.',
      isCorrect: true,
      feedback:
        'Chính xác! Thực hiện theo quy trình 4–5 bước rõ ràng giúp văn bản đầy đủ thông tin, trình bày đẹp và không bị mất bài.',
    },
    {
      id: 'l7-exp-b',
      label:
        'Chèn thật nhiều hình ảnh to kín trang trước rồi mới gõ 1 dòng ngắn, không cần đặt tên tệp.',
      isCorrect: false,
      feedback:
        'Chưa hợp lí! Văn bản cần đầy đủ nội dung chính trước, ảnh chỉ để minh họa cân đối và tệp phải được lưu với tên rõ nghĩa.',
    },
    {
      id: 'l7-exp-c',
      label:
        'Chỉ chọn màu chữ thật rực rỡ cho từng chữ cái mà bỏ qua việc kiểm tra lỗi chính tả.',
      isCorrect: false,
      feedback:
        'Nội dung chính xác, không sai chính tả và dễ đọc mới là yếu tố quan trọng nhất của sản phẩm văn bản.',
    },
  ],
};

export const LESSON_7_REAL_PC_ACTIVITY = {
  title: 'Thực hành tương tự trên máy tính phòng Tin học (Word / Writer)',
  subtitle:
    'Sau khi luyện tập 3 sản phẩm mẫu trên ứng dụng, em có thể thực hành tạo sản phẩm văn bản thực tế trên máy tính:',
  steps: [
    'Mở phần mềm soạn thảo văn bản, tự gõ 1 tờ thông báo hoặc thiệp mời hoạt động của lớp em.',
    'Sử dụng Sao chép (Ctrl + C) và Dán (Ctrl + V) cho câu khẩu hiệu hoặc dòng chữ lặp lại; định dạng tiêu đề, đoạn văn, danh sách gạch đầu dòng.',
    'Chèn 1 hình ảnh minh họa đúng chủ đề, chỉnh Wrap Text → Square, sau đó nhấn Ctrl + S lưu vào thư mục Tin học với tên tệp rõ nghĩa.',
  ],
  note: 'Ghi rõ nguồn nếu em sử dụng hình ảnh minh họa từ tài liệu của trường hoặc Internet (ôn lại Bài 5).',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI) =====
export const LESSON_7_MATCH_STEPS = [
  {
    id: 'l7-m1',
    stepLabel: 'Ctrl + C và Ctrl + V (Sao chép – Dán)',
    targetUseId: 'u-copy',
    explanation: 'Giúp sao chép nhanh một câu khẩu hiệu hoặc đoạn văn mà không cần gõ lại từ đầu.',
  },
  {
    id: 'l7-m2',
    stepLabel: 'Danh sách gạch đầu dòng (Bullets)',
    targetUseId: 'u-bullets',
    explanation: 'Trình bày các điều nội quy hoặc danh mục việc cần làm rõ ràng theo từng ý.',
  },
  {
    id: 'l7-m3',
    stepLabel: 'Chọn ảnh đúng chủ đề + Wrap Text',
    targetUseId: 'u-img',
    explanation: 'Minh họa trực quan đúng nội dung bài viết và bố trí gọn gàng bên cạnh đoạn văn.',
  },
  {
    id: 'l7-m4',
    stepLabel: 'Rà soát lỗi chính tả & bố cục',
    targetUseId: 'u-review',
    explanation: 'Phát hiện và sửa các chữ viết sai, thiếu thông tin hoặc lỗi căn lề trước khi nộp.',
  },
  {
    id: 'l7-m5',
    stepLabel: 'Lưu tệp với tên rõ nghĩa (Ctrl + S)',
    targetUseId: 'u-save',
    explanation: 'Bảo toàn sản phẩm văn bản trong đúng thư mục học tập để dễ tìm lại sau này.',
  },
];

export const LESSON_7_MATCH_USES = [
  { id: 'u-save', label: 'Đặt tên tệp dễ nhớ (vd: Thiep_moi_lop_5.docx) và lưu vào thư mục' },
  { id: 'u-copy', label: 'Nhân bản nhanh đoạn chữ hoặc câu khẩu hiệu giống nhau' },
  { id: 'u-review', label: 'Đọc lại toàn bài để sửa lỗi gõ chữ và kiểm tra đủ thông tin' },
  { id: 'u-bullets', label: 'Liệt kê các điều nội quy, quy tắc theo từng dòng ngay ngắn' },
  { id: 'u-img', label: 'Chèn ảnh hợp chủ đề và sắp xếp chữ chảy đẹp quanh ảnh' },
];

export const LESSON_7_CLASSIFY_BUCKETS: {
  id: 'good-practice' | 'need-fix';
  title: string;
  hint: string;
}[] = [
  {
    id: 'good-practice',
    title: 'Thao tác soạn thảo khoa học (Nên làm)',
    hint: 'Giúp sản phẩm văn bản đẹp, đúng nội dung, dễ tìm lại',
  },
  {
    id: 'need-fix',
    title: 'Thói quen cần sửa khi soạn thảo',
    hint: 'Gây rối mắt, thiếu thông tin hoặc khó tìm lại tệp',
  },
];

export const LESSON_7_CLASSIFY_CARDS: {
  id: string;
  text: string;
  correctBucket: 'good-practice' | 'need-fix';
  explanation: string;
}[] = [
  {
    id: 'l7-c1',
    text: 'Đặt tên tệp là "Ban_tin_ATGT_lop5.docx" khi lưu sản phẩm vào thư mục Tin học.',
    correctBucket: 'good-practice',
    explanation: 'Tên tệp ngắn gọn, nêu rõ chủ đề và lớp giúp tìm kiếm cực nhanh.',
  },
  {
    id: 'l7-c2',
    text: 'Đặt tên tệp là "aaaaaa.docx" rồi lưu lung tung ngoài màn hình nền.',
    correctBucket: 'need-fix',
    explanation: 'Tên tệp không rõ nghĩa và lưu ngoài màn hình nền làm khó quản lí bài học.',
  },
  {
    id: 'l7-c3',
    text: 'Dùng danh sách gạch đầu dòng cho 4 điều Nội quy phòng Tin học.',
    correctBucket: 'good-practice',
    explanation: 'Gạch đầu dòng giúp người đọc nắm nhanh từng quy định quan trọng.',
  },
  {
    id: 'l7-c4',
    text: 'Chèn ảnh bãi biển mùa hè vào tờ Bản tin "An toàn giao thông cổng trường".',
    correctBucket: 'need-fix',
    explanation: 'Hình ảnh minh họa phải phù hợp với nội dung chủ đề của văn bản.',
  },
  {
    id: 'l7-c5',
    text: 'Đọc rà soát lại ngày giờ, địa điểm và lỗi chính tả trước khi lưu tệp nộp cho cô giáo.',
    correctBucket: 'good-practice',
    explanation: 'Rà soát cuối cùng giúp phát hiện thiếu sót quan trọng trong thông báo/thiệp mời.',
  },
  {
    id: 'l7-c6',
    text: 'Đổi mỗi dòng văn bản sang một phông chữ và một màu sặc sỡ khác nhau.',
    correctBucket: 'need-fix',
    explanation: 'Dùng quá nhiều phông chữ và màu sắc khiến trang văn bản rối mắt, khó đọc.',
  },
];

export const LESSON_7_SITUATION_QUIZ: {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}[] = [
  {
    id: 'l7-sit-1',
    situation:
      'Tình huống 1: Khi soạn Thiệp mời dự "Ngày hội Công nghệ lớp 5", em cần kiểm tra chắc chắn những thông tin cốt lõi nào đã có trong bài?',
    options: [
      'Tên sự kiện, thời gian, địa điểm và tên đơn vị/lớp mời.',
      'Chỉ cần gõ chữ "Mời dự" thật to là đủ.',
      'Chỉ cần chèn 1 bức ảnh mà không cần ghi thời gian.',
      'Ghi mật khẩu máy tính của em vào thiệp.',
    ],
    correctIndex: 0,
    explanation:
      'Thiệp mời đầy đủ cần có Tên sự kiện, Thời gian, Địa điểm và Đơn vị tổ chức để người nhận nắm rõ.',
  },
  {
    id: 'l7-sit-2',
    situation:
      'Tình huống 2: Em cần đưa câu khẩu hiệu "An toàn giao thông là hạnh phúc của mọi nhà" từ bảng tư liệu vào cuối Bản tin mà không muốn gõ lại dễ nhầm chữ. Em nên dùng thao tác nào?',
    options: [
      'Sao chép (Copy) và Dán (Paste) câu khẩu hiệu vào đúng vị trí.',
      'Xóa hết bài cũ đi làm lại.',
      'Đổi màu nền trang sang màu đỏ.',
      'Phóng to hình ảnh lên gấp đôi.',
    ],
    correctIndex: 0,
    explanation:
      'Sao chép và Dán giúp đưa đoạn văn bản mẫu vào nhanh chóng, chính xác và không sai chính tả.',
  },
  {
    id: 'l7-sit-3',
    situation:
      'Tình huống 3: Bản thảo "Nội quy Góc Tin học lớp 5" có 4 quy tắc viết dính liền thành một khối chữ dài khó đọc. Em nên cải thiện cách nào?',
    options: [
      'Tách từng quy tắc thành các dòng riêng và bật danh sách gạch đầu dòng rõ ràng.',
      'Thu cỡ chữ nhỏ xuống 8 pt cho ngắn lại.',
      'Xóa bớt 3 quy tắc chỉ giữ lại 1 dòng.',
      'In nghiêng và gạch chân tất cả mọi từ.',
    ],
    correctIndex: 0,
    explanation:
      'Tách ý và dùng danh sách gạch đầu dòng giúp bảng nội quy dễ đọc, dễ nhớ ngay từ cái nhìn đầu tiên.',
  },
  {
    id: 'l7-sit-4',
    situation:
      'Tình huống 4: Sau khi hoàn thành sản phẩm văn bản, tên tệp nào dưới đây được đặt khoa học nhất?',
    options: [
      'Noi_quy_Tin_hoc_lop_5.docx',
      '123456.docx',
      'khongbiet.docx',
      'moi_lam_xong_ne_111.docx',
    ],
    correctIndex: 0,
    explanation:
      'Tên tệp "Noi_quy_Tin_hoc_lop_5.docx" ngắn gọn, không dấu cách rườm rà và phản ánh đúng nội dung sản phẩm.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ TẠO SẢN PHẨM VĂN BẢN) =====
export const LESSON_7_IMAGE_GALLERY: {
  id: Lesson7ImageTheme;
  label: string;
  shortName: string;
}[] = [
  { id: 'card', label: 'Minh họa Thiệp mời Ngày hội Công nghệ', shortName: 'Thiệp mời' },
  { id: 'traffic', label: 'Minh họa An toàn giao thông cổng trường', shortName: 'Giao thông' },
  { id: 'lab', label: 'Minh họa Góc Tin học gọn gàng, an toàn', shortName: 'Phòng Tin học' },
  { id: 'books', label: 'Minh họa Ngày hội Đọc sách lớp 5', shortName: 'Đọc sách' },
  { id: 'green', label: 'Minh họa Bảo vệ môi trường xanh', shortName: 'Cây xanh' },
  { id: 'phoenix', label: 'Minh họa Hoa phượng sân trường', shortName: 'Hoa phượng' },
];

export const LESSON_7_PASTE_SNIPPETS: Record<
  string,
  { id: string; label: string; text: string }[]
> = {
  'task-2': [
    {
      id: 'atgt-slogan',
      label: 'Khẩu hiệu An toàn giao thông (Đúng chủ đề)',
      text: 'Khẩu hiệu: "An toàn giao thông là hạnh phúc của mọi nhà – Đội mũ bảo hiểm khi đi xe máy!"',
    },
    {
      id: 'wrong-weather',
      label: 'Tin thời tiết cuối tuần (Không liên quan)',
      text: 'Dự báo cuối tuần trời nắng nhẹ, thích hợp đi dã ngoại công viên.',
    },
  ],
  'task-3': [
    {
      id: 'lab-rule-4',
      label: 'Điều 4: Tắt máy đúng cách và xếp ghế ngay ngắn',
      text: 'Tắt máy tính đúng quy trình và xếp ghế ngay ngắn trước khi rời phòng học.',
    },
  ],
};

export function createInitialLesson7Task1Doc(): Lesson7DocState {
  return {
    docTitleText: 'THIỆP MỜI',
    docBodyText:
      'Kính mời quý thầy cô và các bạn học sinh đến tham dự buổi sinh hoạt "Ngày hội Em làm chủ Công nghệ" của khối 5.\nThời gian: 08 giờ 00, Thứ Sáu tuần này.\nĐịa điểm: Phòng Tin học – Trường Tiểu học Thuận Giao.',
    docFooterText: 'Trân trọng kính mời! Chi đội lớp 5',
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
    imageTheme: 'phoenix',
    imageLabel: 'Minh họa Hoa phượng sân trường',
    pastedSnippetIds: [],
    bulletListEnabled: false,
    fileName: 'Tai_lieu_moi.docx',
    saved: false,
  };
}

export function createInitialLesson7Task2Doc(): Lesson7DocState {
  return {
    docTitleText: 'BẢN TIN: AN TOÀN GIAO THÔNG CỔNG TRƯỜNG',
    docBodyText:
      'Khi đến trường và lúc tan học, học sinh Trường Tiểu học Thuận Giao xếp hàng đi sát lề phải, không đùa nghịch dưới lòng đường.\nCác bạn đi xe đạp đi đúng làn đường quy định và quan sát kĩ khi qua ngã tư.',
    docFooterText: 'Ban biên tập Sao đỏ khối 5 · Minh họa tự vẽ',
    titleStyle: {
      fontFamily: 'Arial',
      fontSize: 16,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    bodyStyle: {
      fontFamily: 'Arial',
      fontSize: 16,
      bold: true,
      italic: false,
      underline: false,
      color: '#be123c',
      align: 'left',
    },
    footerStyle: {
      fontFamily: 'Arial',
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
    imageTheme: 'books',
    imageLabel: 'Minh họa Ngày hội Đọc sách lớp 5',
    pastedSnippetIds: [],
    bulletListEnabled: false,
    fileName: 'Bai_tap_2.docx',
    saved: false,
  };
}

export function createInitialLesson7Task3Doc(): Lesson7DocState {
  return {
    docTitleText: 'NỘI QUY GÓC TIN HỌC',
    docBodyText:
      'Giữ vệ sinh chung, không mang đồ ăn và nước uống vào phòng máy.\nNgồi đúng tư thế, thao tác nhẹ nhàng với bàn phím và chuột.\nKhông tự ý rút dây điện hoặc cài phần mềm lạ vào máy tính.',
    docFooterText: 'Lớp 5 – Trường Tiểu học Thuận Giao',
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
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: '#0f172a',
      align: 'left',
    },
    footerStyle: {
      fontFamily: 'Tahoma',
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
    imageTheme: 'green',
    imageLabel: 'Minh họa Bảo vệ môi trường xanh',
    pastedSnippetIds: [],
    bulletListEnabled: false,
    fileName: 'Chua_dat_ten.docx',
    saved: false,
  };
}

export function createInitialLesson7WorkspaceState(): Lesson7WorkspaceState {
  return {
    task1Doc: createInitialLesson7Task1Doc(),
    task2Doc: createInitialLesson7Task2Doc(),
    task3Doc: createInitialLesson7Task3Doc(),
  };
}

export function createInitialLesson7TaskProgressMap(): Record<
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

export interface Lesson7TaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson7WorkspaceState) => ValidationResult;
}

function normalizeVietnameseSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export const LESSON_7_TASKS: Lesson7TaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Hoàn thiện Thiệp mời "Ngày hội Công nghệ lớp 5"',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Chi đội lớp 5 đang chuẩn bị tờ Thiệp mời "Ngày hội Công nghệ lớp 5". Bản nháp hiện mới có tiêu đề cụt ngủn "THIỆP MỜI", chưa được định dạng nổi bật, chưa có ảnh Thiệp mời và chưa đặt tên tệp lưu bài.',
    objectives: [
      'Bổ sung tiêu đề thành đủ nghĩa (có cụm từ "Ngày hội" hoặc "Công nghệ").',
      'Định dạng Tiêu đề: Cỡ ≥ 20 pt, In đậm (B), Màu Xanh dương hoặc Đỏ thẫm và Căn giữa.',
      'Chèn hình ảnh đúng chủ đề "Thiệp mời" và chỉnh kích thước Vừa.',
      'Đặt tên tệp rõ nghĩa (có chữ "thiep" hoặc "moi") rồi bấm Lưu tệp.',
    ],
    guideText:
      'Bấm vào ô Tiêu đề để gõ thêm "NGÀY HỘI CÔNG NGHỆ LỚP 5", chọn cỡ 20/24, bấm B, chọn màu và Căn giữa. Ở thanh Hình ảnh, chọn chủ đề "Thiệp mời", bấm Chèn ảnh, chọn cỡ Vừa. Cuối cùng nhập tên tệp (vd: Thiep_moi_lop_5.docx) rồi bấm "Lưu tệp".',
    hintLevels: {
      level1:
        'Em kiểm tra 4 ý: (1) Đã gõ thêm tên sự kiện vào Tiêu đề chưa? (2) Tiêu đề đã Cỡ ≥ 20, In đậm, Màu xanh/đỏ và Căn giữa chưa? (3) Đã chọn ảnh "Thiệp mời" và chỉnh cỡ Vừa chưa? (4) Đã đổi tên tệp rõ nghĩa và bấm nút Lưu tệp chưa?',
      level2:
        'Mở ô sửa Tiêu đề → gõ "THIỆP MỜI NGÀY HỘI CÔNG NGHỆ LỚP 5" → chọn cỡ 24, bấm B, chọn màu Xanh dương/Đỏ thẫm, Căn giữa. Tiếp đó chọn chủ đề ảnh "Thiệp mời" → bấm Chèn ảnh → cỡ Vừa. Cuối cùng gõ tên tệp "Thiep_moi_lop_5.docx" và bấm nút "Lưu tệp".',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 1:',
    },
    validate: (state: Lesson7WorkspaceState): ValidationResult => {
      const doc = state.task1Doc;
      const normTitle = normalizeVietnameseSearch(doc.docTitleText);
      const titleTextOk =
        normTitle.includes('ngay hoi') || normTitle.includes('cong nghe');
      const titleFormatOk =
        doc.titleStyle.fontSize >= 20 &&
        doc.titleStyle.bold &&
        (doc.titleStyle.color === '#1d4ed8' ||
          doc.titleStyle.color === '#be123c') &&
        doc.titleStyle.align === 'center';
      const imgOk =
        doc.imageInserted &&
        doc.imageTheme === 'card' &&
        doc.imageSize === 'medium';
      const normFile = normalizeVietnameseSearch(doc.fileName);
      const saveOk =
        doc.saved &&
        (normFile.includes('thiep') || normFile.includes('moi')) &&
        normFile.length >= 6;

      const steps: ValidationStepResult[] = [
        {
          label: 'Bổ sung Tiêu đề đủ nghĩa (có "Ngày hội" hoặc "Công nghệ")',
          done: titleTextOk,
          skillKey: 'l7-type-edit',
          skillLabel: 'Gõ, chỉnh sửa nội dung văn bản rõ ràng, đúng chính tả',
          errorFeedback:
            'Tiêu đề vẫn đang quá ngắn. Em hãy gõ bổ sung tên sự kiện (ví dụ: "THIỆP MỜI NGÀY HỘI CÔNG NGHỆ LỚP 5").',
          hintStep:
            'Bước 1: Nhập thêm cụm "NGÀY HỘI CÔNG NGHỆ LỚP 5" vào ô Tiêu đề văn bản.',
        },
        {
          label:
            'Định dạng Tiêu đề: Cỡ ≥ 20 pt, In đậm (B), Màu Xanh/Đỏ, Căn giữa',
          done: titleFormatOk,
          skillKey: 'l7-format-hierarchy',
          skillLabel: 'Định dạng phân cấp Tiêu đề – Nội dung – Chú thích hài hòa',
          errorFeedback:
            'Em chọn vùng Tiêu đề rồi chỉnh Cỡ ≥ 20, bấm nút B (In đậm), đổi màu Xanh dương (hoặc Đỏ thẫm) và bấm Căn giữa.',
          hintStep:
            'Bước 2: Chọn vùng Tiêu đề → cỡ 20/24 → bật B → chọn màu Đỏ thẫm/Xanh dương → bấm Căn giữa.',
        },
        {
          label: 'Chèn ảnh đúng chủ đề "Thiệp mời" và chỉnh kích thước Vừa',
          done: imgOk,
          skillKey: 'l7-insert-layout-img',
          skillLabel: 'Chọn, chèn và bố trí hình ảnh minh họa phù hợp chủ đề',
          errorFeedback: !doc.imageInserted
            ? 'Thiệp mời chưa có ảnh minh họa. Em chọn chủ đề ảnh "Thiệp mời" rồi bấm "Chèn ảnh minh họa" nhé.'
            : doc.imageTheme !== 'card'
            ? 'Ảnh đang chèn chưa đúng chủ đề Thiệp mời. Em hãy đổi sang ảnh "Thiệp mời" trên thanh công cụ hình ảnh.'
            : 'Hãy chỉnh kích thước ảnh về mức "Vừa" cho cân đối với thiệp.',
          hintStep:
            'Bước 3: Chọn chủ đề ảnh "Thiệp mời", bấm "Chèn ảnh minh họa" và chọn Cỡ ảnh "Vừa".',
        },
        {
          label: 'Đặt tên tệp rõ nghĩa (có "Thiep" / "Moi") và bấm Lưu tệp',
          done: saveOk,
          skillKey: 'l7-save-review',
          skillLabel: 'Rà soát lỗi và đặt tên tệp lưu sản phẩm văn bản khoa học',
          errorFeedback: !doc.saved
            ? 'Em hãy sửa tên tệp thành tên rõ nghĩa (vd: Thiep_moi_lop_5.docx) rồi bấm nút "Lưu tệp".'
            : 'Tên tệp chưa rõ chủ đề Thiệp mời. Em hãy đặt tên có chữ "Thiep" hoặc "Moi" rồi bấm Lưu tệp lại nhé.',
          hintStep:
            'Bước 4: Gõ "Thiep_moi_lop_5.docx" vào ô Tên tệp ở thanh trên cùng rồi bấm nút "Lưu tệp".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Tờ Thiệp mời Ngày hội Công nghệ lớp 5 của em đã đầy đủ nội dung, trình bày đẹp và lưu tệp đúng cách!'
          : `Em đã đạt ${passedCount}/${steps.length} yêu cầu. Hãy xem lại các mục chưa đạt để hoàn thiện Thiệp mời nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Biên tập Bản tin "An toàn giao thông cổng trường"',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Bản tin "An toàn giao thông cổng trường" bị lỗi định dạng đoạn nội dung (chữ đỏ in đậm khó đọc), thiếu câu khẩu hiệu ở cuối bài và chưa có ảnh minh họa giao thông. Em hãy sao chép – dán đúng câu khẩu hiệu và biên tập lại bản tin cho thật chuẩn!',
    objectives: [
      'Dùng nút Sao chép – Dán câu "Khẩu hiệu An toàn giao thông" (tránh dán tin thời tiết lạc đề).',
      'Sửa định dạng Đoạn nội dung: Cỡ 14 pt, Màu Đen, tắt In đậm (B).',
      'Định dạng Tiêu đề (Cỡ ≥ 20, In đậm, Căn giữa) và Chú thích cuối trang (In nghiêng, Căn phải).',
      'Chèn đúng ảnh "Giao thông", bố trí "Bao quanh chữ – Bên phải", cỡ "Vừa".',
    ],
    guideText:
      'Bấm nút "Dán vào bài" cạnh "Khẩu hiệu An toàn giao thông". Sau đó chọn Đoạn nội dung để tắt B, đổi cỡ 14, màu Đen; chọn Tiêu đề để chỉnh cỡ 20/24, B, Căn giữa; chọn Chú thích để bật I, Căn phải; cuối cùng chèn ảnh chủ đề "Giao thông" kiểu "Bao quanh chữ – Bên phải", cỡ "Vừa".',
    hintLevels: {
      level1:
        'Kiểm tra 4 yêu cầu: (1) Đã dán đúng câu khẩu hiệu ATGT và không dán tin thời tiết chưa? (2) Đoạn nội dung đã cỡ 14, màu Đen, tắt B chưa? (3) Tiêu đề cỡ ≥ 20 đậm căn giữa & Chú thích nghiêng căn phải chưa? (4) Ảnh "Giao thông" đã Bao quanh chữ – Bên phải, cỡ Vừa chưa?',
      level2:
        'Ở hộp "Tư liệu Sao chép – Dán nhanh", bấm dán câu Khẩu hiệu ATGT (nếu lỡ dán tin thời tiết thì bấm gỡ ra). Tiếp theo chọn từng vùng Tiêu đề, Đoạn nội dung, Chú thích để chỉnh lại định dạng và chọn ảnh "Giao thông" → Wrap Text "Bao quanh chữ – Bên phải" → cỡ "Vừa".',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 2:',
    },
    validate: (state: Lesson7WorkspaceState): ValidationResult => {
      const doc = state.task2Doc;
      const normBody = normalizeVietnameseSearch(doc.docBodyText);
      const pastedCorrect =
        doc.pastedSnippetIds.includes('atgt-slogan') ||
        normBody.includes('an toan giao thong la hanh phuc');
      const noWrongPaste =
        !doc.pastedSnippetIds.includes('wrong-weather') &&
        !normBody.includes('du bao cuoi tuan');
      const copyPasteOk = pastedCorrect && noWrongPaste;

      const bodyOk =
        doc.bodyStyle.fontSize === 14 &&
        doc.bodyStyle.color === '#0f172a' &&
        !doc.bodyStyle.bold;

      const titleFooterOk =
        doc.titleStyle.fontSize >= 20 &&
        doc.titleStyle.bold &&
        doc.titleStyle.align === 'center' &&
        doc.footerStyle.italic &&
        doc.footerStyle.align === 'right';

      const imgOk =
        doc.imageInserted &&
        doc.imageTheme === 'traffic' &&
        doc.imageWrap === 'square-right' &&
        doc.imageSize === 'medium';

      const steps: ValidationStepResult[] = [
        {
          label: 'Sao chép – Dán đúng câu Khẩu hiệu An toàn giao thông',
          done: copyPasteOk,
          skillKey: 'l7-copy-paste',
          skillLabel: 'Sao chép, dán và sắp xếp đoạn văn bản hợp lí',
          errorFeedback: !pastedCorrect
            ? 'Em hãy bấm nút "Sao chép & Dán vào bài" ở câu Khẩu hiệu An toàn giao thông nhé.'
            : 'Trong bài đang có câu Tin thời tiết không liên quan chủ đề. Em hãy gỡ bỏ câu đó đi!',
          hintStep:
            'Bước 1: Ở hộp "Sao chép – Dán nhanh", chọn dán "Khẩu hiệu An toàn giao thông" (không dán tin thời tiết).',
        },
        {
          label: 'Đoạn nội dung: Cỡ 14 pt, Màu Đen, tắt In đậm (B)',
          done: bodyOk,
          skillKey: 'l7-format-hierarchy',
          skillLabel: 'Định dạng phân cấp Tiêu đề – Nội dung – Chú thích hài hòa',
          errorFeedback:
            'Đoạn nội dung hiện đang bị chữ đỏ đậm quá to. Em chọn Đoạn nội dung → cỡ 14, màu Đen và tắt nút B.',
          hintStep:
            'Bước 2: Chọn "2. Đoạn nội dung" → chọn cỡ 14, bấm màu Đen và bấm tắt nút B.',
        },
        {
          label: 'Tiêu đề (Cỡ ≥ 20, B, Căn giữa) & Chú thích (I, Căn phải)',
          done: titleFooterOk,
          skillKey: 'l7-format-hierarchy',
          skillLabel: 'Định dạng phân cấp Tiêu đề – Nội dung – Chú thích hài hòa',
          errorFeedback:
            'Kiểm tra lại: Tiêu đề cần Cỡ ≥ 20, In đậm, Căn giữa; Chú thích cuối trang cần In nghiêng (I) và Căn phải.',
          hintStep:
            'Bước 3: Chọn Tiêu đề → cỡ 20/24, bật B, Căn giữa. Chọn Chú thích → bật I, Căn phải.',
        },
        {
          label: 'Chèn ảnh "Giao thông", bố trí "Bao quanh chữ – Bên phải", cỡ "Vừa"',
          done: imgOk,
          skillKey: 'l7-insert-layout-img',
          skillLabel: 'Chọn, chèn và bố trí hình ảnh minh họa phù hợp chủ đề',
          errorFeedback: !doc.imageInserted
            ? 'Em hãy chọn chủ đề ảnh "Giao thông" rồi bấm "Chèn ảnh minh họa".'
            : doc.imageTheme !== 'traffic'
            ? 'Hãy đổi sang ảnh đúng chủ đề "Giao thông" thay vì ảnh khác.'
            : 'Chỉnh kiểu Wrap Text thành "Bao quanh chữ – Bên phải" và Cỡ ảnh là "Vừa" nhé.',
          hintStep:
            'Bước 4: Chọn chủ đề ảnh "Giao thông" → Chèn ảnh → Wrap Text "Bao quanh chữ – Bên phải" → Cỡ "Vừa".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Bản tin An toàn giao thông cổng trường đã rõ ràng, đúng chủ đề và trình bày rất cân đối!'
          : `Em đã đạt ${passedCount}/${steps.length} tiêu chí biên tập. Hãy rà soát từng bước chưa đạt bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Tạo hoàn chỉnh Bảng "Nội quy Góc Tin học lớp 5"',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Cô giáo giao em hoàn thiện tờ "Nội quy Góc Tin học lớp 5" để dán tại phòng máy. Em hãy bổ sung Điều 4 (tắt máy đúng quy trình), bật danh sách gạch đầu dòng, định dạng trọn vẹn cả 3 vùng, chèn ảnh Phòng Tin học hài hòa và lưu tệp sản phẩm đúng quy tắc!',
    objectives: [
      'Bổ sung đủ Điều 4 về "tắt máy đúng quy trình" (bằng cách gõ hoặc dán nhanh) và bật Danh sách gạch đầu dòng.',
      'Tiêu đề: Phông Times New Roman hoặc Arial, Cỡ 24 pt, In đậm (B), Màu Xanh dương hoặc Đỏ thẫm, Căn giữa.',
      'Đoạn nội dung (Phông Times New Roman/Arial, Cỡ 14, Màu Đen) & Chú thích cuối trang (Cỡ 12, In nghiêng, Căn phải/giữa).',
      'Chèn ảnh chủ đề "Phòng Tin học", bố trí "Bao quanh chữ – Bên trái" hoặc "Chữ trên và dưới", cỡ "Vừa".',
      'Đặt tên tệp rõ nghĩa (có "noi_quy" hoặc "tin_hoc") và bấm Lưu tệp sản phẩm.',
    ],
    guideText:
      'Bấm dán Điều 4 và bật nút "Danh sách gạch đầu dòng". Lần lượt định dạng 3 vùng văn bản với phông Times New Roman hoặc Arial. Chèn ảnh "Phòng Tin học" cỡ Vừa, chọn Wrap Text gọn đẹp, rồi đặt tên tệp (vd: Noi_quy_Tin_hoc_5.docx) và bấm "Lưu tệp".',
    hintLevels: {
      level1:
        'Đủ 5 yêu cầu sản phẩm hoàn chỉnh: (1) Đủ Điều 4 + bật Gạch đầu dòng; (2) Tiêu đề cỡ 24, đậm, xanh/đỏ, căn giữa; (3) Nội dung cỡ 14 đen & Chú thích cỡ 12 nghiêng; (4) Ảnh "Phòng Tin học" cỡ Vừa, Wrap Text hợp lí; (5) Lưu tên tệp chứa "noi_quy" hoặc "tin_hoc".',
      level2:
        'Chú ý đổi phông chữ cả Tiêu đề và Đoạn nội dung từ Tahoma sang Times New Roman hoặc Arial! Đừng quên bật nút "Danh sách gạch đầu dòng" và bấm "Lưu tệp" sau khi gõ tên tệp mới.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 3:',
    },
    validate: (state: Lesson7WorkspaceState): ValidationResult => {
      const doc = state.task3Doc;
      const normBody = normalizeVietnameseSearch(doc.docBodyText);
      const hasRule4 =
        doc.pastedSnippetIds.includes('lab-rule-4') ||
        normBody.includes('tat may');
      const listOk = hasRule4 && doc.bulletListEnabled;

      const titleOk =
        (doc.titleStyle.fontFamily === 'Times New Roman' ||
          doc.titleStyle.fontFamily === 'Arial') &&
        doc.titleStyle.fontSize === 24 &&
        doc.titleStyle.bold &&
        (doc.titleStyle.color === '#1d4ed8' ||
          doc.titleStyle.color === '#be123c') &&
        doc.titleStyle.align === 'center';

      const bodyFooterOk =
        (doc.bodyStyle.fontFamily === 'Times New Roman' ||
          doc.bodyStyle.fontFamily === 'Arial') &&
        doc.bodyStyle.fontSize === 14 &&
        doc.bodyStyle.color === '#0f172a' &&
        doc.footerStyle.fontSize === 12 &&
        doc.footerStyle.italic &&
        (doc.footerStyle.align === 'right' ||
          doc.footerStyle.align === 'center');

      const imgOk =
        doc.imageInserted &&
        doc.imageTheme === 'lab' &&
        doc.imageSize === 'medium' &&
        (doc.imageWrap === 'square-left' || doc.imageWrap === 'top-bottom');

      const normFile = normalizeVietnameseSearch(doc.fileName);
      const saveOk =
        doc.saved &&
        (normFile.includes('noi_quy') ||
          normFile.includes('noiquy') ||
          normFile.includes('noi quy') ||
          normFile.includes('tin_hoc') ||
          normFile.includes('tinhoc'));

      const steps: ValidationStepResult[] = [
        {
          label: 'Bổ sung Điều 4 (tắt máy đúng cách) và bật Danh sách gạch đầu dòng',
          done: listOk,
          skillKey: 'l7-copy-paste',
          skillLabel: 'Sao chép, dán và sắp xếp đoạn văn bản hợp lí',
          errorFeedback: !hasRule4
            ? 'Em hãy bấm dán (hoặc gõ thêm) Điều 4 về việc tắt máy tính đúng quy trình.'
            : 'Em hãy bấm nút "Danh sách gạch đầu dòng" trên thanh công cụ để các điều nội quy tách dòng rõ ràng.',
          hintStep:
            'Bước 1: Dán Điều 4 vào bài và bấm bật nút "Danh sách gạch đầu dòng".',
        },
        {
          label:
            'Tiêu đề: Phông Times New Roman/Arial, Cỡ 24, In đậm, Xanh/Đỏ, Căn giữa',
          done: titleOk,
          skillKey: 'l7-format-hierarchy',
          skillLabel: 'Định dạng phân cấp Tiêu đề – Nội dung – Chú thích hài hòa',
          errorFeedback:
            'Chọn vùng Tiêu đề → đổi phông Times New Roman hoặc Arial, Cỡ 24, bật B, Màu Xanh dương/Đỏ thẫm và Căn giữa.',
          hintStep:
            'Bước 2: Chọn Tiêu đề → phông Arial/Times New Roman, cỡ 24, bật B, màu Xanh dương/Đỏ thẫm, Căn giữa.',
        },
        {
          label: 'Đoạn nội dung (Arial/Times, Cỡ 14, Đen) & Chú thích (Cỡ 12, Nghiêng)',
          done: bodyFooterOk,
          skillKey: 'l7-format-hierarchy',
          skillLabel: 'Định dạng phân cấp Tiêu đề – Nội dung – Chú thích hài hòa',
          errorFeedback:
            'Kiểm tra Đoạn nội dung (phông Times New Roman/Arial, cỡ 14, màu Đen) và Chú thích cuối trang (cỡ 12, bật I, Căn phải hoặc giữa).',
          hintStep:
            'Bước 3: Chọn Đoạn nội dung → Times New Roman/Arial, cỡ 14, màu Đen. Chọn Chú thích → cỡ 12, bật I, Căn phải.',
        },
        {
          label:
            'Chèn ảnh "Phòng Tin học", cỡ "Vừa", kiểu "Bao quanh trái" hoặc "Trên & dưới"',
          done: imgOk,
          skillKey: 'l7-insert-layout-img',
          skillLabel: 'Chọn, chèn và bố trí hình ảnh minh họa phù hợp chủ đề',
          errorFeedback: !doc.imageInserted
            ? 'Chưa chèn ảnh minh họa. Em chọn chủ đề "Phòng Tin học" rồi bấm "Chèn ảnh minh họa".'
            : doc.imageTheme !== 'lab'
            ? 'Em hãy đổi sang ảnh đúng chủ đề "Phòng Tin học" nhé.'
            : 'Chọn Cỡ ảnh "Vừa" và kiểu bố trí "Bao quanh chữ – Bên trái" hoặc "Chữ trên và dưới".',
          hintStep:
            'Bước 4: Chọn ảnh "Phòng Tin học" → Chèn ảnh → Cỡ "Vừa" → Wrap Text "Bao quanh chữ – Bên trái" (hoặc "Chữ trên và dưới").',
        },
        {
          label: 'Đặt tên tệp rõ nghĩa (có "Noi_quy" / "Tin_hoc") và bấm Lưu tệp',
          done: saveOk,
          skillKey: 'l7-save-review',
          skillLabel: 'Rà soát lỗi và đặt tên tệp lưu sản phẩm văn bản khoa học',
          errorFeedback: !doc.saved
            ? 'Em hãy gõ tên tệp rõ nghĩa (vd: Noi_quy_Tin_hoc_5.docx) rồi bấm nút "Lưu tệp".'
            : 'Tên tệp cần nêu rõ chủ đề (chứa "Noi_quy" hoặc "Tin_hoc") rồi bấm Lưu tệp lại nhé.',
          hintStep:
            'Bước 5: Gõ "Noi_quy_Tin_hoc_5.docx" vào ô Tên tệp rồi bấm nút "Lưu tệp".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Hoàn hảo! Em đã tự tạo, biên tập và lưu trọn vẹn Bảng Nội quy Góc Tin học lớp 5 đẹp và chuẩn mực!'
          : `Em đã hoàn thành ${passedCount}/${steps.length} tiêu chí của sản phẩm. Xem các mục chưa đạt bên dưới để hoàn thiện nốt nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson7SelfCheckSkill {
  id: string;
  skillKey: Lesson7SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_7_SELF_CHECK_SKILLS: Lesson7SelfCheckSkill[] = [
  {
    id: 'l7-sc-1',
    skillKey: 'l7-type-edit',
    statement:
      'Em biết gõ, bổ sung và chỉnh sửa nội dung văn bản đầy đủ, đúng chính tả.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l7-sc-2',
    skillKey: 'l7-format-hierarchy',
    statement:
      'Em biết phối hợp phông chữ, cỡ chữ, kiểu chữ, màu chữ và căn lề tạo bố cục hài hòa.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2 & 3',
  },
  {
    id: 'l7-sc-3',
    skillKey: 'l7-copy-paste',
    statement:
      'Em biết dùng Sao chép – Dán nội dung hợp lí và bật danh sách gạch đầu dòng rõ ràng.',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Bước 2: Luyện tập',
  },
  {
    id: 'l7-sc-4',
    skillKey: 'l7-insert-layout-img',
    statement:
      'Em chọn được hình ảnh đúng chủ đề bài viết và bố trí kích thước, Wrap Text cân đối.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l7-sc-5',
    skillKey: 'l7-save-review',
    statement:
      'Em luôn rà soát lỗi tổng thể và đặt tên tệp rõ nghĩa khi lưu sản phẩm văn bản.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Quy trình 5 bước',
  },
];

export interface Lesson7QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson7SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_7_FINAL_QUIZ: Lesson7QuizQuestion[] = [
  {
    id: 'l7-q1',
    prompt:
      'Khi thực hành tạo một sản phẩm văn bản hoàn chỉnh (thiệp mời, bản tin), bước nào nên làm trước khi định dạng màu sắc và chèn ảnh?',
    options: [
      'Xác định yêu cầu và gõ đầy đủ nội dung văn bản, sửa lỗi chính tả',
      'Đặt tên tệp ngẫu nhiên và tắt máy',
      'Chèn thật nhiều ảnh không liên quan',
      'Đổi mỗi chữ một màu khác nhau ngay từ chữ đầu tiên',
    ],
    correctIndex: 0,
    explanation:
      'Gõ và rà soát đầy đủ nội dung trước giúp không bỏ sót thông tin quan trọng và định dạng nhanh hơn.',
    relatedSkillKey: 'l7-type-edit',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Quy trình 5 bước',
  },
  {
    id: 'l7-q2',
    prompt:
      'Thao tác nào giúp em đưa nhanh một câu khẩu hiệu có sẵn vào văn bản mà không sợ gõ sai chính tả?',
    options: [
      'Sao chép (Copy) và Dán (Paste)',
      'Tăng cỡ chữ lên 36 pt',
      'Căn lề phải toàn bài',
      'Xóa hình ảnh minh họa',
    ],
    correctIndex: 0,
    explanation:
      'Sao chép và Dán giúp tái sử dụng chính xác đoạn văn bản mẫu và tiết kiệm thời gian.',
    relatedSkillKey: 'l7-copy-paste',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l7-q3',
    prompt:
      'Khi trình bày một bảng Nội quy gồm 4 điều quy định, cách nào giúp người đọc dễ quan sát nhất?',
    options: [
      'Tách từng điều thành dòng riêng và dùng danh sách gạch đầu dòng',
      'Viết liền cả 4 điều thành một câu dài không xuống dòng',
      'Dùng màu chữ vàng nhạt trên nền giấy trắng',
      'Gạch chân và in nghiêng toàn bộ tất cả các chữ',
    ],
    correctIndex: 0,
    explanation:
      'Danh sách gạch đầu dòng giúp các quy định tách bạch, dễ theo dõi và ghi nhớ.',
    relatedSkillKey: 'l7-format-hierarchy',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
  {
    id: 'l7-q4',
    prompt:
      'Tiêu chí quan trọng nhất khi chọn hình ảnh chèn vào Bản tin "An toàn giao thông cổng trường" là gì?',
    options: [
      'Hình ảnh đúng chủ đề giao thông, rõ nét, có nguồn hợp lệ và bố trí gọn gàng',
      'Hình ảnh càng to chiếm hết cả trang giấy càng tốt',
      'Chọn bất kỳ hình nào có màu sắc nổi bật dù không liên quan giao thông',
      'Để ảnh đè lên che mất dòng tiêu đề bản tin',
    ],
    correctIndex: 0,
    explanation:
      'Ảnh minh họa phải đúng chủ đề, tôn trọng bản quyền và có kích thước, kiểu Wrap Text hài hòa với chữ.',
    relatedSkillKey: 'l7-insert-layout-img',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l7-q5',
    prompt:
      'Sau khi hoàn thành sản phẩm văn bản, việc đặt tên tệp rõ nghĩa (ví dụ "Thiep_moi_lop_5.docx") mang lại lợi ích gì?',
    options: [
      'Giúp học sinh và giáo viên dễ tìm kiếm, quản lí đúng bài học trên cây thư mục',
      'Làm máy tính tự động in bài ra giấy',
      'Giúp tăng dung lượng ổ đĩa',
      'Không có tác dụng gì vì đặt tên nào cũng giống nhau',
    ],
    correctIndex: 0,
    explanation:
      'Đặt tên tệp rõ ràng, ngắn gọn giúp tìm lại nhanh chóng và rèn thói quen làm việc khoa học.',
    relatedSkillKey: 'l7-save-review',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1 & 3',
  },
];
