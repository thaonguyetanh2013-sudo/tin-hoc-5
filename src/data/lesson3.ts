import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';

export const LESSON_3_CRITERIA_VERSION = 'bai-3-v1';

export type Lesson3SkillKey =
  | 'l3-identify-need'
  | 'l3-select-source'
  | 'l3-compare-filter'
  | 'l3-apply-solution'
  | 'l3-order-plan';

export interface Lesson3SkillDef {
  key: Lesson3SkillKey;
  label: string;
  description: string;
}

export const LESSON_3_SKILLS: Lesson3SkillDef[] = [
  {
    key: 'l3-identify-need',
    label: 'Xác định vấn đề và thông tin cần tìm',
    description:
      'Nêu rõ câu hỏi cần giải quyết và danh sách thông tin cần tra cứu trước khi tìm kiếm.',
  },
  {
    key: 'l3-select-source',
    label: 'Lựa chọn nguồn thông tin phù hợp, đáng tin cậy',
    description:
      'Biết chọn đúng nguồn chính thống (nhà trường, cơ quan khí tượng, bảo tàng, bảng giá rõ ràng).',
  },
  {
    key: 'l3-compare-filter',
    label: 'Đối chiếu và loại bỏ thông tin sai lệch',
    description:
      'So sánh nhiều nguồn tin, nhận diện tin đồn chưa kiểm chứng và chỉ giữ lại thông tin có căn cứ.',
  },
  {
    key: 'l3-apply-solution',
    label: 'Vận dụng thông tin để đưa ra giải pháp thực tế',
    description:
      'Dùng đúng số liệu, thời gian, chi phí vừa tra cứu để chọn phương án giải quyết vấn đề hợp lí.',
  },
  {
    key: 'l3-order-plan',
    label: 'Sắp xếp kế hoạch hành động hợp lí, an toàn',
    description:
      'Sắp xếp các bước thực hiện đúng trình tự logic khi lập kế hoạch học tập hoặc ứng phó tình huống.',
  },
];

// ===== BƯỚC 1: KHÁM PHÁ — 4 BƯỚC GIẢI QUYẾT VẤN ĐỀ BẰNG THÔNG TIN =====
export type Lesson3StepId = 'step-1' | 'step-2' | 'step-3' | 'step-4';

export interface Lesson3ProcessStep {
  id: Lesson3StepId;
  orderLabel: string;
  title: string;
  summary: string;
  robotExplain: string;
  example: string;
  reminder: string;
}

export const LESSON_3_PROCESS_STEPS: Lesson3ProcessStep[] = [
  {
    id: 'step-1',
    orderLabel: 'Bước 1',
    title: 'Xác định vấn đề & thông tin cần tìm',
    summary: 'Hiểu rõ mình cần giải quyết việc gì và thiếu những dữ kiện nào.',
    robotExplain:
      'Trước khi mở máy tính tìm kiếm, em hãy tự hỏi: "Mình đang giải quyết vấn đề gì? Cần biết giờ giấc, giá tiền, thời tiết hay quy định nào?" Xác định đúng nhu cầu sẽ giúp em không bị lạc đề!',
    example:
      'Đi tham quan bảo tàng → Cần tìm: giờ mở cửa, giá vé học sinh và dự báo thời tiết ngày đi.',
    reminder: 'Ghi nhanh 2–3 câu hỏi cần tìm ra giấy nháp trước khi bấm tìm kiếm.',
  },
  {
    id: 'step-2',
    orderLabel: 'Bước 2',
    title: 'Chọn nguồn tin & từ khóa phù hợp',
    summary: 'Tìm trên website chính thống, sách giáo khoa hoặc thông báo của cơ quan uy tín.',
    robotExplain:
      'Mỗi vấn đề có nguồn tin riêng: thời tiết xem Đài Khí tượng thủy văn, giờ tham quan xem trang chính thức của bảo tàng, lịch học xem thông báo của nhà trường.',
    example:
      'Gõ từ khóa ngắn gọn "giờ mở cửa bảo tàng lịch sử" trên trang thông tin chính thức.',
    reminder: 'Tránh tin vào lời đồn không rõ tác giả hoặc bình luận chưa kiểm chứng.',
  },
  {
    id: 'step-3',
    orderLabel: 'Bước 3',
    title: 'Đọc chọn lọc, đối chiếu & kiểm chứng',
    summary: 'So sánh thông tin tìm được với yêu cầu ban đầu, loại bỏ chi tiết sai hoặc thừa.',
    robotExplain:
      'Nếu thấy hai trang web ghi số liệu khác nhau (ví dụ một trang nói nghỉ học, một trang của trường nói vẫn học), em cần đối chiếu với nguồn chính thức để không ra quyết định sai.',
    example:
      'So sánh bảng giá các món đồ với ngân sách 300.000đ của lớp để chọn vừa đủ và tiết kiệm.',
    reminder: 'Kiểm tra ngày cập nhật của thông tin để tránh dùng lịch cũ từ năm trước.',
  },
  {
    id: 'step-4',
    orderLabel: 'Bước 4',
    title: 'Sử dụng thông tin để giải quyết vấn đề',
    summary: 'Biến thông tin đã chọn lọc thành kế hoạch, lựa chọn hoặc sản phẩm cụ thể.',
    robotExplain:
      'Tìm được thông tin mà để đó thì chưa xong đâu nhé! Em hãy áp dụng ngay dữ kiện đó: thấy trời nắng chọn mũ và nước uống, thấy trời mưa bão thì tạm hoãn dã ngoại và báo cho cả nhóm.',
    example:
      'Lập xong lịch trình tham quan rõ giờ giấc, vật dụng cần mang và phương án an toàn.',
    reminder: 'Luôn kiểm tra lại kế hoạch xem đã trả lời đủ vấn đề đặt ra ở Bước 1 chưa.',
  },
];

