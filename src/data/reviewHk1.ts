import {
  FSNode,
  HintLevelsContent,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';
import { DocDocumentState } from './lesson6';
import { Lesson7ImageTheme } from './lesson7';
import { GraphicsCanvasState } from './lesson8a';
import { ReviewBankQuestion } from '../components/ReviewQuizEngine';
import {
  ReviewSelfCheckSkillItem,
  ReviewSelfQuizQuestionItem,
} from '../components/ReviewSelfAssessmentView';

export const REVIEW_HK1_CRITERIA_VERSION = 'on-tap-hk1-v1';

export type ReviewHk1SkillKey =
  | 'hk1-computer-ai-resp'
  | 'hk1-search-reliable'
  | 'hk1-copyright-ethics'
  | 'hk1-folder-organize'
  | 'hk1-word-format'
  | 'hk1-graphics-design';

export interface ReviewHk1SkillDef {
  key: ReviewHk1SkillKey;
  label: string;
  description: string;
}

export const REVIEW_HK1_SKILLS: ReviewHk1SkillDef[] = [
  {
    key: 'hk1-computer-ai-resp',
    label: 'Sử dụng máy tính hiệu quả, an toàn và có trách nhiệm',
    description:
      'Nhận biết khả năng của máy tính trong học tập, giải trí, sáng tạo và biết dùng công cụ số, AI hỗ trợ học tập đúng mục đích.',
  },
  {
    key: 'hk1-search-reliable',
    label: 'Tìm kiếm, chọn lọc thông tin đáng tin cậy để giải quyết vấn đề',
    description:
      'Đặt từ khóa phù hợp, khai thác ô tìm kiếm trên website và chọn nguồn tin chính thống để phục vụ học tập.',
  },
  {
    key: 'hk1-copyright-ethics',
    label: 'Tôn trọng bản quyền nội dung thông tin và ghi nguồn đầy đủ',
    description:
      'Nhận biết hành vi tôn trọng hay vi phạm bản quyền khi dùng chữ, ảnh, video và biết ghi rõ tác giả, nguồn trích dẫn.',
  },
  {
    key: 'hk1-folder-organize',
    label: 'Tổ chức cây thư mục và tệp khoa học',
    description:
      'Tạo thư mục con hợp lý, di chuyển tệp đúng nhóm môn học và dọn dẹp thư mục thừa để dễ tìm kiếm.',
  },
  {
    key: 'hk1-word-format',
    label: 'Soạn thảo, định dạng kí tự và bố trí hình ảnh trong văn bản',
    description:
      'Chọn phông chữ, cỡ chữ, kiểu chữ, màu chữ, căn lề, chèn và bố trí hình ảnh hài hòa rồi lưu sản phẩm văn bản.',
  },
  {
    key: 'hk1-graphics-design',
    label: 'Sử dụng phần mềm đồ họa tạo sản phẩm số đơn giản',
    description:
      'Kết hợp các công cụ vẽ hình, tô màu, chèn chữ và lưu tệp đồ họa để hoàn thiện thiệp hoặc tranh cổ động.',
  },
];

// =====================================================================
// BƯỚC 1: SƠ ĐỒ TƯ DUY TƯƠNG TÁC HỌC KỲ I (BÀI 1 – BÀI 9A)
// =====================================================================
export interface ReviewHk1LessonSummary {
  lessonId: string;
  lessonCode: string;
  title: string;
  weekLabel: string;
  keyPoints: string[];
  rememberTip: string;
}

export interface ReviewHk1TopicNode {
  id: string;
  topicCode: string;
  topicName: string;
  badgeColor: string;
  accentBg: string;
  shortGoal: string;
  lessons: ReviewHk1LessonSummary[];
}

export const REVIEW_HK1_MINDMAP_TOPICS: ReviewHk1TopicNode[] = [
  {
    id: 'hk1-cd1',
    topicCode: 'Chủ đề 1',
    topicName: 'Máy tính và em',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    accentBg: 'bg-blue-50/70 border-blue-200',
    shortGoal: 'Hiểu những việc máy tính làm được và cách dùng máy tính an toàn, trung thực.',
    lessons: [
      {
        lessonId: 'bai-1',
        lessonCode: 'Bài 1',
        title: 'Em có thể làm gì với máy tính?',
        weekLabel: 'Tuần 1–2',
        keyPoints: [
          'Máy tính giúp em học tập, tìm kiếm thông tin, tạo sản phẩm số (văn bản, tranh vẽ, bài trình chiếu), liên lạc và giải trí lành mạnh.',
          'Con người là người điều khiển và kiểm tra kết quả; máy tính và công cụ AI chỉ là trợ thủ hỗ trợ.',
          'Không sao chép nguyên văn bài làm của máy mà cần hiểu bài và tự kiểm chứng thông tin.',
        ],
        rememberTip: 'Dùng máy tính đúng thời gian, ngồi đúng tư thế và luôn tự suy nghĩ trước khi nhờ trợ giúp.',
      },
    ],
  },
  {
    id: 'hk1-cd2',
    topicCode: 'Chủ đề 2',
    topicName: 'Mạng máy tính và Internet',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    accentBg: 'bg-cyan-50/70 border-cyan-200',
    shortGoal: 'Biết tìm đúng thông tin trên website và vận dụng thông tin để giải quyết vấn đề.',
    lessons: [
      {
        lessonId: 'bai-2',
        lessonCode: 'Bài 2',
        title: 'Tìm kiếm thông tin trên website',
        weekLabel: 'Tuần 3',
        keyPoints: [
          'Nhiều website có ô tìm kiếm (biểu tượng kính lúp) và danh mục chủ đề giúp tra cứu nhanh.',
          'Từ khóa tìm kiếm nên ngắn gọn, rõ nghĩa, đúng trọng tâm nội dung cần tìm.',
          'Đọc tiêu đề và đoạn tóm tắt trước khi mở bài viết chi tiết.',
        ],
        rememberTip: 'Nếu kết quả chưa sát, hãy thu gọn hoặc thay từ khóa cụ thể hơn.',
      },
      {
        lessonId: 'bai-3',
        lessonCode: 'Bài 3',
        title: 'Tìm kiếm thông tin trong giải quyết vấn đề',
        weekLabel: 'Tuần 4–5',
        keyPoints: [
          'Quy trình 4 bước: Xác định vấn đề → Chọn từ khóa tìm kiếm → Đánh giá độ tin cậy của nguồn tin → Tổng hợp và sử dụng thông tin.',
          'Ưu tiên nguồn tin chính thống (cơ quan giáo dục, trường học, nhà xuất bản, cổng thông tin uy tín).',
          'Biết bỏ qua quảng cáo, tin giật gân hoặc thông tin không rõ nguồn gốc.',
        ],
        rememberTip: 'So sánh thông tin từ ít nhất 2 nguồn đáng tin cậy trước khi đưa vào bài làm.',
      },
    ],
  },
  {
    id: 'hk1-cd3',
    topicCode: 'Chủ đề 3',
    topicName: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
    accentBg: 'bg-amber-50/70 border-amber-200',
    shortGoal: 'Sắp xếp tệp và thư mục theo cấu trúc cây khoa học để tìm nhanh, tránh thất lạc.',
    lessons: [
      {
        lessonId: 'bai-4',
        lessonCode: 'Bài 4',
        title: 'Cây thư mục',
        weekLabel: 'Tuần 6–7',
        keyPoints: [
          'Cây thư mục biểu diễn quan hệ thư mục cha – thư mục con – tệp tin theo từng cấp.',
          'Đặt tên tệp và thư mục rõ nghĩa, phân nhóm theo môn học hoặc dự án.',
          'Thành thạo các thao tác: Tạo thư mục, Đổi tên, Di chuyển (Cắt – Dán), Xóa tệp/thư mục thừa và Tìm kiếm tệp.',
        ],
        rememberTip: 'Mỗi loại tệp nên ở đúng thư mục con tương ứng, tránh để lộn xộn ngoài thư mục gốc.',
      },
    ],
  },
  {
    id: 'hk1-cd4',
    topicCode: 'Chủ đề 4',
    topicName: 'Đạo đức, pháp luật và văn hóa trong môi trường số',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    accentBg: 'bg-rose-50/70 border-rose-200',
    shortGoal: 'Tôn trọng quyền tác giả và ứng xử văn minh khi khai thác, chia sẻ thông tin số.',
    lessons: [
      {
        lessonId: 'bai-5',
        lessonCode: 'Bài 5',
        title: 'Bản quyền nội dung thông tin',
        weekLabel: 'Tuần 8',
        keyPoints: [
          'Bài viết, hình ảnh, âm nhạc, video, phần mềm đều là sản phẩm trí tuệ được bảo vệ bản quyền.',
          'Khi sử dụng tư liệu của người khác để học tập cần ghi rõ tên tác giả, tên nguồn (và xin phép khi cần).',
          'Không tự ý xóa tên tác giả, không sao chép rồi nhận là sản phẩm của mình.',
        ],
        rememberTip: 'Ghi nguồn đầy đủ vừa lịch sự, trung thực vừa giúp bài làm đáng tin cậy hơn.',
      },
    ],
  },
  {
    id: 'hk1-cd5',
    topicCode: 'Chủ đề 5',
    topicName: 'Ứng dụng tin học (Soạn thảo văn bản & Đồ họa)',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentBg: 'bg-emerald-50/70 border-emerald-200',
    shortGoal: 'Tạo sản phẩm văn bản đẹp mắt và thiết kế sản phẩm đồ họa sáng tạo.',
    lessons: [
      {
        lessonId: 'bai-6',
        lessonCode: 'Bài 6',
        title: 'Định dạng kí tự và bố trí hình ảnh trong văn bản',
        weekLabel: 'Tuần 9–10',
        keyPoints: [
          'Định dạng kí tự gồm: Phông chữ, Cỡ chữ, Kiểu chữ (Đậm B, Nghiêng I, Gạch chân U) và Màu chữ.',
          'Cần chọn (bôi đen) phần văn bản trước khi áp dụng định dạng.',
          'Chèn hình ảnh và chọn kiểu bố trí (Trong dòng, Bao quanh chữ trái/phải, Trên và dưới) giúp trang văn bản gọn đẹp.',
        ],
        rememberTip: 'Tiêu đề nên nổi bật, chữ thân bài rõ ràng và hình ảnh vừa vặn với lề trang.',
      },
      {
        lessonId: 'bai-7',
        lessonCode: 'Bài 7',
        title: 'Thực hành soạn thảo văn bản',
        weekLabel: 'Tuần 11–12',
        keyPoints: [
          'Biết lập dàn ý, nhập nội dung, sao chép – dán hợp lý và dùng danh sách gạch đầu dòng cho ý liệt kê.',
          'Kết hợp định dạng kí tự, căn lề, chèn hình ảnh minh họa phù hợp chủ đề.',
          'Kiểm tra lỗi chính tả và lưu tệp với tên gợi nhớ trước khi nộp bài.',
        ],
        rememberTip: 'Nhớ lưu tệp cẩn thận sau khi chỉnh sửa để không bị mất sản phẩm.',
      },
      {
        lessonId: 'bai-8a',
        lessonCode: 'Bài 8A',
        title: 'Làm quen với phần mềm đồ họa',
        weekLabel: 'Tuần 13–14',
        keyPoints: [
          'Nhận biết vùng vẽ, hộp công cụ (Hình chữ nhật, Tròn, Tam giác, Ngôi sao, Bút vẽ, Thùng tô màu, Tẩy) và bảng màu.',
          'Biết chọn, di chuyển, thay đổi kích thước hình và dùng Hoàn tác (Undo) khi thao tác nhầm.',
          'Kết hợp các hình khối cơ bản để tạo nên ngôi nhà, cây xanh, mặt trời...',
        ],
        rememberTip: 'Dùng công cụ Chọn để sắp xếp các chi tiết khớp nhau trước khi tô màu.',
      },
      {
        lessonId: 'bai-9a',
        lessonCode: 'Bài 9A',
        title: 'Sử dụng phần mềm đồ họa tạo sản phẩm số',
        weekLabel: 'Tuần 15–17',
        keyPoints: [
          'Lên ý tưởng sản phẩm (thiệp chúc mừng, tranh cổ động, bưu thiếp) gồm hình minh họa, màu nền hài hòa và chữ thông điệp.',
          'Sử dụng công cụ Chữ (Text) để viết tiêu đề, lời chúc rõ ràng, dễ đọc.',
          'Lưu tệp sản phẩm đồ họa và có thể xuất hình ảnh để chia sẻ với thầy cô, bạn bè.',
        ],
        rememberTip: 'Chọn màu chữ tương phản với màu nền để lời chúc luôn rõ nét.',
      },
    ],
  },
];

// =====================================================================
// BƯỚC 2: NGÂN HÀNG 30 CÂU HỎI ÔN TẬP HỌC KỲ I (5 HÌNH THỨC)
// =====================================================================
export const REVIEW_HK1_QUESTION_BANK: ReviewBankQuestion[] = [
  // --- Nhóm 1: Bài 1 – Máy tính và em (6 câu) ---
  {
    id: 'hk1-q1',
    type: 'mcq',
    topicGroup: 'Bài 1: Máy tính và em',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
    relatedSkillKey: 'hk1-computer-ai-resp',
    prompt: 'Việc nào dưới đây thể hiện em đang dùng máy tính để TẠO SẢN PHẨM SỐ phục vụ học tập?',
    options: [
      'Soạn tờ rơi tuyên truyền bảo vệ môi trường bằng phần mềm soạn thảo',
      'Mở trò chơi trực tuyến suốt 3 giờ liên tục vào buổi tối',
      'Tự ý đổi mật khẩu máy tính ở phòng thực hành của trường',
      'Gửi tin nhắn trêu chọc bạn cùng lớp trên mạng',
    ],
    correctIndex: 0,
    explanation:
      'Soạn tờ rơi, vẽ tranh, làm bài trình chiếu là cách dùng máy tính tạo sản phẩm số hữu ích cho học tập.',
  },
  {
    id: 'hk1-q2',
    type: 'true-false',
    topicGroup: 'Bài 1: Máy tính và em',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
    relatedSkillKey: 'hk1-computer-ai-resp',
    prompt: 'Đúng hay Sai: "Mọi câu trả lời do máy tính hoặc công cụ AI gợi ý đều luôn chính xác 100%, học sinh không cần kiểm tra lại."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. Công cụ AI hoặc thông tin trên mạng vẫn có thể nhầm lẫn; học sinh cần đọc hiểu và đối chiếu với sách giáo khoa, thầy cô.',
  },
  {
    id: 'hk1-q3',
    type: 'scenario',
    topicGroup: 'Bài 1: Máy tính và em',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
    relatedSkillKey: 'hk1-computer-ai-resp',
    prompt: 'Minh được giao viết đoạn văn ngắn kể về ngôi trường của em. Cách sử dụng máy tính nào sau đây là trung thực và hiệu quả nhất?',
    options: [
      'Nhờ công cụ AI viết sẵn toàn bộ rồi chép y nguyên nộp cho cô giáo',
      'Tự lập dàn ý từ trải nghiệm thật, dùng máy tính gõ văn bản và nhờ kiểm tra lỗi chính tả',
      'Sao chép một bài văn trên mạng rồi đổi tên trường của mình vào',
      'Mượn tệp bài làm của bạn cùng bàn rồi chỉ đổi mỗi họ tên',
    ],
    correctIndex: 1,
    explanation:
      'Tự suy nghĩ, tự viết từ trải nghiệm thật và dùng máy tính hỗ trợ trình bày, soát lỗi giúp em rèn luyện năng lực thực sự.',
  },
  {
    id: 'hk1-q4',
    type: 'matching',
    topicGroup: 'Bài 1: Máy tính và em',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
    relatedSkillKey: 'hk1-computer-ai-resp',
    prompt: 'Em hãy ghép mỗi nhu cầu học tập với nhóm khả năng phù hợp của máy tính:',
    pairs: [
      { id: 'p1', left: 'Gõ bài báo tường và chèn ảnh', right: 'Tạo sản phẩm văn bản số' },
      { id: 'p2', left: 'Tra cứu kiến thức về Hệ Mặt Trời', right: 'Tìm kiếm và khám phá thông tin' },
      { id: 'p3', left: 'Gửi bài tập cho cô giáo qua thư điện tử', right: 'Trao đổi và liên lạc' },
    ],
    explanation:
      'Máy tính hỗ trợ nhiều nhóm việc khác nhau: tạo sản phẩm số, tìm kiếm thông tin và liên lạc – trao đổi.',
  },
  {
    id: 'hk1-q5',
    type: 'mcq',
    topicGroup: 'Bài 1: Máy tính và em',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
    relatedSkillKey: 'hk1-computer-ai-resp',
    prompt: 'Thói quen nào giúp em bảo vệ sức khỏe khi học tập với máy tính?',
    options: [
      'Ngồi cách màn hình khoảng 50–70 cm, lưng thẳng và nghỉ mắt sau khoảng 20–30 phút',
      'Tắt hết đèn trong phòng để màn hình sáng rực lên cho dễ nhìn',
      'Cúi sát mặt vào màn hình và ngồi liền 2 tiếng không đứng dậy',
      'Vừa ăn uống ngay trên bàn phím vừa gõ bài thật nhanh',
    ],
    correctIndex: 0,
    explanation:
      'Giữ khoảng cách hợp lý, đủ ánh sáng và cho mắt nghỉ ngơi định kì giúp bảo vệ thị lực và cột sống.',
  },
  {
    id: 'hk1-q6',
    type: 'ordering',
    topicGroup: 'Bài 1: Máy tính và em',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
    relatedSkillKey: 'hk1-computer-ai-resp',
    prompt: 'Sắp xếp thứ tự các bước hợp lý khi em dùng máy tính làm một bài tập sáng tạo:',
    orderItems: [
      { id: 's1', text: 'Đọc kỹ yêu cầu của thầy cô và lên ý tưởng bằng lời của em' },
      { id: 's2', text: 'Chọn phần mềm phù hợp trên máy tính để thực hiện sản phẩm' },
      { id: 's3', text: 'Kiểm tra lại nội dung, lỗi chính tả và lưu tệp đặt tên rõ ràng' },
    ],
    correctOrderIds: ['s1', 's2', 's3'],
    explanation:
      'Luôn hiểu yêu cầu và lên ý tưởng trước, sau đó mới thực hiện trên phần mềm rồi kiểm tra và lưu bài.',
  },

  // --- Nhóm 2: Bài 2 & Bài 3 – Tìm kiếm thông tin & Giải quyết vấn đề (6 câu) ---
  {
    id: 'hk1-q7',
    type: 'mcq',
    topicGroup: 'Bài 2–3: Tìm kiếm thông tin',
    relatedLessonId: 'bai-2',
    relatedLessonLabel: 'Bài 2',
    relatedSkillKey: 'hk1-search-reliable',
    prompt: 'Biểu tượng thường dùng để nhận biết ô tìm kiếm trên một website là hình nào?',
    options: [
      'Hình chiếc kính lúp',
      'Hình chiếc thùng rác',
      'Hình cái loa bị gạch chéo',
      'Hình mũi tên quay ngược',
    ],
    correctIndex: 0,
    explanation:
      'Trên hầu hết các website, ô tìm kiếm đi kèm biểu tượng chiếc kính lúp để người dùng nhập từ khóa tra cứu.',
  },
  {
    id: 'hk1-q8',
    type: 'mcq',
    topicGroup: 'Bài 2–3: Tìm kiếm thông tin',
    relatedLessonId: 'bai-2',
    relatedLessonLabel: 'Bài 2',
    relatedSkillKey: 'hk1-search-reliable',
    prompt: 'Em muốn tìm thông tin về các biện pháp tiết kiệm điện cho học sinh tiểu học. Từ khóa nào dưới đây ngắn gọn và sát mục tiêu nhất?',
    options: [
      'tiết kiệm điện học sinh tiểu học',
      'hôm nay trời nắng quá làm sao để nhà mát mà ít tốn tiền điện hàng tháng ơi',
      'điện',
      'bóng đèn đẹp giá rẻ',
    ],
    correctIndex: 0,
    explanation:
      'Từ khóa "tiết kiệm điện học sinh tiểu học" ngắn gọn, đủ ý trọng tâm nên cho kết quả chính xác nhất.',
  },
  {
    id: 'hk1-q9',
    type: 'ordering',
    topicGroup: 'Bài 2–3: Tìm kiếm thông tin',
    relatedLessonId: 'bai-3',
    relatedLessonLabel: 'Bài 3',
    relatedSkillKey: 'hk1-search-reliable',
    prompt: 'Sắp xếp đúng thứ tự 4 bước tìm kiếm thông tin trong giải quyết vấn đề:',
    orderItems: [
      { id: 'b1', text: 'Xác định rõ thông tin cần tìm để giải quyết nhiệm vụ' },
      { id: 'b2', text: 'Lựa chọn từ khóa phù hợp và thực hiện tìm kiếm' },
      { id: 'b3', text: 'Chọn lọc, kiểm tra độ tin cậy của nguồn thông tin tìm được' },
      { id: 'b4', text: 'Tổng hợp và sử dụng thông tin để hoàn thành nhiệm vụ' },
    ],
    correctOrderIds: ['b1', 'b2', 'b3', 'b4'],
    explanation:
      'Giải quyết vấn đề bằng thông tin cần đi theo trình tự: Xác định nhu cầu → Tìm kiếm → Chọn lọc nguồn tin → Vận dụng.',
  },
  {
    id: 'hk1-q10',
    type: 'scenario',
    topicGroup: 'Bài 2–3: Tìm kiếm thông tin',
    relatedLessonId: 'bai-3',
    relatedLessonLabel: 'Bài 3',
    relatedSkillKey: 'hk1-search-reliable',
    prompt: 'Khi tìm tư liệu về lịch sử ngày Nhà giáo Việt Nam 20/11, kết quả hiện ra 4 trang web. Em nên ưu tiên chọn trang nào?',
    options: [
      'Cổng thông tin của Bộ Giáo dục và Đào tạo hoặc báo Thiếu niên Tiền phong',
      'Một trang quảng cáo giảm giá quà tặng 20/11 có tiêu đề giật gân',
      'Một bình luận không rõ tên tác giả trên diễn đàn trò chơi',
      'Một trang web yêu cầu bấm vào nhiều cửa sổ trúng thưởng',
    ],
    correctIndex: 0,
    explanation:
      'Trang thông tin chính thống về giáo dục hoặc báo chí uy tín cho số liệu lịch sử chính xác và an toàn hơn.',
  },
  {
    id: 'hk1-q11',
    type: 'true-false',
    topicGroup: 'Bài 2–3: Tìm kiếm thông tin',
    relatedLessonId: 'bai-2',
    relatedLessonLabel: 'Bài 2',
    relatedSkillKey: 'hk1-search-reliable',
    prompt: 'Đúng hay Sai: "Trên một website có nhiều chuyên mục, em chỉ có thể dùng ô tìm kiếm chứ không thể tìm theo danh mục chủ đề."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. Ngoài ô tìm kiếm bằng từ khóa, em còn có thể duyệt theo bảng chọn danh mục chủ đề của website.',
  },
  {
    id: 'hk1-q12',
    type: 'matching',
    topicGroup: 'Bài 2–3: Tìm kiếm thông tin',
    relatedLessonId: 'bai-3',
    relatedLessonLabel: 'Bài 3',
    relatedSkillKey: 'hk1-search-reliable',
    prompt: 'Ghép mỗi dấu hiệu của trang web với mức độ tin cậy tương ứng:',
    pairs: [
      { id: 'm1', left: 'Có tên cơ quan giáo dục, tác giả và ngày đăng rõ ràng', right: 'Nguồn đáng tin cậy' },
      { id: 'm2', left: 'Tiêu đề giật gân "Sốc!", sai nhiều lỗi chính tả', right: 'Cần cảnh giác, không nên dùng' },
      { id: 'm3', left: 'Bài viết chủ yếu kêu gọi mua hàng khuyến mãi', right: 'Nội dung quảng cáo, không phải tư liệu học tập' },
    ],
    explanation:
      'Biết nhận diện dấu hiệu nguồn tin uy tín giúp em tránh dùng nhầm thông tin sai lệch hoặc quảng cáo.',
  },

  // --- Nhóm 3: Bài 4 – Cây thư mục (6 câu) ---
  {
    id: 'hk1-q13',
    type: 'mcq',
    topicGroup: 'Bài 4: Cây thư mục',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
    relatedSkillKey: 'hk1-folder-organize',
    prompt: 'Vì sao chúng ta nên tổ chức tệp tin vào các thư mục theo cấu trúc cây?',
    options: [
      'Giúp sắp xếp khoa học, dễ quản lý và tìm kiếm tệp nhanh chóng',
      'Giúp máy tính tự làm hết bài tập về nhà',
      'Giúp màn hình máy tính sáng hơn',
      'Để tăng số lượng tệp rác trong ổ đĩa',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc cây thư mục chia thông tin từ lớn đến nhỏ, giúp em tìm lại bài học nhanh và không bị thất lạc.',
  },
  {
    id: 'hk1-q14',
    type: 'mcq',
    topicGroup: 'Bài 4: Cây thư mục',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
    relatedSkillKey: 'hk1-folder-organize',
    prompt: 'Trong đường dẫn HocTap > Lop5 > TinHoc > Bai1.docx, thư mục cha trực tiếp của tệp Bai1.docx là thư mục nào?',
    options: ['TinHoc', 'Lop5', 'HocTap', 'Bai1.docx'],
    correctIndex: 0,
    explanation:
      'Tệp Bai1.docx nằm trực tiếp bên trong thư mục TinHoc, nên TinHoc là thư mục cha trực tiếp của nó.',
  },
  {
    id: 'hk1-q15',
    type: 'true-false',
    topicGroup: 'Bài 4: Cây thư mục',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
    relatedSkillKey: 'hk1-folder-organize',
    prompt: 'Đúng hay Sai: "Một thư mục có thể chứa đồng thời cả các tệp tin và các thư mục con khác."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'Đúng. Một thư mục có thể chứa nhiều tệp tin và nhiều thư mục con tùy theo cách tổ chức của người dùng.',
  },
  {
    id: 'hk1-q16',
    type: 'scenario',
    topicGroup: 'Bài 4: Cây thư mục',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
    relatedSkillKey: 'hk1-folder-organize',
    prompt: 'An để nhầm tệp TranhVe_TruongEm.png ở ngoài thư mục gốc. Em muốn đưa tệp đó vào thư mục HinhAnh sao cho ngoài thư mục gốc không còn bản cũ nữa. Em nên dùng thao tác nào?',
    options: [
      'Di chuyển (Cắt rồi Dán) tệp vào thư mục HinhAnh',
      'Xóa vĩnh viễn tệp rồi vẽ lại từ đầu',
      'Đổi tên thư mục HinhAnh thành TranhVe_TruongEm.png',
      'Sao chép tệp ra thêm 3 bản ở thư mục gốc',
    ],
    correctIndex: 0,
    explanation:
      'Di chuyển (Cắt – Dán) giúp chuyển tệp sang vị trí mới mà không để lại bản trùng lặp ở chỗ cũ.',
  },
  {
    id: 'hk1-q17',
    type: 'matching',
    topicGroup: 'Bài 4: Cây thư mục',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
    relatedSkillKey: 'hk1-folder-organize',
    prompt: 'Ghép tên tệp với thư mục con phù hợp nhất trong thư mục HocTap_Lop5:',
    pairs: [
      { id: 'f1', left: 'BaiVan_TaCanh.docx', right: 'Thư mục TiengViet' },
      { id: 'f2', left: 'ThiepChucMung20_11.png', right: 'Thư mục HinhAnh' },
      { id: 'f3', left: 'DeOnTap_PhanSo.pdf', right: 'Thư mục Toan' },
    ],
    explanation:
      'Phân loại tệp theo đúng môn học hoặc định dạng giúp cây thư mục gọn gàng và dễ tra cứu.',
  },
  {
    id: 'hk1-q18',
    type: 'ordering',
    topicGroup: 'Bài 4: Cây thư mục',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
    relatedSkillKey: 'hk1-folder-organize',
    prompt: 'Sắp xếp thứ tự các bước để tạo thư mục con "TinHoc" bên trong thư mục "HocTap":',
    orderItems: [
      { id: 'd1', text: 'Mở thư mục cha "HocTap"' },
      { id: 'd2', text: 'Chọn lệnh Tạo thư mục mới (New Folder)' },
      { id: 'd3', text: 'Gõ tên "TinHoc" rồi nhấn phím Enter để xác nhận' },
    ],
    correctOrderIds: ['d1', 'd2', 'd3'],
    explanation:
      'Cần mở đúng thư mục cha trước khi tạo thư mục con, sau đó đặt tên rõ nghĩa và xác nhận.',
  },

  // --- Nhóm 4: Bài 5 – Bản quyền nội dung thông tin (6 câu) ---
  {
    id: 'hk1-q19',
    type: 'mcq',
    topicGroup: 'Bài 5: Bản quyền nội dung thông tin',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
    relatedSkillKey: 'hk1-copyright-ethics',
    prompt: 'Hành động nào sau đây thể hiện TÔN TRỌNG BẢN QUYỀN khi làm bài thuyết trình?',
    options: [
      'Sử dụng hình ảnh minh họa được phép dùng cho học tập và ghi rõ tên tác giả, nguồn ảnh bên dưới',
      'Cắt bỏ dòng tên tác giả ở góc ảnh để nhìn cho gọn hơn',
      'Sao chép toàn bộ bài viết của người khác rồi ghi tên mình là tác giả',
      'Tải lậu phần mềm có bản quyền từ trang web không rõ nguồn gốc',
    ],
    correctIndex: 0,
    explanation:
      'Ghi rõ tác giả và nguồn trích dẫn thể hiện sự trung thực và tôn trọng công sức sáng tạo của người tạo ra tác phẩm.',
  },
  {
    id: 'hk1-q20',
    type: 'true-false',
    topicGroup: 'Bài 5: Bản quyền nội dung thông tin',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
    relatedSkillKey: 'hk1-copyright-ethics',
    prompt: 'Đúng hay Sai: "Hình ảnh đăng công khai trên Internet thì ai cũng có thể tùy ý lấy dùng làm sản phẩm riêng của mình mà không cần ghi nguồn."',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. Dù đăng công khai trên Internet, hình ảnh vẫn thuộc quyền tác giả; khi dùng cần kiểm tra điều kiện cho phép và ghi nguồn đầy đủ.',
  },
  {
    id: 'hk1-q21',
    type: 'scenario',
    topicGroup: 'Bài 5: Bản quyền nội dung thông tin',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
    relatedSkillKey: 'hk1-copyright-ethics',
    prompt: 'Lan rất thích bức tranh do bạn Hùng vẽ và đăng trên bản tin lớp. Lan muốn đưa bức tranh đó vào tờ báo tường điện tử của tổ mình. Lan nên làm gì?',
    options: [
      'Hỏi xin phép bạn Hùng và ghi rõ "Tranh vẽ: Bạn Hùng – Lớp 5A" dưới bức tranh',
      'Tải ảnh về dùng luôn mà không cần nói với bạn Hùng',
      'Vẽ thêm vài ngôi sao rồi ghi tên tác giả là Lan',
      'Xóa chữ ký của Hùng ở góc tranh đi',
    ],
    correctIndex: 0,
    explanation:
      'Hỏi xin phép tác giả và ghi rõ tên người vẽ là cách ứng xử văn minh, đúng quy định về bản quyền.',
  },
  {
    id: 'hk1-q22',
    type: 'mcq',
    topicGroup: 'Bài 5: Bản quyền nội dung thông tin',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
    relatedSkillKey: 'hk1-copyright-ethics',
    prompt: 'Những đối tượng nào dưới đây cần được tôn trọng bản quyền trong môi trường số?',
    options: [
      'Bài viết, hình ảnh, bản nhạc, video và phần mềm máy tính',
      'Chỉ có sách in bằng giấy, còn tài liệu trên mạng thì không',
      'Chỉ có phim chiếu rạp, còn tranh vẽ của học sinh thì không',
      'Chỉ có phần mềm đắt tiền, còn bài thơ thì không',
    ],
    correctIndex: 0,
    explanation:
      'Mọi sản phẩm sáng tạo trí tuệ như văn bản, tranh ảnh, âm thanh, video, phần mềm đều có bản quyền.',
  },
  {
    id: 'hk1-q23',
    type: 'matching',
    topicGroup: 'Bài 5: Bản quyền nội dung thông tin',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
    relatedSkillKey: 'hk1-copyright-ethics',
    prompt: 'Ghép mỗi hành vi với nhận xét đúng về bản quyền:',
    pairs: [
      { id: 'c1', left: 'Tự chụp ảnh sân trường để chèn vào bài làm', right: 'Được phép vì em là tác giả' },
      { id: 'c2', left: 'Trích 1 câu thơ hay và ghi rõ tên nhà thơ', right: 'Tôn trọng bản quyền khi trích dẫn' },
      { id: 'c3', left: 'Xóa tên tác giả trên ảnh tải từ mạng', right: 'Vi phạm bản quyền nội dung' },
    ],
    explanation:
      'Phân biệt rõ sản phẩm tự tạo, trích dẫn có ghi nguồn và hành vi vi phạm giúp em sử dụng tư liệu số đúng pháp luật.',
  },
  {
    id: 'hk1-q24',
    type: 'scenario',
    topicGroup: 'Bài 5: Bản quyền nội dung thông tin',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
    relatedSkillKey: 'hk1-copyright-ethics',
    prompt: 'Cách ghi nguồn nào dưới đây rõ ràng và phù hợp nhất cho một bức ảnh về Rừng ngập mặn tải từ Cổng thông tin Môi trường?',
    options: [
      'Nguồn ảnh: Cổng thông tin Môi trường (moitruong.gov.vn) – Tác giả: Nguyễn Minh',
      'Nguồn: Lấy trên mạng',
      'Ảnh đẹp sưu tầm',
      'Không ghi gì cả cho đỡ chật trang',
    ],
    correctIndex: 0,
    explanation:
      'Ghi nguồn cần nêu rõ tên trang/cơ quan cung cấp và tên tác giả (nếu có), tránh ghi chung chung như "lấy trên mạng".',
  },

  // --- Nhóm 5: Bài 6, 7, 8A, 9A – Soạn thảo văn bản & Đồ họa (6 câu) ---
  {
    id: 'hk1-q25',
    type: 'mcq',
    topicGroup: 'Bài 6–9A: Văn bản & Đồ họa',
    relatedLessonId: 'bai-6',
    relatedLessonLabel: 'Bài 6',
    relatedSkillKey: 'hk1-word-format',
    prompt: 'Trong phần mềm soạn thảo văn bản, trước khi đổi màu chữ hoặc phóng to cỡ chữ cho một dòng tiêu đề đã gõ sẵn, em cần làm thao tác nào trước?',
    options: [
      'Chọn (bôi đen) dòng tiêu đề cần định dạng',
      'Xóa dòng tiêu đề đó đi',
      'Tắt phần mềm soạn thảo',
      'Đổi tên tệp văn bản',
    ],
    correctIndex: 0,
    explanation:
      'Muốn định dạng phần văn bản đã có, em phải chọn (bôi đen) đúng phần văn bản đó trước rồi mới bấm nút lệnh định dạng.',
  },
  {
    id: 'hk1-q26',
    type: 'matching',
    topicGroup: 'Bài 6–9A: Văn bản & Đồ họa',
    relatedLessonId: 'bai-6',
    relatedLessonLabel: 'Bài 6',
    relatedSkillKey: 'hk1-word-format',
    prompt: 'Ghép mỗi nút lệnh định dạng kí tự với tác dụng của nó:',
    pairs: [
      { id: 'w1', left: 'Nút chữ B (Bold)', right: 'Tạo kiểu chữ in đậm' },
      { id: 'w2', left: 'Nút chữ I (Italic)', right: 'Tạo kiểu chữ in nghiêng' },
      { id: 'w3', left: 'Nút chữ U (Underline)', right: 'Tạo kiểu chữ gạch chân' },
    ],
    explanation:
      'Ba nút lệnh cơ bản B – I – U tương ứng với in đậm, in nghiêng và gạch chân.',
  },
  {
    id: 'hk1-q27',
    type: 'mcq',
    topicGroup: 'Bài 6–9A: Văn bản & Đồ họa',
    relatedLessonId: 'bai-6',
    relatedLessonLabel: 'Bài 6',
    relatedSkillKey: 'hk1-word-format',
    prompt: 'Khi chèn một bức ảnh vào bài viết và muốn chữ tự động ôm gọn sang bên cạnh bức ảnh thay vì bị ngắt thành khoảng trắng lớn, em chọn kiểu bố trí ảnh nào?',
    options: [
      'Bao quanh chữ (Square trái hoặc Square phải)',
      'Xóa hết đoạn chữ đi',
      'Thu nhỏ cỡ chữ xuống mức nhỏ nhất',
      'Đổi màu nền chữ sang màu trắng',
    ],
    correctIndex: 0,
    explanation:
      'Kiểu bố trí Bao quanh chữ (Square) giúp văn bản nằm gọn bên cạnh hình ảnh, trình bày giống trang báo đẹp mắt.',
  },
  {
    id: 'hk1-q28',
    type: 'ordering',
    topicGroup: 'Bài 6–9A: Văn bản & Đồ họa',
    relatedLessonId: 'bai-7',
    relatedLessonLabel: 'Bài 7',
    relatedSkillKey: 'hk1-word-format',
    prompt: 'Sắp xếp thứ tự hợp lý để hoàn thiện một văn bản thông báo đẹp trên máy tính:',
    orderItems: [
      { id: 't1', text: 'Gõ đầy đủ nội dung tiêu đề, thân bài và người viết' },
      { id: 't2', text: 'Định dạng phông chữ, cỡ chữ, màu sắc, căn lề và chèn hình minh họa' },
      { id: 't3', text: 'Đọc soát lỗi chính tả và lưu tệp văn bản với tên rõ nghĩa' },
    ],
    correctOrderIds: ['t1', 't2', 't3'],
    explanation:
      'Quy trình chuẩn khi soạn thảo là: Nhập nội dung → Định dạng và trình bày hình ảnh → Soát lỗi và lưu tệp.',
  },
  {
    id: 'hk1-q29',
    type: 'matching',
    topicGroup: 'Bài 6–9A: Văn bản & Đồ họa',
    relatedLessonId: 'bai-8a',
    relatedLessonLabel: 'Bài 8A',
    relatedSkillKey: 'hk1-graphics-design',
    prompt: 'Ghép mỗi công cụ trong phần mềm đồ họa với chức năng tương ứng:',
    pairs: [
      { id: 'g1', left: 'Thùng tô màu (Fill)', right: 'Đổ màu cho hình vẽ hoặc nền tranh' },
      { id: 'g2', left: 'Công cụ Chữ (Text)', right: 'Viết tiêu đề hoặc lời chúc lên sản phẩm đồ họa' },
      { id: 'g3', left: 'Công cụ Tẩy / Hoàn tác', right: 'Xóa chi tiết vẽ thừa hoặc quay lại bước trước' },
    ],
    explanation:
      'Hiểu rõ từng công cụ giúp em vẽ nhanh, sửa lỗi linh hoạt và thiết kế sản phẩm đẹp mắt.',
  },
  {
    id: 'hk1-q30',
    type: 'true-false',
    topicGroup: 'Bài 6–9A: Văn bản & Đồ họa',
    relatedLessonId: 'bai-9a',
    relatedLessonLabel: 'Bài 9A',
    relatedSkillKey: 'hk1-graphics-design',
    prompt: 'Đúng hay Sai: "Khi thiết kế thiệp chúc mừng bằng phần mềm đồ họa, chọn màu chữ tương phản với màu nền sẽ giúp người xem dễ đọc thông điệp hơn."',
    options: ['Đúng', 'Sai'],
    correctIndex: 0,
    explanation:
      'Đúng. Ví dụ nền sáng nên dùng chữ màu đậm (xanh đậm, đỏ thẫm, đen) để lời chúc nổi bật và rõ nét.',
  },
];

// =====================================================================
// BƯỚC 3: THỰC HÀNH TỔNG HỢP HỌC KỲ I (3 NHIỆM VỤ)
// =====================================================================

// Dữ liệu mô phỏng cho Nhiệm vụ 1: Tìm kiếm, chọn nguồn tin & Bản quyền
export interface Hk1KeywordOption {
  id: string;
  text: string;
  isBest: boolean;
  feedback: string;
}

export interface Hk1SearchResultItem {
  id: string;
  title: string;
  domain: string;
  snippet: string;
  authorNote: string;
  isReliable: boolean;
  reason: string;
}

export interface Hk1CopyrightCase {
  id: string;
  statement: string;
  correctLabel: 'allowed' | 'need-credit' | 'violation';
  hint: string;
}

export interface Hk1CitationOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export const HK1_TASK1_KEYWORDS: Hk1KeywordOption[] = [
  {
    id: 'kw-long',
    text: 'hôm nay ở trường em thấy nhiều bạn quên khóa vòi nước nên phải làm sao',
    isBest: false,
    feedback: 'Từ khóa quá dài như câu kể, máy tìm kiếm sẽ khó lọc đúng bài tuyên truyền.',
  },
  {
    id: 'kw-best',
    text: 'bảo vệ tiết kiệm nước sạch học sinh tiểu học',
    isBest: true,
    feedback: 'Chính xác! Từ khóa ngắn gọn, đủ các ý chính: bảo vệ nước sạch + học sinh tiểu học.',
  },
  {
    id: 'kw-vague',
    text: 'nước',
    isBest: false,
    feedback: 'Từ khóa quá chung chung, sẽ ra hàng triệu kết quả không liên quan (nước giải khát, tên nước...).',
  },
];

export const HK1_TASK1_SOURCES: Hk1SearchResultItem[] = [
  {
    id: 'src-edu',
    title: '5 việc làm nhỏ giúp học sinh tiểu học tiết kiệm nước sạch ở trường',
    domain: 'moet.gov.vn • Chuyên mục Giáo dục Môi trường',
    snippet:
      'Khóa chặt vòi sau khi rửa tay, báo ngay cho thầy cô khi thấy ống nước rò rỉ và không xả rác xuống bồn rửa...',
    authorNote: 'Cơ quan biên soạn: Vụ Giáo dục Tiểu học • Cập nhật năm 2026',
    isReliable: true,
    reason: 'Nguồn chính thống của ngành giáo dục, thông tin rõ ràng, phù hợp học sinh lớp 5.',
  },
  {
    id: 'src-ad',
    title: 'SIÊU KHUYẾN MÃI máy lọc nước giảm 70% chỉ hôm nay – Bấm nhận quà!',
    domain: 'khuyenmai-muasam-nhanh.xyz',
    snippet:
      'Mua ngay bình lọc nước siêu tốc trúng thưởng điện thoại, chia sẻ cho 10 bạn để nhận mã giảm giá...',
    authorNote: 'Quảng cáo bán hàng • Không có tác giả kiểm chứng',
    isReliable: false,
    reason: 'Đây là trang quảng cáo bán hàng giật gân, không phải tư liệu học tập đáng tin cậy.',
  },
  {
    id: 'src-env',
    title: 'Tài liệu tuyên truyền: Giữ gìn nguồn nước sạch tại trường học xanh',
    domain: 'monre.gov.vn • Cổng thông tin Tài nguyên và Môi trường',
    snippet:
      'Hướng dẫn tổ chức đội Sao đỏ kiểm tra vòi nước cuối buổi, tái sử dụng nước rửa tay tưới bồn hoa...',
    authorNote: 'Tác giả: Trung tâm Truyền thông Tài nguyên & Môi trường',
    isReliable: true,
    reason: 'Cổng thông tin cơ quan môi trường uy tín, có tác giả và hướng dẫn thiết thực.',
  },
  {
    id: 'src-rumor',
    title: 'Tin đồn gây sốc: Uống nước máy có thể biến thành người khổng lồ?!',
    domain: 'chuyenla-giatgan-999.net',
    snippet:
      'Nghe đồn ở đâu đó có chuyện kỳ lạ chưa ai xác nhận, bấm xem ngay kẻo lỡ...',
    authorNote: 'Ẩn danh • Không có nguồn kiểm chứng',
    isReliable: false,
    reason: 'Tin đồn giật gân, thiếu căn cứ khoa học, không được dùng cho bài tuyên truyền.',
  },
];

export const HK1_TASK1_COPYRIGHT_CASES: Hk1CopyrightCase[] = [
  {
    id: 'cp-1',
    statement: 'Tự vẽ biểu tượng giọt nước bằng phần mềm đồ họa để đưa vào tờ rơi của nhóm mình.',
    correctLabel: 'allowed',
    hint: 'Sản phẩm do chính em sáng tạo nên em được toàn quyền sử dụng.',
  },
  {
    id: 'cp-2',
    statement: 'Dùng ảnh minh họa từ Cổng thông tin Môi trường (cho phép dùng cho mục đích học tập) để minh họa bài tuyên truyền.',
    correctLabel: 'need-credit',
    hint: 'Được sử dụng cho học tập nhưng bắt buộc phải ghi rõ nguồn và tên tác giả.',
  },
  {
    id: 'cp-3',
    statement: 'Sao chép nguyên bài viết của trường khác rồi xóa tên trường họ, ghi tên mình là tác giả.',
    correctLabel: 'violation',
    hint: 'Xóa tên tác giả và nhận bài của người khác làm của mình là hành vi vi phạm bản quyền.',
  },
];

export const HK1_TASK1_CITATIONS: Hk1CitationOption[] = [
  {
    id: 'cit-bad-1',
    text: 'Nguồn: Tìm thấy trên Internet',
    isCorrect: false,
  },
  {
    id: 'cit-good',
    text: 'Nguồn ảnh: Cổng thông tin Tài nguyên và Môi trường (monre.gov.vn) – Tác giả: Trung tâm Truyền thông TN&MT',
    isCorrect: true,
  },
  {
    id: 'cit-bad-2',
    text: 'Không cần ghi nguồn vì đây chỉ là bài tập ở lớp',
    isCorrect: false,
  },
];

// Dữ liệu khởi tạo Nhiệm vụ 2: Cây thư mục mô phỏng (tái sử dụng FileTreeSimulator)
export function createInitialHk1Task2Nodes(): FSNode[] {
  return [
    {
      id: 'hk1-root',
      name: 'HocTap_HK1',
      type: 'folder',
      parentId: null,
    },
    {
      id: 'hk1-f-ontap',
      name: 'OnTap_HK1',
      type: 'folder',
      parentId: 'hk1-root',
    },
    {
      id: 'hk1-f-rac',
      name: 'TapTin_Rac',
      type: 'folder',
      parentId: 'hk1-root',
    },
    {
      id: 'hk1-file-tkb',
      name: 'ThoiKhoaBieu_5A.docx',
      type: 'file',
      fileKind: 'docx',
      parentId: 'hk1-root',
    },
    {
      id: 'hk1-file-bttin',
      name: 'BaiTap_TinHoc5.docx',
      type: 'file',
      fileKind: 'docx',
      parentId: 'hk1-root',
    },
    {
      id: 'hk1-file-poster',
      name: 'Poster_NuocSach.png',
      type: 'file',
      fileKind: 'png',
      parentId: 'hk1-root',
    },
  ];
}

// Dữ liệu khởi tạo Nhiệm vụ 3: Chọn Văn bản (Word) hoặc Đồ họa (Graphics)
export function createInitialHk1WordDoc(): DocDocumentState {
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
    imageSize: 'medium',
  };
}

export function createInitialHk1GraphicsCanvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#ffffff',
    shapes: [],
    strokes: [],
    usedTools: [],
    fileName: 'SanPham_OnTap_HK1.svg',
    saved: false,
  };
}

