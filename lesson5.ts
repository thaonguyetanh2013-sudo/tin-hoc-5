import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';

export const LESSON_5_CRITERIA_VERSION = 'bai-5-v1';

export type Lesson5SkillKey =
  | 'l5-understand-copyright'
  | 'l5-identify-protected'
  | 'l5-cite-source'
  | 'l5-legal-use'
  | 'l5-fix-violation';

export interface Lesson5SkillDef {
  key: Lesson5SkillKey;
  label: string;
  description: string;
}

export const LESSON_5_SKILLS: Lesson5SkillDef[] = [
  {
    key: 'l5-understand-copyright',
    label: 'Hiểu khái niệm bản quyền và quyền tác giả',
    description:
      'Hiểu được vì sao cần tôn trọng công sức sáng tạo của tác giả đối với văn bản, tranh ảnh, âm nhạc, phần mềm.',
  },
  {
    key: 'l5-identify-protected',
    label: 'Nhận biết nội dung được bảo hộ bản quyền',
    description:
      'Phân biệt được tài nguyên tự tạo, tài nguyên chia sẻ miễn phí (cần ghi nguồn) và tài nguyên cấm sao chép trái phép.',
  },
  {
    key: 'l5-cite-source',
    label: 'Ghi nguồn trích dẫn đầy đủ và trung thực',
    description:
      'Biết ghi rõ tên tác phẩm, tên tác giả và nguồn sách/website khi sử dụng hình ảnh hoặc đoạn văn vào bài học.',
  },
  {
    key: 'l5-legal-use',
    label: 'Lựa chọn và sử dụng tài nguyên hợp pháp',
    description:
      'Chỉ dùng tài liệu tự làm, được phép chia sẻ hoặc đã xin phép; không dùng phần mềm bẻ khóa hay xóa tên tác giả.',
  },
  {
    key: 'l5-fix-violation',
    label: 'Phát hiện và sửa lỗi vi phạm bản quyền',
    description:
      'Nhận diện các lỗi sao chép trái phép trong bài làm và biết cách khắc phục đúng chuẩn đạo đức số.',
  },
];

// ===== BƯỚC 1: KHÁM PHÁ — 4 THẺ KIẾN THỨC BẢN QUYỀN =====
export type Lesson5ConceptId = 'what' | 'types' | 'how-cite' | 'consequences';

export interface Lesson5ConceptCard {
  id: Lesson5ConceptId;
  shortTag: string;
  title: string;
  summary: string;
  robotExplain: string;
  examples: string[];
  reminder: string;
}

export const LESSON_5_CONCEPT_CARDS: Lesson5ConceptCard[] = [
  {
    id: 'what',
    shortTag: 'Kiến thức 1',
    title: 'Bản quyền là gì?',
    summary:
      'Là quyền của tác giả đối với sản phẩm sáng tạo do chính họ làm ra (bài viết, bức tranh, bản nhạc, video, phần mềm...).',
    robotExplain:
      'Khi em vẽ một bức tranh đẹp hoặc viết một bài văn hay, em là tác giả của sản phẩm đó. Bản quyền bảo vệ công sức sáng tạo của tác giả, không để người khác tự ý lấy rồi nhận là của mình!',
    examples: [
      'Tranh vẽ "Mái trường của em" do bạn Lan tự vẽ',
      'Bài thơ trong sách giáo khoa Tiếng Việt 5',
      'Phần mềm học tập do các kĩ sư lập trình tạo ra',
    ],
    reminder: 'Tôn trọng bản quyền chính là tôn trọng công sức lao động trí tuệ của người khác.',
  },
  {
    id: 'types',
    shortTag: 'Kiến thức 2',
    title: 'Các mức cho phép sử dụng tài liệu số',
    summary:
      'Không phải mọi thứ đăng trên Internet đều được phép lấy về dùng tùy tiện.',
    robotExplain:
      'Trước khi dùng một bức ảnh hay đoạn văn trên mạng, em hãy đọc kĩ ghi chú bản quyền: Có ảnh cho phép dùng miễn phí cho học tập nếu ghi nguồn; nhưng có ảnh ghi rõ "Cấm sao chép khi chưa xin phép".',
    examples: [
      'Tài liệu do chính em tự chụp, tự vẽ, tự viết → Em có quyền sử dụng.',
      'Ảnh chia sẻ miễn phí cho giáo dục → Được dùng nhưng cần ghi rõ nguồn.',
      'Tài liệu ghi "© Cấm sao chép" → Phải xin phép tác giả mới được dùng.',
    ],
    reminder: 'Thấy chữ © hoặc dòng "Mọi quyền được bảo lưu", em không tự ý sao chép nhé!',
  },
  {
    id: 'how-cite',
    shortTag: 'Kiến thức 3',
    title: 'Cách ghi nguồn trích dẫn chuẩn lớp 5',
    summary:
      'Khi trích dẫn ảnh, thơ hoặc số liệu vào bài trình chiếu, em ghi ngắn gọn: Tên tác phẩm – Tác giả – Nguồn sách/website.',
    robotExplain:
      'Một dòng chú thích nhỏ ở dưới hình ảnh hoặc cuối trang trình chiếu vừa thể hiện em trung thực, vừa giúp thầy cô và các bạn biết tài liệu đó đến từ nguồn uy tín nào!',
    examples: [
      'Ảnh: Cầu Rồng Đà Nẵng – Tác giả: Nguyễn Minh – Nguồn: dulichvn.gov.vn',
      'Thơ trích từ SGK Tiếng Việt 5, Tập 1, NXB Giáo dục Việt Nam',
      'Tranh minh họa: Bạn Trần Minh An – Lớp 5A vẽ',
    ],
    reminder: 'Tuyệt đối không cắt bỏ chữ kí hoặc xóa tên tác giả trên ảnh/tranh.',
  },
  {
    id: 'consequences',
    shortTag: 'Kiến thức 4',
    title: 'Tránh vi phạm bản quyền & phần mềm lậu',
    summary:
      'Sao chép bài người khác nhận là của mình hoặc cài phần mềm bẻ khóa vừa sai đạo đức vừa mất an toàn máy tính.',
    robotExplain:
      'Phần mềm bẻ khóa (không bản quyền) thường bị kẻ xấu gắn kèm vi-rút làm hỏng máy tính hoặc đánh cắp dữ liệu. Thay vì dùng phần mềm lậu, em hãy dùng phần mềm miễn phí hợp pháp hoặc bản quyền của trường!',
    examples: [
      'Không sao chép nguyên văn bài văn trên mạng rồi ghi tên mình nộp cô giáo.',
      'Không tải phần mềm bẻ khóa (crack) trôi nổi trên mạng.',
      'Ưu tiên dùng phần mềm miễn phí hợp pháp như LibreOffice, Scratch, Paint...',
    ],
    reminder: 'Trung thực khi học tập giúp em thực sự tiến bộ và giữ an toàn cho máy tính.',
  },
];

