import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
} from '../types/curriculum';

export const LESSON_1_CRITERIA_VERSION = 'bai1-v1';

export type Lesson1SkillKey =
  | 'l1-choose-tool'
  | 'l1-classify-use'
  | 'l1-plan-steps'
  | 'l1-verify-ai'
  | 'l1-human-responsibility';

export interface Lesson1SkillDefinition {
  key: Lesson1SkillKey;
  label: string;
  description: string;
}

export const LESSON_1_SKILLS: Lesson1SkillDefinition[] = [
  {
    key: 'l1-choose-tool',
    label: 'Chọn công cụ máy tính phù hợp',
    description:
      'Chọn đúng phần mềm soạn thảo, vẽ, trình chiếu hoặc tìm kiếm phù hợp cho từng công việc học tập.',
  },
  {
    key: 'l1-classify-use',
    label: 'Phân loại hoạt động trên máy tính',
    description:
      'Phân biệt các công việc học tập, sáng tạo, giao tiếp, giải trí và giải quyết công việc.',
  },
  {
    key: 'l1-plan-steps',
    label: 'Sắp xếp các bước làm việc hợp lí',
    description:
      'Sắp xếp đúng trình tự các bước dùng máy tính để hoàn thành và lưu giữ sản phẩm học tập.',
  },
  {
    key: 'l1-verify-ai',
    label: 'Kiểm tra lại kết quả do AI tạo ra',
    description:
      'Không tin tưởng tuyệt đối vào AI; biết đối chiếu sách giáo khoa, nguồn tin cậy và hỏi thầy cô.',
  },
  {
    key: 'l1-human-responsibility',
    label: 'Chịu trách nhiệm cuối cùng',
    description:
      'Nhận thức con người chịu trách nhiệm cuối cùng về mọi quyết định hoặc sản phẩm mình tạo và nộp.',
  },
];

export type ExploreCardCategory =
  | 'study'
  | 'create'
  | 'communicate'
  | 'entertain'
  | 'work';

export interface Lesson1ExploreCard {
  id: ExploreCardCategory;
  title: string;
  shortTag: string;
  summary: string;
  robotExplanation: string;
  examples: string[];
  safeReminder: string;
  accentColor: 'blue' | 'violet' | 'emerald' | 'amber' | 'rose';
}

export const LESSON_1_EXPLORE_CARDS: Lesson1ExploreCard[] = [
  {
    id: 'study',
    title: '1. Học tập',
    shortTag: 'Tra cứu & luyện tập',
    summary:
      'Máy tính giúp em học Toán, Tiếng Việt, Tin học, Tiếng Anh và tra cứu kiến thức mở rộng.',
    robotExplanation:
      'Bít Bốp bật mí nè: Em có thể dùng máy tính để làm bài tập tương tác, luyện gõ bàn phím, nghe phát âm Tiếng Anh và tra cứu kiến thức theo hướng dẫn của cô giáo.',
    examples: [
      'Tra cứu thông tin bài học trên website tin cậy',
      'Luyện giải Toán, Tiếng Anh trực tuyến',
      'Thực hành sắp xếp cây thư mục trên máy tính',
    ],
    safeReminder:
      'Chỉ vào các trang web học tập do cô giáo hoặc cha mẹ giới thiệu nhé!',
    accentColor: 'blue',
  },
  {
    id: 'create',
    title: '2. Sáng tạo',
    shortTag: 'Viết, vẽ & trình chiếu',
    summary:
      'Em tự tay tạo bài viết, tranh vẽ, thiệp chúc mừng, bài trình chiếu hoặc sản phẩm lập trình nhỏ.',
    robotExplanation:
      'Khi sáng tạo trên máy tính, chính em là tác giả đấy! Em dùng phần mềm đồ họa để vẽ tranh, soạn thảo văn bản để viết bài, hoặc làm trang trình chiếu giới thiệu lớp mình.',
    examples: [
      'Vẽ tranh cổ động bảo vệ môi trường bằng Paint',
      'Soạn thảo bài văn tả cảnh có chèn hình ảnh',
      'Tạo bài trình chiếu (PowerPoint) kể chuyện',
    ],
    safeReminder:
      'Nếu dùng hình ảnh lấy từ mạng để chèn vào bài, nhớ ghi rõ nguồn và tôn trọng tác giả.',
    accentColor: 'violet',
  },
  {
    id: 'communicate',
    title: '3. Giao tiếp',
    shortTag: 'Trao đổi & hợp tác',
    summary:
      'Máy tính kết nối giúp em gửi thư điện tử, trao đổi bài học nhóm hoặc gọi video với người thân.',
    robotExplanation:
      'Nhờ máy tính kết nối mạng, em có thể gửi bài cho cô giáo, trao đổi bài nhóm với bạn bè hay gọi điện thấy hình ông bà ở xa — nhưng luôn cần có sự đồng ý của người lớn nhé!',
    examples: [
      'Gửi thư điện tử (email) nộp bài cho cô giáo',
      'Họp nhóm học tập trực tuyến cùng các bạn',
      'Nhắn tin hỏi thăm người thân dưới sự giám sát của cha mẹ',
    ],
    safeReminder:
      'Không tự ý kết bạn, trò chuyện hoặc chia sẻ thông tin cá nhân với người lạ trên mạng.',
    accentColor: 'emerald',
  },
  {
    id: 'entertain',
    title: '4. Giải trí lành mạnh',
    shortTag: 'Nghe nhạc & thư giãn',
    summary:
      'Sau giờ học, máy tính giúp em nghe nhạc thiếu nhi, xem phim khoa học hay chơi trò chơi trí tuệ.',
    robotExplanation:
      'Học xong mình có thể thư giãn một chút! Em có thể nghe bài hát yêu thích, xem video khám phá thiên nhiên hoặc chơi cờ vua trên máy, miễn là đúng giờ quy định.',
    examples: [
      'Nghe nhạc thiếu nhi, kể chuyện audio',
      'Xem phim hoạt hình giáo dục phù hợp lứa tuổi',
      'Chơi trò chơi ghép chữ, giải đố trí tuệ',
    ],
    safeReminder:
      'Không nhìn màn hình quá 30 phút liên tục; hãy đứng dậy vận động và nghỉ mắt.',
    accentColor: 'amber',
  },
  {
    id: 'work',
    title: '5. Giải quyết công việc',
    shortTag: 'Tính toán & quản lí',
    summary:
      'Máy tính giúp lưu trữ tài liệu ngăn nắp, tính toán nhanh chính xác và hỗ trợ công việc hằng ngày.',
    robotExplanation:
      'Không chỉ giúp học sinh, máy tính còn giúp cô giáo tính điểm, bác sĩ xem hồ sơ khám bệnh, chú kỹ sư thiết kế bản vẽ và giúp em lập thời gian biểu tuần học gọn gàng!',
    examples: [
      'Lập thời gian biểu học tập và việc nhà theo tuần',
      'Tính toán bảng số liệu, lập danh sách tổ trực nhật',
      'Lưu trữ hồ sơ, tài liệu vào các thư mục khoa học',
    ],
    safeReminder:
      'Đặt tên tệp rõ nghĩa và lưu đúng thư mục giúp tìm lại công việc thật nhanh chóng.',
    accentColor: 'rose',
  },
];

