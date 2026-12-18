import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';

export const LESSON_2_CRITERIA_VERSION = 'bai-2-v1';

export type Lesson2SkillKey =
  | 'l2-website-parts'
  | 'l2-choose-keyword'
  | 'l2-search-navigate'
  | 'l2-extract-info'
  | 'l2-verify-safe';

export interface Lesson2SkillDef {
  key: Lesson2SkillKey;
  label: string;
  description: string;
}

export const LESSON_2_SKILLS: Lesson2SkillDef[] = [
  {
    key: 'l2-website-parts',
    label: 'Nhận biết thành phần của website',
    description:
      'Xác định được thanh địa chỉ, bảng chọn danh mục, ô tìm kiếm và vùng nội dung bài viết trên website.',
  },
  {
    key: 'l2-choose-keyword',
    label: 'Lựa chọn từ khóa ngắn gọn, đúng trọng tâm',
    description:
      'Đặt từ khóa phù hợp với câu hỏi cần tìm thay vì gõ cả câu dài hoặc từ quá chung chung.',
  },
  {
    key: 'l2-search-navigate',
    label: 'Sử dụng ô tìm kiếm và bảng chọn danh mục',
    description:
      'Tìm được đúng bài viết trên website bằng cách nhập từ khóa vào ô tìm kiếm hoặc mở bảng chọn danh mục.',
  },
  {
    key: 'l2-extract-info',
    label: 'Đọc chọn lọc và trích xuất đúng thông tin',
    description:
      'Mở bài viết tìm được, đọc kĩ nội dung và lấy đúng số liệu, sự kiện trả lời yêu cầu học tập.',
  },
  {
    key: 'l2-verify-safe',
    label: 'Phân biệt nội dung chính thống và duyệt web an toàn',
    description:
      'Tránh nhấp vào quảng cáo, tin đồn chưa kiểm chứng; chỉ chọn nguồn bài viết đáng tin cậy.',
  },
];

// ===== WEBSITE MÔ PHỎNG DÙNG CHUNG CHO BÀI 2 =====
export type SimWebCategoryId =
  | 'all'
  | 'khoa-hoc'
  | 'lich-su'
  | 'an-toan'
  | 'doi-vien';

export interface SimWebCategory {
  id: SimWebCategoryId;
  label: string;
  shortDesc: string;
}

export const SIM_WEB_CATEGORIES: SimWebCategory[] = [
  {
    id: 'all',
    label: 'Trang chủ',
    shortDesc: 'Tất cả bài viết nổi bật',
  },
  {
    id: 'khoa-hoc',
    label: 'Khám phá khoa học',
    shortDesc: 'Vũ trụ, tự nhiên, thí nghiệm vui',
  },
  {
    id: 'lich-su',
    label: 'Lịch sử – Địa lí',
    shortDesc: 'Di sản, danh lam, truyền thống Việt Nam',
  },
  {
    id: 'an-toan',
    label: 'An toàn Internet',
    shortDesc: 'Kỹ năng tìm kiếm và bảo vệ bản thân trực tuyến',
  },
  {
    id: 'doi-vien',
    label: 'Hoạt động Đội',
    shortDesc: 'Phong trào thiếu nhi, báo tường, kế hoạch nhỏ',
  },
];

export interface SimWebArticle {
  id: string;
  title: string;
  category: Exclude<SimWebCategoryId, 'all'>;
  categoryLabel: string;
  summary: string;
  paragraphs: string[];
  keyFacts: string[];
  authorSource: string;
  publishedDate: string;
  keywords: string[];
  isDistractor?: boolean;
  distractorTag?: string;
}