export const LESSON_3_EXPLORE_SITUATION = {
  title: 'Tình huống khởi động: Chuẩn bị chuyến dã ngoại cuối tuần',
  story:
    'Tổ 2 lớp 5A dự định sáng Chủ nhật đi chăm sóc vườn cây ở công viên gần trường. Trước khi đi, các bạn muốn tìm kiếm thông tin trên mạng để chuẩn bị thật chu đáo.',
  question:
    'Theo em, nhóm thông tin nào CẦN THIẾT NHẤT để giải quyết việc chuẩn bị chuyến đi?',
  choices: [
    {
      id: 'l3-exp-a',
      label:
        'Dự báo thời tiết sáng Chủ nhật, giờ mở cửa công viên và danh sách dụng cụ trồng cây cần mang.',
      isCorrect: true,
      feedback:
        'Chính xác! Ba thông tin này trả lời trực tiếp cho việc đi lúc mấy giờ, mặc trang phục gì và mang dụng cụ gì cho an toàn.',
    },
    {
      id: 'l3-exp-b',
      label:
        'Danh sách các trò chơi điện tử mới ra mắt và giá vé xem phim ngoài rạp.',
      isCorrect: false,
      feedback:
        'Những thông tin này không liên quan đến chuyến chăm sóc vườn cây nên không giúp giải quyết vấn đề của tổ.',
    },
    {
      id: 'l3-exp-c',
      label: 'Chỉ cần xem một bức ảnh công viên từ 5 năm trước mà không cần xem giờ mở cửa hay thời tiết.',
      isCorrect: false,
      feedback:
        'Ảnh cũ từ 5 năm trước không cho biết hôm nay trời nắng hay mưa và giờ mở cửa hiện tại có thay đổi không.',
    },
  ],
};

export const LESSON_3_REAL_PC_ACTIVITY = {
  title: 'Thực hành nhỏ ngoài giờ (cùng thầy cô hoặc cha mẹ)',
  subtitle:
    'Vận dụng quy trình 4 bước để giải quyết một việc thực tế quen thuộc trong gia đình hoặc lớp học.',
  steps: [
    'Chọn 1 vấn đề nhỏ cần giải quyết (ví dụ: tìm dự báo thời tiết ngày mai để chuẩn bị áo mưa/mũ đi học).',
    'Cùng người lớn mở website uy tín (ví dụ Trung tâm Dự báo Khí tượng Thủy văn) và tra cứu thông tin.',
    'Ghi lại 2 dữ kiện quan trọng (nhiệt độ, khả năng có mưa) và nêu việc em sẽ chuẩn bị vào cặp sách.',
  ],
  note: 'Em luôn kiểm tra nguồn thông tin đáng tin cậy và hỏi ý kiến người lớn trước khi quyết định nhé!',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI) =====
export interface Lesson3MatchNeedItem {
  id: string;
  problemText: string;
  targetNeedId: string;
  explanation: string;
}

export const LESSON_3_MATCH_PROBLEMS: Lesson3MatchNeedItem[] = [
  {
    id: 'p-1',
    problemText: 'Lớp chuẩn bị đi tham quan Bảo tàng Lịch sử vào cuối tuần.',
    targetNeedId: 'n-museum',
    explanation:
      'Cần biết giờ mở cửa, giá vé học sinh và nội quy bảo tàng để sắp xếp lịch trình hợp lí.',
  },
  {
    id: 'p-2',
    problemText: 'Gia đình em muốn biết ngày mai có mưa hay không để mang áo mưa.',
    targetNeedId: 'n-weather',
    explanation:
      'Tra cứu dự báo thời tiết theo khu vực giúp chuẩn bị trang phục phù hợp.',
  },
  {
    id: 'p-3',
    problemText: 'Em cần mua dụng cụ làm góc sách xanh trong ngân sách 300.000đ.',
    targetNeedId: 'n-budget',
    explanation:
      'Cần xem bảng giá từng món đồ để tính tổng chi phí không vượt quá số tiền có sẵn.',
  },
  {
    id: 'p-4',
    problemText: 'Em muốn học cách rửa tay đúng cách phòng bệnh mùa giao mùa.',
    targetNeedId: 'n-health',
    explanation:
      'Tìm hướng dẫn 6 bước rửa tay của Bộ Y tế đảm bảo đúng khoa học và an toàn.',
  },
  {
    id: 'p-5',
    problemText: 'Đội văn nghệ cần biết hạn nộp tiết mục hội diễn 20/11 của trường.',
    targetNeedId: 'n-school',
    explanation:
      'Xem thông báo chính thức của Liên đội / Nhà trường để không bị trễ hạn.',
  },
];

export const LESSON_3_MATCH_NEEDS = [
  { id: 'n-budget', label: 'Bảng giá sách, cây xanh và hộp đựng tài liệu' },
  { id: 'n-school', label: 'Thông báo thể lệ và hạn nộp của Nhà trường / Liên đội' },
  { id: 'n-museum', label: 'Giờ mở cửa, giá vé học sinh và nội quy Bảo tàng' },
  { id: 'n-health', label: 'Hướng dẫn 6 bước rửa tay của Bộ Y tế' },
  { id: 'n-weather', label: 'Bản tin dự báo thời tiết ngày mai tại địa phương' },
];

export const LESSON_3_SOURCE_BUCKETS: {
  id: 'reliable' | 'unreliable';
  title: string;
  hint: string;
}[] = [
  {
    id: 'reliable',
    title: 'Nguồn tin cậy để giải quyết vấn đề',
    hint: 'Rõ cơ quan phát hành, cập nhật mới, sát nội dung cần tìm',
  },
  {
    id: 'unreliable',
    title: 'Nguồn thiếu tin cậy / Không phù hợp',
    hint: 'Tin đồn, không rõ nguồn, thông tin cũ hoặc lệch chủ đề',
  },
];