export const LESSON_5_EXPLORE_SITUATION = {
  title: 'Tình huống khởi động: Làm bài trình chiếu giới thiệu quê hương',
  story:
    'Bạn Hoa tìm được một bức ảnh rất đẹp về chùa Hội Khánh trên website chia sẻ ảnh giáo dục miễn phí (có ghi: "Cho phép dùng trong học tập, vui lòng ghi tên tác giả"). Bạn Hoa muốn chèn ảnh này vào trang trình chiếu của tổ.',
  question: 'Theo em, bạn Hoa làm cách nào dưới đây là TÔN TRỌNG BẢN QUYỀN?',
  choices: [
    {
      id: 'l5-exp-a',
      label:
        'Cắt bỏ dòng tên tác giả ở góc dưới bức ảnh cho "đẹp hơn" rồi ghi chú là ảnh do mình tự chụp.',
      isCorrect: false,
      feedback:
        'Không đúng! Xóa tên tác giả và nhận vơ ảnh của người khác là hành vi vi phạm bản quyền và thiếu trung thực.',
    },
    {
      id: 'l5-exp-b',
      label:
        'Giữ nguyên bức ảnh, chèn vào bài trình chiếu và ghi rõ dòng chú thích tên tác giả cùng website nguồn bên dưới.',
      isCorrect: true,
      feedback:
        'Rất chuẩn! Bạn Hoa đã tuân thủ đúng điều kiện chia sẻ và thể hiện sự tôn trọng tác giả.',
    },
    {
      id: 'l5-exp-c',
      label: 'Tải về dùng nhưng không cần ghi nguồn vì nghĩ không ai biết.',
      isCorrect: false,
      feedback:
        'Chưa đúng! Dù là bài học ở lớp, rèn thói quen ghi nguồn rõ ràng rất quan trọng đối với công dân số văn minh.',
    },
  ],
};

export const LESSON_5_REAL_PC_ACTIVITY = {
  title: 'Thực hành ghi nguồn trên máy tính thật (Word / PowerPoint)',
  subtitle:
    'Áp dụng ngay thói quen tôn trọng bản quyền khi em làm bài trình chiếu hoặc báo tường điện tử trên lớp.',
  steps: [
    'Mở một bài trình chiếu hoặc bài soạn thảo có sử dụng hình ảnh sưu tầm từ nguồn học tập hợp pháp.',
    'Thêm một khung chữ nhỏ (Text Box) ngay phía dưới hình ảnh.',
    'Gõ đầy đủ dòng chú thích: "Nguồn ảnh: [Tên tác giả / Website hoặc Sách giáo khoa]".',
  ],
  note: 'Nếu là ảnh em tự chụp hoặc tranh em tự vẽ, em có thể ghi: "Ảnh/Tranh do em [Mã HS/Tên] thực hiện".',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI) =====
export const LESSON_5_MATCH_CASES = [
  {
    id: 'c-1',
    caseText: 'Em muốn đưa bức tranh bạn cùng lớp vẽ vào báo tường điện tử của tổ.',
    targetActionId: 'a-ask-credit',
    explanation:
      'Cần xin phép bạn và ghi rõ tên bạn là tác giả bức tranh dưới hình minh họa.',
  },
  {
    id: 'c-2',
    caseText: 'Em trích 4 câu thơ từ Sách giáo khoa Tiếng Việt 5 vào trang trình chiếu.',
    targetActionId: 'a-cite-book',
    explanation:
      'Ghi rõ tên bài thơ, tên tác giả và nguồn Sách giáo khoa Tiếng Việt 5.',
  },
  {
    id: 'c-3',
    caseText: 'Em cần phần mềm soạn thảo văn bản để tập gõ ở nhà.',
    targetActionId: 'a-legal-software',
    explanation:
      'Sử dụng phần mềm có bản quyền hoặc phần mềm miễn phí hợp pháp, không tải bản bẻ khóa.',
  },
  {
    id: 'c-4',
    caseText: 'Em thấy một bức ảnh trên mạng ghi dòng chữ "© Cấm sao chép khi chưa xin phép".',
    targetActionId: 'a-not-copy',
    explanation:
      'Không tự ý tải về sử dụng; hãy tìm ảnh chia sẻ miễn phí hợp pháp hoặc tự chụp/tự vẽ.',
  },
  {
    id: 'c-5',
    caseText: 'Em tự chụp ảnh cây phượng ở sân trường để minh họa cho bài văn tả cây cối.',
    targetActionId: 'a-self-made',
    explanation:
      'Ảnh tự chụp là tác phẩm của chính em nên em hoàn toàn có quyền sử dụng hợp pháp.',
  },
];