export interface AiSituationChoice {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export const LESSON_1_AI_EXPLORE_SITUATION = {
  title: 'Tình huống cùng Bít Bốp: Có nên tin 100% câu trả lời của AI?',
  story:
    'Bạn Minh dùng một công cụ AI trên máy tính để hỏi: "Trường Tiểu học Thuận Giao thành lập năm nào và có bao nhiêu phòng máy tính?". AI trả lời rất tự tin một con số ngẫu nhiên nhưng không trích nguồn. Bạn Minh định chép nguyên văn vào bài giới thiệu trường để nộp cho cô giáo.',
  question: 'Nếu là Minh, em sẽ xử lí thế nào để thực hiện đúng trách nhiệm (5.A1.MR1)?',
  choices: [
    {
      id: 'trust-blindly',
      label:
        'Chép nguyên câu trả lời của AI vào bài nộp vì AI gõ rất nhanh và tự tin.',
      isCorrect: false,
      feedback:
        'Chưa đúng rồi! AI có thể tạo ra thông tin bịa đặt hoặc chưa cập nhật với thực tế địa phương. Nếu em nộp nguyên văn, em sẽ phải chịu trách nhiệm khi bài bị sai sự thật.',
    },
    {
      id: 'verify-and-own',
      label:
        'Kiểm tra lại qua trang thông tin chính thức của trường hoặc hỏi cô giáo, rồi tự viết lại và chịu trách nhiệm về bài mình nộp.',
      isCorrect: true,
      feedback:
        'Chính xác! AI chỉ là công cụ gợi ý. Em luôn phải đối chiếu nguồn tin cậy hoặc hỏi thầy cô, cha mẹ và em là người chịu trách nhiệm cuối cùng về mọi kết quả mình nộp.',
    },
    {
      id: 'blame-ai',
      label:
        'Nộp luôn bài, nếu sai thì nói với cô là "Tại phần mềm AI trả lời sai chứ không phải lỗi của em".',
      isCorrect: false,
      feedback:
        'Không hợp lí nhé! Theo chuẩn năng lực AI 5.A1.MR1, con người luôn chịu trách nhiệm cuối cùng về quyết định và sản phẩm của mình, không thể đổ lỗi cho công cụ AI.',
    },
  ] as AiSituationChoice[],
};

// =====================================================================
// HOẠT ĐỘNG 2: LUYỆN TẬP (3 TRÒ CHƠI TƯƠNG TÁC)
// =====================================================================

export interface MatchingTaskItem {
  id: string;
  workText: string;
  targetFuncId: string;
  explanation: string;
}

export interface MatchingFuncOption {
  id: string;
  funcTitle: string;
}

export const LESSON_1_MATCHING_FUNCS: MatchingFuncOption[] = [
  { id: 'func-write', funcTitle: 'Phần mềm soạn thảo văn bản (Word)' },
  { id: 'func-draw', funcTitle: 'Phần mềm đồ họa (Paint)' },
  { id: 'func-slide', funcTitle: 'Phần mềm trình chiếu (PowerPoint)' },
  { id: 'func-browser', funcTitle: 'Trình duyệt web & Công cụ tìm kiếm' },
  { id: 'func-folder', funcTitle: 'Trình quản lí tệp & Thư mục' },
];

export const LESSON_1_MATCHING_ITEMS: MatchingTaskItem[] = [
  {
    id: 'm1',
    workText: 'Viết bài văn tả ngôi trường và căn chỉnh chữ đẹp',
    targetFuncId: 'func-write',
    explanation: 'Soạn thảo văn bản dùng để gõ chữ, sửa lỗi chính tả và trình bày bài viết.',
  },
  {
    id: 'm2',
    workText: 'Vẽ bức tranh tuyên truyền giữ gìn vệ sinh lớp học',
    targetFuncId: 'func-draw',
    explanation: 'Phần mềm đồ họa (Paint) có cọ vẽ, hình khối và bảng màu để tạo tranh.',
  },
  {
    id: 'm3',
    workText: 'Thiết kế các trang chiếu có hình ảnh để thuyết trình trước lớp',
    targetFuncId: 'func-slide',
    explanation: 'Phần mềm trình chiếu giúp tạo từng trang chiếu gọn gàng khi thuyết trình.',
  },
  {
    id: 'm4',
    workText: 'Tìm hiểu thêm tư liệu về Bác Hồ trên website tin cậy',
    targetFuncId: 'func-browser',
    explanation: 'Trình duyệt web giúp truy cập website để tìm kiếm thông tin học tập.',
  },
  {
    id: 'm5',
    workText: 'Sắp xếp bài tập các môn vào đúng thư mục cho dễ tìm',
    targetFuncId: 'func-folder',
    explanation: 'Cây thư mục giúp lưu trữ và phân loại tệp tin khoa học theo từng môn.',
  },
];

export type ClassifyBucketId = 'study' | 'create' | 'comm-entertain' | 'caution';

export interface ClassifyActivityCard {
  id: string;
  text: string;
  correctBucket: ClassifyBucketId;
  explanation: string;
}

export const LESSON_1_CLASSIFY_BUCKETS: {
  id: ClassifyBucketId;
  title: string;
  hint: string;
}[] = [
  {
    id: 'study',
    title: 'Học tập & Giải quyết việc',
    hint: 'Tra cứu bài, luyện tập, tính toán, lập kế hoạch',
  },
  {
    id: 'create',
    title: 'Sáng tạo nội dung số',
    hint: 'Vẽ tranh, viết văn, làm bài trình chiếu',
  },
  {
    id: 'comm-entertain',
    title: 'Giao tiếp & Giải trí lành mạnh',
    hint: 'Trao đổi an toàn, nghe nhạc, thư giãn hợp lí',
  },
  {
    id: 'caution',
    title: 'Việc cần kiểm chứng / tránh làm',
    hint: 'Không tin mù quáng AI, không chia sẻ thông tin riêng',
  },
];

export const LESSON_1_CLASSIFY_CARDS: ClassifyActivityCard[] = [
  {
    id: 'c1',
    text: 'Luyện giải bài tập Toán lớp 5 trực tuyến',
    correctBucket: 'study',
    explanation: 'Đây là hoạt động sử dụng máy tính phục vụ trực tiếp cho việc học tập.',
  },
  {
    id: 'c2',
    text: 'Vẽ thiệp chúc mừng Ngày Nhà giáo Việt Nam 20/11',
    correctBucket: 'create',
    explanation: 'Vẽ thiệp bằng phần mềm đồ họa thuộc nhóm Sáng tạo sản phẩm số.',
  },
  {
    id: 'c3',
    text: 'Gửi email nộp bài thực hành cho cô giáo Đinh Thị Nguyệt',
    correctBucket: 'comm-entertain',
    explanation: 'Gửi thư điện tử trao đổi với giáo viên thuộc nhóm Giao tiếp an toàn.',
  },
  {
    id: 'c4',
    text: 'Nghe nhạc thiếu nhi 15 phút sau khi làm xong bài tập',
    correctBucket: 'comm-entertain',
    explanation: 'Nghe nhạc đúng thời gian giúp thư giãn lành mạnh sau giờ học.',
  },
  {
    id: 'c5',
    text: 'Lập bảng thời gian biểu học tập và việc nhà trong tuần',
    correctBucket: 'study',
    explanation: 'Lập kế hoạch, thời gian biểu là ứng dụng máy tính giải quyết công việc.',
  },
  {
    id: 'c6',
    text: 'Chép nguyên kết quả AI trả lời vào bài làm mà không kiểm tra lại',
    correctBucket: 'caution',
    explanation: 'AI có thể sai thông tin; cần đối chiếu sách giáo khoa và tự chịu trách nhiệm.',
  },
];

export interface SituationQuizItem {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_1_SITUATION_QUIZ: SituationQuizItem[] = [
  {
    id: 'sq1',
    situation:
      'Tình huống 1: Lớp 5A2 chuẩn bị buổi sinh hoạt chủ đề "An toàn giao thông". Nhóm em cần một sản phẩm vừa có chữ ngắn gọn, vừa có hình ảnh chiếu lên màn hình lớp. Nhóm nên dùng chức năng nào của máy tính?',
    options: [
      'Phần mềm nghe nhạc',
      'Phần mềm trình chiếu (PowerPoint) kết hợp hình ảnh minh họa phù hợp',
      'Máy tính bỏ túi',
      'Gửi tin nhắn rủ bạn chơi trò chơi',
    ],
    correctIndex: 1,
    explanation:
      'Phần mềm trình chiếu giúp trình bày từng trang có chữ to rõ và hình ảnh sinh động cho cả lớp cùng xem.',
  },
  {
    id: 'sq2',
    situation:
      'Tình huống 2: Khi tìm kiếm thông tin làm bài Tập làm văn, một trang web lạ hiện bảng quảng cáo: "Bấm vào đây để nhận quà miễn phí, hãy nhập số điện thoại của mẹ". Em sẽ làm gì?',
    options: [
      'Nhập ngay số điện thoại để nhận quà',
      'Đóng ngay cửa sổ đó, không nhập thông tin cá nhân và báo cho thầy cô hoặc cha mẹ',
      'Gửi đường dẫn đó cho tất cả bạn trong lớp',
      'Lưu ảnh quảng cáo vào máy',
    ],
    correctIndex: 1,
    explanation:
      'Tuyệt đối không cung cấp thông tin cá nhân trên trang web lạ; cần đóng trang và hỏi người lớn.',
  },
  {
    id: 'sq3',
    situation:
      'Tình huống 3: Em nhờ trợ lí AI tóm tắt tiểu sử một nhân vật lịch sử. Đọc lại thấy có năm sinh hơi khác so với sách Lịch sử lớp 5. Em cần xử lí thế nào?',
    options: [
      'Cứ giữ số liệu của AI vì máy tính luôn đúng hơn sách',
      'Đối chiếu lại với sách giáo khoa chính thức hoặc hỏi cô giáo, sửa lại số liệu đúng trước khi nộp',
      'Xóa luôn cả bài không làm nữa',
      'Chụp màn hình câu trả lời của AI rồi nộp nguyên văn',
    ],
    correctIndex: 1,
    explanation:
      'Con người chịu trách nhiệm cuối cùng về bài nộp (5.A1.MR1), nên luôn kiểm tra lại thông tin từ AI bằng nguồn tin cậy.',
  },
  {
    id: 'sq4',
    situation:
      'Tình huống 4: Hoa ngồi chơi trò chơi điện tử trên máy tính liên tục 2 tiếng buổi tối nên quên soạn sách vở và mỏi mắt. Nhận xét nào đúng?',
    options: [
      'Chơi trò chơi càng lâu càng giỏi Tin học',
      'Máy tính có ích cho giải trí nhưng cần dùng điều độ, ưu tiên học tập và nghỉ mắt đúng giờ',
      'Chỉ nên dùng máy tính để chơi trò chơi',
      'Không cần tắt máy tính khi đi ngủ',
    ],
    correctIndex: 1,
    explanation:
      'Sử dụng máy tính để giải trí cần đúng thời gian, cân bằng với việc học và bảo vệ sức khỏe mắt.',
  },
];

// =====================================================================
// HOẠT ĐỘNG 3: THỰC HÀNH TƯƠNG TÁC (3 NHIỆM VỤ PHÂN HÓA)
// =====================================================================

export interface Lesson1Task1Question {
  id: string;
  scenario: string;
  options: string[];
  correctOption: string;
  skillKey: Lesson1SkillKey;
  skillLabel: string;
  errorFeedback: string;
  hintStep: string;
}

export const LESSON_1_TASK1_ITEMS: Lesson1Task1Question[] = [
  {
    id: 't1-1',
    scenario: 'Công việc 1: Viết báo cáo ngắn kể về một việc tốt em đã làm tuần qua.',
    options: [
      'Phần mềm soạn thảo văn bản',
      'Phần mềm đồ họa vẽ tranh',
      'Phần mềm nghe nhạc',
    ],
    correctOption: 'Phần mềm soạn thảo văn bản',
    skillKey: 'l1-choose-tool',
    skillLabel: 'Chọn công cụ máy tính phù hợp',
    errorFeedback:
      'Công việc 1 là viết báo cáo bằng chữ -> em hãy chọn "Phần mềm soạn thảo văn bản".',
    hintStep: 'Ở Công việc 1 (viết báo cáo), chọn "Phần mềm soạn thảo văn bản".',
  },
  {
    id: 't1-2',
    scenario: 'Công việc 2: Vẽ bức tranh tặng mẹ nhân ngày Quốc tế Phụ nữ 8/3.',
    options: [
      'Máy tính bỏ túi',
      'Phần mềm đồ họa vẽ tranh',
      'Phần mềm soạn thảo văn bản',
    ],
    correctOption: 'Phần mềm đồ họa vẽ tranh',
    skillKey: 'l1-choose-tool',
    skillLabel: 'Chọn công cụ máy tính phù hợp',
    errorFeedback:
      'Công việc 2 cần vẽ và tô màu -> em hãy chọn "Phần mềm đồ họa vẽ tranh".',
    hintStep: 'Ở Công việc 2 (vẽ tranh), chọn "Phần mềm đồ họa vẽ tranh".',
  },
  {
    id: 't1-3',
    scenario: 'Công việc 3: Chuẩn bị 4 trang chiếu giới thiệu tổ của em trước lớp.',
    options: [
      'Phần mềm trình chiếu',
      'Phần mềm xem phim',
      'Phần mềm đồ họa vẽ tranh',
    ],
    correctOption: 'Phần mềm trình chiếu',
    skillKey: 'l1-classify-use',
    skillLabel: 'Phân loại hoạt động trên máy tính',
    errorFeedback:
      'Công việc 3 cần tạo các trang chiếu thuyết trình -> chọn "Phần mềm trình chiếu".',
    hintStep: 'Ở Công việc 3 (làm trang chiếu), chọn "Phần mềm trình chiếu".',
  },
  {
    id: 't1-4',
    scenario:
      'Công việc 4: Tra cứu thông tin về Di sản Vịnh Hạ Long theo địa chỉ website cô giáo cung cấp.',
    options: [
      'Trình duyệt web truy cập trang tin cậy',
      'Trò chơi giải trí',
      'Phần mềm ghi âm',
    ],
    correctOption: 'Trình duyệt web truy cập trang tin cậy',
    skillKey: 'l1-classify-use',
    skillLabel: 'Phân loại hoạt động trên máy tính',
    errorFeedback:
      'Công việc 4 là mở website học tập -> chọn "Trình duyệt web truy cập trang tin cậy".',
    hintStep:
      'Ở Công việc 4 (tra cứu trên website), chọn "Trình duyệt web truy cập trang tin cậy".',
  },
];

export interface Lesson1Task2Step {
  id: string;
  label: string;
  correctOrder: number; // 1..5
  shortExplain: string;
}

export const LESSON_1_TASK2_CORRECT_STEPS: Lesson1Task2Step[] = [
  {
    id: 's-1',
    label: 'Bước 1: Đọc kĩ yêu cầu nhiệm vụ và xác định mục tiêu sản phẩm',
    correctOrder: 1,
    shortExplain: 'Biết rõ mình cần làm bài gì trước khi mở máy.',
  },
  {
    id: 's-2',
    label: 'Bước 2: Chuẩn bị nội dung, tìm hình ảnh/tư liệu từ nguồn tin cậy',
    correctOrder: 2,
    shortExplain: 'Thu thập thông tin đúng sự thật để bài làm chất lượng.',
  },
  {
    id: 's-3',
    label: 'Bước 3: Mở phần mềm phù hợp trên máy tính để soạn thảo/tạo sản phẩm',
    correctOrder: 3,
    shortExplain: 'Chọn đúng phần mềm (Word, PowerPoint hoặc Paint) để thực hiện.',
  },
  {
    id: 's-4',
    label: 'Bước 4: Đọc lại, kiểm tra chính tả và tính chính xác của thông tin',
    correctOrder: 4,
    shortExplain: 'Rà soát lỗi và kiểm chứng lại thông tin trước khi hoàn tất.',
  },
  {
    id: 's-5',
    label: 'Bước 5: Đặt tên tệp rõ nghĩa và lưu vào đúng thư mục môn Tin học',
    correctOrder: 5,
    shortExplain: 'Lưu bài gọn gàng để dễ tìm và gửi cho cô giáo.',
  },
];

// Thứ tự bị xáo trộn ban đầu cho Nhiệm vụ 2
export const LESSON_1_TASK2_INITIAL_ORDER: string[] = [
  's-3',
  's-1',
  's-5',
  's-2',
  's-4',
];

export interface Lesson1Task3Claim {
  id: string;
  text: string;
  isSuspiciousError: boolean;
  explanation: string;
}

export const LESSON_1_TASK3_AI_DRAFT_CLAIMS: Lesson1Task3Claim[] = [
  {
    id: 'claim-1',
    text: '1. Máy tính giúp con người học tập, sáng tạo, giao tiếp và giải quyết nhiều công việc nhanh chóng.',
    isSuspiciousError: false,
    explanation: 'Ý này chính xác theo kiến thức Tin học lớp 5.',
  },
  {
    id: 'claim-2',
    text: '2. Học sinh tiểu học chỉ cần chép nguyên câu trả lời của AI là chắc chắn đúng 100%, không cần đọc lại.',
    isSuspiciousError: true,
    explanation:
      'Chi tiết này SAI! AI có thể nhầm lẫn hoặc bịa thông tin, học sinh luôn phải đọc và kiểm tra lại.',
  },
  {
    id: 'claim-3',
    text: '3. Mọi tệp bài tập nên lưu vào thư mục đặt tên rõ ràng để dễ tìm kiếm lại.',
    isSuspiciousError: false,
    explanation: 'Ý này đúng, giúp quản lí tệp tin khoa học.',
  },
  {
    id: 'claim-4',
    text: '4. Khi bài nộp có thông tin sai do dùng AI, lỗi hoàn toàn thuộc về phần mềm AI, người nộp không có trách nhiệm.',
    isSuspiciousError: true,
    explanation:
      'Chi tiết này SAI! Con người chịu trách nhiệm cuối cùng về mọi kết quả mình sử dụng và nộp.',
  },
];

export const LESSON_1_TASK3_VERIFY_ACTIONS: {
  id: string;
  label: string;
  isRequired: boolean;
}[] = [
  {
    id: 'act-textbook',
    label: 'Đối chiếu lại kiến thức trong sách giáo khoa Tin học 5',
    isRequired: true,
  },
  {
    id: 'act-teacher',
    label: 'Hỏi cô giáo hoặc cha mẹ khi gặp thông tin chưa chắc chắn',
    isRequired: true,
  },
  {
    id: 'act-copy-fast',
    label: 'Sao chép ngay toàn bộ đoạn AI viết và nộp gấp không cần sửa',
    isRequired: false,
  },
];

export const LESSON_1_TASK3_RESPONSIBILITY_STATEMENTS: {
  id: string;
  label: string;
  isCorrect: boolean;
}[] = [
  {
    id: 'resp-human',
    label:
      'Con người (em) là người quyết định sử dụng kết quả nào và chịu trách nhiệm cuối cùng về sản phẩm của mình.',
    isCorrect: true,
  },
  {
    id: 'resp-ai',
    label:
      'Công cụ AI chịu trách nhiệm thay cho người dùng nếu bài làm có sai sót.',
    isCorrect: false,
  },
  {
    id: 'resp-pc',
    label:
      'Chiếc máy tính chịu trách nhiệm vì mọi nội dung đều hiển thị trên màn hình.',
    isCorrect: false,
  },
];

export interface Lesson1WorkspaceState {
  task1Answers: Record<string, string>; // questionId -> chosenOption
  task2Order: string[]; // array of step ids
  task3FlaggedClaims: string[];
  task3VerifyActions: string[];
  task3ResponsibilityId: string;
}

export function createInitialLesson1WorkspaceState(): Lesson1WorkspaceState {
  return {
    task1Answers: {},
    task2Order: [...LESSON_1_TASK2_INITIAL_ORDER],
    task3FlaggedClaims: [],
    task3VerifyActions: [],
    task3ResponsibilityId: '',
  };
}

export function createInitialLesson1TaskProgressMap(): Record<
  string,
  TaskProgress
> {
  return {
    'task-1': {
      taskId: 'task-1',
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      correctActions: 0,
      wrongActions: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    },
    'task-2': {
      taskId: 'task-2',
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      correctActions: 0,
      wrongActions: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    },
    'task-3': {
      taskId: 'task-3',
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      correctActions: 0,
      wrongActions: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    },
  };
}

export interface Lesson1TaskMeta {
  id: 'task-1' | 'task-2' | 'task-3';
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson1WorkspaceState) => ValidationResult;
}

export function validateLesson1Task1(
  state: Lesson1WorkspaceState
): ValidationResult {
  const steps = LESSON_1_TASK1_ITEMS.map((item) => {
    const picked = state.task1Answers[item.id];
    const done = picked === item.correctOption;
    return {
      label: item.scenario,
      done,
      errorFeedback: !picked
        ? `Em chưa chọn công cụ cho mục này. ${item.errorFeedback}`
        : !done
        ? item.errorFeedback
        : undefined,
      hintStep: item.hintStep,
      skillKey: item.skillKey,
      skillLabel: item.skillLabel,
    };
  });

  const passedCount = steps.filter((s) => s.done).length;
  const passed = passedCount === steps.length;
  return {
    passed,
    steps,
    summaryMessage: passed
      ? 'Tuyệt vời! Em đã chọn chính xác công cụ máy tính phù hợp cho cả 4 công việc.'
      : `Em đã chọn đúng ${passedCount}/${steps.length} công việc. Hãy xem lại gợi ý ở các mục chưa đúng nhé!`,
  };
}

export function validateLesson1Task2(
  state: Lesson1WorkspaceState
): ValidationResult {
  const order = state.task2Order;
  const steps = LESSON_1_TASK2_CORRECT_STEPS.map((expectedStep, index) => {
    const actualId = order[index];
    const done = actualId === expectedStep.id;
    const actualObj = LESSON_1_TASK2_CORRECT_STEPS.find((s) => s.id === actualId);
    return {
      label: `Vị trí ${index + 1}: ${expectedStep.label}`,
      done,
      errorFeedback: done
        ? undefined
        : `Ở vị trí số ${index + 1} đang là "${
            actualObj?.label || 'chưa rõ'
          }". Hãy nghĩ xem bước nào cần làm ngay ở vị trí này nhé!`,
      hintStep: `Vị trí số ${index + 1} cần đặt: "${expectedStep.label}".`,
      skillKey: 'l1-plan-steps' as Lesson1SkillKey,
      skillLabel: 'Sắp xếp các bước làm việc hợp lí',
    };
  });

  const passedCount = steps.filter((s) => s.done).length;
  const passed = passedCount === steps.length;
  return {
    passed,
    steps,
    summaryMessage: passed
      ? 'Xuất sắc! Em đã sắp xếp chuẩn quy trình 5 bước hoàn thành nhiệm vụ học tập trên máy tính.'
      : `Đang có ${passedCount}/${steps.length} vị trí đúng thứ tự. Em dùng nút Lên / Xuống để điều chỉnh lại các bước nhé!`,
  };
}

export function validateLesson1Task3(
  state: Lesson1WorkspaceState
): ValidationResult {
  const flaggedSet = new Set(state.task3FlaggedClaims);
  const expectedErrors = LESSON_1_TASK3_AI_DRAFT_CLAIMS.filter(
    (c) => c.isSuspiciousError
  ).map((c) => c.id);
  const wrongFlags = LESSON_1_TASK3_AI_DRAFT_CLAIMS.filter(
    (c) => !c.isSuspiciousError && flaggedSet.has(c.id)
  );
  const step1Done =
    expectedErrors.every((id) => flaggedSet.has(id)) && wrongFlags.length === 0;

  const verifySet = new Set(state.task3VerifyActions);
  const requiredVerify = LESSON_1_TASK3_VERIFY_ACTIONS.filter(
    (a) => a.isRequired
  ).map((a) => a.id);
  const badVerifyPicked = LESSON_1_TASK3_VERIFY_ACTIONS.filter(
    (a) => !a.isRequired && verifySet.has(a.id)
  );
  const step2Done =
    requiredVerify.every((id) => verifySet.has(id)) &&
    badVerifyPicked.length === 0;

  const step3Done = state.task3ResponsibilityId === 'resp-human';

  const steps = [
    {
      label: 'Bước 1: Phát hiện đúng 2 ý sai lệch trong đoạn văn do AI tạo ra',
      done: step1Done,
      errorFeedback: step1Done
        ? undefined
        : wrongFlags.length > 0
        ? 'Em đang đánh dấu nhầm một ý đúng thành ý sai. Hãy đọc kĩ lại từng câu trong đoạn AI viết (chỉ câu 2 và câu 4 có nội dung sai).'
        : 'Em hãy chọn đủ 2 câu có nội dung sai về việc tin mù quáng vào AI và đổ lỗi cho AI.',
      hintStep:
        'Trong 4 câu của AI, câu số 2 và câu số 4 nói sai sự thật — hãy bấm chọn đúng 2 câu đó.',
      skillKey: 'l1-verify-ai' as Lesson1SkillKey,
      skillLabel: 'Kiểm tra lại kết quả do AI tạo ra',
    },
    {
      label: 'Bước 2: Chọn cách kiểm chứng thông tin đáng tin cậy',
      done: step2Done,
      errorFeedback: step2Done
        ? undefined
        : badVerifyPicked.length > 0
        ? 'Không được sao chép vội và nộp khi chưa kiểm tra! Hãy bỏ chọn hành động đó.'
        : 'Em cần chọn đủ cả 2 việc: đối chiếu Sách giáo khoa Tin học 5 và hỏi cô giáo hoặc cha mẹ.',
      hintStep:
        'Chọn 2 hành động an toàn: Đối chiếu sách giáo khoa và Hỏi cô giáo hoặc cha mẹ.',
      skillKey: 'l1-verify-ai' as Lesson1SkillKey,
      skillLabel: 'Kiểm tra lại kết quả do AI tạo ra',
    },
    {
      label: 'Bước 3: Xác nhận người chịu trách nhiệm cuối cùng (5.A1.MR1)',
      done: step3Done,
      errorFeedback: step3Done
        ? undefined
        : 'Theo chuẩn 5.A1.MR1, con người (chính em) là người quyết định và chịu trách nhiệm cuối cùng về mọi kết quả do AI tạo ra khi sử dụng.',
      hintStep:
        'Chọn khẳng định: Con người (em) là người quyết định và chịu trách nhiệm cuối cùng về sản phẩm.',
      skillKey: 'l1-human-responsibility' as Lesson1SkillKey,
      skillLabel: 'Chịu trách nhiệm cuối cùng',
    },
  ];

  const passedCount = steps.filter((s) => s.done).length;
  const passed = passedCount === steps.length;
  return {
    passed,
    steps,
    summaryMessage: passed
      ? 'Tuyệt vời! Em đã nắm vững nguyên tắc kiểm chứng AI và chịu trách nhiệm cuối cùng về sản phẩm của mình.'
      : `Em đã đạt ${passedCount}/${steps.length} yêu cầu ở tình huống AI. Hãy đọc gợi ý từng bước để hoàn thiện nhé!`,
  };
}

export const LESSON_1_TASKS: Lesson1TaskMeta[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Lựa chọn công cụ máy tính phù hợp với từng công việc',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Bạn An lớp 5A1 có 4 việc cần làm trên máy tính tuần này. Em hãy chọn giúp An công cụ phù hợp nhất cho từng việc nhé!',
    objectives: [
      'Chọn đúng phần mềm viết báo cáo tuần.',
      'Chọn đúng phần mềm vẽ bức tranh tặng mẹ.',
      'Chọn đúng phần mềm tạo 4 trang chiếu thuyết trình.',
      'Chọn đúng công cụ tra cứu tư liệu học tập trên website tin cậy.',
    ],
    guideText:
      'Bấm chọn 1 phương án đúng cho mỗi công việc bên trái, sau đó bấm "Kiểm tra kết quả".',
    hintLevels: {
      level1:
        'Đọc kĩ xem công việc đó cần gõ chữ, vẽ hình, trình chiếu trước lớp hay mở trang web học tập.',
      level2:
        'Viết văn dùng Soạn thảo; Vẽ dùng Đồ họa; Thuyết trình dùng Trình chiếu; Tìm tin dùng Trình duyệt web.',
      level3: 'Xem từng bước gợi ý cụ thể bên dưới nếu em vẫn còn phân vân nhé:',
    },
    validate: validateLesson1Task1,
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Sắp xếp các bước sử dụng máy tính hoàn thành nhiệm vụ học tập',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Nhóm em nhận nhiệm vụ tạo bài giới thiệu "Giữ gìn lớp học xanh – sạch – đẹp" bằng máy tính. 5 bước làm việc đang bị xáo trộn thứ tự.',
    objectives: [
      'Đặt bước đọc yêu cầu và xác định mục tiêu lên đầu tiên (Vị trí 1).',
      'Đặt bước chuẩn bị nội dung & tư liệu tin cậy ở Vị trí 2.',
      'Đặt bước mở phần mềm tạo sản phẩm ở Vị trí 3.',
      'Đặt bước kiểm tra lỗi và lưu tệp đúng thư mục ở Vị trí 4 và 5.',
    ],
    guideText:
      'Dùng nút mũi tên Lên / Xuống bên cạnh mỗi thẻ để sắp xếp đúng thứ tự từ Bước 1 đến Bước 5, rồi bấm "Kiểm tra kết quả".',
    hintLevels: {
      level1:
        'Hãy nghĩ theo trình tự tự nhiên: Hiểu đề bài → Chuẩn bị ý tưởng/tư liệu → Làm trên phần mềm → Kiểm tra lại → Lưu bài.',
      level2:
        'Không thể mở máy soạn bài trước khi đọc yêu cầu, và phải kiểm tra lỗi xong mới lưu tệp hoàn chỉnh vào thư mục.',
      level3: 'Dưới đây là các vị trí cần điều chỉnh để xếp đúng trình tự:',
    },
    validate: validateLesson1Task2,
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Xử lí tình huống kết quả do AI tạo ra & chịu trách nhiệm (5.A1.MR1)',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Một công cụ AI viết giúp bạn Nam đoạn tổng kết về "Sử dụng máy tính an toàn". Tuy nhiên bên trong có lỗi sai! Em hãy giúp Nam rà soát và xử lí đúng.',
    objectives: [
      'Đánh dấu đúng 2 câu có nội dung sai lệch trong đoạn văn AI viết.',
      'Chọn 2 hành động kiểm chứng thông tin đáng tin cậy.',
      'Chọn đúng khẳng định về người chịu trách nhiệm cuối cùng (5.A1.MR1).',
    ],
    guideText:
      'Hoàn thành đủ 3 phần bên trái (Chọn ý sai của AI → Chọn cách kiểm chứng → Chọn tuyên bố trách nhiệm), sau đó bấm "Kiểm tra kết quả".',
    hintLevels: {
      level1:
        'Đọc từng câu trong bản nháp AI xem câu nào khuyên tin mù quáng hoặc đổ lỗi cho máy móc; sau đó chọn cách kiểm tra cùng SGK/cô giáo.',
      level2:
        'AI không thể tự chịu trách nhiệm. Chỉ con người kiểm tra lại bằng SGK/cô giáo và chịu trách nhiệm khi nộp sản phẩm.',
      level3: 'Kiểm tra từng yêu cầu chưa đạt ở các bước hướng dẫn bên dưới:',
    },
    validate: validateLesson1Task3,
  },
];