export interface ReviewHk1WorkspaceState {
  // NV1: Tìm kiếm + Nguồn tin + Bản quyền
  task1KeywordId: string;
  task1SelectedSourceIds: string[];
  task1CopyrightChoices: Record<string, 'allowed' | 'need-credit' | 'violation'>;
  task1CitationId: string;
  // NV2: Cây thư mục
  task2Nodes: FSNode[];
  // NV3: Chọn chế độ Văn bản hoặc Đồ họa
  task3Mode: 'word' | 'graphics';
  task3WordDoc: DocDocumentState;
  task3WordTitle: string;
  task3WordBody: string;
  task3WordFooter: string;
  task3WordBulletEnabled: boolean;
  task3WordImageTheme: Lesson7ImageTheme;
  task3WordImageLabel: string;
  task3WordFileName: string;
  task3WordSaved: boolean;
  task3Canvas: GraphicsCanvasState;
}

export function createInitialReviewHk1WorkspaceState(): ReviewHk1WorkspaceState {
  return {
    task1KeywordId: '',
    task1SelectedSourceIds: [],
    task1CopyrightChoices: {},
    task1CitationId: '',
    task2Nodes: createInitialHk1Task2Nodes(),
    task3Mode: 'word',
    task3WordDoc: createInitialHk1WordDoc(),
    task3WordTitle: 'Góc học tập xanh – sạch – đẹp lớp 5',
    task3WordBody:
      'Bỏ rác đúng nơi quy định sau mỗi giờ ra chơi.\nKhóa vòi nước và tắt quạt điện khi rời khỏi lớp.',
    task3WordFooter: 'Nhóm tuyên truyền lớp 5 – Trường Tiểu học Thuận Giao',
    task3WordBulletEnabled: false,
    task3WordImageTheme: 'green',
    task3WordImageLabel: 'Minh họa trường học xanh – sạch – đẹp',
    task3WordFileName: 'SanPham_HK1_TruongXanh.docx',
    task3WordSaved: false,
    task3Canvas: createInitialHk1GraphicsCanvas(),
  };
}