export const LESSON_3_SOURCE_CARDS: {
  id: string;
  text: string;
  correctBucket: 'reliable' | 'unreliable';
  explanation: string;
}[] = [
  {
    id: 'sc-1',
    text: 'Thông báo lịch tham quan trên website chính thức của Bảo tàng Lịch sử (cập nhật 2026).',
    correctBucket: 'reliable',
    explanation: 'Website chính thức của bảo tàng cung cấp giờ mở cửa và giá vé chính xác nhất.',
  },
  {
    id: 'sc-2',
    text: 'Bài đăng ẩn danh trên mạng xã hội nói "Nghe đồn ngày mai bão lớn nghỉ học cả tuần!".',
    correctBucket: 'unreliable',
    explanation: 'Tin đồn ẩn danh không phải thông báo của nhà trường hay cơ quan khí tượng.',
  },
  {
    id: 'sc-3',
    text: 'Bản tin dự báo thời tiết của Đài Khí tượng Thủy văn khu vực Nam Bộ.',
    correctBucket: 'reliable',
    explanation: 'Cơ quan khí tượng là nguồn chuẩn để theo dõi thời tiết và cảnh báo thiên tai.',
  },
  {
    id: 'sc-4',
    text: 'Bảng giá đồ dùng học tập từ năm 2018 không còn bán nữa.',
    correctBucket: 'unreliable',
    explanation: 'Thông tin quá cũ không phản ánh đúng giá hiện tại để lập dự trù.',
  },
  {
    id: 'sc-5',
    text: 'Thông báo chính thức có dấu đỏ của Trường Tiểu học Thuận Giao về lịch ngoại khóa.',
    correctBucket: 'reliable',
    explanation: 'Thông báo từ nhà trường là căn cứ chính xác cho học sinh và phụ huynh.',
  },
  {
    id: 'sc-6',
    text: 'Quảng cáo bán đồ chơi điện tử hiện chen vào giữa bài viết khoa học.',
    correctBucket: 'unreliable',
    explanation: 'Quảng cáo không phải nguồn thông tin phục vụ giải quyết vấn đề học tập.',
  },
];