// =====================================================================
// HOẠT ĐỘNG 4: TỰ ĐÁNH GIÁ + 5 CÂU HỎI CỦNG CỐ + MÁY TÍNH THẬT
// =====================================================================

export interface Lesson1SelfCheckSkillItem {
  id: string;
  skillKey: Lesson1SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_1_SELF_CHECK_SKILLS: Lesson1SelfCheckSkillItem[] = [
  {
    id: 'l1-sc-1',
    skillKey: 'l1-classify-use',
    statement:
      'Em nêu được các việc có thể làm với máy tính (Học tập, Sáng tạo, Giao tiếp, Giải trí, Giải quyết công việc).',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Khám phá',
  },
  {
    id: 'l1-sc-2',
    skillKey: 'l1-choose-tool',
    statement:
      'Em biết chọn đúng phần mềm hoặc công cụ máy tính phù hợp cho từng công việc cụ thể.',
    reviewTab: 'practice',
    reviewLabel: 'Xem lại Luyện tập (Ghép nối)',
  },
  {
    id: 'l1-sc-3',
    skillKey: 'l1-plan-steps',
    statement:
      'Em sắp xếp được các bước hợp lí từ chuẩn bị nội dung, thực hiện, kiểm tra đến lưu trữ sản phẩm.',
    reviewTab: 'tasks',
    reviewLabel: 'Xem lại Thực hành (NV2)',
  },
  {
    id: 'l1-sc-4',
    skillKey: 'l1-verify-ai',
    statement:
      'Em biết không tin tưởng tuyệt đối vào kết quả do AI tạo ra, luôn đối chiếu lại với SGK và hỏi thầy cô.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Tình huống AI',
  },
  {
    id: 'l1-sc-5',
    skillKey: 'l1-human-responsibility',
    statement:
      'Em giải thích được vì sao con người chịu trách nhiệm cuối cùng về mọi quyết định hoặc sản phẩm mình nộp.',
    reviewTab: 'tasks',
    reviewLabel: 'Xem lại Thực hành (NV3)',
  },
];

export interface Lesson1QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson1SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_1_FINAL_QUIZ: Lesson1QuizQuestion[] = [
  {
    id: 'l1-q1',
    prompt:
      'Để vẽ một tấm thiệp chúc mừng ngày 20/11 gửi tặng cô giáo, phần mềm nào phù hợp nhất?',
    options: [
      'Phần mềm đồ họa (ví dụ: Paint)',
      'Phần mềm nghe nhạc',
      'Phần mềm máy tính bỏ túi',
      'Trình phát video',
    ],
    correctIndex: 0,
    explanation:
      'Phần mềm đồ họa có các công cụ vẽ hình, tô màu và chèn chữ giúp tạo thiệp rất đẹp.',
    relatedSkillKey: 'l1-choose-tool',
    reviewTab: 'discover',
    reviewLabel: 'Ôn lại Khám phá (Thẻ Sáng tạo)',
  },
  {
    id: 'l1-q2',
    prompt:
      'Hoạt động nào dưới đây thuộc nhóm sử dụng máy tính để "Học tập"?',
    options: [
      'Chơi trò chơi đua xe suốt 2 giờ liền',
      'Tra cứu bài giảng, luyện giải toán và thực hành tạo cây thư mục',
      'Nhắn tin tán gẫu với người lạ trên mạng',
      'Bấm vào quảng cáo nhận quà tặng miễn phí',
    ],
    correctIndex: 1,
    explanation:
      'Tra cứu kiến thức, luyện tập môn học và thực hành kỹ năng số là các hoạt động học tập bổ ích.',
    relatedSkillKey: 'l1-classify-use',
    reviewTab: 'practice',
    reviewLabel: 'Ôn lại Luyện tập (Phân loại)',
  },
  {
    id: 'l1-q3',
    prompt:
      'Khi sử dụng máy tính để làm một sản phẩm học tập (như bài viết hoặc trang trình chiếu), bước nào nên thực hiện TRƯỚC khi lưu tệp hoàn chỉnh?',
    options: [
      'Tắt máy tính ngay lập tức',
      'Kiểm tra lại chính tả, nội dung và tính chính xác của thông tin',
      'Gửi ngay cho mọi người dù chưa đọc lại',
      'Xóa hết phần mềm đang mở',
    ],
    correctIndex: 1,
    explanation:
      'Luôn đọc và kiểm tra lại sản phẩm để sửa kịp lỗi sai trước khi lưu tệp nộp cho cô giáo.',
    relatedSkillKey: 'l1-plan-steps',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Thực hành (Nhiệm vụ 2)',
  },
  {
    id: 'l1-q4',
    prompt:
      'Khi công cụ AI trên máy tính đưa ra một câu trả lời cho bài tập của em, em nên làm gì?',
    options: [
      'Tin tưởng 100% và chép y nguyên vì AI không bao giờ sai',
      'Kiểm tra, đối chiếu lại với sách giáo khoa hoặc hỏi cô giáo/cha mẹ xem có chính xác không',
      'Không cần đọc lại câu trả lời của AI',
      'Chỉ cần đổi màu chữ cho đẹp rồi nộp luôn',
    ],
    correctIndex: 1,
    explanation:
      'AI chỉ hỗ trợ gợi ý và có thể tạo ra thông tin sai; em cần kiểm chứng bằng nguồn tin cậy.',
    relatedSkillKey: 'l1-verify-ai',
    reviewTab: 'discover',
    reviewLabel: 'Ôn lại Tình huống AI (Khám phá)',
  },
  {
    id: 'l1-q5',
    prompt:
      'Theo năng lực tích hợp AI (5.A1.MR1), ai là người chịu trách nhiệm cuối cùng về mọi quyết định hoặc sản phẩm sử dụng kết quả do AI tạo ra?',
    options: [
      'Chiếc máy tính ở phòng Tin học',
      'Chương trình AI',
      'Con người (người trực tiếp quyết định sử dụng và nộp sản phẩm đó)',
      'Đường truyền Internet',
    ],
    correctIndex: 2,
    explanation:
      'Con người luôn là người làm chủ công nghệ, quyết định và chịu trách nhiệm cuối cùng về mọi kết quả do AI hỗ trợ tạo ra.',
    relatedSkillKey: 'l1-human-responsibility',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại Thực hành (Nhiệm vụ 3)',
  },
];

export const LESSON_1_REAL_PC_ACTIVITY = {
  title: 'Nhiệm vụ vận dụng trên máy tính thật (tại phòng Tin học hoặc ở nhà)',
  subtitle:
    'Sau khi hoàn thành các hoạt động trên phần mềm, em hãy thử thực hành trực tiếp trên máy tính thật theo 3 bước ngắn dưới đây:',
  steps: [
    'Mở một phần mềm quen thuộc trên máy tính (ví dụ: Paint để vẽ 1 biểu tượng góc học tập hoặc WordPad/Word để gõ 3 dòng giới thiệu việc em thích làm với máy tính).',
    'Kiểm tra lại câu chữ/hình vẽ xem đã rõ ràng, đúng chính tả và do chính em tự kiểm soát nội dung chưa.',
    'Lưu tệp với tên gợi nhớ (ví dụ: Bai1_CongViecMayTinh) vào thư mục học tập của em trên ổ đĩa D: theo hướng dẫn của cô giáo.',
  ],
  note: 'Mục này giúp em chuyển kiến thức từ trò chơi tương tác sang thao tác thực tế trên máy tính thật.',
};