export interface ReviewHk1TaskDef {
  id: 'task-1' | 'task-2' | 'task-3';
  number: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  shortDesc: string;
  instructions: string[];
  successCriteria: string[];
  hints: HintLevelsContent;
  validate: (state: ReviewHk1WorkspaceState) => ValidationResult;
}

function normalizeFolderName(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[\s_-]+/g, '');
}

export const REVIEW_HK1_TASKS: ReviewHk1TaskDef[] = [
  {
    id: 'task-1',
    number: 1,
    title: 'Tìm kiếm, chọn lọc thông tin đáng tin cậy và tôn trọng bản quyền',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 – Cơ bản',
    shortDesc:
      'Chọn từ khóa hợp lý, lọc 2 nguồn tin uy tín, phân loại tình huống bản quyền và ghi nguồn chuẩn cho bài tuyên truyền "Bảo vệ nước sạch".',
    instructions: [
      'Bước 1: Chọn từ khóa tìm kiếm ngắn gọn, đúng trọng tâm chủ đề bảo vệ nước sạch cho học sinh tiểu học.',
      'Bước 2: Đọc 4 kết quả tìm kiếm mô phỏng và đánh dấu đúng 2 nguồn tin đáng tin cậy (loại bỏ trang quảng cáo và tin đồn).',
      'Bước 3: Phân loại đúng 3 tình huống bản quyền (Được phép / Cần ghi nguồn / Vi phạm).',
      'Bước 4: Chọn cách ghi nguồn ảnh đầy đủ, đúng quy định rồi bấm "Kiểm tra kết quả".',
    ],
    successCriteria: [
      'Chọn đúng từ khóa ngắn gọn, sát nội dung',
      'Chọn đúng đủ 2 nguồn tin chính thống, không chọn trang quảng cáo/tin đồn',
      'Phân loại chính xác cả 3 tình huống bản quyền',
      'Chọn đúng mẫu ghi nguồn có cơ quan cung cấp và tác giả',
    ],
    hints: {
      level1:
        'Em hãy đọc kỹ 4 phần trong bảng nhiệm vụ: Từ khóa tìm kiếm → Nguồn tin đáng tin cậy → Phân loại bản quyền → Mẫu ghi nguồn ảnh.',
      level2:
        'Từ khóa tốt nhất nêu rõ "tiết kiệm nước sạch" và "học sinh tiểu học". Hai nguồn uy tín có tên miền .gov.vn của Bộ Giáo dục và Bộ Tài nguyên – Môi trường.',
      level3:
        'Cụ thể: (1) Chọn từ khóa "bảo vệ tiết kiệm nước sạch học sinh tiểu học"; (2) Chọn 2 trang moet.gov.vn và monre.gov.vn; (3) Tình huống 1: Được phép, Tình huống 2: Cần ghi nguồn, Tình huống 3: Vi phạm; (4) Chọn mẫu ghi nguồn có tên cơ quan và tác giả.',
    },
    validate: (state: ReviewHk1WorkspaceState): ValidationResult => {
      const kwOk = state.task1KeywordId === 'kw-best';

      const reliableIds = HK1_TASK1_SOURCES.filter((s) => s.isReliable).map(
        (s) => s.id
      );
      const selectedSet = new Set(state.task1SelectedSourceIds);
      const sourcesOk =
        state.task1SelectedSourceIds.length === reliableIds.length &&
        reliableIds.every((id) => selectedSet.has(id));

      const copyrightCorrectCount = HK1_TASK1_COPYRIGHT_CASES.filter(
        (c) => state.task1CopyrightChoices[c.id] === c.correctLabel
      ).length;
      const copyrightOk =
        copyrightCorrectCount === HK1_TASK1_COPYRIGHT_CASES.length;

      const citationOk = state.task1CitationId === 'cit-good';

      const steps: ValidationStepResult[] = [
        {
          label: 'Chọn từ khóa tìm kiếm ngắn gọn, đúng trọng tâm',
          done: kwOk,
          errorFeedback:
            'Từ khóa em chọn còn quá dài hoặc quá chung chung. Hãy chọn cụm từ nêu rõ "nước sạch" và "học sinh tiểu học".',
          hintStep:
            'Chọn từ khóa "bảo vệ tiết kiệm nước sạch học sinh tiểu học".',
          skillKey: 'hk1-search-reliable',
          skillLabel: 'Chọn từ khóa tìm kiếm phù hợp',
        },
        {
          label: 'Chọn đúng 2 nguồn tin đáng tin cậy, loại bỏ quảng cáo và tin đồn',
          done: sourcesOk,
          errorFeedback:
            'Em cần chọn đúng 2 nguồn từ cơ quan chính thống (.gov.vn) và bỏ chọn các trang quảng cáo hoặc tin đồn giật gân.',
          hintStep:
            'Đánh dấu 2 trang moet.gov.vn và monre.gov.vn, bỏ chọn các trang còn lại.',
          skillKey: 'hk1-search-reliable',
          skillLabel: 'Đánh giá độ tin cậy của nguồn thông tin',
        },
        {
          label: 'Phân loại chính xác cả 3 tình huống về bản quyền nội dung',
          done: copyrightOk,
          errorFeedback: `Em mới phân loại đúng ${copyrightCorrectCount}/3 tình huống bản quyền. Hãy xem lại: tự vẽ là được phép, dùng ảnh học tập cần ghi nguồn, xóa tên tác giả là vi phạm.`,
          hintStep:
            'Tình huống 1 → Được phép; Tình huống 2 → Cần ghi nguồn; Tình huống 3 → Vi phạm bản quyền.',
          skillKey: 'hk1-copyright-ethics',
          skillLabel: 'Nhận diện hành vi tôn trọng bản quyền',
        },
        {
          label: 'Chọn mẫu ghi nguồn hình ảnh rõ ràng, đầy đủ tác giả và nguồn',
          done: citationOk,
          errorFeedback:
            'Em chưa chọn cách ghi nguồn đầy đủ. Tránh ghi chung chung như "Tìm thấy trên Internet".',
          hintStep:
            'Chọn dòng ghi rõ Cổng thông tin Tài nguyên và Môi trường (monre.gov.vn) và tên tác giả.',
          skillKey: 'hk1-copyright-ethics',
          skillLabel: 'Ghi nguồn trích dẫn đầy đủ',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã kết hợp thành thạo kỹ năng tìm kiếm thông tin đáng tin cậy và tôn trọng bản quyền (Bài 2, 3, 5).'
          : 'Em đã đi đúng hướng rồi! Hãy kiểm tra lại các bước còn chưa đạt và thử lại nhé.',
      };
    },
  },
  {
    id: 'task-2',
    number: 2,
    title: 'Tổ chức tệp và thư mục phục vụ học tập trên Cây thư mục',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 – Vận dụng',
    shortDesc:
      'Sắp xếp lại thư mục HocTap_HK1: tạo 2 thư mục con VanBan và HinhAnh trong OnTap_HK1, di chuyển tệp đúng nhóm và xóa thư mục TapTin_Rac.',
    instructions: [
      'Bước 1: Mở thư mục "OnTap_HK1" và tạo 2 thư mục con có tên "VanBan" và "HinhAnh".',
      'Bước 2: Di chuyển cả 2 tệp văn bản (ThoiKhoaBieu_5A.docx và BaiTap_TinHoc5.docx) vào thư mục "VanBan".',
      'Bước 3: Di chuyển tệp hình ảnh (Poster_NuocSach.png) vào thư mục "HinhAnh".',
      'Bước 4: Xóa thư mục thừa "TapTin_Rac" ở thư mục gốc rồi bấm "Kiểm tra kết quả".',
    ],
    successCriteria: [
      'Có thư mục con "VanBan" nằm bên trong "OnTap_HK1"',
      'Có thư mục con "HinhAnh" nằm bên trong "OnTap_HK1"',
      'Cả 2 tệp .docx nằm trong thư mục "VanBan"',
      'Tệp Poster_NuocSach.png nằm trong thư mục "HinhAnh"',
      'Thư mục "TapTin_Rac" đã được xóa gọn gàng',
    ],
    hints: {
      level1:
        'Em hãy nhấp vào thư mục OnTap_HK1 ở cột bên trái, dùng nút "+ Thư mục mới" để tạo VanBan và HinhAnh, sau đó quay lại thư mục gốc để di chuyển tệp.',
      level2:
        'Trong công cụ Cây thư mục, nhấp vào biểu tượng Di chuyển trên từng tệp để chuyển 2 tệp .docx vào VanBan và tệp .png vào HinhAnh. Đừng quên xóa thư mục TapTin_Rac.',
      level3:
        'Trình tự nhanh: (1) Mở OnTap_HK1 → tạo "VanBan" và "HinhAnh"; (2) Mở HocTap_HK1 → di chuyển ThoiKhoaBieu_5A.docx và BaiTap_TinHoc5.docx vào VanBan; (3) Di chuyển Poster_NuocSach.png vào HinhAnh; (4) Xóa TapTin_Rac.',
    },
    validate: (state: ReviewHk1WorkspaceState): ValidationResult => {
      const nodes = state.task2Nodes;
      const onTapFolder = nodes.find(
        (n) =>
          n.type === 'folder' &&
          normalizeFolderName(n.name) === 'ontaphk1'
      );
      const vanBanFolder = onTapFolder
        ? nodes.find(
            (n) =>
              n.type === 'folder' &&
              n.parentId === onTapFolder.id &&
              normalizeFolderName(n.name) === 'vanban'
          )
        : undefined;
      const hinhAnhFolder = onTapFolder
        ? nodes.find(
            (n) =>
              n.type === 'folder' &&
              n.parentId === onTapFolder.id &&
              normalizeFolderName(n.name) === 'hinhanh'
          )
        : undefined;

      const tkbFile = nodes.find((n) => n.id === 'hk1-file-tkb');
      const btFile = nodes.find((n) => n.id === 'hk1-file-bttin');
      const posterFile = nodes.find((n) => n.id === 'hk1-file-poster');
      const racFolder = nodes.find(
        (n) =>
          n.id === 'hk1-f-rac' ||
          (n.type === 'folder' && normalizeFolderName(n.name) === 'taptinrac')
      );

      const docsInVanBan = Boolean(
        vanBanFolder &&
          tkbFile &&
          btFile &&
          tkbFile.parentId === vanBanFolder.id &&
          btFile.parentId === vanBanFolder.id
      );
      const imgInHinhAnh = Boolean(
        hinhAnhFolder && posterFile && posterFile.parentId === hinhAnhFolder.id
      );
      const racDeleted = !racFolder;

      const steps: ValidationStepResult[] = [
        {
          label: 'Tạo thư mục con "VanBan" bên trong "OnTap_HK1"',
          done: Boolean(vanBanFolder),
          errorFeedback:
            'Chưa thấy thư mục con "VanBan" bên trong "OnTap_HK1". Em nhớ mở thư mục OnTap_HK1 trước khi bấm tạo thư mục mới nhé.',
          hintStep: 'Mở OnTap_HK1 → bấm "+ Thư mục mới" → nhập tên "VanBan".',
          skillKey: 'hk1-folder-organize',
          skillLabel: 'Tạo thư mục con đúng vị trí',
        },
        {
          label: 'Tạo thư mục con "HinhAnh" bên trong "OnTap_HK1"',
          done: Boolean(hinhAnhFolder),
          errorFeedback:
            'Chưa thấy thư mục con "HinhAnh" bên trong "OnTap_HK1".',
          hintStep: 'Mở OnTap_HK1 → bấm "+ Thư mục mới" → nhập tên "HinhAnh".',
          skillKey: 'hk1-folder-organize',
          skillLabel: 'Tạo thư mục con đúng vị trí',
        },
        {
          label: 'Di chuyển 2 tệp văn bản (.docx) vào thư mục "VanBan"',
          done: docsInVanBan,
          errorFeedback:
            'Cả hai tệp ThoiKhoaBieu_5A.docx và BaiTap_TinHoc5.docx cần được di chuyển vào bên trong thư mục VanBan.',
          hintStep:
            'Chọn từng tệp .docx ở thư mục gốc và bấm nút Di chuyển đến "VanBan".',
          skillKey: 'hk1-folder-organize',
          skillLabel: 'Phân loại và di chuyển tệp đúng thư mục',
        },
        {
          label: 'Di chuyển tệp "Poster_NuocSach.png" vào thư mục "HinhAnh"',
          done: imgInHinhAnh,
          errorFeedback:
            'Tệp hình ảnh Poster_NuocSach.png chưa nằm trong thư mục HinhAnh.',
          hintStep:
            'Chọn Poster_NuocSach.png và bấm nút Di chuyển đến "HinhAnh".',
          skillKey: 'hk1-folder-organize',
          skillLabel: 'Phân loại và di chuyển tệp hình ảnh',
        },
        {
          label: 'Xóa thư mục không dùng "TapTin_Rac"',
          done: racDeleted,
          errorFeedback:
            'Thư mục TapTin_Rac vẫn còn ở thư mục gốc. Em hãy xóa nó để cây thư mục gọn gàng hơn.',
          hintStep: 'Ở thư mục HocTap_HK1, bấm nút Xóa trên thư mục TapTin_Rac.',
          skillKey: 'hk1-folder-organize',
          skillLabel: 'Dọn dẹp thư mục thừa trên cây thư mục',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Cây thư mục ôn tập Học kỳ I của em đã rất gọn gàng, khoa học và dễ tìm kiếm.'
          : 'Cây thư mục còn vài chi tiết chưa khớp yêu cầu. Em xem lại từng bước gợi ý của Robot Bít Bốp nhé!',
      };
    },
  },
  {
    id: 'task-3',
    number: 3,
    title: 'Tạo sản phẩm văn bản hoặc đồ họa đơn giản theo yêu cầu',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 – Nâng cao',
    shortDesc:
      'Em được chọn 1 trong 2 xưởng sáng tạo: (A) Tạo tờ tin định dạng đẹp + chèn ảnh bằng Trình soạn thảo văn bản (Bài 6–7), HOẶC (B) Vẽ thiệp/áp phích có hình, màu, chữ và lưu sản phẩm bằng Phần mềm đồ họa (Bài 8A–9A).',
    instructions: [
      'Bước 1: Chọn chế độ sản phẩm em muốn thực hiện: "Sản phẩm Văn bản" hoặc "Sản phẩm Đồ họa".',
      'Nếu chọn Văn bản: Định dạng Tiêu đề (In đậm, căn giữa, cỡ ≥ 20, màu khác đen), bật danh sách gạch đầu dòng cho thân bài (≥ 2 ý), chèn ảnh và bố trí ảnh (khác Trong dòng), đặt tên tệp .docx rồi bấm Lưu tệp.',
      'Nếu chọn Đồ họa: Vẽ ít nhất 3 hình khối (từ 2 loại hình trở lên), tô màu nền hoặc hình hài hòa, dùng công cụ Chữ (Text) viết thông điệp (≥ 5 kí tự), đặt tên tệp rồi bấm Lưu sản phẩm.',
      'Bước cuối: Bấm "Kiểm tra kết quả" để Robot Bít Bốp chấm sản phẩm của em.',
    ],
    successCriteria: [
      'Hoàn thành đầy đủ bố cục sản phẩm theo chế độ đã chọn (Văn bản hoặc Đồ họa)',
      'Định dạng kí tự/màu sắc hài hòa, dễ đọc và nổi bật thông điệp',
      'Bố trí hình ảnh hoặc các hình vẽ cân đối, đúng chủ đề',
      'Đặt tên tệp hợp lệ và thực hiện thao tác Lưu sản phẩm',
    ],
    hints: {
      level1:
        'Em có thể chọn 1 trong 2 chế độ: Văn bản hoặc Đồ họa. Hãy hoàn thành đủ 4 tiêu chí của chế độ đang mở và nhớ bấm nút Lưu tệp trước khi chấm điểm!',
      level2:
        'Với Văn bản: chọn khối Tiêu đề → bật B, Căn giữa, cỡ 20/24, chọn màu Xanh/Đỏ/Xanh lá → bật Gạch đầu dòng cho thân bài → bấm Chèn hình ảnh và chọn kiểu Bao quanh trái/phải hoặc Trên và dưới → bấm Lưu tệp. Với Đồ họa: vẽ ít nhất 3 hình thuộc ≥ 2 loại, tô màu, thêm Chữ (Text) rồi bấm Lưu sản phẩm.',
      level3:
        'Kiểm tra nhanh trước khi bấm Chấm: (1) Đã có đủ định dạng chữ / hình vẽ chưa? (2) Đã chèn hình ảnh & đổi kiểu bố trí (Văn bản) hoặc thêm chữ thông điệp (Đồ họa) chưa? (3) Nút "Lưu tệp" đã báo "Đã lưu" chưa?',
    },
    validate: (state: ReviewHk1WorkspaceState): ValidationResult => {
      if (state.task3Mode === 'word') {
        const doc = state.task3WordDoc;
        const titleClean = state.task3WordTitle.trim();
        const bodyLines = state.task3WordBody
          .split('\n')
          .map((l) => l.trim())
          .filter((l) => l.length > 0);

        const titleFormatted =
          titleClean.length >= 8 &&
          doc.titleStyle.bold &&
          doc.titleStyle.align === 'center' &&
          doc.titleStyle.fontSize >= 20 &&
          doc.titleStyle.color !== '#0f172a';

        const bodyStructured =
          bodyLines.length >= 2 && state.task3WordBulletEnabled;

        const imageConfigured =
          doc.imageInserted && doc.imageWrap !== 'inline';

        const fileSavedOk =
          state.task3WordSaved &&
          state.task3WordFileName.trim().length >= 4 &&
          state.task3WordFileName.trim().toLowerCase().endsWith('.docx');

        const steps: ValidationStepResult[] = [
          {
            label:
              'Văn bản: Định dạng Tiêu đề nổi bật (In đậm, căn giữa, cỡ ≥ 20, màu khác đen)',
            done: titleFormatted,
            errorFeedback:
              'Tiêu đề văn bản chưa đủ định dạng nổi bật. Em chọn khối Tiêu đề rồi bật In đậm (B), Căn giữa, cỡ chữ 20 hoặc 24 và chọn màu chữ xanh/đỏ/xanh lá nhé.',
            hintStep:
              'Nhấp chọn "Tiêu đề" trong trình soạn thảo → Bật B, Căn giữa, Cỡ 20+, chọn màu khác Đen.',
            skillKey: 'hk1-word-format',
            skillLabel: 'Định dạng kí tự và căn lề tiêu đề văn bản',
          },
          {
            label:
              'Văn bản: Thân bài có ít nhất 2 ý rõ ràng và bật danh sách gạch đầu dòng',
            done: bodyStructured,
            errorFeedback:
              'Thân bài cần có tối thiểu 2 dòng nội dung và bật nút "Danh sách gạch đầu dòng" để trình bày mạch lạc.',
            hintStep:
              'Giữ hoặc nhập ít nhất 2 dòng ở phần Thân bài rồi bấm nút "Gạch đầu dòng".',
            skillKey: 'hk1-word-format',
            skillLabel: 'Trình bày danh sách liệt kê trong văn bản',
          },
          {
            label:
              'Văn bản: Chèn hình ảnh minh họa và bố trí kiểu Bao quanh chữ hoặc Trên – dưới',
            done: imageConfigured,
            errorFeedback:
              'Em cần chèn hình ảnh minh họa vào văn bản và chọn kiểu bố trí khác "Trong dòng" (ví dụ Bao quanh trái/phải hoặc Trên và dưới).',
            hintStep:
              'Bấm "Chèn hình ảnh" rồi chọn kiểu bố trí "Bao quanh chữ (Trái/Phải)" hoặc "Trên và dưới".',
            skillKey: 'hk1-word-format',
            skillLabel: 'Chèn và bố trí hình ảnh trong văn bản',
          },
          {
            label: 'Văn bản: Đặt tên tệp đuôi .docx và bấm Lưu tệp',
            done: fileSavedOk,
            errorFeedback:
              'Em chưa lưu tệp văn bản (hoặc tên tệp chưa có đuôi .docx). Hãy kiểm tra ô tên tệp và bấm nút "Lưu tệp".',
            hintStep:
              'Đặt tên tệp kết thúc bằng .docx (ví dụ SanPham_HK1_TruongXanh.docx) rồi bấm "Lưu tệp".',
            skillKey: 'hk1-word-format',
            skillLabel: 'Lưu sản phẩm văn bản đúng tên tệp',
          },
        ];

        const passed = steps.every((s) => s.done);
        return {
          passed,
          steps,
          summaryMessage: passed
            ? 'Tuyệt vời! Sản phẩm văn bản tổng hợp Học kỳ I của em đã đủ tiêu đề nổi bật, danh sách rõ ràng, hình ảnh đẹp và được lưu gọn gàng.'
            : 'Sản phẩm văn bản còn một vài mục chưa hoàn thiện. Em xem chi tiết bên dưới để chỉnh sửa nhé!',
        };
      }

      // Chế độ Đồ họa (Bài 8A–9A)
      const canvas = state.task3Canvas;
      const nonTextShapes = canvas.shapes.filter((s) => s.type !== 'text');
      const distinctShapeTypes = new Set(nonTextShapes.map((s) => s.type));
      const shapesOk = nonTextShapes.length >= 3 && distinctShapeTypes.size >= 2;

      const coloredShapesCount = nonTextShapes.filter(
        (s) => s.fill && s.fill !== 'none' && s.fill.toLowerCase() !== '#ffffff'
      ).length;
      const colorOk =
        canvas.backgroundColor.toLowerCase() !== '#ffffff' ||
        coloredShapesCount >= 2;

      const textShapes = canvas.shapes.filter(
        (s) => s.type === 'text' && (s.text || '').trim().length >= 5
      );
      const textOk = textShapes.length >= 1;

      const savedOk =
        canvas.saved && canvas.fileName.trim().length >= 4;

      const steps: ValidationStepResult[] = [
        {
          label:
            'Đồ họa: Vẽ ít nhất 3 hình khối và kết hợp từ 2 loại hình trở lên',
          done: shapesOk,
          errorFeedback: `Em hiện vẽ ${nonTextShapes.length} hình thuộc ${distinctShapeTypes.size} loại. Cần ít nhất 3 hình từ 2 loại hình khác nhau (ví dụ Hình chữ nhật, Hình tròn, Ngôi sao...).`,
          hintStep:
            'Chọn các công cụ vẽ hình (Chữ nhật, Tròn, Tam giác, Ngôi sao...) và kéo vẽ ít nhất 3 hình trên trang vẽ.',
          skillKey: 'hk1-graphics-design',
          skillLabel: 'Kết hợp các hình khối cơ bản trên phần mềm đồ họa',
        },
        {
          label:
            'Đồ họa: Tô màu nền hoặc tô màu ít nhất 2 hình khối hài hòa',
          done: colorOk,
          errorFeedback:
            'Sản phẩm của em cần thêm màu sắc (tô màu nền trang vẽ hoặc tô màu cho ít nhất 2 hình khối).',
          hintStep:
            'Chọn màu trên bảng màu rồi dùng Thùng tô màu để đổ màu cho nền hoặc các hình vẽ.',
          skillKey: 'hk1-graphics-design',
          skillLabel: 'Phối màu nền và màu hình vẽ hài hòa',
        },
        {
          label:
            'Đồ họa: Dùng công cụ Chữ (Text) chèn lời chúc / thông điệp (≥ 5 kí tự)',
          done: textOk,
          errorFeedback:
            'Chưa thấy dòng chữ thông điệp trên sản phẩm đồ họa. Em hãy chọn công cụ Chữ (A), nhập thông điệp rồi nhấp lên trang vẽ.',
          hintStep:
            'Chọn công cụ "Chữ (A)", nhập lời chúc (ví dụ "Yêu trường lớp em") rồi bấm vào vị trí muốn đặt chữ.',
          skillKey: 'hk1-graphics-design',
          skillLabel: 'Chèn chữ thông điệp vào sản phẩm đồ họa',
        },
        {
          label: 'Đồ họa: Đặt tên tệp hợp lệ và bấm Lưu sản phẩm',
          done: savedOk,
          errorFeedback:
            'Em chưa bấm Lưu sản phẩm đồ họa. Hãy nhập tên tệp gợi nhớ rồi bấm nút "Lưu tệp" trên thanh công cụ.',
          hintStep:
            'Kiểm tra tên tệp (ví dụ SanPham_OnTap_HK1.svg) rồi bấm nút "Lưu tệp".',
          skillKey: 'hk1-graphics-design',
          skillLabel: 'Lưu trữ sản phẩm đồ họa số',
        },
      ];

      const passed = steps.every((s) => s.done);
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Sản phẩm đồ họa Học kỳ I của em đã đầy đủ hình khối, màu sắc hài hòa, thông điệp rõ ràng và đã được lưu lại.'
          : 'Sản phẩm đồ họa còn vài chi tiết cần bổ sung. Em xem gợi ý bên dưới để hoàn thiện nhé!',
      };
    },
  },
];

export function createInitialReviewHk1TaskProgressMap(): Record<
  string,
  TaskProgress
> {
  const map: Record<string, TaskProgress> = {};
  for (const t of REVIEW_HK1_TASKS) {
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
// BƯỚC 4: TỰ ĐÁNH GIÁ HỌC KỲ I (6 KỸ NĂNG + 5 CÂU HỎI NHANH)
// =====================================================================
export const REVIEW_HK1_SELF_CHECK_SKILLS: ReviewSelfCheckSkillItem[] = [
  {
    id: 'hk1-sc-1',
    skillKey: 'hk1-computer-ai-resp',
    statement:
      'Em nêu được những việc máy tính làm được trong học tập và biết dùng công cụ số, AI trung thực, an toàn.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Chủ đề 1',
    relatedLessonId: 'bai-1',
    relatedLessonLabel: 'Bài 1',
  },
  {
    id: 'hk1-sc-2',
    skillKey: 'hk1-search-reliable',
    statement:
      'Em biết chọn từ khóa ngắn gọn, sử dụng ô tìm kiếm và chọn nguồn thông tin đáng tin cậy.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 1',
    relatedLessonId: 'bai-3',
    relatedLessonLabel: 'Bài 3',
  },
  {
    id: 'hk1-sc-3',
    skillKey: 'hk1-folder-organize',
    statement:
      'Em tự tạo thư mục con, di chuyển tệp đúng nhóm môn học và xóa thư mục thừa trên cây thư mục.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 2',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
  },
  {
    id: 'hk1-sc-4',
    skillKey: 'hk1-copyright-ethics',
    statement:
      'Em phân biệt được hành vi tôn trọng hay vi phạm bản quyền và biết ghi rõ nguồn, tác giả khi trích dẫn.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 1',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
  },
  {
    id: 'hk1-sc-5',
    skillKey: 'hk1-word-format',
    statement:
      'Em định dạng được kí tự (phông, cỡ, kiểu, màu chữ), căn lề, chèn và bố trí hình ảnh trong văn bản.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 3',
    relatedLessonId: 'bai-6',
    relatedLessonLabel: 'Bài 6',
  },
  {
    id: 'hk1-sc-6',
    skillKey: 'hk1-graphics-design',
    statement:
      'Em kết hợp được các công cụ vẽ hình, tô màu, chèn chữ và lưu tệp sản phẩm trên phần mềm đồ họa.',
    reviewTab: 'tasks',
    reviewLabel: 'Làm lại NV 3',
    relatedLessonId: 'bai-9a',
    relatedLessonLabel: 'Bài 9A',
  },
];

export const REVIEW_HK1_FINAL_QUIZ: ReviewSelfQuizQuestionItem[] = [
  {
    id: 'hk1-fq-1',
    prompt:
      'Để tìm tài liệu chính xác cho bài thuyết trình về bảo vệ cây xanh, em nên làm bước nào trước khi chọn bài viết?',
    options: [
      'Đặt từ khóa ngắn gọn và kiểm tra xem trang web có phải nguồn uy tín hay không',
      'Bấm ngay vào trang quảng cáo đầu tiên hiện trên màn hình',
      'Chép một đoạn bình luận ẩn danh bất kì rồi nộp luôn',
    ],
    correctIndex: 0,
    explanation:
      'Đặt từ khóa đúng trọng tâm và kiểm tra độ tin cậy của nguồn giúp em có thông tin chính xác (Bài 2–3).',
    relatedSkillKey: 'hk1-search-reliable',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 1',
    relatedLessonId: 'bai-3',
    relatedLessonLabel: 'Bài 3',
  },
  {
    id: 'hk1-fq-2',
    prompt:
      'Tệp "ThiepChucMung.png" đang nằm nhầm trong thư mục "Toan". Cách xử lý gọn gàng nhất là gì?',
    options: [
      'Di chuyển tệp sang thư mục "HinhAnh"',
      'Xóa luôn thư mục "Toan"',
      'Sao chép thêm 2 bản nữa vào thư mục "Toan"',
    ],
    correctIndex: 0,
    explanation:
      'Di chuyển tệp sang đúng thư mục HinhAnh giúp cây thư mục khoa học và không tạo bản trùng (Bài 4).',
    relatedSkillKey: 'hk1-folder-organize',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 2',
    relatedLessonId: 'bai-4',
    relatedLessonLabel: 'Bài 4',
  },
  {
    id: 'hk1-fq-3',
    prompt:
      'Khi đưa một bức ảnh minh họa từ trang web giáo dục vào bài báo tường của lớp, em cần làm gì để tôn trọng bản quyền?',
    options: [
      'Ghi rõ nguồn trang web và tên tác giả (nếu có) ngay dưới bức ảnh',
      'Cắt bỏ phần tên tác giả để bức ảnh trông gọn hơn',
      'Ghi tên mình là người chụp bức ảnh đó',
    ],
    correctIndex: 0,
    explanation:
      'Ghi rõ nguồn và tên tác giả là quy tắc quan trọng để tôn trọng bản quyền nội dung thông tin (Bài 5).',
    relatedSkillKey: 'hk1-copyright-ethics',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 1',
    relatedLessonId: 'bai-5',
    relatedLessonLabel: 'Bài 5',
  },
  {
    id: 'hk1-fq-4',
    prompt:
      'Muốn dòng tiêu đề văn bản đã gõ sẵn chuyển sang chữ in đậm và màu xanh dương, thao tác đúng là gì?',
    options: [
      'Chọn (bôi đen) dòng tiêu đề trước, sau đó bấm nút B và chọn màu xanh dương',
      'Bấm nút B trước rồi xóa dòng tiêu đề đi',
      'Chỉ cần đổi tên tệp văn bản sang chữ hoa',
    ],
    correctIndex: 0,
    explanation:
      'Khi định dạng văn bản đã nhập, luôn chọn (bôi đen) phần chữ trước rồi mới bấm lệnh định dạng (Bài 6–7).',
    relatedSkillKey: 'hk1-word-format',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 3',
    relatedLessonId: 'bai-6',
    relatedLessonLabel: 'Bài 6',
  },
  {
    id: 'hk1-fq-5',
    prompt:
      'Trong phần mềm đồ họa, để viết câu chúc mừng lên tấm thiệp và giúp người xem dễ đọc, em nên chọn công cụ và màu sắc như thế nào?',
    options: [
      'Dùng công cụ Chữ (Text) và chọn màu chữ tương phản rõ với màu nền thiệp',
      'Dùng công cụ Tẩy để viết chữ lên nền trắng',
      'Chọn màu chữ trùng đúng màu nền để tấm thiệp đồng màu',
    ],
    correctIndex: 0,
    explanation:
      'Công cụ Chữ kết hợp màu chữ tương phản với nền giúp thông điệp trên sản phẩm đồ họa rõ đẹp (Bài 8A–9A).',
    relatedSkillKey: 'hk1-graphics-design',
    reviewTab: 'tasks',
    reviewLabel: 'Ôn lại NV 3',
    relatedLessonId: 'bai-9a',
    relatedLessonLabel: 'Bài 9A',
  },
];