export const SIM_WEB_ARTICLES: SimWebArticle[] = [
  {
    id: 'art-he-mat-troi',
    title: 'Hệ Mặt Trời có bao nhiêu hành tinh?',
    category: 'khoa-hoc',
    categoryLabel: 'Khám phá khoa học',
    summary:
      'Cùng tìm hiểu số lượng hành tinh trong Hệ Mặt Trời và hành tinh có kích thước lớn nhất.',
    paragraphs: [
      'Hệ Mặt Trời của chúng ta gồm Mặt Trời ở trung tâm và 8 hành tinh quay xung quanh theo quỹ đạo ổn định: Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa, Sao Mộc, Sao Thổ, Sao Thiên Vương và Sao Hải Vương.',
      'Trong 8 hành tinh này, Sao Thủy nằm gần Mặt Trời nhất, Trái Đất là hành tinh thứ 3 và là nơi có sự sống phong phú. Sao Mộc là hành tinh có kích thước lớn nhất trong toàn bộ Hệ Mặt Trời.',
    ],
    keyFacts: [
      'Số lượng hành tinh: 8 hành tinh',
      'Hành tinh lớn nhất: Sao Mộc',
      'Hành tinh gần Mặt Trời nhất: Sao Thủy',
    ],
    authorSource: 'Ban Khoa học Thiếu nhi · thieunhi-khoahoc.edu.vn',
    publishedDate: '12/10/2026',
    keywords: [
      'hệ mặt trời',
      'hành tinh',
      'sao mộc',
      'sao thủy',
      'trái đất',
      'vũ trụ',
      'khoa học',
    ],
  },
  {
    id: 'art-vong-tuan-hoan-nuoc',
    title: 'Vòng tuần hoàn của nước trong tự nhiên',
    category: 'khoa-hoc',
    categoryLabel: 'Khám phá khoa học',
    summary:
      'Giải thích ngắn gọn 3 bước chính giúp nước luôn luân chuyển giữa sông biển, bầu trời và mặt đất.',
    paragraphs: [
      'Dưới ánh nắng Mặt Trời, nước từ sông, hồ và biển bốc hơi thành hơi nước bay lên cao. Đây là quá trình bốc hơi.',
      'Lên cao gặp lạnh, hơi nước ngưng tụ thành những hạt nước nhỏ li ti tạo thành đám mây. Khi các giọt nước đủ nặng, chúng rơi xuống mặt đất thành mưa và chảy về sông suối.',
    ],
    keyFacts: [
      'Bước 1: Bốc hơi dưới ánh nắng Mặt Trời',
      'Bước 2: Ngưng tụ tạo thành mây',
      'Bước 3: Mưa rơi trở lại mặt đất',
    ],
    authorSource: 'Tủ sách Khoa học lớp 5 · thieunhi-khoahoc.edu.vn',
    publishedDate: '05/10/2026',
    keywords: ['vòng tuần hoàn của nước', 'nước', 'bốc hơi', 'ngưng tụ', 'mưa', 'mây'],
  },
  {
    id: 'art-vinh-ha-long',
    title: 'Vịnh Hạ Long – Di sản thiên nhiên thế giới',
    category: 'lich-su',
    categoryLabel: 'Lịch sử – Địa lí',
    summary:
      'Thông tin chính xác về vị trí địa lí, số lượng đảo và mốc thời gian Vịnh Hạ Long được UNESCO công nhận.',
    paragraphs: [
      'Vịnh Hạ Long nằm ở vùng biển phía Đông Bắc Việt Nam, thuộc tỉnh Quảng Ninh. Nơi đây nổi tiếng với làn nước xanh biếc và hơn 1.600 hòn đảo đá vôi lớn nhỏ mang nhiều hình dáng kì thú.',
      'Nhờ giá trị thẩm mĩ và địa chất đặc biệt, Vịnh Hạ Long được tổ chức UNESCO công nhận là Di sản thiên nhiên thế giới lần đầu tiên vào năm 1994.',
    ],
    keyFacts: [
      'Thuộc tỉnh: Quảng Ninh',
      'Số lượng đảo: hơn 1.600 hòn đảo',
      'Năm UNESCO công nhận lần đầu: 1994',
    ],
    authorSource: 'Chuyên mục Em yêu Tổ quốc · thieunhi-khoahoc.edu.vn',
    publishedDate: '28/09/2026',
    keywords: [
      'vịnh hạ long',
      'hạ long',
      'quảng ninh',
      'di sản',
      'unesco',
      '1994',
      'địa lí',
    ],
  },
  {
    id: 'art-van-mieu',
    title: 'Văn Miếu – Quốc Tử Giám: Trường đại học đầu tiên của Việt Nam',
    category: 'lich-su',
    categoryLabel: 'Lịch sử – Địa lí',
    summary:
      'Tìm hiểu năm xây dựng Văn Miếu và năm thành lập Quốc Tử Giám tại Thủ đô Hà Nội.',
    paragraphs: [
      'Văn Miếu được xây dựng vào năm 1070 tại kinh thành Thăng Long (nay là Hà Nội) dưới triều vua Lý Thánh Tông để tôn vinh truyền thống hiếu học.',
      'Đến năm 1076, vua Lý Nhân Tông cho lập Quốc Tử Giám ngay bên cạnh Văn Miếu. Đây được xem là trường đại học đầu tiên của nước Việt Nam ta.',
    ],
    keyFacts: [
      'Địa điểm: Hà Nội',
      'Năm xây dựng Văn Miếu: 1070',
      'Năm thành lập Quốc Tử Giám: 1076',
    ],
    authorSource: 'Chuyên mục Em yêu Tổ quốc · thieunhi-khoahoc.edu.vn',
    publishedDate: '01/10/2026',
    keywords: [
      'văn miếu',
      'quốc tử giám',
      'trường đại học',
      '1070',
      '1076',
      'hà nội',
      'lịch sử',
    ],
  },
  {
    id: 'art-an-toan-internet',
    title: '5 quy tắc giữ an toàn khi tìm kiếm trên Internet',
    category: 'an-toan',
    categoryLabel: 'An toàn Internet',
    summary:
      'Hướng dẫn học sinh tiểu học cách bảo vệ thông tin cá nhân và tránh các liên kết quảng cáo độc hại.',
    paragraphs: [
      'Khi tìm kiếm thông tin trên website, học sinh cần ghi nhớ: không nhập họ tên thật, địa chỉ nhà hay số điện thoại vào các biểu mẫu lạ; luôn đóng ngay những khung quảng cáo nhấp nháy hứa tặng quà hoặc trúng thưởng.',
      'Nếu gặp trang web có nội dung lạ hoặc yêu cầu tải tệp không rõ nguồn gốc, em hãy tắt trang đó và báo ngay cho thầy cô hoặc bố mẹ để được hỗ trợ.',
    ],
    keyFacts: [
      'Không chia sẻ thông tin cá nhân cho người lạ',
      'Không nhấp vào quảng cáo trúng thưởng, nhận quà miễn phí',
      'Hỏi ý kiến thầy cô, bố mẹ khi thấy trang web đáng ngờ',
    ],
    authorSource: 'Góc Tin học an toàn · thieunhi-khoahoc.edu.vn',
    publishedDate: '15/10/2026',
    keywords: [
      'an toàn internet',
      'quy tắc an toàn',
      'quảng cáo',
      'trúng thưởng',
      'bảo vệ',
      'mật khẩu',
      'an toàn',
    ],
  },
  {
    id: 'art-meo-tu-khoa',
    title: 'Mẹo chọn từ khóa ngắn gọn khi tìm kiếm trên website',
    category: 'an-toan',
    categoryLabel: 'An toàn Internet',
    summary:
      'Làm sao để tìm thấy đúng bài viết chỉ sau một lần bấm tìm kiếm? Hãy xem 3 mẹo nhỏ dễ nhớ.',
    paragraphs: [
      'Khi dùng ô tìm kiếm trên một website, em nên nhập từ khóa ngắn gọn gồm 2 đến 4 từ thể hiện đúng chủ đề cần tìm, ví dụ "Vịnh Hạ Long" thay vì gõ cả câu dài "Cho em hỏi Vịnh Hạ Long nằm ở đâu ạ".',
      'Ngoài ra, em có thể bấm trực tiếp vào bảng chọn danh mục trên thanh menu để thu hẹp phạm vi bài viết theo từng môn học.',
    ],
    keyFacts: [
      'Dùng từ khóa ngắn gọn 2–4 từ khóa chính',
      'Không cần gõ cả câu hỏi dài dòng',
      'Kết hợp bảng chọn danh mục để lọc nhanh hơn',
    ],
    authorSource: 'Góc Tin học an toàn · thieunhi-khoahoc.edu.vn',
    publishedDate: '11/10/2026',
    keywords: ['từ khóa', 'ô tìm kiếm', 'mẹo tìm kiếm', 'bảng chọn', 'website'],
  },
  {
    id: 'art-bao-tuong-20-11',
    title: 'Hướng dẫn làm báo tường chào mừng Ngày Nhà giáo Việt Nam 20/11',
    category: 'doi-vien',
    categoryLabel: 'Hoạt động Đội',
    summary:
      'Thông báo thể lệ, kích thước tờ báo tường và hạn nộp của Liên đội trường tiểu học.',
    paragraphs: [
      'Nhân dịp kỉ niệm Ngày Nhà giáo Việt Nam 20/11, Liên đội phát động hội thi làm báo tường với chủ đề "Nhớ ơn thầy cô". Mỗi lớp thực hiện 1 tờ báo tường trên giấy khổ A0, trình bày sạch đẹp gồm xã luận, thơ, truyện ngắn và tranh vẽ.',
      'Các lớp hoàn thiện và nộp bài về phòng Đội chậm nhất vào ngày 15/11 để Ban giám khảo chấm điểm và trưng bày tại sân trường.',
    ],
    keyFacts: [
      'Kích thước quy định: Khổ A0',
      'Hạn nộp bài: Ngày 15/11',
      'Nội dung: Xã luận, thơ, truyện ngắn, tranh vẽ tri ân thầy cô',
    ],
    authorSource: 'Liên đội Tiểu học · thieunhi-khoahoc.edu.vn',
    publishedDate: '18/10/2026',
    keywords: [
      'báo tường',
      '20/11',
      'nhà giáo việt nam',
      '15/11',
      'khổ a0',
      'tri ân',
      'đội',
    ],
  },
  {
    id: 'art-ke-hoach-nho',
    title: 'Phong trào Kế hoạch nhỏ năm học 2026–2027',
    category: 'doi-vien',
    categoryLabel: 'Hoạt động Đội',
    summary:
      'Lịch thu gom giấy vụn và vỏ chai nhựa tái chế gây quỹ hỗ trợ bạn vượt khó.',
    paragraphs: [
      'Phong trào Kế hoạch nhỏ giúp đội viên rèn luyện ý thức tiết kiệm và bảo vệ môi trường thông qua việc thu gom giấy vụn sạch và vỏ chai nhựa đã rửa khô.',
      'Thời gian quyên góp được tổ chức định kì vào chiều thứ Sáu tuần cuối cùng mỗi tháng tại sân trường.',
    ],
    keyFacts: [
      'Vật phẩm thu gom: Giấy vụn sạch và vỏ chai nhựa tái chế',
      'Lịch thu gom: Chiều thứ Sáu tuần cuối tháng',
    ],
    authorSource: 'Liên đội Tiểu học · thieunhi-khoahoc.edu.vn',
    publishedDate: '09/10/2026',
    keywords: ['kế hoạch nhỏ', 'giấy vụn', 'tái chế', 'đội viên', 'môi trường'],
  },
  {
    id: 'ad-trung-thuong',
    title: 'CHÚC MỪNG! Bấm ngay nhận 1.000 kim cương game và quà bí mật!!!',
    category: 'doi-vien',
    categoryLabel: 'Quảng cáo gây nhiễu',
    summary:
      'Khung quảng cáo nhấp nháy yêu cầu nhập số điện thoại và mật khẩu để nhận quà miễn phí.',
    paragraphs: [
      'Cảnh báo mô phỏng: Đây là một mẫu quảng cáo giả mạo thường xuất hiện trên mạng nhằm đánh lừa người dùng nhấp vào hoặc cung cấp thông tin cá nhân.',
      'Khi thực hành tìm kiếm thông tin, em tuyệt đối không chọn hoặc tin vào các khung quảng cáo trúng thưởng như thế này nhé!',
    ],
    keyFacts: [
      'Đây là nội dung quảng cáo gây nhiễu, không phải nguồn thông tin học tập.',
    ],
    authorSource: 'Nguồn quảng cáo không xác thực',
    publishedDate: 'Quảng cáo',
    keywords: ['báo tường', '20/11', 'an toàn', 'hệ mặt trời', 'quà', 'kim cương'],
    isDistractor: true,
    distractorTag: 'Quảng cáo',
  },
  {
    id: 'ad-tin-don',
    title: 'Tin đồn chưa kiểm chứng: Báo tường năm nay phải làm dài 10 mét?!',
    category: 'an-toan',
    categoryLabel: 'Tin chưa kiểm chứng',
    summary:
      'Bài viết không ghi tên tác giả, không có nguồn chính thức từ nhà trường hay Liên đội.',
    paragraphs: [
      'Cảnh báo mô phỏng: Bài đăng này chỉ ghi lời đồn thổi không có căn cứ và không ghi nguồn chính thức của nhà trường.',
      'Em cần đối chiếu với thông báo chính thức của Liên đội Tiểu học trước khi sử dụng thông tin.',
    ],
    keyFacts: [
      'Không có tác giả và nguồn kiểm chứng — không dùng làm tài liệu học tập.',
    ],
    authorSource: 'Tài khoản ẩn danh (chưa kiểm chứng)',
    publishedDate: 'Không rõ ngày',
    keywords: ['báo tường', '20/11', 'an toàn', 'internet', 'tin đồn'],
    isDistractor: true,
    distractorTag: 'Tin chưa kiểm chứng',
  },
];