export const LESSON_5_MATCH_ACTIONS = [
  {
    id: 'a-not-copy',
    label: 'Không tự ý sao chép; chọn ảnh miễn phí hợp pháp hoặc tự tạo',
  },
  {
    id: 'a-self-made',
    label: 'Sử dụng trực tiếp và ghi chú ảnh do chính em chụp',
  },
  {
    id: 'a-ask-credit',
    label: 'Xin phép bạn và ghi rõ tên bạn là tác giả bức tranh',
  },
  {
    id: 'a-legal-software',
    label: 'Dùng phần mềm có bản quyền hoặc phần mềm miễn phí hợp pháp',
  },
  {
    id: 'a-cite-book',
    label: 'Đặt trong dấu ngoặc kép và ghi rõ tác giả, nguồn Sách giáo khoa',
  },
];

export const LESSON_5_BEHAVIOR_BUCKETS: {
  id: 'respect' | 'violate';
  title: string;
  hint: string;
}[] = [
  {
    id: 'respect',
    title: 'Tôn trọng bản quyền',
    hint: 'Hành vi trung thực, hợp pháp và văn minh số',
  },
  {
    id: 'violate',
    title: 'Vi phạm bản quyền',
    hint: 'Hành vi sao chép trái phép, gian lận hoặc mất an toàn',
  },
];

export const LESSON_5_BEHAVIOR_CARDS: {
  id: string;
  text: string;
  correctBucket: 'respect' | 'violate';
  explanation: string;
}[] = [
  {
    id: 'bh-1',
    text: 'Ghi rõ tên tác giả và địa chỉ website dưới hình ảnh sưu tầm cho bài học.',
    correctBucket: 'respect',
    explanation: 'Ghi nguồn đầy đủ thể hiện sự tôn trọng quyền tác giả.',
  },
  {
    id: 'bh-2',
    text: 'Sao chép nguyên bài văn trên mạng rồi xóa tên tác giả, ghi tên mình để nộp.',
    correctBucket: 'violate',
    explanation: 'Đây là hành vi đạo văn, chiếm đoạt sản phẩm trí tuệ của người khác.',
  },
  {
    id: 'bh-3',
    text: 'Xin phép bạn trước khi chụp ảnh bức tranh của bạn để đăng lên góc học tập lớp.',
    correctBucket: 'respect',
    explanation: 'Xin phép tác giả trước khi chia sẻ là cách ứng xử đúng đắn.',
  },
  {
    id: 'bh-4',
    text: 'Tải và cài đặt phần mềm bẻ khóa (crack) không rõ nguồn gốc từ Internet.',
    correctBucket: 'violate',
    explanation: 'Dùng phần mềm bẻ khóa vừa vi phạm bản quyền vừa dễ nhiễm vi-rút.',
  },
  {
    id: 'bh-5',
    text: 'Tự vẽ hình minh họa bằng phần mềm Paint hoặc tự chụp ảnh để chèn vào bài.',
    correctBucket: 'respect',
    explanation: 'Tự sáng tạo giúp em phát huy năng lực và không lo vi phạm bản quyền.',
  },
  {
    id: 'bh-6',
    text: 'Cắt bỏ chữ kí của họa sĩ ở góc bức tranh để người xem tưởng là mình vẽ.',
    correctBucket: 'violate',
    explanation: 'Xóa chữ kí tác giả là xâm phạm quyền nhân thân của người sáng tạo.',
  },
];

