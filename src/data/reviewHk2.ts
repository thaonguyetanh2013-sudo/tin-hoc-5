import {
  HintLevelsContent,
  TaskDifficulty,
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
import { ReviewBankQuestion } from '../components/ReviewQuizEngine';
import {
  ReviewSelfCheckSkillItem,
  ReviewSelfQuizQuestionItem,
} from '../components/ReviewSelfAssessmentView';

export const REVIEW_HK2_CRITERIA_VERSION = 'on-tap-hk2-v1';

export type ReviewHk2SkillKey =
  | 'hk2-sequence-loop'
  | 'hk2-branching'
  | 'hk2-variables'
  | 'hk2-expressions'
  | 'hk2-debug-trace'
  | 'hk2-scenario-product';

export interface ReviewHk2SkillDef {
  key: ReviewHk2SkillKey;
  label: string;
  description: string;
}

export const REVIEW_HK2_SKILLS: ReviewHk2SkillDef[] = [
  {
    key: 'hk2-sequence-loop',
    label: 'Sử dụng cấu trúc tuần tự và cấu trúc lặp',
    description:
      'Sắp xếp đúng thứ tự thực hiện lệnh và dùng khối Lặp lại để rút gọn thao tác lặp, vẽ hình cơ bản.',
  },
  {
    key: 'hk2-branching',
    label: 'Vận dụng cấu trúc rẽ nhánh có điều kiện',
    description:
      'Sử dụng khối Nếu... thì và Nếu... thì... Nếu không để nhân vật xử lý đúng cả trường hợp điều kiện Đúng và Sai.',
  },
  {
    key: 'hk2-variables',
    label: 'Khai báo, đặt giá trị và thay đổi giá trị biến',
    description:
      'Tạo biến có tên gợi nhớ, khởi tạo giá trị đầu, cập nhật và hiển thị giá trị biến trong chương trình.',
  },
  {
    key: 'hk2-expressions',
    label: 'Dùng biểu thức số học và biểu thức so sánh',
    description:
      'Kết hợp phép toán (+, -, *, /) và phép so sánh (>, >=, <, <=, =) để tính toán và kiểm tra điều kiện.',
  },
  {
    key: 'hk2-debug-trace',
    label: 'Đọc hiểu chương trình, dự đoán kết quả và sửa lỗi',
    description:
      'Theo dõi từng bước chạy của chương trình, nhận ra lỗi logic (sai thứ tự, thiếu lặp, sai dấu so sánh) và sửa đúng.',
  },
  {
    key: 'hk2-scenario-product',
    label: 'Tạo sản phẩm lập trình từ kịch bản và lưu tệp',
    description:
      'Chuyển kịch bản thực tế thành chương trình hoàn chỉnh, chạy thử kiểm tra và xuất lưu sản phẩm (.json / .svg).',
  },
];

// =====================================================================
// BƯỚC 1: SƠ ĐỒ TƯ DUY TƯƠNG TÁC HỌC KỲ II (BÀI 10 – BÀI 16)
// =====================================================================
export interface ReviewHk2BranchLessonRef {
  lessonId: string;
  lessonCode: string;
  title: string;
}

export interface ReviewHk2MindmapBranch {
  id: string;
  pillarCode: string;
  title: string;
  badgeColor: string;
  accentBg: string;
  summary: string;
  keyPoints: string[];
  blockExample: string[];
  rememberTip: string;
  lessons: ReviewHk2BranchLessonRef[];
}

export const REVIEW_HK2_MINDMAP_BRANCHES: ReviewHk2MindmapBranch[] = [
  {
    id: 'hk2-p1',
    pillarCode: 'Mạch 1 • Bài 10',
    title: 'Cấu trúc tuần tự',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    accentBg: 'bg-blue-50/70 border-blue-200',
    summary:
      'Các khối lệnh được ghép nối tiếp nhau và máy tính thực hiện từng lệnh lần lượt từ trên xuống dưới.',
    keyPoints: [
      'Thứ tự các khối lệnh quyết định trực tiếp kết quả chạy trên sân khấu.',
      'Đảo nhầm vị trí lệnh (ví dụ xoay trước hay đi trước) sẽ làm nhân vật đi sai hướng.',
      'Luôn ghép bước khởi đầu (chào, vị trí, đặt bút) trước các bước hành động chính.',
    ],
    blockExample: [
      '1. Nói "Xin chào các bạn!"',
      '2. Di chuyển 60 bước',
      '3. Xoay phải 90 độ',
      '4. Phát âm thanh "Chuông vui"',
    ],
    rememberTip: 'Đọc chương trình từ trên xuống dưới như đọc từng dòng hướng dẫn.',
    lessons: [
      {
        lessonId: 'bai-10',
        lessonCode: 'Bài 10',
        title: 'Cấu trúc tuần tự',
      },
    ],
  },
  {
    id: 'hk2-p2',
    pillarCode: 'Mạch 2 • Bài 11–12',
    title: 'Cấu trúc lặp & vẽ hình',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
    accentBg: 'bg-amber-50/70 border-amber-200',
    summary:
      'Khi một nhóm thao tác lặp đi lặp lại giống nhau, đặt nhóm lệnh đó vào bên trong khối Lặp lại N lần.',
    keyPoints: [
      'Cấu trúc lặp giúp chương trình ngắn gọn, dễ đọc và dễ chỉnh sửa số lần lặp.',
      'Vẽ đa giác đều N cạnh: Đặt bút → Lặp lại N lần [Di chuyển độ dài cạnh → Xoay góc 360° / N].',
      'Ví dụ: Hình vuông lặp 4 lần xoay 90°; Tam giác đều lặp 3 lần xoay 120°; Lục giác đều lặp 6 lần xoay 60°.',
    ],
    blockExample: [
      'Đặt bút vẽ',
      'Lặp lại 4 lần:',
      '   ↳ Di chuyển 80 bước',
      '   ↳ Xoay phải 90 độ',
    ],
    rememberTip: 'Đừng quên khối "Đặt bút vẽ" trước vòng lặp nếu muốn để lại nét vẽ trên sân khấu!',
    lessons: [
      {
        lessonId: 'bai-11',
        lessonCode: 'Bài 11',
        title: 'Cấu trúc lặp',
      },
      {
        lessonId: 'bai-12',
        lessonCode: 'Bài 12',
        title: 'Thực hành sử dụng lệnh lặp',
      },
    ],
  },
  {
    id: 'hk2-p3',
    pillarCode: 'Mạch 3 • Bài 13',
    title: 'Cấu trúc rẽ nhánh (Điều kiện)',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
    accentBg: 'bg-violet-50/70 border-violet-200',
    summary:
      'Giúp nhân vật biết tự lựa chọn hành động tùy theo điều kiện Đúng hay Sai.',
    keyPoints: [
      'Dạng thiếu (Nếu <điều kiện> thì ...): Chỉ làm hành động khi điều kiện Đúng.',
      'Dạng đủ (Nếu <điều kiện> thì ... Nếu không ...): Điều kiện Đúng làm nhánh 1, điều kiện Sai làm nhánh 2.',
      'Khi kiểm thử chương trình rẽ nhánh, luôn thử cả 2 tình huống Đúng và Sai.',
    ],
    blockExample: [
      'Nếu [Trời mưa] thì:',
      '   ↳ Nói "Nhớ mang áo mưa nhé!"',
      'Nếu không:',
      '   ↳ Nói "Trời nắng đẹp, cùng ra sân!"',
    ],
    rememberTip: 'Muốn xử lý hai tình huống đối lập nhau thì chọn khối "Nếu... thì... Nếu không".',
    lessons: [
      {
        lessonId: 'bai-13',
        lessonCode: 'Bài 13',
        title: 'Cấu trúc rẽ nhánh',
      },
    ],
  },
  {
    id: 'hk2-p4',
    pillarCode: 'Mạch 4 • Bài 14',
    title: 'Sử dụng biến trong chương trình',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    accentBg: 'bg-orange-50/70 border-orange-200',
    summary:
      'Biến giống như chiếc hộp có tên dùng để lưu trữ giá trị (điểm số, số bước, số ngôi sao...) có thể thay đổi khi chạy.',
    keyPoints: [
      'Đặt tên biến ngắn gọn, gợi nhớ nội dung lưu trữ (Điểm, Tổng điểm, Số góc...).',
      'Khối "Đặt [biến] thành ..." dùng để khởi tạo hoặc gán giá trị mới.',
      'Khối "Thay đổi [biến] một lượng ..." dùng để tăng (số dương) hoặc giảm (số âm) giá trị hiện tại.',
    ],
    blockExample: [
      'Đặt [Điểm] thành 0',
      'Thay đổi [Điểm] một lượng 10',
      'Nói giá trị biến [Điểm]',
    ],
    rememberTip: 'Luôn nhớ đặt giá trị ban đầu cho biến ở đầu chương trình để tránh cộng dồn từ lượt chạy cũ.',
    lessons: [
      {
        lessonId: 'bai-14',
        lessonCode: 'Bài 14',
        title: 'Sử dụng biến trong chương trình',
      },
    ],
  },
  {
    id: 'hk2-p5',
    pillarCode: 'Mạch 5 • Bài 15',
    title: 'Sử dụng biểu thức trong chương trình',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentBg: 'bg-emerald-50/70 border-emerald-200',
    summary:
      'Biểu thức kết hợp số, biến và phép toán (+, −, ×, ÷) hoặc phép so sánh (>, ≥, <, ≤, =) để máy tính tự tính và đánh giá.',
    keyPoints: [
      'Biểu thức số học trả về một con số (ví dụ: Tổng = Điểm1 + Điểm2; Chu vi = Cạnh * 4).',
      'Biểu thức so sánh trả về giá trị Đúng hoặc Sai (ví dụ: Tổng điểm >= 16) để lắp vào khối rẽ nhánh.',
      'Kết hợp Biến + Biểu thức + Rẽ nhánh giúp chương trình thông minh và tự động với nhiều dữ liệu khác nhau.',
    ],
    blockExample: [
      'Đặt [Tổng điểm] thành [Điểm1] + [Điểm2]',
      'Nếu [Tổng điểm >= 16] thì:',
      '   ↳ Nói "Xuất sắc! Em đạt huy hiệu Vàng!"',
      'Nếu không:',
      '   ↳ Nói "Cố gắng thêm một chút nhé!"',
    ],
    rememberTip: 'Kiểm tra kĩ dấu so sánh: "từ 16 trở lên" là >= 16, còn "lớn hơn 16" là > 16.',
    lessons: [
      {
        lessonId: 'bai-15',
        lessonCode: 'Bài 15',
        title: 'Sử dụng biểu thức trong chương trình',
      },
    ],
  },
  {
    id: 'hk2-p6',
    pillarCode: 'Mạch 6 • Bài 16',
    title: 'Từ kịch bản đến chương trình',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    accentBg: 'bg-rose-50/70 border-rose-200',
    summary:
      'Chuyển ý tưởng câu chuyện thực tế thành sản phẩm lập trình hoàn chỉnh, biết chạy thử, sửa lỗi và lưu sản phẩm.',
    keyPoints: [
      'Bước 1: Đọc kịch bản và xác định nhân vật, bối cảnh, các hành động chính.',
      'Bước 2: Chọn cấu trúc phù hợp (tuần tự, lặp, rẽ nhánh, biến, biểu thức) để lắp ghép chương trình.',
      'Bước 3: Chạy thử nhiều lần, quan sát sân khấu để phát hiện và sửa lỗi (debug).',
      'Bước 4: Đặt tên gợi nhớ và lưu tệp chương trình (.json) hoặc ảnh sân khấu (.svg).',
    ],
    blockExample: [
      'Ý tưởng kịch bản → Sắp xếp các bước',
      '→ Lắp ghép khối lệnh → Chạy thử & Sửa lỗi',
      '→ Hoàn thiện và Lưu sản phẩm',
    ],
    rememberTip: 'Gặp lỗi là chuyện bình thường khi lập trình — chạy từng bước sẽ giúp em tìm ra chỗ sai rất nhanh!',
    lessons: [
      {
        lessonId: 'bai-16',
        lessonCode: 'Bài 16',
        title: 'Từ kịch bản đến chương trình',
      },
    ],
  },
];

// =====================================================================
// BƯỚC 2: NGÂN HÀNG 30 CÂU HỎI ÔN TẬP HỌC KỲ II (5 HÌNH THỨC)
// =====================================================================
export const REVIEW_HK2_QUESTION_BANK: ReviewBankQuestion[] = [
  // --- Nhóm 1: Bài 10 – Cấu trúc tuần tự (5 câu) ---
  {
    id: 'hk2-q1',
    type: 'mcq',
    topicGroup: 'Bài 10: Cấu trúc tuần tự',
    relatedLessonId: 'bai-10',
    relatedLessonLabel: 'Bài 10',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Trong cấu trúc tuần tự, các khối lệnh được máy tính thực hiện theo quy tắc nào?',
    options: [
      'Lần lượt từng lệnh từ trên xuống dưới, mỗi lệnh thực hiện một lần',
      'Chạy ngẫu nhiên lệnh nào có màu đẹp trước',
      'Chỉ chạy lệnh cuối cùng và bỏ qua các lệnh đầu',
      'Chạy ngược từ dưới lên trên',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc tuần tự thực hiện lần lượt từng lệnh theo đúng thứ tự sắp xếp từ trên xuống dưới.',
  },
  {
    id: 'hk2-q2',
    type: 'mcq',
    topicGroup: 'Bài 10: Cấu trúc tuần tự',
    relatedLessonId: 'bai-10',
    relatedLessonLabel: 'Bài 10',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Quan sát đoạn chương trình bên dưới. Sau khi chạy xong, nhân vật đã đi tổng cộng bao nhiêu bước?',
    codeSnippet: [
      '1. Nói "Bắt đầu đi!"',
      '2. Di chuyển 40 bước',
      '3. Đợi 1 giây',
      '4. Di chuyển 60 bước',
    ],
    options: ['100 bước', '40 bước', '60 bước', '20 bước'],
    correctIndex: 0,
    explanation:
      'Nhân vật thực hiện tuần tự: đi 40 bước rồi đi thêm 60 bước nên tổng cộng là 40 + 60 = 100 bước.',
  },
  {
    id: 'hk2-q3',
    type: 'ordering',
    topicGroup: 'Bài 10: Cấu trúc tuần tự',
    relatedLessonId: 'bai-10',
    relatedLessonLabel: 'Bài 10',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Sắp xếp các khối lệnh theo đúng thứ tự kịch bản: Robot chào khán giả, bước tới bảng tin rồi phát tiếng chuông.',
    orderItems: [
      { id: 'seq1', text: 'Nói "Chào mừng đến lớp 5A!"' },
      { id: 'seq2', text: 'Di chuyển 80 bước' },
      { id: 'seq3', text: 'Phát âm thanh "Chuông vui"' },
    ],
    correctOrderIds: ['seq1', 'seq2', 'seq3'],
    explanation:
      'Để đúng kịch bản tuần tự, cần Nói lời chào trước, sau đó Di chuyển tới bảng tin rồi mới Phát âm thanh.',
  },
  {
    id: 'hk2-q4',
    type: 'true-false',
    topicGroup: 'Bài 10: Cấu trúc tuần tự',
    relatedLessonId: 'bai-10',
    relatedLessonLabel: 'Bài 10',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Đúng hay Sai: "Trong chương trình vẽ nét thẳng, nếu đặt lệnh Di chuyển 80 bước TRƯỚC lệnh Đặt bút vẽ thì sân khấu vẫn hiện nét vẽ của đoạn 80 bước đó."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. Phải có lệnh Đặt bút vẽ trước khi Di chuyển thì nhân vật mới để lại nét vẽ trên sân khấu.',
  },
  {
    id: 'hk2-q5',
    type: 'scenario',
    topicGroup: 'Bài 10: Cấu trúc tuần tự',
    relatedLessonId: 'bai-10',
    relatedLessonLabel: 'Bài 10',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Mèo đang ở góc trái hướng sang phải và cần đi thẳng sang phải 60 bước rồi mới rẽ xuống (xoay phải 90 độ) đi 40 bước. Nhưng Mèo lại xoay phải 90 độ ngay từ dòng 1 rồi mới đi 60 bước. Nguyên nhân lỗi là gì?',
    options: [
      'Đặt sai thứ tự khối lệnh: lệnh Xoay phải 90 độ bị đặt trước lệnh Di chuyển 60 bước',
      'Mèo bị hỏng màu sắc',
      'Thiếu biến Điểm',
      'Vì chưa xóa sân khấu',
    ],
    correctIndex: 0,
    explanation:
      'Đặt sai vị trí lệnh Xoay phải 90 độ làm Mèo đổi hướng sớm trước khi đi đoạn 60 bước sang phải.',
  },

  // --- Nhóm 2: Bài 11–12 – Cấu trúc lặp & vẽ hình (5 câu) ---
  {
    id: 'hk2-q6',
    type: 'mcq',
    topicGroup: 'Bài 11–12: Cấu trúc lặp',
    relatedLessonId: 'bai-11',
    relatedLessonLabel: 'Bài 11',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Đoạn lệnh sau làm nhân vật nhảy lên tổng cộng bao nhiêu lần?',
    codeSnippet: [
      'Lặp lại 3 lần:',
      '   ↳ Nhảy lên',
      '   ↳ Nhảy lên',
    ],
    options: ['6 lần', '3 lần', '2 lần', '5 lần'],
    correctIndex: 0,
    explanation:
      'Mỗi vòng lặp nhân vật nhảy 2 lần; lặp 3 lần nên tổng cộng nhân vật nhảy 3 × 2 = 6 lần.',
  },
  {
    id: 'hk2-q7',
    type: 'mcq',
    topicGroup: 'Bài 11–12: Cấu trúc lặp',
    relatedLessonId: 'bai-12',
    relatedLessonLabel: 'Bài 12',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Để vẽ một hình TAM GIÁC ĐỀU bằng vòng lặp, em cần chọn số lần lặp và góc xoay bằng bao nhiêu?',
    options: [
      'Lặp lại 3 lần, mỗi lần xoay 120 độ (360° ÷ 3)',
      'Lặp lại 3 lần, mỗi lần xoay 60 độ',
      'Lặp lại 4 lần, mỗi lần xoay 90 độ',
      'Lặp lại 6 lần, mỗi lần xoay 60 độ',
    ],
    correctIndex: 0,
    explanation:
      'Tam giác đều có 3 cạnh bằng nhau và tổng góc xoay ngoài là 360°, nên mỗi lần xoay 360° ÷ 3 = 120°.',
  },
  {
    id: 'hk2-q8',
    type: 'matching',
    topicGroup: 'Bài 11–12: Cấu trúc lặp',
    relatedLessonId: 'bai-12',
    relatedLessonLabel: 'Bài 12',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Ghép mỗi đa giác đều với thông số vòng lặp (số lần lặp và góc xoay ngoài) tương ứng:',
    pairs: [
      { id: 'poly1', left: 'Hình tam giác đều', right: 'Lặp 3 lần, xoay 120 độ' },
      { id: 'poly2', left: 'Hình vuông', right: 'Lặp 4 lần, xoay 90 độ' },
      { id: 'poly3', left: 'Hình lục giác đều', right: 'Lặp 6 lần, xoay 60 độ' },
    ],
    explanation:
      'Quy tắc vẽ đa giác đều N cạnh: Lặp N lần và xoay 360° ÷ N độ sau mỗi cạnh.',
  },
  {
    id: 'hk2-q9',
    type: 'scenario',
    topicGroup: 'Bài 11–12: Cấu trúc lặp',
    relatedLessonId: 'bai-12',
    relatedLessonLabel: 'Bài 12',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Bạn Nam muốn vẽ hình vuông nhưng chạy đoạn lệnh bên dưới thì trên sân khấu chỉ vẽ một đoạn thẳng dài chứ không thành hình vuông. Lỗi ở đâu?',
    codeSnippet: [
      'Đặt bút vẽ',
      'Lặp lại 4 lần:',
      '   ↳ Di chuyển 60 bước',
      'Xoay phải 90 độ',
    ],
    options: [
      'Khối "Xoay phải 90 độ" bị đặt ở NGOÀI khối Lặp lại 4 lần',
      'Thiếu khối Nói "Xin chào"',
      'Số lần lặp 4 lần là sai',
      'Độ dài 60 bước quá ngắn',
    ],
    correctIndex: 0,
    explanation:
      'Vì Xoay phải 90 độ nằm ngoài vòng lặp nên nhân vật đi thẳng 4 lần liên tiếp rồi mới xoay ở cuối. Cần đưa Xoay phải 90 độ vào trong vòng lặp.',
  },
  {
    id: 'hk2-q10',
    type: 'true-false',
    topicGroup: 'Bài 11–12: Cấu trúc lặp',
    relatedLessonId: 'bai-11',
    relatedLessonLabel: 'Bài 11',
    relatedSkillKey: 'hk2-sequence-loop',
    prompt: 'Đúng hay Sai: "Dùng khối Lặp lại giúp rút ngắn chương trình khi có nhóm lệnh giống nhau lặp đi lặp lại nhiều lần."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'Đúng. Thay vì ghép trùng lặp nhiều lần cùng một nhóm lệnh, dùng khối Lặp lại giúp chương trình gọn gàng và dễ sửa.',
  },

  // --- Nhóm 3: Bài 13 – Cấu trúc rẽ nhánh (5 câu) ---
  {
    id: 'hk2-q11',
    type: 'mcq',
    topicGroup: 'Bài 13: Cấu trúc rẽ nhánh',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
    relatedSkillKey: 'hk2-branching',
    prompt: 'Cho đoạn chương trình bên dưới. Khi cảm biến "Đèn đỏ đang bật" có giá trị SAI (đèn xanh), Robot sẽ nói câu nào?',
    codeSnippet: [
      'Nếu [Đèn đỏ đang bật] thì:',
      '   ↳ Nói "Dừng lại chờ đèn xanh!"',
      'Nếu không:',
      '   ↳ Nói "Quan sát rồi đi tiếp!"',
    ],
    options: [
      '"Quan sát rồi đi tiếp!"',
      '"Dừng lại chờ đèn xanh!"',
      'Nói cả hai câu liên tiếp',
      'Không nói câu nào cả',
    ],
    correctIndex: 0,
    explanation:
      'Điều kiện [Đèn đỏ đang bật] là SAI nên chương trình bỏ qua nhánh Thì và thực hiện nhánh Nếu không.',
  },
  {
    id: 'hk2-q12',
    type: 'mcq',
    topicGroup: 'Bài 13: Cấu trúc rẽ nhánh',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
    relatedSkillKey: 'hk2-branching',
    prompt: 'Sự khác nhau giữa khối "Nếu... thì" (dạng thiếu) và khối "Nếu... thì... Nếu không" (dạng đủ) là gì?',
    options: [
      'Dạng đủ có thêm nhánh hành động riêng khi điều kiện SAI, còn dạng thiếu thì không',
      'Dạng thiếu luôn lặp lại 10 lần',
      'Dạng đủ không cần điều kiện kiểm tra',
      'Hai khối hoàn toàn giống hệt nhau',
    ],
    correctIndex: 0,
    explanation:
      'Khối Nếu... thì chỉ xử lý khi điều kiện Đúng; khối Nếu... thì... Nếu không xử lý rõ cả hai trường hợp Đúng và Sai.',
  },
  {
    id: 'hk2-q13',
    type: 'scenario',
    topicGroup: 'Bài 13: Cấu trúc rẽ nhánh',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
    relatedSkillKey: 'hk2-branching',
    prompt: 'Nếu trời mưa thì Robot mang ô, còn nếu trời không mưa thì Robot đội mũ đi dạo. Em nên chọn cấu trúc nào để lập trình?',
    options: [
      'Cấu trúc rẽ nhánh dạng đủ: Nếu [Trời mưa] thì ... Nếu không ...',
      'Cấu trúc tuần tự gồm 2 lệnh ghép thẳng nhau',
      'Cấu trúc lặp 4 lần',
      'Chỉ cần khối Đặt bút vẽ',
    ],
    correctIndex: 0,
    explanation:
      'Vì có 2 hành động khác nhau ứng với điều kiện Đúng (mưa) và Sai (không mưa) nên cần cấu trúc rẽ nhánh dạng đủ.',
  },
  {
    id: 'hk2-q14',
    type: 'true-false',
    topicGroup: 'Bài 13: Cấu trúc rẽ nhánh',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
    relatedSkillKey: 'hk2-branching',
    prompt: 'Đúng hay Sai: "Khi chạy khối Nếu... thì... Nếu không, máy tính sẽ thực hiện ĐỒNG THỜI cả hai nhánh Thì và Nếu không trong cùng một lần kiểm tra."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. Trong mỗi lần kiểm tra điều kiện, chỉ có DUY NHẤT một nhánh được chạy (hoặc nhánh Thì khi Đúng, hoặc nhánh Nếu không khi Sai).',
  },
  {
    id: 'hk2-q15',
    type: 'matching',
    topicGroup: 'Bài 13: Cấu trúc rẽ nhánh',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
    relatedSkillKey: 'hk2-branching',
    prompt: 'Ghép mỗi tình huống với kết quả chạy tương ứng của cấu trúc rẽ nhánh:',
    pairs: [
      { id: 'br1', left: 'Điều kiện ĐÚNG trong "Nếu... thì"', right: 'Thực hiện các lệnh bên trong nhánh Thì' },
      { id: 'br2', left: 'Điều kiện SAI trong "Nếu... thì"', right: 'Bỏ qua nhánh Thì, chạy tiếp lệnh phía dưới' },
      { id: 'br3', left: 'Điều kiện SAI trong "Nếu... thì... Nếu không"', right: 'Thực hiện các lệnh bên trong nhánh Nếu không' },
    ],
    explanation:
      'Hiểu rõ luồng rẽ nhánh giúp em dự đoán chính xác hành vi của nhân vật trong mọi tình huống.',
  },

  // --- Nhóm 4: Bài 14 – Biến trong chương trình (5 câu) ---
  {
    id: 'hk2-q16',
    type: 'mcq',
    topicGroup: 'Bài 14: Biến trong chương trình',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
    relatedSkillKey: 'hk2-variables',
    prompt: 'Quan sát đoạn lệnh bên dưới. Sau khi chạy xong, biến [Điểm] có giá trị bằng bao nhiêu?',
    codeSnippet: [
      '1. Đặt [Điểm] thành 5',
      '2. Thay đổi [Điểm] một lượng 3',
      '3. Thay đổi [Điểm] một lượng -2',
    ],
    options: ['6', '10', '3', '5'],
    correctIndex: 0,
    explanation:
      'Ban đầu Điểm = 5; tăng 3 thành 8; giảm 2 (cộng -2) nên kết quả cuối cùng Điểm = 6.',
  },
  {
    id: 'hk2-q17',
    type: 'mcq',
    topicGroup: 'Bài 14: Biến trong chương trình',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
    relatedSkillKey: 'hk2-variables',
    prompt: 'Sau khi chạy đoạn lệnh lặp có dùng biến dưới đây, biến [Sao] bằng bao nhiêu?',
    codeSnippet: [
      'Đặt [Sao] thành 0',
      'Lặp lại 4 lần:',
      '   ↳ Thay đổi [Sao] một lượng 2',
    ],
    options: ['8', '4', '2', '6'],
    correctIndex: 0,
    explanation:
      'Khởi đầu Sao = 0, mỗi vòng tăng 2 và lặp 4 lần: 0 + 2 + 2 + 2 + 2 = 8.',
  },
  {
    id: 'hk2-q18',
    type: 'true-false',
    topicGroup: 'Bài 14: Biến trong chương trình',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
    relatedSkillKey: 'hk2-variables',
    prompt: 'Đúng hay Sai: "Khối lệnh Đặt [Điểm] thành 10 và khối lệnh Thay đổi [Điểm] một lượng 10 luôn cho cùng một kết quả dù trước đó biến Điểm đang bằng 5."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. Khi Điểm đang bằng 5: "Đặt Điểm thành 10" gán giá trị mới là 10, còn "Thay đổi Điểm một lượng 10" cộng thêm 10 thành 15.',
  },
  {
    id: 'hk2-q19',
    type: 'scenario',
    topicGroup: 'Bài 14: Biến trong chương trình',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Trong trò chơi đếm sao của Minh, ở lượt chơi thứ 2 số điểm không bắt đầu từ 0 mà cứ cộng tiếp từ 20 điểm của lượt chơi trước. Minh đã quên khối lệnh nào ở đầu chương trình?',
    options: [
      'Đặt [Điểm] thành 0 ở đầu chương trình',
      'Xoay phải 90 độ ở cuối chương trình',
      'Xóa hết các nhân vật trên sân khấu',
      'Đổi màu bút vẽ sang màu đỏ',
    ],
    correctIndex: 0,
    explanation:
      'Cần khởi tạo "Đặt [Điểm] thành 0" ở đầu chương trình để mỗi lượt chơi mới đều bắt đầu đếm lại từ 0.',
  },
  {
    id: 'hk2-q20',
    type: 'matching',
    topicGroup: 'Bài 14: Biến trong chương trình',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
    relatedSkillKey: 'hk2-variables',
    prompt: 'Ghép mỗi khối lệnh biến với tác dụng tương ứng:',
    pairs: [
      { id: 'v1', left: 'Đặt [Điểm] thành 0', right: 'Gán giá trị ban đầu của biến bằng 0' },
      { id: 'v2', left: 'Thay đổi [Điểm] một lượng 5', right: 'Cộng thêm 5 vào giá trị hiện tại của biến' },
      { id: 'v3', left: 'Nói giá trị biến [Điểm]', right: 'Hiển thị giá trị đang lưu trong biến lên sân khấu' },
    ],
    explanation:
      'Ba thao tác nền tảng với biến là: Đặt (gán) giá trị, Thay đổi (tăng/giảm) giá trị và Hiển thị giá trị biến.',
  },

  // --- Nhóm 5: Bài 15 – Biểu thức số học & so sánh (5 câu) ---
  {
    id: 'hk2-q21',
    type: 'mcq',
    topicGroup: 'Bài 15: Biểu thức',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
    relatedSkillKey: 'hk2-expressions',
    prompt: 'Cho biến [Cạnh] = 12. Sau khi chạy lệnh "Đặt [Chu vi] thành [Cạnh] * 4", biến [Chu vi] có giá trị bao nhiêu?',
    codeSnippet: [
      'Đặt [Cạnh] thành 12',
      'Đặt [Chu vi] thành [Cạnh] * 4',
    ],
    options: ['48', '16', '3', '24'],
    correctIndex: 0,
    explanation:
      'Biểu thức [Cạnh] * 4 thay Cạnh = 12 vào ta được 12 × 4 = 48.',
  },
  {
    id: 'hk2-q22',
    type: 'mcq',
    topicGroup: 'Bài 15: Biểu thức',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
    relatedSkillKey: 'hk2-expressions',
    prompt: 'Với [Điểm1] = 8 và [Điểm2] = 7, đoạn lệnh bên dưới sẽ làm nhân vật nói gì?',
    codeSnippet: [
      'Đặt [Tổng] thành [Điểm1] + [Điểm2]',
      'Nếu [Tổng >= 16] thì:',
      '   ↳ Nói "Đạt Xuất sắc!"',
      'Nếu không:',
      '   ↳ Nói "Cố gắng thêm nhé!"',
    ],
    options: [
      '"Cố gắng thêm nhé!"',
      '"Đạt Xuất sắc!"',
      '"15"',
      'Không nói gì cả',
    ],
    correctIndex: 0,
    explanation:
      'Tổng = 8 + 7 = 15. Vì 15 >= 16 là SAI nên chương trình chạy nhánh Nếu không và nói "Cố gắng thêm nhé!".',
  },
  {
    id: 'hk2-q23',
    type: 'matching',
    topicGroup: 'Bài 15: Biểu thức',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
    relatedSkillKey: 'hk2-expressions',
    prompt: 'Ghép mỗi biểu thức với giá trị kết quả tương ứng (khi [a] = 10, [b] = 5):',
    pairs: [
      { id: 'e1', left: '[a] + [b]', right: '15' },
      { id: 'e2', left: '[a] / [b]', right: '2' },
      { id: 'e3', left: '[a] > [b]', right: 'Đúng (True)' },
    ],
    explanation:
      'Biểu thức số học cho ra kết quả là số (15 và 2), còn biểu thức so sánh cho ra kết quả Đúng hoặc Sai.',
  },
  {
    id: 'hk2-q24',
    type: 'true-false',
    topicGroup: 'Bài 15: Biểu thức',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
    relatedSkillKey: 'hk2-expressions',
    prompt: 'Đúng hay Sai: "Khi biến [Điểm] = 10, biểu thức so sánh [Điểm > 10] có giá trị là ĐÚNG."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. 10 không lớn hơn 10 nên [10 > 10] là SAI. Nếu muốn bao gồm cả số 10, phải dùng dấu >= (lớn hơn hoặc bằng).',
  },
  {
    id: 'hk2-q25',
    type: 'scenario',
    topicGroup: 'Bài 15: Biểu thức',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Quy định thi đua: học sinh đạt TỪ 8 điểm TRỞ LÊN sẽ được tặng sao. Nhưng khi bạn An được đúng 8 điểm, chương trình lại báo chưa đạt. Kiểm tra thấy điều kiện đang viết là [Điểm > 8]. Cần sửa thế nào?',
    options: [
      'Đổi điều kiện thành [Điểm >= 8]',
      'Đổi điều kiện thành [Điểm < 8]',
      'Đổi điều kiện thành [Điểm = 0]',
      'Xóa bỏ khối rẽ nhánh',
    ],
    correctIndex: 0,
    explanation:
      '"Từ 8 trở lên" bao gồm cả điểm 8, vì vậy phải dùng phép so sánh lớn hơn hoặc bằng (>= 8).',
  },

  // --- Nhóm 6: Bài 16 – Từ kịch bản đến chương trình & Sửa lỗi (5 câu) ---
  {
    id: 'hk2-q26',
    type: 'ordering',
    topicGroup: 'Bài 16: Kịch bản & Sửa lỗi',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
    relatedSkillKey: 'hk2-scenario-product',
    prompt: 'Sắp xếp đúng thứ tự 4 bước để tạo một sản phẩm lập trình hoàn chỉnh từ kịch bản:',
    orderItems: [
      { id: 'p1', text: 'Đọc kịch bản, xác định nhân vật, bối cảnh và các hành động cần làm' },
      { id: 'p2', text: 'Chọn cấu trúc lệnh phù hợp (tuần tự, lặp, rẽ nhánh, biến) và lắp ghép' },
      { id: 'p3', text: 'Chạy thử chương trình, phát hiện lỗi và chỉnh sửa' },
      { id: 'p4', text: 'Kiểm tra lại kết quả và lưu sản phẩm với tên gợi nhớ' },
    ],
    correctOrderIds: ['p1', 'p2', 'p3', 'p4'],
    explanation:
      'Quy trình chuẩn khi lập trình theo kịch bản: Phân tích kịch bản → Lắp ghép lệnh → Chạy thử & sửa lỗi → Lưu sản phẩm.',
  },
  {
    id: 'hk2-q27',
    type: 'scenario',
    topicGroup: 'Bài 16: Kịch bản & Sửa lỗi',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Khi chạy thử chương trình mô phỏng "Ngày hội Tin học", em thấy nhân vật đi quá nhanh ra sát mép sân khấu và không kịp đọc chữ chào. Cách sửa hợp lý nhất là gì?',
    options: [
      'Giảm số bước di chuyển cho vừa sân khấu và thêm khối Đợi 1 giây sau lời chào',
      'Tắt máy tính và không chạy nữa',
      'Xóa luôn nhân vật khỏi sân khấu',
      'Tăng số bước di chuyển lên gấp 5 lần',
    ],
    correctIndex: 0,
    explanation:
      'Điều chỉnh khoảng cách bước đi hợp lý và thêm lệnh Đợi giúp nhân vật chuyển động mượt, trong khung hình và dễ quan sát.',
  },
  {
    id: 'hk2-q28',
    type: 'mcq',
    topicGroup: 'Bài 16: Kịch bản & Sửa lỗi',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
    relatedSkillKey: 'hk2-scenario-product',
    prompt: 'Vì sao sau khi lắp ghép xong chương trình, chúng ta cần bấm chạy thử với nhiều tình huống khác nhau trước khi lưu nộp bài?',
    options: [
      'Để kiểm tra chương trình chạy đúng với mọi điều kiện (Đúng và Sai) và kịp thời sửa lỗi',
      'Để làm đầy bộ nhớ máy tính',
      'Chỉ để nghe âm thanh cho vui chứ không giúp phát hiện lỗi',
      'Để xóa hết các biến đã tạo',
    ],
    correctIndex: 0,
    explanation:
      'Chạy thử và kiểm thử nhiều trường hợp là bước bắt buộc giúp phát hiện lỗi logic ẩn trước khi hoàn thiện sản phẩm.',
  },
  {
    id: 'hk2-q29',
    type: 'true-false',
    topicGroup: 'Bài 16: Kịch bản & Sửa lỗi',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
    relatedSkillKey: 'hk2-scenario-product',
    prompt: 'Đúng hay Sai: "Một chương trình Scratch hoàn chỉnh có thể kết hợp đồng thời cả cấu trúc tuần tự, vòng lặp, rẽ nhánh và biến số."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'Đúng. Trong thực tế, các sản phẩm lập trình thường kết hợp linh hoạt nhiều cấu trúc điều khiển và biến để giải quyết bài toán.',
  },
  {
    id: 'hk2-q30',
    type: 'ordering',
    topicGroup: 'Bài 16: Kịch bản & Sửa lỗi',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
    relatedSkillKey: 'hk2-debug-trace',
    prompt: 'Sắp xếp thứ tự các bước sửa lỗi (debug) hiệu quả khi chương trình chạy chưa đúng ý muốn:',
    orderItems: [
      { id: 'dbg1', text: 'Quan sát sân khấu xem kết quả thực tế khác kịch bản ở điểm nào' },
      { id: 'dbg2', text: 'Đọc lại từng khối lệnh (hoặc chạy từng bước) để tìm vị trí gây sai' },
      { id: 'dbg3', text: 'Chỉnh sửa khối lệnh sai rồi chạy thử lại để xác nhận đã hết lỗi' },
    ],
    correctOrderIds: ['dbg1', 'dbg2', 'dbg3'],
    explanation:
      'Quy trình sửa lỗi gồm 3 bước: Xác định biểu hiện sai → Tìm nguyên nhân từng bước → Sửa và chạy thử lại.',
  },
];

// =====================================================================
// BƯỚC 3: THỰC HÀNH TỔNG HỢP HỌC KỲ II (3 NHIỆM VỤ SCRATCH)
// =====================================================================

export const HK2_TASK1_STAGE: ScratchStageConfig = {
  backdrop: 'grid',
  character: 'robot',
  startX: 160,
  startY: 130,
  startAngle: 0,
  guidePolygon: {
    label: 'Khung hình vuông gợi ý (4 cạnh 80 bước)',
    points: [
      { x: 160, y: 130 },
      { x: 240, y: 130 },
      { x: 240, y: 210 },
      { x: 160, y: 210 },
    ],
  },
};

export const HK2_TASK1_ALLOWED_BLOCKS: ScratchBlockType[] = [
  'say',
  'pen_down',
  'pen_up',
  'set_pen_color',
  'repeat',
  'move_steps',
  'turn_right',
  'turn_left',
  'wait',
  'play_sound',
];

export const HK2_TASK2_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'robot',
  startX: 190,
  startY: 185,
  startAngle: 0,
  initialVariables: {
    'Điểm1': 9,
    'Điểm2': 8,
    'Tổng điểm': 0,
  },
};

export const HK2_TASK2_ALLOWED_BLOCKS: ScratchBlockType[] = [
  'set_var',
  'set_var_expr',
  'change_var',
  'say',
  'say_var',
  'say_expr',
  'if_then_else',
  'if_then',
  'play_sound',
  'jump',
  'wait',
];

export const HK2_TASK3_STAGE: ScratchStageConfig = {
  backdrop: 'school',
  character: 'cat',
  startX: 70,
  startY: 195,
  startAngle: 0,
  landmarks: [
    { id: 'board', label: 'Bảng tin', x: 185, y: 195, icon: 'board' },
    { id: 'flag', label: 'Cột cờ', x: 300, y: 195, icon: 'flag' },
  ],
  sensorControls: [
    {
      key: 'touching_flag',
      label: 'Chạm Cột cờ',
      trueLabel: 'Đã tới Cột cờ',
      falseLabel: 'Chưa tới',
      defaultValue: true,
    },
  ],
  initialVariables: {
    'Điểm': 0,
  },
};

export const HK2_TASK3_ALLOWED_BLOCKS: ScratchBlockType[] = [
  'say',
  'say_var',
  'say_expr',
  'move_steps',
  'turn_right',
  'turn_left',
  'jump',
  'change_costume',
  'play_sound',
  'wait',
  'repeat',
  'if_then',
  'if_then_else',
  'set_var',
  'change_var',
  'set_var_expr',
  'pen_down',
  'set_pen_color',
];

export function createInitialHk2Task1Blocks(): ScratchBlock[] {
  return [
    createScratchBlock('say', { text: 'Xin chào! Bít Bốp vẽ hình vuông nhé!' }),
    createScratchBlock('pen_down'),
  ];
}

export function createInitialHk2Task2Blocks(): ScratchBlock[] {
  return [
    createScratchBlock('say', { text: 'Bắt đầu tính tổng điểm Học kỳ II!' }),
  ];
}

export function createInitialHk2Task3Blocks(): ScratchBlock[] {
  return [
    createScratchBlock('say', { text: 'Chào mừng Ngày hội Tin học trường em!' }),
  ];
}

export interface ReviewHk2WorkspaceState {
  task1Blocks: ScratchBlock[];
  task1Ran: boolean;
  task2Blocks: ScratchBlock[];
  task2Vars: string[];
  task2Ran: boolean;
  task3Blocks: ScratchBlock[];
  task3Vars: string[];
  task3ProductTitle: string;
  task3Ran: boolean;
  task3Exported: boolean;
}

export function createInitialReviewHk2WorkspaceState(): ReviewHk2WorkspaceState {
  return {
    task1Blocks: createInitialHk2Task1Blocks(),
    task1Ran: false,
    task2Blocks: createInitialHk2Task2Blocks(),
    task2Vars: ['Điểm1', 'Điểm2', 'Tổng điểm'],
    task2Ran: false,
    task3Blocks: createInitialHk2Task3Blocks(),
    task3Vars: ['Điểm'],
    task3ProductTitle: 'NgayHoiTinHoc_OnTapHK2',
    task3Ran: false,
    task3Exported: false,
  };
}

/**
 * Hỗ trợ kiểm thử 2 trường hợp (điểm cao và điểm thấp) cho Nhiệm vụ 2:
 * Nếu học sinh có đặt lệnh `Đặt [Điểm1] thành ...` hoặc `Đặt [Điểm2] thành ...`
 * ở đầu chương trình, hàm vẫn thay thế đúng giá trị đầu vào kiểm thử để chấm
 * chính xác cả nhánh Đúng và nhánh Sai.
 */
function injectTestInputVars(
  blocks: ScratchBlock[],
  inputs: Record<string, number>
): ScratchBlock[] {
  return blocks.map((b) => {
    const next: ScratchBlock = {
      ...b,
      children: b.children ? injectTestInputVars(b.children, inputs) : undefined,
      elseChildren: b.elseChildren
        ? injectTestInputVars(b.elseChildren, inputs)
        : undefined,
    };
    if (
      next.type === 'set_var' &&
      next.varName &&
      Object.prototype.hasOwnProperty.call(inputs, next.varName)
    ) {
      next.varValue = inputs[next.varName];
    }
    return next;
  });
}

export interface ReviewHk2TaskDef {
  id: 'task-1' | 'task-2' | 'task-3';
  number: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  shortDesc: string;
  instructions: string[];
  successCriteria: string[];
  hints: HintLevelsContent;
  validate: (state: ReviewHk2WorkspaceState) => ValidationResult;
}

export const REVIEW_HK2_TASKS: ReviewHk2TaskDef[] = [
  {
    id: 'task-1',
    number: 1,
    title: 'Hoàn thiện chương trình dùng cấu trúc tuần tự và cấu trúc lặp',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 – Cơ bản',
    shortDesc:
      'Lập trình Robot Bít Bốp chào khán giả, đặt bút vẽ, dùng khối Lặp lại 4 lần để vẽ một hình vuông khép kín trên sân khấu lưới rồi phát âm thanh chúc mừng.',
    instructions: [
      'Bước 1: Giữ (hoặc thêm) khối Nói lời chào mở đầu và khối Đặt bút vẽ.',
      'Bước 2: Thêm khối "Lặp lại" với số lần = 4, bên trong ghép "Di chuyển 80 bước" (hoặc ≥ 40 bước) và "Xoay phải 90 độ".',
      'Bước 3: Thêm khối "Phát âm thanh" (hoặc lời chào kết thúc) sau vòng lặp rồi bấm Chạy thử.',
      'Bước 4: Quan sát hình vuông trên sân khấu rồi bấm "Kiểm tra kết quả".',
    ],
    successCriteria: [
      'Có lời chào mở đầu theo cấu trúc tuần tự',
      'Sử dụng khối Lặp lại 4 lần chứa lệnh di chuyển và xoay góc 90 độ',
      'Vẽ thành công hình vuông khép kín trên sân khấu',
      'Có bước kết thúc (phát âm thanh hoặc câu chúc mừng sau vòng lặp) và không chạm biên',
    ],
    hints: {
      level1:
        'Em cần kết hợp tuần tự (Nói lời chào → Đặt bút vẽ) với một vòng lặp 4 lần để vẽ 4 cạnh hình vuông, cuối cùng phát âm thanh hoàn thành.',
      level2:
        'Trong khối "Lặp lại 4 lần", em chọn dấu + bên trong vòng lặp để thêm 2 khối: "Di chuyển 80 bước" và "Xoay phải 90 độ". Nhớ đặt "Phát âm thanh" ở phía dưới vòng lặp.',
      level3:
        'Thứ tự gợi ý: (1) Nói lời chào → (2) Đặt bút vẽ → (3) Lặp lại 4 lần [Di chuyển 80 bước, Xoay phải 90 độ] → (4) Phát âm thanh "Chuông vui".',
    },
    validate: (state: ReviewHk2WorkspaceState): ValidationResult => {
      const sim = simulateScratchProgram(state.task1Blocks, HK2_TASK1_STAGE);

      const hasGreeting = sim.speechHistory.length >= 1;
      const hasValidRepeat = sim.repeatBlocks.some(
        (rb) =>
          rb.times === 4 &&
          rb.childTypes.includes('move_steps') &&
          (rb.childTypes.includes('turn_right') ||
            rb.childTypes.includes('turn_left'))
      );
      const drewSquare =
        sim.geometry.shapeDetected === 'square' && sim.geometry.isClosedLoop;
      const hasFinishAndSafe =
        !sim.hitBoundary &&
        (sim.soundsPlayed.length >= 1 || sim.speechHistory.length >= 2);

      const steps: ValidationStepResult[] = [
        {
          label: 'Có lời chào mở đầu theo cấu trúc tuần tự',
          done: hasGreeting,
          errorFeedback:
            'Chương trình chưa có lời chào mở đầu. Em hãy thêm khối "Nói..." ở đầu chương trình.',
          hintStep: 'Thêm khối Nói lời chào trước khi bắt đầu vẽ.',
          skillKey: 'hk2-sequence-loop',
          skillLabel: 'Sắp xếp khối lệnh theo cấu trúc tuần tự',
        },
        {
          label: 'Dùng khối Lặp lại 4 lần chứa lệnh Di chuyển và Xoay 90 độ',
          done: hasValidRepeat,
          errorFeedback:
            'Em cần dùng 1 khối "Lặp lại 4 lần" có cả khối Di chuyển và khối Xoay (90 độ) nằm bên trong.',
          hintStep:
            'Thêm khối Lặp lại 4 lần, rồi bấm chèn vào trong vòng lặp: Di chuyển 80 bước + Xoay phải 90 độ.',
          skillKey: 'hk2-sequence-loop',
          skillLabel: 'Dùng cấu trúc lặp để vẽ đa giác đều',
        },
        {
          label: 'Vẽ được hình vuông khép kín trên sân khấu',
          done: drewSquare,
          errorFeedback:
            'Trên sân khấu chưa tạo thành hình vuông khép kín. Kiểm tra lại đã có khối "Đặt bút vẽ" trước vòng lặp, độ dài 4 cạnh bằng nhau và góc xoay là 90 độ chưa nhé.',
          hintStep:
            'Đặt "Đặt bút vẽ" trước vòng lặp 4 lần (mỗi cạnh 80 bước, xoay phải 90 độ).',
          skillKey: 'hk2-sequence-loop',
          skillLabel: 'Vẽ hình vuông bằng lệnh lặp',
        },
        {
          label: 'Có bước kết thúc (phát âm thanh / lời kết) và không chạm biên',
          done: hasFinishAndSafe,
          errorFeedback: sim.hitBoundary
            ? 'Nhân vật đang đi vượt biên sân khấu. Em hãy giảm độ dài mỗi cạnh xuống khoảng 60–80 bước.'
            : 'Em hãy thêm khối "Phát âm thanh" (hoặc thêm 1 lời chúc mừng kết thúc) ở cuối chương trình.',
          hintStep:
            'Thêm khối Phát âm thanh "Chuông vui" ở cuối chương trình và giữ cạnh ≤ 80 bước.',
          skillKey: 'hk2-debug-trace',
          skillLabel: 'Kiểm soát biên sân khấu và hoàn thiện chương trình',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã kết hợp chuẩn xác cấu trúc tuần tự và cấu trúc lặp để vẽ hình vuông khép kín.'
          : 'Chương trình vẽ hình vuông còn thiếu một vài bước. Em xem gợi ý từng mục bên dưới nhé!',
      };
    },
  },
  {
    id: 'task-2',
    number: 2,
    title: 'Chương trình có biến, biểu thức và cấu trúc rẽ nhánh',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 – Vận dụng',
    shortDesc:
      'Dùng 3 biến có sẵn (Điểm1, Điểm2, Tổng điểm): tính Tổng điểm = Điểm1 + Điểm2, hiển thị giá trị Tổng điểm, rồi dùng khối Nếu... thì... Nếu không kiểm tra Tổng điểm >= 16 để khen hoặc động viên.',
    instructions: [
      'Bước 1: Ghép khối biểu thức "Đặt [Tổng điểm] thành [Điểm1] + [Điểm2]".',
      'Bước 2: Ghép khối "Nói giá trị biến [Tổng điểm]" (hoặc Nói biểu thức) để hiển thị tổng điểm.',
      'Bước 3: Ghép khối rẽ nhánh dạng đủ "Nếu [Tổng điểm >= 16] thì ... Nếu không ...".',
      'Bước 4: Trong nhánh Thì đặt lời khen (ví dụ "Xuất sắc!"), trong nhánh Nếu không đặt lời động viên khác (ví dụ "Cố gắng thêm nhé!") rồi bấm "Kiểm tra kết quả" (hệ thống tự chấm cả trường hợp điểm cao 9+8=17 và điểm thấp 6+7=13).',
    ],
    successCriteria: [
      'Tính đúng Tổng điểm = Điểm1 + Điểm2 bằng khối biểu thức số học',
      'Hiển thị giá trị Tổng điểm trên sân khấu',
      'Sử dụng khối rẽ nhánh dạng đủ (Nếu... thì... Nếu không) với biểu thức so sánh',
      'Chạy đúng cả 2 trường hợp kiểm thử: điểm cao (9 + 8 = 17 → nhánh Thì) và điểm thấp (6 + 7 = 13 → nhánh Nếu không)',
    ],
    hints: {
      level1:
        'Em cần 3 nhóm khối chính: (1) Tính Tổng điểm = Điểm1 + Điểm2; (2) Nói giá trị biến Tổng điểm; (3) Nếu [Tổng điểm >= 16] thì nói lời khen, Nếu không nói lời động viên.',
      level2:
        'Lưu ý: không nên gán cứng "Đặt Tổng điểm thành 17" mà phải dùng khối "Đặt [biến] thành biểu thức" với phép cộng Điểm1 + Điểm2 để chương trình chạy đúng với mọi bộ điểm.',
      level3:
        'Ghép theo thứ tự: (1) Đặt [Tổng điểm] thành [Điểm1] + [Điểm2] → (2) Nói giá trị biến [Tổng điểm] → (3) Nếu [Tổng điểm >= 16] thì [Nói "Xuất sắc!"] Nếu không [Nói "Cố gắng thêm nhé!"].',
    },
    validate: (state: ReviewHk2WorkspaceState): ValidationResult => {
      const highBlocks = injectTestInputVars(state.task2Blocks, {
        'Điểm1': 9,
        'Điểm2': 8,
      });
      const lowBlocks = injectTestInputVars(state.task2Blocks, {
        'Điểm1': 6,
        'Điểm2': 7,
      });

      const simHigh = simulateScratchProgram(highBlocks, HK2_TASK2_STAGE, {
        initialVariables: { 'Điểm1': 9, 'Điểm2': 8, 'Tổng điểm': 0 },
      });
      const simLow = simulateScratchProgram(lowBlocks, HK2_TASK2_STAGE, {
        initialVariables: { 'Điểm1': 6, 'Điểm2': 7, 'Tổng điểm': 0 },
      });

      const computedCorrectly =
        simHigh.hasExpressionBlock &&
        simHigh.finalVariables['Tổng điểm'] === 17 &&
        simLow.finalVariables['Tổng điểm'] === 13;

      const displayedTotal =
        simHigh.speechHistory.some((msg) => msg.includes('17')) &&
        simLow.speechHistory.some((msg) => msg.includes('13'));

      const hasCompareIfElse = simHigh.ifBlocks.some(
        (b) =>
          b.type === 'if_then_else' &&
          b.condition.kind === 'compare' &&
          b.thenCount > 0 &&
          b.elseCount > 0
      );

      const highBranch = simHigh.branchExecutions.find(
        (be) => be.blockType === 'if_then_else'
      );
      const lowBranch = simLow.branchExecutions.find(
        (be) => be.blockType === 'if_then_else'
      );
      const highLastSpeech =
        simHigh.speechHistory[simHigh.speechHistory.length - 1] || '';
      const lowLastSpeech =
        simLow.speechHistory[simLow.speechHistory.length - 1] || '';

      const dualCasesPass = Boolean(
        highBranch &&
          lowBranch &&
          highBranch.branchTaken === 'then' &&
          lowBranch.branchTaken === 'else' &&
          highLastSpeech !== lowLastSpeech
      );

      const steps: ValidationStepResult[] = [
        {
          label: 'Dùng biểu thức số học tính đúng Tổng điểm = Điểm1 + Điểm2',
          done: computedCorrectly,
          errorFeedback:
            'Chưa tính đúng Tổng điểm bằng biểu thức Điểm1 + Điểm2 (khi 9+8 phải ra 17 và khi 6+7 phải ra 13). Em nhớ dùng khối "Đặt [Tổng điểm] thành [Điểm1] + [Điểm2]".',
          hintStep:
            'Thêm khối "Đặt [biến] thành biểu thức": chọn Tổng điểm = Điểm1 + Điểm2.',
          skillKey: 'hk2-expressions',
          skillLabel: 'Tính toán bằng biểu thức số học với biến',
        },
        {
          label: 'Hiển thị giá trị Tổng điểm lên sân khấu',
          done: displayedTotal,
          errorFeedback:
            'Nhân vật chưa nói giá trị Tổng điểm vừa tính được (17 hoặc 13). Hãy thêm khối "Nói giá trị biến [Tổng điểm]".',
          hintStep: 'Thêm khối "Nói giá trị biến" và chọn biến [Tổng điểm].',
          skillKey: 'hk2-variables',
          skillLabel: 'Hiển thị giá trị biến trên sân khấu',
        },
        {
          label:
            'Sử dụng khối Nếu... thì... Nếu không với điều kiện so sánh và đủ lệnh ở 2 nhánh',
          done: hasCompareIfElse,
          errorFeedback:
            'Cần có khối "Nếu... thì... Nếu không" dùng điều kiện so sánh (ví dụ Tổng điểm >= 16) và đặt lệnh vào cả nhánh Thì lẫn nhánh Nếu không.',
          hintStep:
            'Thêm khối "Nếu... thì... Nếu không", chọn điều kiện So sánh "Tổng điểm >= 16", thêm khối Nói vào cả 2 nhánh.',
          skillKey: 'hk2-branching',
          skillLabel: 'Thiết lập cấu trúc rẽ nhánh dạng đủ với phép so sánh',
        },
        {
          label:
            'Kiểm thử đạt cả 2 trường hợp: điểm cao (17 → nhánh Thì) và điểm thấp (13 → nhánh Nếu không)',
          done: dualCasesPass,
          errorFeedback:
            'Chương trình chưa phân biệt đúng 2 trường hợp điểm cao (17) và điểm thấp (13). Hãy kiểm tra lại dấu so sánh (>= 16) và đảm bảo câu nói ở 2 nhánh khác nhau nhé.',
          hintStep:
            'Đặt điều kiện "Tổng điểm >= 16", nhánh Thì nói "Xuất sắc!", nhánh Nếu không nói "Cố gắng thêm nhé!".',
          skillKey: 'hk2-debug-trace',
          skillLabel: 'Kiểm thử chương trình trên nhiều trường hợp Đúng/Sai',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Chương trình của em đã tính đúng biểu thức, hiển thị biến và rẽ nhánh chuẩn cho cả hai trường hợp điểm cao và điểm thấp.'
          : 'Chương trình còn vài điểm cần chỉnh. Hãy xem chi tiết kiểm thử hai trường hợp bên dưới nhé!',
      };
    },
  },
  {
    id: 'task-3',
    number: 3,
    title: 'Tạo sản phẩm lập trình theo kịch bản "Ngày hội Tin học trường em"',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 – Nâng cao',
    shortDesc:
      'Hoàn thiện sản phẩm lập trình tổng hợp theo kịch bản: Mèo khởi tạo Điểm = 0, chào mừng Ngày hội Tin học, di chuyển qua Bảng tin tới Cột cờ bằng vòng lặp hoặc rẽ nhánh, cộng điểm thưởng, hiển thị điểm, chạy thử và lưu sản phẩm (.json hoặc .svg).',
    instructions: [
      'Bước 1: Bắt đầu bằng lời chào mừng và khối "Đặt [Điểm] thành 0" (hoặc cập nhật biến Điểm).',
      'Bước 2: Cho nhân vật di chuyển về phía Bảng tin / Cột cờ (tổng quãng đường ≥ 80 bước, không chạm biên).',
      'Bước 3: Kết hợp ít nhất 1 cấu trúc điều khiển (khối Lặp lại có lệnh bên trong HOẶC khối Nếu... thì / Nếu... thì... Nếu không có lệnh bên trong) và cập nhật + nói giá trị biến [Điểm].',
      'Bước 4: Bấm Chạy thử chương trình, sau đó bấm nút "Lưu chương trình (.json)" hoặc "Lưu ảnh sân khấu (.svg)" rồi bấm "Kiểm tra kết quả".',
    ],
    successCriteria: [
      'Có lời chào mở đầu và cho nhân vật di chuyển đúng trong sân khấu (≥ 80 bước, không chạm biên)',
      'Sử dụng ít nhất 1 cấu trúc điều khiển (Lặp lại hoặc Rẽ nhánh) có lệnh hợp lệ bên trong',
      'Sử dụng biến (khởi tạo/cập nhật biến Điểm và hiển thị giá trị biến)',
      'Đã chạy thử chương trình và thực hiện lưu sản phẩm (.json hoặc .svg)',
    ],
    hints: {
      level1:
        'Em hãy kết hợp những kiến thức đã học ở HK II: lời chào + khởi tạo biến Điểm + di chuyển bằng vòng lặp hoặc rẽ nhánh + cộng & nói biến Điểm + chạy thử + bấm Lưu tệp.',
      level2:
        'Ví dụ nhanh: Đặt [Điểm] thành 0 → Nói "Chào mừng Ngày hội Tin học!" → Lặp lại 3 lần [Di chuyển 40 bước, Thay đổi [Điểm] một lượng 5] → Nói giá trị biến [Điểm] → Phát âm thanh "Chuông vui". Sau đó bấm Chạy và Lưu (.json/.svg).',
      level3:
        'Kiểm tra đủ 4 yêu cầu: (1) Tổng bước di chuyển ≥ 80 và không vượt biên (tối đa khoảng 220 bước); (2) Có khối Lặp lại hoặc Nếu... thì chứa lệnh; (3) Có thao tác với biến Điểm và Nói giá trị biến; (4) Đã bấm nút Chạy và nút Lưu (.json hoặc .svg).',
    },
    validate: (state: ReviewHk2WorkspaceState): ValidationResult => {
      const sim = simulateScratchProgram(state.task3Blocks, HK2_TASK3_STAGE, {
        initialVariables: { 'Điểm': 0 },
        sensors: { touching_flag: true },
      });

      const moveAndGreetOk =
        sim.speechHistory.length >= 1 &&
        sim.totalDistanceMoved >= 80 &&
        !sim.hitBoundary;

      const hasControlStructure =
        sim.repeatBlocks.some((rb) => rb.times >= 2 && rb.childCount > 0) ||
        sim.ifBlocks.some((ib) => ib.thenCount > 0);

      const hasVarAndDisplay =
        sim.hasVariableBlock &&
        sim.actionSequence.some(
          (a) => a.type === 'change_var' || a.type === 'set_var_expr' || a.type === 'set_var'
        ) &&
        sim.actionSequence.some(
          (a) => a.type === 'say_var' || a.type === 'say_expr'
        );

      const testedAndSaved = state.task3Ran && state.task3Exported;

      const steps: ValidationStepResult[] = [
        {
          label:
            'Kịch bản mở đầu & di chuyển: Có lời chào, đi ≥ 80 bước và không chạm biên',
          done: moveAndGreetOk,
          errorFeedback: sim.hitBoundary
            ? 'Nhân vật đi vượt quá mép sân khấu. Em hãy giảm bớt số bước di chuyển để Mèo đứng gọn trong sân trường.'
            : 'Cần có lời chào mừng và cho nhân vật di chuyển ít nhất 80 bước trên sân khấu.',
          hintStep:
            'Thêm lời chào mừng và di chuyển tổng cộng khoảng 100–200 bước về phía Bảng tin / Cột cờ.',
          skillKey: 'hk2-scenario-product',
          skillLabel: 'Xây dựng diễn biến nhân vật theo kịch bản',
        },
        {
          label:
            'Kết hợp ít nhất 1 cấu trúc điều khiển (Lặp lại hoặc Rẽ nhánh) có lệnh bên trong',
          done: hasControlStructure,
          errorFeedback:
            'Sản phẩm cần sử dụng ít nhất 1 khối Lặp lại (≥ 2 lần, có lệnh bên trong) hoặc khối Nếu... thì / Nếu... thì... Nếu không (có lệnh bên trong).',
          hintStep:
            'Dùng khối Lặp lại 3 lần chứa Di chuyển 40 bước, hoặc dùng khối Nếu [Chạm Cột cờ] thì phát âm thanh.',
          skillKey: 'hk2-branching',
          skillLabel: 'Kết hợp cấu trúc lặp hoặc rẽ nhánh trong sản phẩm',
        },
        {
          label:
            'Sử dụng biến [Điểm] (khởi tạo/cập nhật) và hiển thị giá trị biến lên sân khấu',
          done: hasVarAndDisplay,
          errorFeedback:
            'Em cần thêm khối thao tác với biến (Đặt / Thay đổi [Điểm]) và khối "Nói giá trị biến [Điểm]" để khán giả thấy điểm thưởng.',
          hintStep:
            'Thêm "Đặt [Điểm] thành 0", "Thay đổi [Điểm] một lượng 10" và "Nói giá trị biến [Điểm]".',
          skillKey: 'hk2-variables',
          skillLabel: 'Tích hợp biến số vào sản phẩm lập trình',
        },
        {
          label:
            'Đã bấm Chạy thử chương trình và Lưu sản phẩm (.json hoặc .svg)',
          done: testedAndSaved,
          errorFeedback: !state.task3Ran
            ? 'Em hãy bấm nút "Chạy chương trình" trên sân khấu để chạy thử sản phẩm của mình trước nhé!'
            : 'Em hãy bấm nút "Lưu chương trình (.json)" hoặc "Lưu ảnh sân khấu (.svg)" để lưu lại minh chứng sản phẩm.',
          hintStep:
            'Bấm "Chạy" xem nhân vật diễn thử, sau đó bấm nút Lưu (.json hoặc .svg) ngay phía trên sân khấu.',
          skillKey: 'hk2-scenario-product',
          skillLabel: 'Chạy thử, kiểm tra và lưu trữ sản phẩm lập trình',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Chúc mừng em! Sản phẩm lập trình "Ngày hội Tin học trường em" đã hội tụ đầy đủ cấu trúc điều khiển, biến số và đã được chạy thử, lưu trữ cẩn thận.'
          : 'Sản phẩm của em rất có triển vọng! Hãy hoàn thiện nốt các tiêu chí chưa đạt ở bên dưới rồi kiểm tra lại nhé.',
      };
    },
  },
];

export function createInitialReviewHk2TaskProgressMap(): Record<
  string,
  TaskProgress
> {
  const map: Record<string, TaskProgress> = {};
  for (const t of REVIEW_HK2_TASKS) {
    map[t.id] = {
      taskId: t.id,
      attempts: 0,
      hintsUsed: 0,
      elapsedSeconds: 0,
      correctActions: 0,
      wrongActions: 0,
      completed: false,
      bestTimeSeconds: null,
      lastUpdatedAt: null,
      lastErrorSummary: null,
    };
  }
  return map;
}

// =====================================================================
// BƯỚC 4: TỰ ĐÁNH GIÁ HỌC KỲ II (6 KỸ NĂNG + 5 CÂU HỎI NHANH)
// =====================================================================
export const REVIEW_HK2_SELF_CHECK_SKILLS: ReviewSelfCheckSkillItem[] = [
  {
    id: 'hk2-sc-1',
    skillKey: 'hk2-sequence-loop',
    statement:
      'Em biết sắp xếp khối lệnh tuần tự đúng thứ tự và dùng khối Lặp lại để rút gọn chương trình, vẽ đa giác đều.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 1',
    relatedLessonId: 'bai-12',
    relatedLessonLabel: 'Bài 12',
  },
  {
    id: 'hk2-sc-2',
    skillKey: 'hk2-branching',
    statement:
      'Em phân biệt được "Nếu... thì" và "Nếu... thì... Nếu không" và chọn đúng nhánh cho trường hợp Đúng/Sai.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 2',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
  },
  {
    id: 'hk2-sc-3',
    skillKey: 'hk2-variables',
    statement:
      'Em tạo được biến, đặt giá trị ban đầu, thay đổi giá trị và hiển thị biến trong chương trình.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 2',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
  },
  {
    id: 'hk2-sc-4',
    skillKey: 'hk2-expressions',
    statement:
      'Em sử dụng được biểu thức số học (+, -, *, /) và biểu thức so sánh (>, >=, <, <=, =) trong bài lập trình.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 2',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
  },
  {
    id: 'hk2-sc-5',
    skillKey: 'hk2-debug-trace',
    statement:
      'Em đọc hiểu được đoạn chương trình ngắn, dự đoán kết quả chạy và tự phát hiện – sửa lỗi khi chạy sai.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện tập lại',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
  },
  {
    id: 'hk2-sc-6',
    skillKey: 'hk2-scenario-product',
    statement:
      'Em tự chuyển được kịch bản gần gũi thành chương trình hoàn chỉnh, chạy thử và lưu tệp sản phẩm.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 3',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
  },
];

export const REVIEW_HK2_FINAL_QUIZ: ReviewSelfQuizQuestionItem[] = [
  {
    id: 'hk2-fq-1',
    prompt:
      'Muốn vẽ hình lục giác đều (6 cạnh bằng nhau) bằng khối Lặp lại, em cần lặp mấy lần và xoay mỗi góc bao nhiêu độ?',
    options: [
      'Lặp lại 6 lần, mỗi lần xoay 60 độ (360° ÷ 6)',
      'Lặp lại 6 lần, mỗi lần xoay 90 độ',
      'Lặp lại 4 lần, mỗi lần xoay 60 độ',
    ],
    correctIndex: 0,
    explanation:
      'Lục giác đều có 6 cạnh nên lặp 6 lần và góc xoay ngoài mỗi đỉnh là 360° ÷ 6 = 60° (Bài 11–12).',
    relatedSkillKey: 'hk2-sequence-loop',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 1',
    relatedLessonId: 'bai-12',
    relatedLessonLabel: 'Bài 12',
  },
  {
    id: 'hk2-fq-2',
    prompt:
      'Khi muốn nhân vật làm Việc A nếu điều kiện Đúng và làm Việc B nếu điều kiện Sai, em dùng khối nào?',
    options: [
      'Khối "Nếu... thì... Nếu không..." (rẽ nhánh dạng đủ)',
      'Khối "Nếu... thì..." (rẽ nhánh dạng thiếu)',
      'Khối "Đợi 1 giây"',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc rẽ nhánh dạng đủ có đủ cả hai nhánh để xử lý hai trường hợp Đúng và Sai (Bài 13).',
    relatedSkillKey: 'hk2-branching',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 2',
    relatedLessonId: 'bai-13',
    relatedLessonLabel: 'Bài 13',
  },
  {
    id: 'hk2-fq-3',
    prompt:
      'Biến [Điểm] đang có giá trị bằng 12. Nếu chạy tiếp khối "Thay đổi [Điểm] một lượng -4", giá trị mới của biến [Điểm] là bao nhiêu?',
    options: ['8', '16', '-4'],
    correctIndex: 0,
    explanation:
      'Thay đổi một lượng -4 nghĩa là lấy giá trị hiện tại trừ đi 4: 12 + (-4) = 8 (Bài 14).',
    relatedSkillKey: 'hk2-variables',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 2',
    relatedLessonId: 'bai-14',
    relatedLessonLabel: 'Bài 14',
  },
  {
    id: 'hk2-fq-4',
    prompt:
      'Với [Tổng điểm] = 16, biểu thức nào dưới đây cho kết quả là ĐÚNG?',
    options: [
      '[Tổng điểm >= 16]',
      '[Tổng điểm > 16]',
      '[Tổng điểm < 16]',
    ],
    correctIndex: 0,
    explanation:
      '16 bằng 16 nên [16 >= 16] là Đúng, còn [16 > 16] và [16 < 16] đều là Sai (Bài 15).',
    relatedSkillKey: 'hk2-expressions',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 2',
    relatedLessonId: 'bai-15',
    relatedLessonLabel: 'Bài 15',
  },
  {
    id: 'hk2-fq-5',
    prompt:
      'Khi lập trình theo kịch bản và thấy nhân vật chạy chưa đúng ý muốn, em nên làm gì trước tiên?',
    options: [
      'Quan sát sân khấu, đọc lại từng khối lệnh để tìm nguyên nhân sai rồi sửa và chạy thử lại',
      'Xóa toàn bộ máy tính đi làm lại từ đầu',
      'Bỏ qua lỗi đó và không chạy thử nữa',
    ],
    correctIndex: 0,
    explanation:
      'Kiểm tra từng bước, xác định đúng khối lệnh gây lỗi rồi sửa và chạy thử lại là kỹ năng debug quan trọng (Bài 16).',
    relatedSkillKey: 'hk2-debug-trace',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 3',
    relatedLessonId: 'bai-16',
    relatedLessonLabel: 'Bài 16',
  },
];