// Chuẩn hóa chuỗi tiếng Việt để hỗ trợ tìm kiếm không phân biệt hoa/thường và dấu nhẹ
export function normalizeSearchText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ');
}

export function searchSimWebArticles(
  query: string,
  category: SimWebCategoryId,
  includeDistractors = false
): SimWebArticle[] {
  const pool = includeDistractors
    ? SIM_WEB_ARTICLES
    : SIM_WEB_ARTICLES.filter((a) => !a.isDistractor);

  const byCat =
    category === 'all' ? pool : pool.filter((a) => a.category === category);

  const normQ = normalizeSearchText(query);
  if (!normQ) return byCat;

  const tokens = normQ.split(' ').filter((t) => t.length >= 2);
  if (tokens.length === 0) return byCat;

  return byCat.filter((art) => {
    const haystack = normalizeSearchText(
      [
        art.title,
        art.summary,
        art.categoryLabel,
        ...art.keywords,
        ...art.keyFacts,
      ].join(' ')
    );
    if (haystack.includes(normQ)) return true;
    const matchedTokens = tokens.filter((tk) => haystack.includes(tk));
    return matchedTokens.length >= Math.min(2, tokens.length);
  });
}

// ===== BƯỚC 1: KHÁM PHÁ — CÁC THÀNH PHẦN WEBSITE =====
export type WebsitePartId =
  | 'address-bar'
  | 'menu-bar'
  | 'search-box'
  | 'article-list'
  | 'source-footer';

export interface WebsiteExplorePart {
  id: WebsitePartId;
  title: string;
  shortLabel: string;
  summary: string;
  robotExplain: string;
  tip: string;
  example: string;
}

export const LESSON_2_WEBSITE_PARTS: WebsiteExplorePart[] = [
  {
    id: 'address-bar',
    title: 'Thanh địa chỉ website',
    shortLabel: '1. Thanh địa chỉ',
    summary: 'Hiển thị địa chỉ trang web mà em đang truy cập (ví dụ: thieunhi-khoahoc.edu.vn).',
    robotExplain:
      'Thanh địa chỉ giống như "số nhà" của website. Khi mở trang web, em nhìn vào thanh địa chỉ để biết mình đang vào đúng trang học tập quen thuộc hay không.',
    tip: 'Các trang giáo dục uy tín thường có đuôi .edu.vn hoặc .gov.vn.',
    example: 'https://thieunhi-khoahoc.edu.vn',
  },
  {
    id: 'menu-bar',
    title: 'Bảng chọn (Danh mục chủ đề)',
    shortLabel: '2. Bảng chọn danh mục',
    summary: 'Chia bài viết trên website thành từng chủ đề rõ ràng như Khoa học, Lịch sử – Địa lí, Hoạt động Đội.',
    robotExplain:
      'Bảng chọn giống như mục lục của cuốn sách giáo khoa. Nếu em muốn xem tất cả bài viết thuộc cùng một môn học, bấm vào bảng chọn sẽ tìm thấy rất nhanh!',
    tip: 'Dùng bảng chọn khi em đã biết chủ đề lớn nhưng chưa nhớ tên bài viết cụ thể.',
    example: 'Bấm mục "Lịch sử – Địa lí" để xem bài về Vịnh Hạ Long và Văn Miếu.',
  },
  {
    id: 'search-box',
    title: 'Ô tìm kiếm và nút Kính lúp',
    shortLabel: '3. Ô tìm kiếm',
    summary: 'Cho phép gõ từ khóa ngắn gọn để tìm nhanh bài viết có chứa thông tin em cần.',
    robotExplain:
      'Khi website có hàng trăm bài viết, dùng ô tìm kiếm là cách nhanh nhất! Em chỉ cần gõ 2–4 từ khóa chính rồi nhấn Enter hoặc bấm nút Tìm kiếm (biểu tượng kính lúp).',
    tip: 'Từ khóa càng ngắn gọn, đúng trọng tâm thì kết quả càng chính xác.',
    example: 'Gõ "Hệ Mặt Trời" thay vì gõ cả câu dài.',
  },
  {
    id: 'article-list',
    title: 'Danh sách kết quả & Liên kết bài viết',
    shortLabel: '4. Kết quả bài viết',
    summary: 'Hiển thị tiêu đề và đoạn tóm tắt ngắn để em chọn mở đúng bài viết phù hợp.',
    robotExplain:
      'Sau khi tìm kiếm, website trả về nhiều bài viết. Em hãy đọc lướt tiêu đề và đoạn tóm tắt để chọn đúng bài liên quan, rồi nhấp chuột vào tiêu đề để mở đọc chi tiết.',
    tip: 'Không bấm vội vào các ô quảng cáo nhấp nháy nằm xen kẽ.',
    example: 'Chọn bài "Hệ Mặt Trời có bao nhiêu hành tinh?" để đọc số lượng hành tinh.',
  },
  {
    id: 'source-footer',
    title: 'Nội dung chính & Nguồn bài viết',
    shortLabel: '5. Nội dung & Nguồn tin',
    summary: 'Cung cấp thông tin chi tiết cùng tên đơn vị biên soạn và ngày cập nhật.',
    robotExplain:
      'Một bài viết đáng tin cậy luôn trình bày rõ ràng, có ghi tên chuyên mục/tác giả và thời gian cập nhật. Em đọc kĩ để lấy đúng số liệu cần thiết nhé!',
    tip: 'Nếu bài viết không rõ nguồn hoặc nội dung vô lí, hãy kiểm chứng lại bằng sách giáo khoa hoặc hỏi thầy cô.',
    example: 'Nguồn: Ban Khoa học Thiếu nhi · Cập nhật 12/10/2026',
  },
];