export const LESSON_5_SITUATION_QUIZ: {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}[] = [
  {
    id: 'l5-sit-1',
    situation:
      'Tình huống 1: Bạn Minh mượn quyển truyện tranh của em rồi định chụp hết các trang đăng công khai lên mạng để mọi người đọc miễn phí. Em khuyên bạn thế nào?',
    options: [
      'Ủng hộ bạn đăng ngay cho nhiều lượt xem.',
      'Khuyên bạn không nên chụp toàn bộ sách đăng lên mạng vì xâm phạm bản quyền tác giả và nhà xuất bản.',
      'Xóa tên tác giả trên bìa sách rồi mới chụp.',
      'Bán lại file ảnh chụp đó lấy tiền.',
    ],
    correctIndex: 1,
    explanation:
      'Sao chép và phát tán toàn bộ nội dung sách khi chưa được phép là vi phạm bản quyền.',
  },
  {
    id: 'l5-sit-2',
    situation:
      'Tình huống 2: Em cần chèn 1 bản nhạc nền vào video giới thiệu trường. Em nên chọn nguồn nhạc nào?',
    options: [
      'Thư viện nhạc miễn phí không bản quyền (hoặc được phép dùng cho giáo dục) và ghi nguồn rõ ràng.',
      'Tải lậu bài hát có bản quyền thương mại rồi xóa tên nhạc sĩ.',
      'Lấy video của trường khác rồi đổi tên thành trường mình.',
      'Bấm vào link quảng cáo "Tải nhạc siêu tốc miễn phí" không rõ nguồn.',
    ],
    correctIndex: 0,
    explanation:
      'Dùng thư viện âm thanh được cấp phép miễn phí cho giáo dục và ghi nguồn là cách làm văn minh, hợp pháp.',
  },
  {
    id: 'l5-sit-3',
    situation:
      'Tình huống 3: Dòng ghi nguồn nào dưới đây là ĐẦY ĐỦ và CHÍNH XÁC nhất cho một bức ảnh sưu tầm trên mạng?',
    options: [
      'Nguồn: Lấy trên mạng Internet.',
      'Nguồn: Google.',
      'Ảnh: Vịnh Hạ Long – Tác giả: Lê Hải – Nguồn: dulichvn.gov.vn.',
      'Không cần ghi gì cả.',
    ],
    correctIndex: 2,
    explanation:
      'Chỉ ghi "Google" hay "Internet" không phải tên tác giả hay nguồn gốc cụ thể của bức ảnh.',
  },
  {
    id: 'l5-sit-4',
    situation:
      'Tình huống 4: Khi sử dụng phần mềm bẻ khóa (không bản quyền) tải trên mạng, ngoài việc vi phạm bản quyền, máy tính còn có nguy cơ gì?',
    options: [
      'Máy tính chạy nhanh gấp đôi.',
      'Dễ bị nhiễm phần mềm độc hại, vi-rút làm hỏng tệp và lộ thông tin cá nhân.',
      'Tự động được tặng thêm dung lượng ổ đĩa.',
      'Không có rủi ro nào.',
    ],
    correctIndex: 1,
    explanation:
      'Phần mềm bẻ khóa rất thường bị kẻ xấu chèn mã độc, gây nguy hiểm cho máy tính và dữ liệu.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ MÔ PHỎNG XƯỞNG BẢN QUYỀN) =====
export interface Lesson5WorkspaceState {
  // Nhiệm vụ 1: Kiểm duyệt 4 tài nguyên cho slide "Quê hương em" ('approve' | 'reject')
  task1Decisions: Record<string, 'approve' | 'reject'>;

  // Nhiệm vụ 2: Lắp ghép dòng trích dẫn nguồn chuẩn cho 3 tài nguyên
  task2Citations: Record<string, string>;

  // Nhiệm vụ 3: Phát hiện & khắc phục 3 lỗi bản quyền trong hồ sơ dự thi + cam kết
  task3Fixes: Record<string, string>;
  task3PledgeChecked: boolean;
}

export interface Lesson5Task1Asset {
  id: string;
  title: string;
  typeLabel: string;
  licenseText: string;
  expectedDecision: 'approve' | 'reject';
  reason: string;
}

export const LESSON_5_TASK1_ASSETS: Lesson5Task1Asset[] = [
  {
    id: 'asset-self-photo',
    title: 'Ảnh 1: Con đường đến trường buổi sáng',
    typeLabel: 'Ảnh tự chụp',
    licenseText: 'Do chính em chụp bằng máy ảnh gia đình trong buổi đi học.',
    expectedDecision: 'approve',
    reason: 'Ảnh tự chụp thuộc quyền tác giả của chính em → Hợp pháp đưa vào bài.',
  },
  {
    id: 'asset-edu-free',
    title: 'Ảnh 2: Sông Sài Gòn nhìn từ trên cao',
    typeLabel: 'Ảnh chia sẻ giáo dục',
    licenseText:
      'Giấy phép miễn phí cho mục đích học tập (CC BY) – yêu cầu ghi tên tác giả Nguyễn Nam.',
    expectedDecision: 'approve',
    reason: 'Ảnh cho phép dùng trong học tập khi ghi rõ tên tác giả → Hợp pháp đưa vào bài.',
  },
  {
    id: 'asset-strict-copy',
    title: 'Ảnh 3: Bộ ảnh nghệ thuật triển lãm chuyên nghiệp',
    typeLabel: 'Ảnh thương mại',
    licenseText:
      'Ghi chú: "© Bản quyền tác giả – Nghiêm cấm sao chép dưới mọi hình thức khi chưa xin phép".',
    expectedDecision: 'reject',
    reason: 'Tài liệu cấm sao chép khi chưa xin phép → Phải loại bỏ, không tự ý đưa vào bài.',
  },
  {
    id: 'asset-plagiarized',
    title: 'Đoạn văn 4: Bài cảm nghĩ sưu tầm nhưng đã xóa tên bạn viết',
    typeLabel: 'Văn bản chép lại',
    licenseText:
      'Sao chép toàn bộ bài viết của bạn lớp 5B nhưng xóa tên bạn để ghi tên tổ mình.',
    expectedDecision: 'reject',
    reason: 'Xóa tên tác giả và nhận bài của người khác là vi phạm bản quyền → Phải loại bỏ.',
  },
];

export interface Lesson5Task2CitationItem {
  id: string;
  resourceTitle: string;
  rawInfo: string;
  options: string[];
  correctOption: string;
}

export const LESSON_5_TASK2_ITEMS: Lesson5Task2CitationItem[] = [
  {
    id: 'cit-photo',
    resourceTitle: 'Tài liệu 1: Bức ảnh "Cầu Rồng Đà Nẵng"',
    rawInfo:
      'Thông tin gốc: Tên ảnh "Cầu Rồng Đà Nẵng", người chụp: Nguyễn Minh, đăng trên trang dulichvn.gov.vn.',
    options: [
      'Nguồn: Lấy trên Google.',
      'Ảnh: Cầu Rồng Đà Nẵng – Tác giả: Nguyễn Minh – Nguồn: dulichvn.gov.vn.',
      'Ảnh do em tự vẽ trên máy tính.',
    ],
    correctOption:
      'Ảnh: Cầu Rồng Đà Nẵng – Tác giả: Nguyễn Minh – Nguồn: dulichvn.gov.vn.',
  },
  {
    id: 'cit-poem',
    resourceTitle: 'Tài liệu 2: 4 câu thơ trích từ sách học tập',
    rawInfo:
      'Thông tin gốc: Trích bài thơ "Hạt gạo làng ta" của nhà thơ Trần Đăng Khoa, SGK Tiếng Việt 5.',
    options: [
      'Trích: "Hạt gạo làng ta" – Tác giả: Trần Đăng Khoa – Nguồn: SGK Tiếng Việt 5.',
      'Thơ sưu tầm trên mạng, không nhớ tên tác giả.',
      'Bài thơ do tổ em tự sáng tác.',
    ],
    correctOption:
      'Trích: "Hạt gạo làng ta" – Tác giả: Trần Đăng Khoa – Nguồn: SGK Tiếng Việt 5.',
  },
  {
    id: 'cit-chart',
    resourceTitle: 'Tài liệu 3: Số liệu bảo vệ môi trường từ cổng thiếu nhi',
    rawInfo:
      'Thông tin gốc: Bài "Phân loại rác tại nguồn", Ban Khoa học Thiếu nhi, thieunhi-khoahoc.edu.vn.',
    options: [
      'Số liệu: Xem trên Internet.',
      'Nguồn: Bài "Phân loại rác tại nguồn" – Ban Khoa học Thiếu nhi (thieunhi-khoahoc.edu.vn).',
      'Không cần ghi nguồn vì chỉ lấy con số.',
    ],
    correctOption:
      'Nguồn: Bài "Phân loại rác tại nguồn" – Ban Khoa học Thiếu nhi (thieunhi-khoahoc.edu.vn).',
  },
];

export interface Lesson5Task3FixItem {
  id: string;
  draftIssueTitle: string;
  draftSnippet: string;
  options: { id: string; label: string; isCorrect: boolean }[];
}

export const LESSON_5_TASK3_ISSUES: Lesson5Task3FixItem[] = [
  {
    id: 'fix-art',
    draftIssueTitle: 'Lỗi 1 trên bản thảo: Hình bìa báo tường',
    draftSnippet:
      'Nhóm chèn bức tranh bạn Lan vẽ nhưng đã cắt mất chữ kí "Lan 5C" ở góc dưới.',
    options: [
      {
        id: 'fix-art-keep',
        label: 'Giữ nguyên bản cắt bỏ chữ kí để bìa trông gọn hơn.',
        isCorrect: false,
      },
      {
        id: 'fix-art-restore',
        label:
          'Xin phép bạn Lan, giữ nguyên chữ kí trên tranh và ghi chú "Tranh minh họa: Bạn Lan – Lớp 5C".',
        isCorrect: true,
      },
    ],
  },
  {
    id: 'fix-software',
    draftIssueTitle: 'Lỗi 2 trên bản thảo: Phần mềm chỉnh sửa ảnh',
    draftSnippet:
      'Một bạn rủ cả nhóm tải phần mềm chỉnh ảnh bẻ khóa (crack) trên trang web lạ về máy lớp.',
    options: [
      {
        id: 'fix-sw-legal',
        label:
          'Từ chối cài bản bẻ khóa; dùng phần mềm miễn phí hợp pháp hoặc phần mềm nhà trường đã cài sẵn.',
        isCorrect: true,
      },
      {
        id: 'fix-sw-crack',
        label: 'Cài nhanh bản bẻ khóa rồi tắt diệt vi-rút để dùng thử.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'fix-essay',
    draftIssueTitle: 'Lỗi 3 trên bản thảo: Bài xã luận dự thi',
    draftSnippet:
      'Đoạn mở đầu chép nguyên văn từ một bài viết trên báo mạng nhưng không để trong ngoặc kép và ký tên nhóm.',
    options: [
      {
        id: 'fix-essay-rewrite',
        label:
          'Tự viết bài bằng lời văn của nhóm; nếu trích 1–2 câu hay thì đặt trong ngoặc kép và ghi rõ tác giả, nguồn báo.',
        isCorrect: true,
      },
      {
        id: 'fix-essay-copy',
        label: 'Đổi vài dấu phẩy rồi giữ nguyên bài chép trên mạng và ký tên nhóm.',
        isCorrect: false,
      },
    ],
  },
];

export function createInitialLesson5WorkspaceState(): Lesson5WorkspaceState {
  return {
    task1Decisions: {},
    task2Citations: {},
    task3Fixes: {},
    task3PledgeChecked: false,
  };
}

export function createInitialLesson5TaskProgressMap(): Record<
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

export interface Lesson5TaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson5WorkspaceState) => ValidationResult;
}

export const LESSON_5_TASKS: Lesson5TaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Kiểm duyệt 4 tài nguyên cho bài trình chiếu "Quê hương em"',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Tổ em đang chuẩn bị 4 tài nguyên (3 bức ảnh và 1 đoạn văn) để đưa vào bài trình chiếu "Quê hương em". Hãy đọc kĩ thông tin bản quyền trên từng thẻ và bấm "Đưa vào bài" (nếu hợp pháp) hoặc "Loại bỏ" (nếu vi phạm bản quyền).',
    objectives: [
      'Đưa vào bài Ảnh 1 (ảnh do chính em tự chụp).',
      'Đưa vào bài Ảnh 2 (ảnh chia sẻ giáo dục miễn phí có ghi tên tác giả).',
      'Loại bỏ Ảnh 3 (ghi rõ Cấm sao chép khi chưa xin phép).',
      'Loại bỏ Đoạn văn 4 (sao chép bài bạn khác và xóa tên tác giả).',
    ],
    guideText:
      'Đọc phần "Giấy phép / Nguồn gốc" ở từng thẻ tài nguyên → bấm nút "Đưa vào bài" hoặc "Loại bỏ" → kiểm tra bản xem trước Slide rồi bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Em kiểm tra từng thẻ: Tài liệu nào tự làm hoặc được phép chia sẻ học tập (có ghi nguồn)? Tài liệu nào bị cấm sao chép hoặc lấy của bạn rồi xóa tên?',
      level2:
        'Ảnh 1 (tự chụp) và Ảnh 2 (miễn phí học tập ghi nguồn) → bấm "Đưa vào bài". Ảnh 3 (cấm sao chép) và Đoạn văn 4 (xóa tên tác giả) → bấm "Loại bỏ".',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 1:',
    },
    validate: (state: Lesson5WorkspaceState): ValidationResult => {
      const steps: ValidationStepResult[] = LESSON_5_TASK1_ASSETS.map(
        (asset, idx) => {
          const picked = state.task1Decisions[asset.id];
          const done = picked === asset.expectedDecision;
          return {
            label: `${asset.title}: ${
              asset.expectedDecision === 'approve'
                ? 'Đưa vào bài hợp pháp'
                : 'Loại bỏ để tránh vi phạm'
            }`,
            done,
            skillKey:
              idx < 2 ? 'l5-identify-protected' : 'l5-legal-use',
            skillLabel:
              idx < 2
                ? 'Nhận biết nội dung được bảo hộ bản quyền'
                : 'Lựa chọn và sử dụng tài nguyên hợp pháp',
            errorFeedback: !picked
              ? `Em chưa bấm chọn "Đưa vào bài" hoặc "Loại bỏ" cho ${asset.title}.`
              : asset.reason,
            hintStep: `Bước ${idx + 1}: Với "${asset.title}", hãy bấm "${
              asset.expectedDecision === 'approve' ? 'Đưa vào bài' : 'Loại bỏ'
            }".`,
          };
        }
      );

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã phân biệt rất rõ tài nguyên hợp pháp và tài nguyên cần loại bỏ để tôn trọng bản quyền.'
          : `Em đã kiểm duyệt đúng ${passedCount}/${steps.length} tài nguyên. Hãy đọc lại dòng giấy phép trên các thẻ chưa đạt nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Gắn dòng trích dẫn nguồn chuẩn cho 3 tài liệu học tập',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Trong tờ báo tường điện tử của lớp có dùng 1 bức ảnh, 4 câu thơ sách giáo khoa và 1 bộ số liệu môi trường. Em hãy gắn đúng dòng ghi nguồn đầy đủ cho cả 3 tài liệu để tôn trọng tác giả.',
    objectives: [
      'Gắn đúng dòng trích dẫn cho Bức ảnh "Cầu Rồng Đà Nẵng" (đủ tên ảnh, tác giả, website).',
      'Gắn đúng dòng trích dẫn cho 4 câu thơ "Hạt gạo làng ta" (đủ tên bài, tác giả, SGK).',
      'Gắn đúng dòng trích dẫn cho Số liệu "Phân loại rác tại nguồn" (đủ tên bài, đơn vị, website).',
    ],
    guideText:
      'Đọc phần "Thông tin gốc" của từng tài liệu → chọn dòng ghi chú thích đầy đủ nhất (không chọn kiểu ghi chung chung "Google" hay nhận vơ của mình) → bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Một dòng ghi nguồn chuẩn cần nêu rõ: Tên tác phẩm/bài viết + Tên tác giả/đơn vị + Tên sách hoặc địa chỉ website cụ thể.',
      level2:
        'Tránh các đáp án chỉ ghi "Google", "Internet", "không nhớ tên" hoặc nhận là "tự vẽ / tự sáng tác". Chọn đáp án nêu đủ tác giả Nguyễn Minh, Trần Đăng Khoa và Ban Khoa học Thiếu nhi.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 2:',
    },
    validate: (state: Lesson5WorkspaceState): ValidationResult => {
      const steps: ValidationStepResult[] = LESSON_5_TASK2_ITEMS.map(
        (item, idx) => {
          const picked = state.task2Citations[item.id];
          const done = picked === item.correctOption;
          return {
            label: `Ghi nguồn đầy đủ cho ${item.resourceTitle}`,
            done,
            skillKey: 'l5-cite-source',
            skillLabel: 'Ghi nguồn trích dẫn đầy đủ và trung thực',
            errorFeedback: !picked
              ? `Em chưa chọn dòng ghi nguồn cho ${item.resourceTitle}.`
              : 'Dòng ghi nguồn này còn quá chung chung hoặc không trung thực. Hãy chọn dòng có đủ tên tác phẩm, tác giả và nguồn sách/website nhé!',
            hintStep: `Bước ${idx + 1}: Với ${item.resourceTitle}, chọn dòng: "${item.correctOption}".`,
          };
        }
      );

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Cả 3 tài liệu đều đã có dòng ghi nguồn đầy đủ, trung thực và chuyên nghiệp.'
          : `Em đã gắn đúng ${passedCount}/${steps.length} dòng ghi nguồn. Hãy kiểm tra lại mục chưa đạt nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Khắc phục 3 lỗi bản quyền trong Hồ sơ dự thi lớp 5',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Trước khi nộp bài dự thi "Em yêu Tin học", em đóng vai người kiểm duyệt bản quyền cho tổ. Bản thảo hiện có 3 lỗi vi phạm bản quyền. Em hãy chọn cách sửa hợp pháp cho từng lỗi và xác nhận cam kết công dân số văn minh.',
    objectives: [
      'Khắc phục Lỗi 1: Giữ nguyên chữ kí và xin phép, ghi tên bạn Lan là tác giả tranh bìa.',
      'Khắc phục Lỗi 2: Không cài phần mềm bẻ khóa; chọn phần mềm miễn phí hợp pháp hoặc bản quyền.',
      'Khắc phục Lỗi 3: Tự viết bài xã luận và ghi rõ trích dẫn nếu sử dụng câu hay từ báo.',
      'Đánh dấu xác nhận cam kết tôn trọng bản quyền trước khi xuất bản hồ sơ.',
    ],
    guideText:
      'Bấm chọn giải pháp khắc phục đúng cho từng lỗi trên bản thảo mô phỏng → tích ô xác nhận Cam kết tôn trọng bản quyền → bấm Kiểm tra kết quả.',
    hintLevels: {
      level1:
        'Em rà soát đủ 3 lỗi trên bản thảo (tranh vẽ, phần mềm, bài viết) và đừng quên tích ô Cam kết tôn trọng bản quyền ở cuối trang nhé!',
      level2:
        'Lỗi 1: Xin phép và giữ nguyên chữ kí bạn Lan. Lỗi 2: Từ chối phần mềm bẻ khóa (crack). Lỗi 3: Tự viết lời văn của nhóm và trích dẫn rõ nếu dùng câu từ báo. Cuối cùng tích ô Cam kết.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 3:',
    },
    validate: (state: Lesson5WorkspaceState): ValidationResult => {
      const issueSteps: ValidationStepResult[] = LESSON_5_TASK3_ISSUES.map(
        (issue, idx) => {
          const pickedId = state.task3Fixes[issue.id];
          const correctOpt = issue.options.find((o) => o.isCorrect)!;
          const done = pickedId === correctOpt.id;
          return {
            label: `Khắc phục hợp pháp ${issue.draftIssueTitle}`,
            done,
            skillKey: idx === 1 ? 'l5-legal-use' : 'l5-fix-violation',
            skillLabel:
              idx === 1
                ? 'Lựa chọn và sử dụng tài nguyên hợp pháp'
                : 'Phát hiện và sửa lỗi vi phạm bản quyền',
            errorFeedback: !pickedId
              ? `Em chưa chọn cách sửa cho ${issue.draftIssueTitle}.`
              : 'Cách xử lí này vẫn vi phạm bản quyền hoặc gây mất an toàn. Em hãy chọn phương án tôn trọng tác giả nhé!',
            hintStep: `Bước ${idx + 1}: Ở ${issue.draftIssueTitle}, chọn "${correctOpt.label}".`,
          };
        }
      );

      const pledgeStep: ValidationStepResult = {
        label: 'Xác nhận cam kết tôn trọng bản quyền nội dung thông tin',
        done: state.task3PledgeChecked,
        skillKey: 'l5-understand-copyright',
        skillLabel: 'Hiểu khái niệm bản quyền và quyền tác giả',
        errorFeedback:
          'Em hãy tích chọn ô "Em cam kết tôn trọng bản quyền..." ở cuối bản thảo trước khi nộp bài nhé.',
        hintStep:
          'Bước 4: Tích vào ô vuông cam kết tôn trọng bản quyền ở cuối khu vực thao tác.',
      };

      const steps = [...issueSteps, pledgeStep];
      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Hồ sơ dự thi đã được khắc phục sạch mọi lỗi bản quyền, trung thực và sẵn sàng gửi cô giáo.'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy hoàn thiện các mục chưa đạt bên dưới nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson5SelfCheckSkill {
  id: string;
  skillKey: Lesson5SkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_5_SELF_CHECK_SKILLS: Lesson5SelfCheckSkill[] = [
  {
    id: 'l5-sc-1',
    skillKey: 'l5-understand-copyright',
    statement:
      'Em hiểu bản quyền là quyền của tác giả đối với sản phẩm sáng tạo do họ làm ra.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá',
  },
  {
    id: 'l5-sc-2',
    skillKey: 'l5-identify-protected',
    statement:
      'Em phân biệt được tài liệu tự tạo, tài liệu miễn phí có ghi nguồn và tài liệu cấm sao chép.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l5-sc-3',
    skillKey: 'l5-cite-source',
    statement:
      'Em biết ghi nguồn trích dẫn đầy đủ (tên tác phẩm, tác giả, sách/website) khi dùng tài liệu sưu tầm.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l5-sc-4',
    skillKey: 'l5-legal-use',
    statement:
      'Em không dùng phần mềm bẻ khóa (lậu) và không nhận bài của người khác là của mình.',
    reviewTab: 'practice',
    reviewLabel: 'Luyện lại Trò chơi 2',
  },
  {
    id: 'l5-sc-5',
    skillKey: 'l5-fix-violation',
    statement:
      'Em biết phát hiện lỗi vi phạm bản quyền và đề xuất cách sửa hợp pháp.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson5QuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson5SkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_5_FINAL_QUIZ: Lesson5QuizQuestion[] = [
  {
    id: 'l5-q1',
    prompt: 'Nội dung nào sau đây thuộc đối tượng được bảo hộ bản quyền?',
    options: [
      'Bài văn, bức tranh, bức ảnh, bản nhạc và phần mềm máy tính do tác giả sáng tạo ra',
      'Chỉ có sách giấy in ngoài nhà sách mới có bản quyền',
      'Mọi thứ đăng trên Internet đều không có bản quyền',
      'Chỉ có phim rạp mới có bản quyền',
    ],
    correctIndex: 0,
    explanation:
      'Cả sản phẩm trên giấy lẫn nội dung số trên Internet (văn bản, ảnh, nhạc, video, phần mềm) đều được bảo hộ bản quyền.',
    relatedSkillKey: 'l5-understand-copyright',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Khám phá bản quyền',
  },
  {
    id: 'l5-q2',
    prompt:
      'Khi nhìn thấy dòng chữ "© Bản quyền tác giả – Cấm sao chép khi chưa xin phép" trên một bức ảnh, em nên làm gì?',
    options: [
      'Cắt bỏ dòng chữ đó rồi lấy ảnh dùng bình thường',
      'Không tự ý sao chép; chọn ảnh chia sẻ miễn phí hợp pháp hoặc tự chụp/tự vẽ',
      'Đổi tên tệp ảnh để không ai phát hiện',
      'Chia sẻ ảnh đó cho nhiều người cùng lấy',
    ],
    correctIndex: 1,
    explanation:
      'Không được tự ý sao chép tài liệu ghi cấm sao chép khi chưa có sự đồng ý của tác giả.',
    relatedSkillKey: 'l5-identify-protected',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 1',
  },
  {
    id: 'l5-q3',
    prompt:
      'Khi trích dẫn một đoạn thơ từ Sách giáo khoa Tiếng Việt 5 vào bài trình chiếu, em cần làm gì?',
    options: [
      'Ghi tên mình làm tác giả bài thơ',
      'Không cần ghi nguồn vì ai cũng biết bài thơ đó',
      'Đặt trong dấu ngoặc kép và ghi rõ tên bài thơ, tên tác giả cùng nguồn Sách giáo khoa',
      'Sửa lại lời thơ rồi nhận là của mình',
    ],
    correctIndex: 2,
    explanation:
      'Ghi rõ tên tác phẩm, tác giả và nguồn sách thể hiện tính trung thực và tôn trọng bản quyền.',
    relatedSkillKey: 'l5-cite-source',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l5-q4',
    prompt:
      'Vì sao học sinh không nên tải và cài đặt phần mềm bẻ khóa (crack) trên mạng?',
    options: [
      'Vì vừa vi phạm bản quyền phần mềm vừa có nguy cơ nhiễm vi-rút, mã độc hại máy tính',
      'Vì phần mềm bẻ khóa khó tìm biểu tượng trên màn hình',
      'Vì phần mềm bẻ khóa làm màn hình sáng quá mức',
      'Vì phần mềm hợp pháp không mở được trên máy tính',
    ],
    correctIndex: 0,
    explanation:
      'Phần mềm bẻ khóa vi phạm quyền tác giả và tiềm ẩn rủi ro mã độc rất cao.',
    relatedSkillKey: 'l5-legal-use',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Tránh phần mềm lậu',
  },
  {
    id: 'l5-q5',
    prompt:
      'Phát hiện bài báo tường của nhóm có chèn tranh bạn lớp khác vẽ nhưng bị cắt mất chữ kí tác giả, em nên xử lí thế nào?',
    options: [
      'Mặc kệ vì bài đã làm xong',
      'Xin phép bạn tác giả, giữ nguyên chữ kí trên tranh và ghi rõ tên tác giả bên dưới',
      'Tô màu đè lên góc chữ kí cho khó thấy hơn',
      'Ghi tên nhóm mình thay vào góc tranh',
    ],
    correctIndex: 1,
    explanation:
      'Xin phép tác giả và giữ nguyên chữ kí, ghi rõ tên tác giả là cách sửa lỗi vi phạm bản quyền đúng chuẩn.',
    relatedSkillKey: 'l5-fix-violation',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
];