export const LESSON_3_SITUATION_QUIZ: {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}[] = [
  {
    id: 'l3-sit-1',
    situation:
      'Tình huống 1: Khi tìm thông tin để lập kế hoạch tham quan, bước đầu tiên em cần làm là gì?',
    options: [
      'Gõ bừa một từ bất kì vào ô tìm kiếm.',
      'Xác định rõ cần tìm những thông tin nào (giờ mở cửa, giá vé, thời tiết, nội quy).',
      'Mua sẵn thật nhiều đồ chơi rồi mới xem giờ mở cửa.',
      'Sao chép một bài văn bất kì về du lịch.',
    ],
    correctIndex: 1,
    explanation:
      'Xác định rõ thông tin cần tìm ở Bước 1 giúp tìm kiếm nhanh và không bỏ sót dữ kiện quan trọng.',
  },
  {
    id: 'l3-sit-2',
    situation:
      'Tình huống 2: Bảng dự báo thời tiết chính thức báo chiều Thứ Bảy có mưa giông mạnh. Kế hoạch dã ngoại ngoài trời của lớp nên điều chỉnh thế nào?',
    options: [
      'Vẫn đi ngoài trời vì không cần để ý dự báo thời tiết.',
      'Chuyển hoạt động sang buổi sáng tạnh ráo hoặc tổ chức trong nhà theo hướng dẫn của giáo viên.',
      'Đi mà không mang theo áo mưa hay dù.',
      'Tự ý đi mà không báo cho bố mẹ.',
    ],
    correctIndex: 1,
    explanation:
      'Thông tin dự báo thời tiết giúp ta ra quyết định điều chỉnh lịch trình kịp thời để đảm bảo an toàn.',
  },
  {
    id: 'l3-sit-3',
    situation:
      'Tình huống 3: Lớp có ngân sách 300.000đ để mua đồ trang trí góc học tập. Sau khi cộng giá các món đã chọn ra 360.000đ, em nên làm gì?',
    options: [
      'Bỏ qua con số 360.000đ và giữ nguyên danh sách.',
      'Rà soát bảng giá, bỏ bớt món chưa cần thiết hoặc chọn loại vừa túi tiền sao cho tổng ≤ 300.000đ.',
      'Xóa hết bảng giá để khỏi phải tính.',
      'Không mua món nào phục vụ học tập mà chỉ mua bánh kẹo.',
    ],
    correctIndex: 1,
    explanation:
      'Đối chiếu kết quả tính toán với điều kiện thực tế (ngân sách) giúp điều chỉnh giải pháp khả thi.',
  },
  {
    id: 'l3-sit-4',
    situation:
      'Tình huống 4: Có tin đồn trên mạng nói ngày mai trường cho nghỉ học, nhưng trang thông báo chính thức của trường không có thông báo nghỉ. Em nên làm gì?',
    options: [
      'Tin ngay tin đồn và tự ý nghỉ học ở nhà.',
      'Chia sẻ tin đồn cho cả lớp biết.',
      'Kiểm chứng bằng thông báo chính thức của nhà trường hoặc hỏi trực tiếp cô giáo/cha mẹ.',
      'Xóa hết bài tập vì nghĩ ngày mai được nghỉ.',
    ],
    correctIndex: 2,
    explanation:
      'Luôn đối chiếu và kiểm chứng bằng nguồn chính thức trước khi ra quyết định quan trọng.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ MÔ PHỎNG GIẢI QUYẾT VẤN ĐỀ) =====
export interface Lesson3WorkspaceState {
  // Nhiệm vụ 1: Kế hoạch tham quan Bảo tàng Lịch sử
  task1OpenedSourceIds: string[];
  task1SelectedTimeSlot: string;
  task1TicketPriceAnswer: string;
  task1PackedItems: string[];

  // Nhiệm vụ 2: Lập dự trù Góc sách xanh (ngân sách <= 300.000đ)
  task2OpenedPriceList: boolean;
  task2SelectedCatalogIds: string[];

  // Nhiệm vụ 3: Ứng phó cảnh báo mưa bão (lọc nguồn + sắp xếp 4 bước + quyết định)
  task3OpenedNewsIds: string[];
  task3VerifiedNewsIds: string[];
  task3StepOrder: string[];
  task3FinalDecision: string;
}

export const LESSON_3_TASK1_SOURCES = [
  {
    id: 'src-museum-info',
    title: 'Thông báo Bảo tàng Lịch sử TP.HCM',
    badge: 'Nguồn chính thức',
    facts: [
      'Giờ mở cửa: Từ Thứ Ba đến Chủ nhật (Sáng 08:00 – 11:30; Chiều 13:30 – 17:00). Thứ Hai đóng cửa bảo trì.',
      'Giá vé: Miễn phí 100% cho học sinh tiểu học đi theo đoàn trường.',
    ],
  },
  {
    id: 'src-weather-weekend',
    title: 'Dự báo thời tiết cuối tuần (Đài Khí tượng)',
    badge: 'Cập nhật mới',
    facts: [
      'Sáng Thứ Bảy (08:00 – 11:00): Trời nắng nhẹ, khô ráo, nhiệt độ 29°C — rất thuận lợi tham quan.',
      'Chiều Thứ Bảy (14:00 – 17:00): Có mưa rào và giông lớn.',
    ],
  },
  {
    id: 'src-museum-rules',
    title: 'Nội quy tham quan dành cho học sinh',
    badge: 'Quy định an toàn',
    facts: [
      'Khuyến khích mang: Mũ/nón khi di chuyển ngoài sân, Bình nước cá nhân, Sổ tay và bút ghi chép.',
      'Không mang vào phòng trưng bày: Quả bóng đá, Đồ ăn có mùi, Gậy chụp ảnh có đèn flash.',
    ],
  },
];

export const LESSON_3_TASK1_TIME_SLOTS = [
  'Sáng Thứ Hai (08:00 – 11:00)',
  'Sáng Thứ Bảy (08:00 – 11:00)',
  'Chiều Thứ Bảy (14:00 – 17:00)',
];

export const LESSON_3_TASK1_TICKETS = [
  'Miễn phí cho học sinh tiểu học',
  '50.000đ / học sinh',
  '100.000đ / học sinh',
];

export const LESSON_3_TASK1_PACK_ITEMS = [
  { id: 'item-hat', label: 'Mũ / Nón che nắng', required: true },
  { id: 'item-water', label: 'Bình nước cá nhân', required: true },
  { id: 'item-notebook', label: 'Sổ tay & bút ghi chép', required: true },
  { id: 'item-ball', label: 'Quả bóng đá', required: false },
  { id: 'item-flash', label: 'Gậy chụp ảnh đèn flash', required: false },
];

export interface Lesson3CatalogItem {
  id: string;
  name: string;
  category: 'book' | 'plant' | 'shelf' | 'distractor';
  categoryLabel: string;
  price: number;
  note: string;
}

export const LESSON_3_TASK2_BUDGET_LIMIT = 300000;

export const LESSON_3_TASK2_CATALOG: Lesson3CatalogItem[] = [
  {
    id: 'cat-book-set',
    name: 'Bộ 5 truyện Khoa học vui lớp 5',
    category: 'book',
    categoryLabel: 'Sách đọc',
    price: 120000,
    note: 'Phù hợp góc đọc lớp 5',
  },
  {
    id: 'cat-book-deluxe',
    name: 'Bộ bách khoa bìa cứng khổ lớn (cao cấp)',
    category: 'book',
    categoryLabel: 'Sách đọc',
    price: 260000,
    note: 'Giá khá cao so với ngân sách lớp',
  },
  {
    id: 'cat-plant-small',
    name: 'Chậu cây trầu bà mini để bàn (2 chậu)',
    category: 'plant',
    categoryLabel: 'Cây xanh',
    price: 70000,
    note: 'Dễ chăm sóc, làm xanh góc sách',
  },
  {
    id: 'cat-shelf-box',
    name: 'Kệ gỗ mini xếp sách để bàn',
    category: 'shelf',
    categoryLabel: 'Kệ / Hộp sách',
    price: 90000,
    note: 'Giữ sách gọn gàng theo chủ đề',
  },
  {
    id: 'cat-toy-game',
    name: 'Bộ đồ chơi xếp hình giải trí đắt tiền',
    category: 'distractor',
    categoryLabel: 'Đồ chơi (không thuộc góc sách)',
    price: 110000,
    note: 'Không cần thiết cho mục tiêu Góc sách xanh',
  },
];

export const LESSON_3_TASK3_NEWS = [
  {
    id: 'news-official-weather',
    title: 'Đài Khí tượng Thủy văn: Cảnh báo mưa giông lớn chiều mai lúc 15:00',
    source: 'kttv.gov.vn · Bản tin chính thức',
    content:
      'Từ 14:30 chiều mai có mưa to kèm gió giật mạnh. Khuyến cáo trường học tạm hoãn hoạt động ngoài trời buổi chiều.',
    isReliable: true,
  },
  {
    id: 'news-official-school',
    title: 'Trường Tiểu học Thuận Giao: Điều chỉnh lịch ngoại khóa tổ 5',
    source: 'Thông báo Ban Giám hiệu · Chính thức',
    content:
      'Buổi sáng học bình thường; buổi chiều tạm chuyển tiết ngoại khóa sân trường vào phòng học để đảm bảo an toàn.',
    isReliable: true,
  },
  {
    id: 'news-rumor-1',
    title: 'Tin đồn mạng xã hội: Nghe nói trường cho nghỉ học cả tuần sau!',
    source: 'Tài khoản ẩn danh (Chưa kiểm chứng)',
    content:
      'Không có văn bản đính kèm, chỉ truyền miệng trên mạng xã hội.',
    isReliable: false,
  },
  {
    id: 'news-rumor-2',
    title: 'Quảng cáo: Bấm link tải app xem bão nhận thưởng thẻ cào!',
    source: 'Quảng cáo không rõ nguồn gốc',
    content: 'Yêu cầu nhập số điện thoại và mật khẩu để tải ứng dụng lạ.',
    isReliable: false,
  },
];

export const LESSON_3_TASK3_STEPS = [
  {
    id: 'st-1',
    label: '1. Kiểm tra bản tin Đài Khí tượng và thông báo chính thức của nhà trường',
  },
  {
    id: 'st-2',
    label: '2. Loại bỏ các tin đồn nghỉ học không có căn cứ và quảng cáo lạ',
  },
  {
    id: 'st-3',
    label: '3. Chuẩn bị áo mưa, bọc sách vở cẩn thận và không chơi ngoài sân khi mưa giông',
  },
  {
    id: 'st-4',
    label: '4. Thông báo lại lịch học chính xác cho các bạn trong tổ và cha mẹ biết',
  },
];

export const LESSON_3_TASK3_INITIAL_ORDER = ['st-3', 'st-1', 'st-4', 'st-2'];

export const LESSON_3_TASK3_DECISIONS = [
  {
    id: 'dec-stay-home',
    label: 'Nghỉ học cả tuần theo tin đồn trên mạng xã hội.',
    isCorrect: false,
  },
  {
    id: 'dec-safe-plan',
    label:
      'Đi học buổi sáng bình thường, buổi chiều học ngoại khóa trong phòng học theo thông báo nhà trường và chuẩn bị áo mưa an toàn.',
    isCorrect: true,
  },
  {
    id: 'dec-ignore',
    label: 'Vẫn ra sân trường đá bóng lúc 15:00 dù có cảnh báo mưa giông.',
    isCorrect: false,
  },
];

export function createInitialLesson3WorkspaceState(): Lesson3WorkspaceState {
  return {
    task1OpenedSourceIds: [],
    task1SelectedTimeSlot: '',
    task1TicketPriceAnswer: '',
    task1PackedItems: [],

    task2OpenedPriceList: false,
    task2SelectedCatalogIds: [],

    task3OpenedNewsIds: [],
    task3VerifiedNewsIds: [],
    task3StepOrder: [...LESSON_3_TASK3_INITIAL_ORDER],
    task3FinalDecision: '',
  };
}

export function createInitialLesson3TaskProgressMap(): Record<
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

export interface Lesson3TaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson3WorkspaceState) => ValidationResult;
}