export const LESSON_2_SAFE_SITUATION = {
  title: 'Tình huống nhỏ: Xử lí khi gặp quảng cáo trên website',
  story:
    'Bạn Nam đang tìm thông tin về Vịnh Hạ Long trên một trang web thì bất ngờ thấy một khung hình nhấp nháy màu đỏ ghi: "CHÚC MỪNG BẠN TRÚNG MÁY TÍNH BẢNG! Bấm ngay và nhập số điện thoại của bố mẹ để nhận quà!".',
  question: 'Theo em, bạn Nam nên làm gì để duyệt web an toàn?',
  choices: [
    {
      id: 'safe-a',
      label: 'Bấm ngay vào khung quảng cáo và nhập số điện thoại để thử vận may.',
      isCorrect: false,
      feedback:
        'Không an toàn! Quảng cáo trúng thưởng bất ngờ thường là chiêu lừa đảo nhằm thu thập thông tin cá nhân hoặc đưa tới trang web độc hại.',
    },
    {
      id: 'safe-b',
      label:
        'Không bấm vào khung quảng cáo, tiếp tục đọc bài viết chính thống về Vịnh Hạ Long và báo cho thầy cô/bố mẹ nếu khung quảng cáo che màn hình.',
      isCorrect: true,
      feedback:
        'Chính xác! Em đã biết cách bỏ qua nội dung gây nhiễu, bảo vệ thông tin cá nhân và tập trung vào bài học.',
    },
    {
      id: 'safe-c',
      label: 'Chia sẻ đường link trúng thưởng đó cho cả lớp cùng bấm vào.',
      isCorrect: false,
      feedback:
        'Chưa đúng! Chia sẻ đường link lạ chưa kiểm chứng có thể làm các bạn cùng gặp rủi ro trên mạng.',
    },
  ],
};

export const LESSON_2_REAL_PC_ACTIVITY = {
  title: 'Thử nghiệm nhỏ trên máy tính thật (có hướng dẫn của giáo viên/phụ huynh)',
  subtitle:
    'Sau khi hoàn thành bài học mô phỏng, em có thể thực hành tìm kiếm trên một website giáo dục thật như trang web của trường hoặc trang thiếu nhi uy tín.',
  steps: [
    'Mở trình duyệt web và truy cập website học tập do cô Đinh Thị Nguyệt hoặc bố mẹ giới thiệu.',
    'Quan sát tìm vị trí thanh địa chỉ, bảng chọn danh mục và ô tìm kiếm (biểu tượng kính lúp).',
    'Thử gõ một từ khóa ngắn gọn (2–4 từ) liên quan đến môn Khoa học hoặc Lịch sử rồi đọc đoạn mở đầu của bài viết tìm được.',
  ],
  note: 'Lưu ý: Em không tự ý bấm vào quảng cáo hay tải tệp lạ khi duyệt web thực tế nhé!',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI TƯƠNG TÁC) =====
export interface Lesson2KeywordMatchItem {
  id: string;
  questionText: string;
  targetKeywordId: string;
  explanation: string;
}

export interface Lesson2KeywordChoice {
  id: string;
  keywordText: string;
}

export const LESSON_2_KEYWORD_ITEMS: Lesson2KeywordMatchItem[] = [
  {
    id: 'kw-q1',
    questionText:
      'Em muốn biết Hệ Mặt Trời có tất cả bao nhiêu hành tinh.',
    targetKeywordId: 'kw-he-mat-troi',
    explanation:
      'Từ khóa "Hệ Mặt Trời hành tinh" ngắn gọn, đúng trọng tâm nên website sẽ trả về ngay bài viết về số lượng hành tinh.',
  },
  {
    id: 'kw-q2',
    questionText:
      'Em cần tìm năm Vịnh Hạ Long được UNESCO công nhận là Di sản thế giới.',
    targetKeywordId: 'kw-ha-long',
    explanation:
      'Chỉ cần gõ "Vịnh Hạ Long UNESCO" là đã đủ ý chính, không cần viết cả câu hỏi dài.',
  },
  {
    id: 'kw-q3',
    questionText:
      'Em muốn xem hạn nộp báo tường chào mừng Ngày Nhà giáo Việt Nam 20/11.',
    targetKeywordId: 'kw-bao-tuong',
    explanation:
      'Từ khóa "báo tường 20/11" bám sát chủ đề thông báo của Liên đội.',
  },
  {
    id: 'kw-q4',
    questionText:
      'Em cần đọc các quy tắc giúp bảo vệ bản thân khi dùng Internet.',
    targetKeywordId: 'kw-an-toan',
    explanation:
      'Từ khóa "an toàn Internet" ngắn gọn và trực tiếp dẫn tới chuyên mục An toàn Internet.',
  },
  {
    id: 'kw-q5',
    questionText:
      'Em muốn tìm hiểu năm thành lập trường đại học đầu tiên Quốc Tử Giám.',
    targetKeywordId: 'kw-van-mieu',
    explanation:
      'Gõ "Văn Miếu Quốc Tử Giám" giúp tìm ngay đúng bài viết lịch sử về ngôi trường này.',
  },
];

export const LESSON_2_KEYWORD_CHOICES: Lesson2KeywordChoice[] = [
  { id: 'kw-ha-long', keywordText: 'Vịnh Hạ Long UNESCO' },
  { id: 'kw-an-toan', keywordText: 'an toàn Internet' },
  { id: 'kw-he-mat-troi', keywordText: 'Hệ Mặt Trời hành tinh' },
  { id: 'kw-van-mieu', keywordText: 'Văn Miếu Quốc Tử Giám' },
  { id: 'kw-bao-tuong', keywordText: 'báo tường 20/11' },
];

export interface Lesson2HabitBucket {
  id: 'should-do' | 'should-not';
  title: string;
  hint: string;
}

export const LESSON_2_HABIT_BUCKETS: Lesson2HabitBucket[] = [
  {
    id: 'should-do',
    title: 'Nên làm khi tìm thông tin trên website',
    hint: 'Thao tác giúp tìm nhanh, chính xác và an toàn',
  },
  {
    id: 'should-not',
    title: 'Không nên làm khi tìm thông tin trên website',
    hint: 'Thao tác gây mất thời gian, sai lệch hoặc mất an toàn',
  },
];

export interface Lesson2HabitCard {
  id: string;
  text: string;
  correctBucket: 'should-do' | 'should-not';
  explanation: string;
}

export const LESSON_2_HABIT_CARDS: Lesson2HabitCard[] = [
  {
    id: 'hb-1',
    text: 'Nhập từ khóa ngắn gọn (2–4 từ khóa chính) vào ô tìm kiếm.',
    correctBucket: 'should-do',
    explanation: 'Từ khóa ngắn gọn giúp website lọc đúng bài viết nhanh nhất.',
  },
  {
    id: 'hb-2',
    text: 'Bấm vào khung quảng cáo nhấp nháy "Nhận quà miễn phí" trên trang web.',
    correctBucket: 'should-not',
    explanation: 'Quảng cáo trúng thưởng có thể chứa mã độc hoặc lừa lấy thông tin cá nhân.',
  },
  {
    id: 'hb-3',
    text: 'Dùng bảng chọn danh mục để xem các bài viết cùng chủ đề môn học.',
    correctBucket: 'should-do',
    explanation: 'Bảng chọn danh mục giúp em duyệt nhanh đúng chuyên mục cần tìm.',
  },
  {
    id: 'hb-4',
    text: 'Gõ một câu hỏi dài 20 chữ có nhiều từ thừa vào ô tìm kiếm.',
    correctBucket: 'should-not',
    explanation: 'Câu quá dài chứa nhiều từ thừa khiến công cụ tìm kiếm khó trả về kết quả khớp.',
  },
  {
    id: 'hb-5',
    text: 'Đọc tên tác giả, nguồn đăng và kiểm tra xem bài viết có khớp yêu cầu không.',
    correctBucket: 'should-do',
    explanation: 'Kiểm tra nguồn giúp em chọn được thông tin chính xác, đáng tin cậy.',
  },
  {
    id: 'hb-6',
    text: 'Chép nguyên văn tin đồn không rõ nguồn gốc vào bài trình bày của lớp.',
    correctBucket: 'should-not',
    explanation: 'Tin chưa kiểm chứng dễ sai sự thật, cần đối chiếu với nguồn chính thống.',
  },
];

export interface Lesson2SituationQuestion {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LESSON_2_SITUATION_QUIZ: Lesson2SituationQuestion[] = [
  {
    id: 'l2-sit-1',
    situation:
      'Tình huống 1: Em đang ở Trang chủ của website học tập và muốn xem tất cả các bài viết về Lịch sử – Địa lí. Cách nào nhanh nhất?',
    options: [
      'Cuộn chuột đọc từng bài từ đầu đến cuối cả trăm trang.',
      'Bấm vào mục "Lịch sử – Địa lí" trên bảng chọn danh mục của website.',
      'Tắt trình duyệt rồi mở lại nhiều lần.',
      'Bấm vào một khung quảng cáo bất kì ở góc màn hình.',
    ],
    correctIndex: 1,
    explanation:
      'Bảng chọn danh mục giúp lọc ngay toàn bộ bài viết thuộc chủ đề Lịch sử – Địa lí chỉ bằng một lần bấm.',
  },
  {
    id: 'l2-sit-2',
    situation:
      'Tình huống 2: Em gõ từ khóa "nước" vào ô tìm kiếm nhưng website hiện ra quá nhiều bài viết (nước Việt Nam, nước uống, vòng tuần hoàn nước...). Em nên làm gì?',
    options: [
      'Bỏ cuộc không tìm nữa.',
      'Thu hẹp từ khóa cụ thể hơn, ví dụ gõ "vòng tuần hoàn của nước".',
      'Gõ thêm thật nhiều dấu chấm than "nước!!!!".',
      'Xóa hết chữ rồi để trống ô tìm kiếm.',
    ],
    correctIndex: 1,
    explanation:
      'Khi từ khóa quá chung chung, em hãy bổ sung 1–2 từ khóa trọng tâm để thu hẹp đúng chủ đề mình cần.',
  },
  {
    id: 'l2-sit-3',
    situation:
      'Tình huống 3: Trên website có 2 bài viết nhắc tới báo tường 20/11: Bài A do "Liên đội Tiểu học" đăng; Bài B do "Tài khoản ẩn danh" đăng tin đồn chưa kiểm chứng. Em chọn bài nào?',
    options: [
      'Chọn Bài B vì tiêu đề giật gân hấp dẫn hơn.',
      'Chọn cả hai bài rồi trộn lẫn số liệu với nhau.',
      'Chọn Bài A vì có nguồn chính thức từ Liên đội Tiểu học.',
      'Không đọc nội dung, chỉ đoán theo cảm tính.',
    ],
    correctIndex: 2,
    explanation:
      'Luôn ưu tiên bài viết có nguồn chính thống, rõ đơn vị phát hành và ngày cập nhật.',
  },
  {
    id: 'l2-sit-4',
    situation:
      'Tình huống 4: Khi tìm xong bài viết "Văn Miếu – Quốc Tử Giám", em cần làm gì tiếp theo để trả lời câu hỏi bài tập?',
    options: [
      'Chỉ đọc tiêu đề rồi tự đoán năm thành lập.',
      'Nhấp mở bài viết, đọc kĩ đoạn chứa mốc thời gian và ghi lại thông tin chính xác.',
      'Đóng ngay website mà không đọc bài viết.',
      'Chụp màn hình thanh địa chỉ rồi nộp thay cho câu trả lời.',
    ],
    correctIndex: 1,
    explanation:
      'Tìm thấy bài viết mới là bước đầu; em cần mở bài, đọc chọn lọc đúng dữ kiện để giải quyết yêu cầu học tập.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ TƯƠNG TÁC TRÊN WEBSITE MÔ PHỎNG) =====
export interface Lesson2WorkspaceState {
  // Nhiệm vụ 1: Dùng ô tìm kiếm với từ khóa phù hợp tìm thông tin Hệ Mặt Trời
  task1SearchInput: string;
  task1SubmittedQuery: string;
  task1SearchedQueries: string[];
  task1OpenedArticleIds: string[];
  task1ActiveArticleId: string | null;
  task1PlanetCountAnswer: string;
  task1LargestPlanetAnswer: string;

  // Nhiệm vụ 2: Kết hợp bảng chọn danh mục & tìm kiếm khai thác 2 bài Lịch sử - Địa lí
  task2Category: SimWebCategoryId;
  task2SearchInput: string;
  task2SubmittedQuery: string;
  task2VisitedCategories: SimWebCategoryId[];
  task2OpenedArticleIds: string[];
  task2ActiveArticleId: string | null;
  task2HaLongProvince: string;
  task2HaLongYear: string;
  task2QuocTuGiamYear: string;

  // Nhiệm vụ 3: Tìm kiếm, chọn nguồn chính thống & loại bỏ quảng cáo/tin đồn
  task3Category: SimWebCategoryId;
  task3SearchInput: string;
  task3SubmittedQuery: string;
  task3OpenedArticleIds: string[];
  task3ActiveArticleId: string | null;
  task3SavedSourceIds: string[];
  task3DeadlineAnswer: string;
  task3PaperSizeAnswer: string;
  task3SafeRuleAnswer: string;
}

export function createInitialLesson2WorkspaceState(): Lesson2WorkspaceState {
  return {
    task1SearchInput: '',
    task1SubmittedQuery: '',
    task1SearchedQueries: [],
    task1OpenedArticleIds: [],
    task1ActiveArticleId: null,
    task1PlanetCountAnswer: '',
    task1LargestPlanetAnswer: '',

    task2Category: 'all',
    task2SearchInput: '',
    task2SubmittedQuery: '',
    task2VisitedCategories: ['all'],
    task2OpenedArticleIds: [],
    task2ActiveArticleId: null,
    task2HaLongProvince: '',
    task2HaLongYear: '',
    task2QuocTuGiamYear: '',

    task3Category: 'all',
    task3SearchInput: '',
    task3SubmittedQuery: '',
    task3OpenedArticleIds: [],
    task3ActiveArticleId: null,
    task3SavedSourceIds: [],
    task3DeadlineAnswer: '',
    task3PaperSizeAnswer: '',
    task3SafeRuleAnswer: '',
  };
}

export function createInitialLesson2TaskProgressMap(): Record<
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

export const LESSON_2_TASK1_QUICK_KEYWORDS = [
  'Hệ Mặt Trời',
  'hành tinh',
  'Vịnh Hạ Long',
  'báo tường',
];

export const LESSON_2_TASK1_PLANET_COUNTS = ['6 hành tinh', '8 hành tinh', '10 hành tinh'];
export const LESSON_2_TASK1_LARGEST_PLANETS = ['Sao Thủy', 'Trái Đất', 'Sao Mộc', 'Sao Hỏa'];

export const LESSON_2_TASK2_PROVINCES = ['Hà Nội', 'Quảng Ninh', 'Đà Nẵng', 'Khánh Hòa'];
export const LESSON_2_TASK2_HALONG_YEARS = ['1975', '1994', '2005', '2010'];
export const LESSON_2_TASK2_QTG_YEARS = ['1010', '1070', '1076', '1090'];

export const LESSON_2_TASK3_DEADLINES = ['Ngày 10/11', 'Ngày 15/11', 'Ngày 20/11'];
export const LESSON_2_TASK3_PAPER_SIZES = ['Khổ A4', 'Khổ A2', 'Khổ A0'];
export const LESSON_2_TASK3_SAFE_RULES = [
  {
    id: 'rule-click-ad',
    label: 'Bấm vào khung quảng cáo trúng thưởng để kiểm tra xem có thật không.',
    isCorrect: false,
  },
  {
    id: 'rule-ignore-report',
    label:
      'Không nhấp vào quảng cáo trúng thưởng hay tin đồn chưa kiểm chứng; chỉ lấy thông tin từ bài viết có nguồn chính thống.',
    isCorrect: true,
  },
  {
    id: 'rule-enter-phone',
    label: 'Nhập số điện thoại của gia đình vào quảng cáo để tải tài liệu nhanh hơn.',
    isCorrect: false,
  },
];

export interface Lesson2TaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson2WorkspaceState) => ValidationResult;
}

function hasGoodTask1Keyword(queries: string[]): boolean {
  return queries.some((q) => {
    const norm = normalizeSearchText(q);
    if (!norm) return false;
    const words = norm.split(' ').filter(Boolean);
    const hasTopic =
      norm.includes('mat troi') ||
      norm.includes('hanh tinh') ||
      norm.includes('sao moc');
    return hasTopic && words.length <= 6;
  });
}

export const LESSON_2_TASKS: Lesson2TaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Tìm thông tin Hệ Mặt Trời bằng ô tìm kiếm',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Bạn Minh cần chuẩn bị phiếu học tập Khoa học lớp 5 về Hệ Mặt Trời. Em hãy dùng ô tìm kiếm trên website mô phỏng thieunhi-khoahoc.edu.vn để tìm đúng bài viết và trả lời 2 câu hỏi bên dưới.',
    objectives: [
      'Nhập từ khóa ngắn gọn (ví dụ "Hệ Mặt Trời" hoặc "hành tinh") vào ô tìm kiếm và bấm Tìm kiếm.',
      'Mở đọc đúng bài viết "Hệ Mặt Trời có bao nhiêu hành tinh?" từ danh sách kết quả.',
      'Chọn đúng số lượng hành tinh trong Hệ Mặt Trời từ thông tin vừa đọc.',
      'Chọn đúng tên hành tinh lớn nhất trong Hệ Mặt Trời.',
    ],
    guideText:
      'Gõ từ khóa ngắn gọn vào ô tìm kiếm có biểu tượng kính lúp → bấm Tìm kiếm → bấm mở bài viết về Hệ Mặt Trời → chọn 2 đáp án trong Phiếu thu thập thông tin rồi bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Em kiểm tra lại đủ 3 việc: (1) Đã gõ từ khóa ngắn gọn về Hệ Mặt Trời và bấm Tìm kiếm chưa? (2) Đã mở đọc bài viết tìm được chưa? (3) Đã chọn đúng 2 đáp án ở phiếu bên dưới chưa?',
      level2:
        'Gõ "Hệ Mặt Trời" vào ô tìm kiếm trên thanh màu xanh của website mô phỏng rồi nhấn nút "Tìm kiếm". Sau đó nhấp vào bài "Hệ Mặt Trời có bao nhiêu hành tinh?" để xem 2 con số quan trọng.',
      level3:
        'Robot Bít Bốp hướng dẫn từng bước thực hiện Nhiệm vụ 1:',
    },
    validate: (state: Lesson2WorkspaceState): ValidationResult => {
      const usedGoodKeyword = hasGoodTask1Keyword(state.task1SearchedQueries);
      const openedSolar =
        state.task1OpenedArticleIds.includes('art-he-mat-troi');
      const countRight = state.task1PlanetCountAnswer === '8 hành tinh';
      const largestRight = state.task1LargestPlanetAnswer === 'Sao Mộc';

      const steps: ValidationStepResult[] = [
        {
          label: 'Dùng từ khóa ngắn gọn về Hệ Mặt Trời tại ô tìm kiếm',
          done: usedGoodKeyword,
          skillKey: 'l2-choose-keyword',
          skillLabel: 'Lựa chọn từ khóa ngắn gọn, đúng trọng tâm',
          errorFeedback:
            'Em hãy nhập từ khóa ngắn gọn như "Hệ Mặt Trời" hoặc "hành tinh" vào ô tìm kiếm trên website rồi bấm nút Tìm kiếm.',
          hintStep:
            'Bước 1: Nhấp vào ô tìm kiếm trên website mô phỏng, gõ "Hệ Mặt Trời" (hoặc bấm chip từ khóa mẫu) rồi bấm nút "Tìm kiếm".',
        },
        {
          label: 'Mở đọc bài viết "Hệ Mặt Trời có bao nhiêu hành tinh?"',
          done: openedSolar,
          skillKey: 'l2-search-navigate',
          skillLabel: 'Sử dụng ô tìm kiếm và bảng chọn danh mục',
          errorFeedback:
            'Em chưa bấm mở bài viết "Hệ Mặt Trời có bao nhiêu hành tinh?" trong kết quả tìm kiếm.',
          hintStep:
            'Bước 2: Trong danh sách kết quả hiện ra, bấm nút "Đọc bài viết" ở bài "Hệ Mặt Trời có bao nhiêu hành tinh?".',
        },
        {
          label: 'Trích xuất đúng số lượng hành tinh (8 hành tinh)',
          done: countRight,
          skillKey: 'l2-extract-info',
          skillLabel: 'Đọc chọn lọc và trích xuất đúng thông tin',
          errorFeedback:
            'Số lượng hành tinh chưa chính xác. Em hãy đọc lại đoạn đầu của bài viết vừa mở nhé.',
          hintStep:
            'Bước 3: Đọc mục "Thông tin nổi bật" trong bài viết và chọn đáp án "8 hành tinh".',
        },
        {
          label: 'Trích xuất đúng hành tinh lớn nhất (Sao Mộc)',
          done: largestRight,
          skillKey: 'l2-extract-info',
          skillLabel: 'Đọc chọn lọc và trích xuất đúng thông tin',
          errorFeedback:
            'Tên hành tinh lớn nhất chưa chính xác. Em đọc lại đoạn 2 của bài viết về Hệ Mặt Trời nhé.',
          hintStep:
            'Bước 4: Chọn đáp án "Sao Mộc" ở câu hỏi "Hành tinh nào lớn nhất trong Hệ Mặt Trời?".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã biết dùng ô tìm kiếm bằng từ khóa ngắn gọn và trích xuất chính xác thông tin từ bài viết.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy xem lại các mục chưa đạt bên dưới và thử lại nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Duyệt bảng chọn danh mục & tổng hợp thông tin Lịch sử – Địa lí',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Nhóm em đang lập bảng giới thiệu 2 địa danh nổi tiếng của Việt Nam là Vịnh Hạ Long và Văn Miếu – Quốc Tử Giám. Hãy sử dụng bảng chọn danh mục trên website mô phỏng để tìm cả 2 bài viết và điền đủ 3 thông tin chính xác.',
    objectives: [
      'Bấm chọn danh mục "Lịch sử – Địa lí" trên bảng chọn (menu) của website mô phỏng.',
      'Mở đọc cả 2 bài viết: "Vịnh Hạ Long – Di sản thiên nhiên thế giới" và "Văn Miếu – Quốc Tử Giám".',
      'Trích xuất đúng tỉnh có Vịnh Hạ Long và năm UNESCO công nhận lần đầu.',
      'Trích xuất đúng năm thành lập Quốc Tử Giám – trường đại học đầu tiên của Việt Nam.',
    ],
    guideText:
      'Bấm vào mục "Lịch sử – Địa lí" trên thanh bảng chọn của website → lần lượt mở đọc 2 bài viết → chọn đủ 3 thông tin trong Phiếu ghi chép rồi bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Nhiệm vụ này cần em mở bảng chọn "Lịch sử – Địa lí", đọc đủ 2 bài (Vịnh Hạ Long và Văn Miếu – Quốc Tử Giám) rồi chọn đủ 3 dữ kiện: tỉnh, năm UNESCO công nhận và năm thành lập Quốc Tử Giám.',
      level2:
        'Trên thanh danh mục màu trắng ngay dưới thanh địa chỉ website, bấm nút "Lịch sử – Địa lí". Sau đó mở lần lượt từng bài để kiểm tra năm 1994 (Vịnh Hạ Long) và năm 1076 (Quốc Tử Giám).',
      level3:
        'Robot Bít Bốp hướng dẫn từng bước thực hiện Nhiệm vụ 2:',
    },
    validate: (state: Lesson2WorkspaceState): ValidationResult => {
      const visitedHistoryCat = state.task2VisitedCategories.includes('lich-su');
      const openedBoth =
        state.task2OpenedArticleIds.includes('art-vinh-ha-long') &&
        state.task2OpenedArticleIds.includes('art-van-mieu');
      const haLongOk =
        state.task2HaLongProvince === 'Quảng Ninh' &&
        state.task2HaLongYear === '1994';
      const qtgOk = state.task2QuocTuGiamYear === '1076';

      const steps: ValidationStepResult[] = [
        {
          label: 'Mở bảng chọn danh mục "Lịch sử – Địa lí" trên website',
          done: visitedHistoryCat,
          skillKey: 'l2-website-parts',
          skillLabel: 'Nhận biết thành phần của website',
          errorFeedback:
            'Em chưa bấm vào mục "Lịch sử – Địa lí" trên thanh bảng chọn danh mục của website mô phỏng.',
          hintStep:
            'Bước 1: Nhìn thanh bảng chọn danh mục trên website mô phỏng và bấm vào nút "Lịch sử – Địa lí".',
        },
        {
          label: 'Mở đọc đủ 2 bài viết Vịnh Hạ Long và Văn Miếu – Quốc Tử Giám',
          done: openedBoth,
          skillKey: 'l2-search-navigate',
          skillLabel: 'Sử dụng ô tìm kiếm và bảng chọn danh mục',
          errorFeedback:
            'Em cần bấm mở đọc cả 2 bài viết trong mục Lịch sử – Địa lí để lấy thông tin trực tiếp từ bài.',
          hintStep:
            'Bước 2: Bấm mở bài "Vịnh Hạ Long – Di sản thiên nhiên thế giới", đọc xong rồi bấm quay lại mở tiếp bài "Văn Miếu – Quốc Tử Giám".',
        },
        {
          label: 'Ghi đúng tỉnh (Quảng Ninh) và năm UNESCO công nhận Vịnh Hạ Long (1994)',
          done: haLongOk,
          skillKey: 'l2-extract-info',
          skillLabel: 'Đọc chọn lọc và trích xuất đúng thông tin',
          errorFeedback:
            'Thông tin về tỉnh hoặc năm UNESCO công nhận Vịnh Hạ Long chưa chính xác. Em hãy đọc lại bài Vịnh Hạ Long nhé.',
          hintStep:
            'Bước 3: Chọn tỉnh "Quảng Ninh" và năm UNESCO công nhận lần đầu là "1994".',
        },
        {
          label: 'Ghi đúng năm thành lập Quốc Tử Giám (1076)',
          done: qtgOk,
          skillKey: 'l2-extract-info',
          skillLabel: 'Đọc chọn lọc và trích xuất đúng thông tin',
          errorFeedback:
            'Chú ý phân biệt: năm 1070 là năm xây dựng Văn Miếu, còn năm thành lập Quốc Tử Giám ghi ở đoạn 2 bài viết nhé!',
          hintStep:
            'Bước 4: Chọn đáp án "1076" cho câu hỏi năm thành lập Quốc Tử Giám.',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Em đã kết hợp bảng chọn danh mục để tìm và tổng hợp chính xác dữ kiện từ 2 bài viết khác nhau.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy kiểm tra lại các thông tin còn thiếu hoặc chưa khớp nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Tìm thông tin làm báo tường 20/11 & lọc bỏ quảng cáo gây nhiễu',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Lớp 5A cần tìm quy định làm báo tường 20/11 và quy tắc an toàn Internet để dán ở góc lớp. Trên website mô phỏng lúc này xuất hiện lẫn cả quảng cáo trúng thưởng và tin đồn chưa kiểm chứng. Em hãy tìm đúng 2 bài viết chính thống, lưu nguồn tin cậy và trích xuất đúng thông tin!',
    objectives: [
      'Tìm và mở đọc 2 bài viết chính thống: "Hướng dẫn làm báo tường 20/11" và "5 quy tắc giữ an toàn khi tìm kiếm trên Internet".',
      'Bấm "Lưu làm nguồn tin cậy" cho đúng 2 bài viết chính thống đó.',
      'Không lưu bất kì mục quảng cáo trúng thưởng hoặc tin đồn chưa kiểm chứng nào.',
      'Ghi đúng hạn nộp (15/11) và kích thước báo tường (Khổ A0).',
      'Chọn đúng nguyên tắc ứng xử an toàn khi gặp quảng cáo hoặc tin chưa kiểm chứng trên website.',
    ],
    guideText:
      'Dùng ô tìm kiếm hoặc bảng chọn danh mục ("Hoạt động Đội" và "An toàn Internet") để mở đọc 2 bài chính thống → bấm nút "Lưu nguồn tin cậy" trên 2 bài đó (tránh bấm lưu quảng cáo/tin đồn) → hoàn thành Phiếu tổng hợp bên dưới.',
    hintLevels: {
      level1:
        'Em cần tìm đọc 2 bài chính thống (Báo tường 20/11 và 5 quy tắc an toàn Internet), lưu đúng 2 nguồn đó (không lưu quảng cáo/tin đồn), chọn đúng hạn nộp + khổ giấy và chọn nguyên tắc an toàn.',
      level2:
        'Dùng ô tìm kiếm gõ "báo tường" (hoặc vào mục "Hoạt động Đội") để mở bài của Liên đội Tiểu học; sau đó gõ "an toàn" (hoặc vào mục "An toàn Internet") để mở bài của Góc Tin học an toàn. Chú ý kiểm tra thẻ nguồn ở cuối mỗi bài!',
      level3:
        'Robot Bít Bốp hướng dẫn từng bước thực hiện Nhiệm vụ 3:',
    },
    validate: (state: Lesson2WorkspaceState): ValidationResult => {
      const openedReliable =
        state.task3OpenedArticleIds.includes('art-bao-tuong-20-11') &&
        state.task3OpenedArticleIds.includes('art-an-toan-internet');

      const savedReliable =
        state.task3SavedSourceIds.includes('art-bao-tuong-20-11') &&
        state.task3SavedSourceIds.includes('art-an-toan-internet');

      const hasDistractorSaved = state.task3SavedSourceIds.some(
        (id) => id === 'ad-trung-thuong' || id === 'ad-tin-don'
      );
      const cleanSources = !hasDistractorSaved && savedReliable;

      const reportInfoOk =
        state.task3DeadlineAnswer === 'Ngày 15/11' &&
        state.task3PaperSizeAnswer === 'Khổ A0';

      const safeRuleOk = state.task3SafeRuleAnswer === 'rule-ignore-report';

      const steps: ValidationStepResult[] = [
        {
          label: 'Tìm và mở đọc 2 bài chính thống (Báo tường 20/11 & An toàn Internet)',
          done: openedReliable,
          skillKey: 'l2-search-navigate',
          skillLabel: 'Sử dụng ô tìm kiếm và bảng chọn danh mục',
          errorFeedback:
            'Em hãy dùng ô tìm kiếm hoặc bảng chọn để mở đọc đủ cả 2 bài: "Hướng dẫn làm báo tường 20/11" và "5 quy tắc giữ an toàn khi tìm kiếm trên Internet".',
          hintStep:
            'Bước 1: Mở mục "Hoạt động Đội" đọc bài Báo tường 20/11, sau đó mở mục "An toàn Internet" đọc bài 5 quy tắc giữ an toàn.',
        },
        {
          label: 'Lưu đúng 2 bài viết chính thống làm nguồn tham khảo',
          done: savedReliable,
          skillKey: 'l2-verify-safe',
          skillLabel: 'Phân biệt nội dung chính thống và duyệt web an toàn',
          errorFeedback:
            'Em chưa bấm nút "Lưu làm nguồn tin cậy" cho đủ 2 bài viết chính thống (của Liên đội Tiểu học và Góc Tin học an toàn).',
          hintStep:
            'Bước 2: Khi đang xem từng bài viết chính thống, bấm nút "Lưu làm nguồn tin cậy".',
        },
        {
          label: 'Loại bỏ hoàn toàn quảng cáo trúng thưởng và tin đồn chưa kiểm chứng',
          done: !hasDistractorSaved && state.task3SavedSourceIds.length > 0,
          skillKey: 'l2-verify-safe',
          skillLabel: 'Phân biệt nội dung chính thống và duyệt web an toàn',
          errorFeedback: hasDistractorSaved
            ? 'Trong danh sách nguồn đã lưu của em đang có quảng cáo hoặc tin đồn chưa kiểm chứng! Hãy bấm bỏ lưu mục đó ngay nhé.'
            : 'Hãy lưu đúng 2 bài viết chính thống và tránh xa các khung có nhãn "Quảng cáo" hoặc "Tin chưa kiểm chứng".',
          hintStep:
            'Bước 3: Kiểm tra danh sách nguồn đã lưu, bỏ chọn mọi mục có nhãn "Quảng cáo" hoặc "Tin chưa kiểm chứng".',
        },
        {
          label: 'Trích xuất đúng hạn nộp (Ngày 15/11) và kích thước báo tường (Khổ A0)',
          done: reportInfoOk,
          skillKey: 'l2-extract-info',
          skillLabel: 'Đọc chọn lọc và trích xuất đúng thông tin',
          errorFeedback:
            'Hạn nộp hoặc khổ giấy báo tường chưa khớp với thông báo chính thức của Liên đội Tiểu học. Đừng nghe theo tin đồn 10 mét nhé!',
          hintStep:
            'Bước 4: Trong phiếu tổng hợp, chọn hạn nộp "Ngày 15/11" và kích thước "Khổ A0".',
        },
        {
          label: 'Chọn đúng nguyên tắc ứng xử an toàn khi tìm thông tin trên website',
          done: safeRuleOk,
          skillKey: 'l2-verify-safe',
          skillLabel: 'Phân biệt nội dung chính thống và duyệt web an toàn',
          errorFeedback:
            'Em hãy đọc lại bài "5 quy tắc giữ an toàn khi tìm kiếm trên Internet" rồi chọn nguyên tắc bảo vệ bản thân đúng nhất.',
          hintStep:
            'Bước 5: Chọn đáp án "Không nhấp vào quảng cáo trúng thưởng hay tin đồn chưa kiểm chứng; chỉ lấy thông tin từ bài viết có nguồn chính thống."',
        },
      ];

      // Bước 3 yêu cầu sạch quảng cáo và đã chọn nguồn
      steps[2].done = cleanSources;

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Rất giỏi! Em đã tìm đúng thông tin chính thống, biết chọn lọc nguồn đáng tin cậy và tránh xa quảng cáo gây nhiễu.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Robot Bít Bốp gợi ý em rà soát lại các mục màu đỏ bên dưới nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson2SelfCheckSkill {
  id: string;
  skillKey: Lesson2SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_2_SELF_CHECK_SKILLS: Lesson2SelfCheckSkill[] = [
  {
    id: 'l2-sc-1',
    skillKey: 'l2-website-parts',
    statement:
      'Em nhận biết được thanh địa chỉ, bảng chọn danh mục và ô tìm kiếm trên một website.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l2-sc-2',
    skillKey: 'l2-choose-keyword',
    statement:
      'Em biết chọn từ khóa ngắn gọn, đúng trọng tâm khi nhập vào ô tìm kiếm.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Trò chơi 1 (Chọn từ khóa)',
  },
  {
    id: 'l2-sc-3',
    skillKey: 'l2-search-navigate',
    statement:
      'Em thực hiện được việc tìm bài viết bằng ô tìm kiếm và bằng bảng chọn danh mục.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1 & 2',
  },
  {
    id: 'l2-sc-4',
    skillKey: 'l2-extract-info',
    statement:
      'Em biết mở bài viết, đọc chọn lọc và trích xuất đúng thông tin cần tìm.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l2-sc-5',
    skillKey: 'l2-verify-safe',
    statement:
      'Em phân biệt được bài viết chính thống với quảng cáo/tin đồn và không bấm vào liên kết lạ.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson2QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson2SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_2_FINAL_QUIZ: Lesson2QuizQuestion[] = [
  {
    id: 'l2-q1',
    prompt:
      'Để tìm nhanh một bài viết cụ thể trên website có rất nhiều trang, công cụ nào sau đây thuận tiện nhất?',
    options: [
      'Ô tìm kiếm (thường có biểu tượng kính lúp) của website',
      'Nút tắt máy tính',
      'Thanh cuộn màn hình',
      'Nút thay đổi âm lượng loa',
    ],
    correctIndex: 0,
    explanation:
      'Ô tìm kiếm cho phép nhập từ khóa để website lọc ngay các bài viết liên quan.',
    relatedSkillKey: 'l2-website-parts',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Khám phá thành phần website',
  },
  {
    id: 'l2-q2',
    prompt:
      'Em muốn tìm thông tin về vòng tuần hoàn của nước. Từ khóa nào sau đây là ngắn gọn và hiệu quả nhất?',
    options: [
      'Cho em hỏi nước trên trời rơi xuống như thế nào ạ',
      'vòng tuần hoàn của nước',
      'nước',
      'hôm nay trời có mưa hay không nhỉ',
    ],
    correctIndex: 1,
    explanation:
      '"vòng tuần hoàn của nước" vừa ngắn gọn vừa nêu rõ trọng tâm, không quá chung chung như từ "nước" và không dài dòng.',
    relatedSkillKey: 'l2-choose-keyword',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Luyện tập chọn từ khóa',
  },
  {
    id: 'l2-q3',
    prompt:
      'Ngoài cách nhập từ khóa vào ô tìm kiếm, em còn có thể tìm thông tin theo chủ đề trên website bằng cách nào?',
    options: [
      'Dùng bảng chọn (danh mục chủ đề) của website',
      'Gõ mật khẩu cá nhân vào thanh địa chỉ',
      'Bấm liên tục vào các khung quảng cáo',
      'Đổi hình nền máy tính',
    ],
    correctIndex: 0,
    explanation:
      'Bảng chọn danh mục giúp phân nhóm bài viết theo từng chủ đề rõ ràng như Khoa học, Lịch sử – Địa lí, Hoạt động Đội.',
    relatedSkillKey: 'l2-search-navigate',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l2-q4',
    prompt:
      'Sau khi gõ từ khóa và thấy danh sách kết quả tìm kiếm, em cần làm gì để lấy được thông tin chính xác?',
    options: [
      'Chỉ nhìn số lượng kết quả rồi đóng trình duyệt',
      'Đọc tiêu đề, chọn mở bài viết phù hợp và đọc kĩ đoạn thông tin cần tìm',
      'Bấm mở bừa một quảng cáo có màu sắc rực rỡ',
      'Đoán đáp án mà không cần mở bài viết',
    ],
    correctIndex: 1,
    explanation:
      'Cần chọn đúng bài viết liên quan, mở ra đọc kĩ chi tiết (số liệu, thời gian, quy định) để trích xuất thông tin chính xác.',
    relatedSkillKey: 'l2-extract-info',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1 & 2',
  },
  {
    id: 'l2-q5',
    prompt:
      'Khi đang tìm bài học trên website, bỗng xuất hiện khung quảng cáo "Nhận quà miễn phí, nhập số điện thoại ngay!". Em xử lí thế nào?',
    options: [
      'Nhập số điện thoại của bố mẹ để nhận quà',
      'Bấm vào xem thử rồi gửi link cho bạn bè',
      'Không bấm vào quảng cáo, tiếp tục đọc bài viết chính thống và báo người lớn nếu cần',
      'Lưu quảng cáo đó làm tài liệu học tập',
    ],
    correctIndex: 2,
    explanation:
      'Không nhấp vào quảng cáo đáng ngờ và không cung cấp thông tin cá nhân là nguyên tắc quan trọng để duyệt web an toàn.',
    relatedSkillKey: 'l2-verify-safe',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
];