export const LESSON_3_TASKS: Lesson3TaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Tra cứu thông tin lập kế hoạch tham quan Bảo tàng',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Lớp 5A sắp tổ chức tham quan Bảo tàng Lịch sử. Em hãy bấm mở đủ 3 thẻ nguồn thông tin mô phỏng (Giờ mở cửa, Dự báo thời tiết, Nội quy) rồi chọn khung giờ đi, giá vé và xếp đúng 3 vật dụng hợp lí vào ba lô nhé.',
    objectives: [
      'Mở tra cứu đủ 3 thẻ nguồn thông tin (Bảo tàng, Thời tiết, Nội quy).',
      'Chọn khung giờ tham quan hợp lí (Bảo tàng mở cửa & trời khô ráo).',
      'Xác nhận đúng mức giá vé dành cho học sinh tiểu học.',
      'Xếp vào ba lô đúng 3 vật dụng khuyến khích mang và không mang đồ bị cấm.',
    ],
    guideText:
      'Bấm mở từng thẻ nguồn ở khung trên để đọc số liệu → chọn Khung giờ, Giá vé và tích chọn 3 vật dụng vào Ba lô kế hoạch → bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Em kiểm tra đủ 4 phần: (1) Đã mở đọc cả 3 thẻ nguồn chưa? (2) Khung giờ nào bảo tàng mở cửa và trời không mưa? (3) Vé học sinh tiểu học bao nhiêu tiền? (4) Ba lô có đúng 3 đồ khuyến khích mang chưa?',
      level2:
        'Thứ Hai bảo tàng đóng cửa, chiều Thứ Bảy có mưa giông → chọn Sáng Thứ Bảy (08:00 – 11:00). Vé miễn phí cho học sinh tiểu học. Mang Mũ/Nón, Bình nước, Sổ tay (bỏ Quả bóng đá và Gậy flash).',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 1:',
    },
    validate: (state: Lesson3WorkspaceState): ValidationResult => {
      const openedAll = LESSON_3_TASK1_SOURCES.every((s) =>
        state.task1OpenedSourceIds.includes(s.id)
      );
      const timeOk =
        state.task1SelectedTimeSlot === 'Sáng Thứ Bảy (08:00 – 11:00)';
      const ticketOk =
        state.task1TicketPriceAnswer === 'Miễn phí cho học sinh tiểu học';
      const requiredIds = LESSON_3_TASK1_PACK_ITEMS.filter(
        (i) => i.required
      ).map((i) => i.id);
      const forbiddenIds = LESSON_3_TASK1_PACK_ITEMS.filter(
        (i) => !i.required
      ).map((i) => i.id);
      const packOk =
        requiredIds.every((id) => state.task1PackedItems.includes(id)) &&
        forbiddenIds.every((id) => !state.task1PackedItems.includes(id));

      const steps: ValidationStepResult[] = [
        {
          label: 'Mở tra cứu đủ 3 nguồn thông tin (Bảo tàng, Thời tiết, Nội quy)',
          done: openedAll,
          skillKey: 'l3-identify-need',
          skillLabel: 'Xác định vấn đề và thông tin cần tìm',
          errorFeedback:
            'Em hãy bấm mở đọc hết cả 3 thẻ nguồn thông tin trước khi lập kế hoạch nhé.',
          hintStep:
            'Bước 1: Nhấp vào cả 3 thẻ nguồn ở phần "Kho tra cứu thông tin" để xem đầy đủ dữ kiện.',
        },
        {
          label: 'Chọn khung giờ tham quan hợp lí (Sáng Thứ Bảy 08:00 – 11:00)',
          done: timeOk,
          skillKey: 'l3-apply-solution',
          skillLabel: 'Vận dụng thông tin để đưa ra giải pháp thực tế',
          errorFeedback:
            'Khung giờ em chọn rơi vào ngày đóng cửa (Thứ Hai) hoặc buổi mưa giông (Chiều Thứ Bảy). Hãy đối chiếu lại thẻ Thời tiết và Bảo tàng.',
          hintStep:
            'Bước 2: Chọn khung giờ "Sáng Thứ Bảy (08:00 – 11:00)".',
        },
        {
          label: 'Ghi đúng thông tin giá vé học sinh (Miễn phí)',
          done: ticketOk,
          skillKey: 'l3-select-source',
          skillLabel: 'Lựa chọn nguồn thông tin phù hợp, đáng tin cậy',
          errorFeedback:
            'Giá vé chưa khớp thông báo của Bảo tàng Lịch sử. Em xem lại thẻ nguồn 1 nhé.',
          hintStep:
            'Bước 3: Chọn "Miễn phí cho học sinh tiểu học".',
        },
        {
          label: 'Xếp vào ba lô đúng 3 vật dụng cần thiết (không mang đồ cấm)',
          done: packOk,
          skillKey: 'l3-apply-solution',
          skillLabel: 'Vận dụng thông tin để đưa ra giải pháp thực tế',
          errorFeedback:
            'Kiểm tra lại ba lô: cần đủ Mũ/Nón, Bình nước cá nhân, Sổ tay & bút; bỏ Quả bóng đá và Gậy chụp ảnh đèn flash.',
          hintStep:
            'Bước 4: Tích chọn đúng 3 vật dụng: Mũ/Nón, Bình nước cá nhân, Sổ tay & bút ghi chép.',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã tra cứu đủ thông tin và lập kế hoạch tham quan bảo tàng rất khoa học.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy xem lại các mục chưa đạt bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Lập dự trù "Góc sách xanh" trong ngân sách 300.000đ',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Lớp em có ngân sách tối đa 300.000đ để xây dựng Góc sách xanh. Em hãy mở Bảng giá nhà sách & vườn cây, sau đó chọn các món đồ đưa vào giỏ dự trù sao cho đủ 3 nhóm (Sách đọc + Cây xanh + Kệ sách), không mua đồ chơi lạc mục tiêu và tổng chi phí không vượt quá 300.000đ.',
    objectives: [
      'Mở tra cứu Bảng giá nhà sách & vườn cây mô phỏng.',
      'Chọn đủ 3 nhóm cần thiết: 1 bộ Sách đọc, 1 bộ Cây xanh và 1 Kệ xếp sách.',
      'Không chọn đồ chơi giải trí lạc mục tiêu Góc sách xanh.',
      'Đảm bảo tổng chi phí dự trù hợp lí ≤ 300.000đ.',
    ],
    guideText:
      'Bấm mở "Bảng giá nhà sách & vườn cây" → nhấp chọn các món đồ để đưa vào giỏ dự trù và quan sát thanh tổng tiền tự động tính → bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Giỏ dự trù phải thỏa đồng thời 3 yêu cầu: đủ Sách + Cây xanh + Kệ sách, không có đồ chơi, và tổng tiền không vượt quá 300.000đ.',
      level2:
        'Nếu chọn Bộ bách khoa 260.000đ sẽ bị vượt ngân sách ngay khi mua thêm cây và kệ! Em hãy chọn: Bộ 5 truyện Khoa học vui (120.000đ) + Chậu cây trầu bà (70.000đ) + Kệ gỗ mini (90.000đ) = 280.000đ.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 2:',
    },
    validate: (state: Lesson3WorkspaceState): ValidationResult => {
      const selectedItems = LESSON_3_TASK2_CATALOG.filter((c) =>
        state.task2SelectedCatalogIds.includes(c.id)
      );
      const totalCost = selectedItems.reduce((sum, i) => sum + i.price, 0);
      const hasBook = selectedItems.some((i) => i.category === 'book');
      const hasPlant = selectedItems.some((i) => i.category === 'plant');
      const hasShelf = selectedItems.some((i) => i.category === 'shelf');
      const hasDistractor = selectedItems.some(
        (i) => i.category === 'distractor'
      );
      const budgetOk =
        selectedItems.length > 0 && totalCost <= LESSON_3_TASK2_BUDGET_LIMIT;

      const steps: ValidationStepResult[] = [
        {
          label: 'Mở tra cứu Bảng giá nhà sách & vườn cây',
          done: state.task2OpenedPriceList,
          skillKey: 'l3-select-source',
          skillLabel: 'Lựa chọn nguồn thông tin phù hợp, đáng tin cậy',
          errorFeedback:
            'Em hãy bấm nút "Mở Bảng giá nhà sách & vườn cây" để xem giá từng món đồ trước khi chọn nhé.',
          hintStep:
            'Bước 1: Bấm nút "Mở Bảng giá nhà sách & vườn cây" ở đầu khu vực thao tác.',
        },
        {
          label: 'Chọn đủ cả 3 nhóm: Sách đọc, Cây xanh và Kệ xếp sách',
          done: hasBook && hasPlant && hasShelf,
          skillKey: 'l3-apply-solution',
          skillLabel: 'Vận dụng thông tin để đưa ra giải pháp thực tế',
          errorFeedback:
            'Giỏ dự trù còn thiếu nhóm vật phẩm (cần đủ cả Sách đọc, Cây xanh và Kệ gỗ mini).',
          hintStep:
            'Bước 2: Chọn đủ 3 món thuộc 3 nhóm: Bộ 5 truyện Khoa học vui + Chậu cây trầu bà + Kệ gỗ mini.',
        },
        {
          label: 'Không chọn đồ chơi giải trí lạc mục tiêu Góc sách xanh',
          done: !hasDistractor && selectedItems.length > 0,
          skillKey: 'l3-compare-filter',
          skillLabel: 'Đối chiếu và loại bỏ thông tin sai lệch',
          errorFeedback: hasDistractor
            ? 'Trong giỏ đang có Bộ đồ chơi xếp hình không đúng mục tiêu Góc sách xanh. Em hãy bỏ chọn món này.'
            : 'Em hãy chọn các món đồ phục vụ Góc sách xanh nhé.',
          hintStep:
            'Bước 3: Đảm bảo không tích chọn "Bộ đồ chơi xếp hình giải trí".',
        },
        {
          label: 'Tổng chi phí không vượt quá ngân sách 300.000đ',
          done: budgetOk,
          skillKey: 'l3-apply-solution',
          skillLabel: 'Vận dụng thông tin để đưa ra giải pháp thực tế',
          errorFeedback:
            totalCost > LESSON_3_TASK2_BUDGET_LIMIT
              ? `Tổng chi phí hiện tại là ${totalCost.toLocaleString('vi-VN')}đ, đang vượt mức 300.000đ! Hãy thay Bộ bách khoa 260.000đ bằng Bộ 5 truyện 120.000đ nhé.`
              : 'Em chưa chọn các món đồ để tính chi phí dự trù.',
          hintStep:
            'Bước 4: Kiểm tra tổng tiền = 120.000 + 70.000 + 90.000 = 280.000đ (≤ 300.000đ).',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? `Xuất sắc! Bảng dự trù Góc sách xanh của em đủ cả 3 nhóm cần thiết với tổng chi phí ${totalCost.toLocaleString(
              'vi-VN'
            )}đ, tiết kiệm trong ngân sách 300.000đ.`
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy điều chỉnh lại giỏ dự trù theo gợi ý nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Lọc nguồn tin mưa bão & lập kế hoạch ứng phó an toàn',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Trước buổi học ngoại khóa ngày mai, xuất hiện 4 bản tin khác nhau về thời tiết và lịch học. Em hãy đối chiếu chọn đúng 2 nguồn tin chính thống (loại bỏ tin đồn và quảng cáo), sắp xếp 4 bước ứng phó theo đúng thứ tự và chọn quyết định an toàn nhất.',
    objectives: [
      'Chọn giữ đúng 2 bản tin chính thống (Đài Khí tượng & Trường Tiểu học Thuận Giao).',
      'Loại bỏ hoàn toàn tin đồn ẩn danh và quảng cáo lạ.',
      'Sắp xếp đúng thứ tự 4 bước chuẩn bị ứng phó (Bước 1 → Bước 4).',
      'Chọn quyết định hành động chính xác, an toàn cho buổi học ngày mai.',
    ],
    guideText:
      'Phần 1: Đọc 4 thẻ bản tin và bấm "Chọn nguồn chính thống" cho 2 nguồn uy tín. Phần 2: Dùng nút Lên/Xuống sắp xếp 4 bước theo thứ tự 1 → 4. Phần 3: Chọn phương án xử lí an toàn.',
    hintLevels: {
      level1:
        'Em cần hoàn thành đủ 3 phần: chọn đúng 2 nguồn chính thống (không chọn tin đồn/quảng cáo), sắp xếp 4 bước từ Kiểm tra nguồn → Loại tin đồn → Chuẩn bị áo mưa → Thông báo cho tổ, và chọn quyết định phù hợp thông báo nhà trường.',
      level2:
        '2 nguồn chính thống có ghi rõ "kttv.gov.vn" và "Ban Giám hiệu". Ở phần sắp xếp, thứ tự đúng là: st-1 → st-2 → st-3 → st-4 (Kiểm tra → Loại tin đồn → Chuẩn bị đồ → Thông báo lại).',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 3:',
    },
    validate: (state: Lesson3WorkspaceState): ValidationResult => {
      const reliableIds = LESSON_3_TASK3_NEWS.filter((n) => n.isReliable).map(
        (n) => n.id
      );
      const unreliableIds = LESSON_3_TASK3_NEWS.filter(
        (n) => !n.isReliable
      ).map((n) => n.id);

      const selectedReliable = reliableIds.every((id) =>
        state.task3VerifiedNewsIds.includes(id)
      );
      const noUnreliable = unreliableIds.every(
        (id) => !state.task3VerifiedNewsIds.includes(id)
      );
      const orderCorrect =
        state.task3StepOrder.length === 4 &&
        state.task3StepOrder[0] === 'st-1' &&
        state.task3StepOrder[1] === 'st-2' &&
        state.task3StepOrder[2] === 'st-3' &&
        state.task3StepOrder[3] === 'st-4';
      const decisionOk = state.task3FinalDecision === 'dec-safe-plan';

      const steps: ValidationStepResult[] = [
        {
          label: 'Chọn đủ 2 bản tin chính thống (Đài Khí tượng & Nhà trường)',
          done: selectedReliable,
          skillKey: 'l3-select-source',
          skillLabel: 'Lựa chọn nguồn thông tin phù hợp, đáng tin cậy',
          errorFeedback:
            'Em chưa chọn đủ 2 bản tin chính thống từ Đài Khí tượng Thủy văn và Trường Tiểu học Thuận Giao.',
          hintStep:
            'Bước 1: Bấm chọn nguồn chính thống ở 2 thẻ có ghi "kttv.gov.vn" và "Ban Giám hiệu".',
        },
        {
          label: 'Loại bỏ hoàn toàn tin đồn ẩn danh và quảng cáo giả mạo',
          done: noUnreliable && state.task3VerifiedNewsIds.length > 0,
          skillKey: 'l3-compare-filter',
          skillLabel: 'Đối chiếu và loại bỏ thông tin sai lệch',
          errorFeedback: !noUnreliable
            ? 'Em đang chọn nhầm tin đồn ẩn danh hoặc quảng cáo! Hãy bấm bỏ chọn mục đó ngay.'
            : 'Hãy chọn 2 nguồn chính thống để hệ thống xác nhận em đã lọc bỏ tin sai.',
          hintStep:
            'Bước 2: Bỏ chọn mọi thẻ có ghi "Tài khoản ẩn danh" hoặc "Quảng cáo".',
        },
        {
          label: 'Sắp xếp đúng trình tự 4 bước chuẩn bị ứng phó (1 → 4)',
          done: orderCorrect,
          skillKey: 'l3-order-plan',
          skillLabel: 'Sắp xếp kế hoạch hành động hợp lí, an toàn',
          errorFeedback:
            'Thứ tự 4 bước ứng phó chưa đúng. Nhớ trình tự: Kiểm tra nguồn chính thức → Loại bỏ tin đồn → Chuẩn bị áo mưa/an toàn → Thông báo cho tổ & cha mẹ.',
          hintStep:
            'Bước 3: Dùng nút Lên / Xuống để xếp đúng thứ tự từ Bước 1 đến Bước 4.',
        },
        {
          label: 'Chọn phương án giải quyết an toàn theo thông báo nhà trường',
          done: decisionOk,
          skillKey: 'l3-apply-solution',
          skillLabel: 'Vận dụng thông tin để đưa ra giải pháp thực tế',
          errorFeedback:
            'Phương án em chọn chưa khớp thông báo của nhà trường (sáng học bình thường, chiều chuyển ngoại khóa vào phòng học và mang áo mưa).',
          hintStep:
            'Bước 4: Chọn phương án "Đi học buổi sáng bình thường, buổi chiều học ngoại khóa trong phòng học...".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Rất bản lĩnh! Em đã biết đối chiếu nguồn tin chính thống, loại bỏ tin đồn và lập kế hoạch ứng phó an toàn.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy xem lại các mục chưa đạt bên dưới và chỉnh sửa nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson3SelfCheckSkill {
  id: string;
  skillKey: Lesson3SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_3_SELF_CHECK_SKILLS: Lesson3SelfCheckSkill[] = [
  {
    id: 'l3-sc-1',
    skillKey: 'l3-identify-need',
    statement:
      'Em biết xác định rõ vấn đề và liệt kê thông tin cần tìm trước khi tra cứu.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá 4 bước',
  },
  {
    id: 'l3-sc-2',
    skillKey: 'l3-select-source',
    statement:
      'Em chọn được nguồn thông tin chính thống, phù hợp với vấn đề cần giải quyết.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Trò chơi 2 (Phân loại nguồn)',
  },
  {
    id: 'l3-sc-3',
    skillKey: 'l3-compare-filter',
    statement:
      'Em biết đối chiếu nhiều nguồn để loại bỏ tin đồn và quảng cáo gây nhiễu.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
  {
    id: 'l3-sc-4',
    skillKey: 'l3-apply-solution',
    statement:
      'Em vận dụng được thông tin tìm thấy để lập kế hoạch tham quan và tính dự trù hợp lí.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1 & 2',
  },
  {
    id: 'l3-sc-5',
    skillKey: 'l3-order-plan',
    statement:
      'Em sắp xếp được các bước giải quyết vấn đề đúng trình tự logic, đảm bảo an toàn.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson3QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson3SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_3_FINAL_QUIZ: Lesson3QuizQuestion[] = [
  {
    id: 'l3-q1',
    prompt:
      'Khi gặp một vấn đề cần tìm kiếm thông tin trên mạng để giải quyết, việc đầu tiên em nên làm là gì?',
    options: [
      'Xác định rõ vấn đề và những thông tin cụ thể cần tìm',
      'Bấm ngẫu nhiên vào trang web đầu tiên hiện ra',
      'Mua sẵn đồ dùng trước rồi mới tìm thông tin',
      'Hỏi một người lạ trên mạng xã hội',
    ],
    correctIndex: 0,
    explanation:
      'Xác định rõ thông tin cần tìm giúp việc tra cứu có mục tiêu, nhanh và hiệu quả.',
    relatedSkillKey: 'l3-identify-need',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Quy trình 4 bước',
  },
  {
    id: 'l3-q2',
    prompt:
      'Để biết chắc chắn ngày mai trường có thay đổi lịch ngoại khóa do mưa bão hay không, nguồn nào đáng tin cậy nhất?',
    options: [
      'Một bình luận ẩn danh trên mạng xã hội',
      'Thông báo chính thức của nhà trường kết hợp bản tin Đài Khí tượng',
      'Một quảng cáo ứng dụng tặng thẻ cào',
      'Lời đồn chưa kiểm chứng của người không rõ tên',
    ],
    correctIndex: 1,
    explanation:
      'Thông báo chính thức từ nhà trường và cơ quan khí tượng luôn là nguồn tin đáng tin cậy nhất.',
    relatedSkillKey: 'l3-select-source',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Phân loại nguồn tin',
  },
  {
    id: 'l3-q3',
    prompt:
      'Khi so sánh hai trang web thấy giờ mở cửa của Bảo tàng khác nhau, em nên làm gì?',
    options: [
      'Chọn bừa một giờ bất kì',
      'Kiểm tra lại trên website chính thức có ngày cập nhật mới nhất của Bảo tàng',
      'Không đi tham quan nữa',
      'Chọn giờ ở trang có nhiều màu sắc đẹp hơn',
    ],
    correctIndex: 1,
    explanation:
      'Đối chiếu với nguồn gốc chính thức và kiểm tra ngày cập nhật giúp loại bỏ thông tin cũ hoặc sai lệch.',
    relatedSkillKey: 'l3-compare-filter',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
  {
    id: 'l3-q4',
    prompt:
      'Sau khi tra cứu bảng giá và biết ngân sách lớp chỉ có 300.000đ, em sử dụng thông tin đó thế nào?',
    options: [
      'Chọn tổ hợp đồ dùng đúng mục tiêu với tổng chi phí ≤ 300.000đ',
      'Chọn những món đắt nhất dù tổng lên tới 500.000đ',
      'Chỉ mua đồ chơi giải trí mà không mua sách',
      'Không cần cộng tổng tiền',
    ],
    correctIndex: 0,
    explanation:
      'Vận dụng thông tin giá cả đối chiếu với ngân sách giúp đưa ra giải pháp khả thi và tiết kiệm.',
    relatedSkillKey: 'l3-apply-solution',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l3-q5',
    prompt:
      'Trình tự nào sau đây thể hiện đúng 4 bước tìm kiếm thông tin trong giải quyết vấn đề?',
    options: [
      'Ra quyết định → Xác định vấn đề → Tìm bừa → Bỏ qua kiểm chứng',
      'Xác định thông tin cần tìm → Chọn nguồn/từ khóa → Đối chiếu chọn lọc → Ứng dụng giải quyết vấn đề',
      'Chỉ tìm từ khóa dài → Chép hết kết quả → Không đọc lại',
      'Tin vào tin đồn → Chia sẻ ngay → Kiểm tra sau',
    ],
    correctIndex: 1,
    explanation:
      'Quy trình 4 bước giúp em giải quyết vấn đề một cách khoa học, chính xác và an toàn.',
    relatedSkillKey: 'l3-order-plan',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Quy trình 4 bước',
  },
];
