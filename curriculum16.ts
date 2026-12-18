import {
  CurriculumItem,
  LessonPpctMeta,
  LessonReadinessStatus,
  PracticeAttemptRecord,
  SimulatedClass,
  SimulatedStudent,
  TopicDefinition,
} from '../types/curriculum';

export const SCHOOL_CONTEXT = {
  teacherName: 'Đinh Thị Nguyệt',
  schoolName: 'Trường Tiểu học Thuận Giao, Thành phố Hồ Chí Minh',
  textbook: 'Tin học 5 – Kết nối tri thức với cuộc sống',
  schoolYear: '2026–2027',
};

export const TOPICS: TopicDefinition[] = [
  {
    id: 'chu-de-1',
    order: 1,
    title: 'Chủ đề 1: Máy tính và em',
    subtitle: 'Làm quen với khả năng và ứng dụng của máy tính trong học tập, đời sống.',
  },
  {
    id: 'chu-de-2',
    order: 2,
    title: 'Chủ đề 2: Mạng máy tính và Internet',
    subtitle: 'Khai thác thông tin an toàn, hiệu quả trên website.',
  },
  {
    id: 'chu-de-3',
    order: 3,
    title: 'Chủ đề 3: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    subtitle: 'Tìm kiếm thông tin giải quyết vấn đề và tổ chức dữ liệu theo cây thư mục.',
  },
  {
    id: 'chu-de-4',
    order: 4,
    title: 'Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số',
    subtitle: 'Tôn trọng bản quyền và ứng xử văn minh khi sử dụng tài nguyên số.',
  },
  {
    id: 'chu-de-5',
    order: 5,
    title: 'Chủ đề 5: Ứng dụng tin học',
    subtitle: 'Soạn thảo văn bản và sử dụng phần mềm đồ họa tạo sản phẩm số.',
  },
  {
    id: 'chu-de-6',
    order: 6,
    title: 'Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính',
    subtitle: 'Làm quen lập trình trực quan với cấu trúc tuần tự, lặp, rẽ nhánh, biến và biểu thức.',
  },
];

export const CURRICULUM_ITEMS: CurriculumItem[] = [
  // Chủ đề 1
  {
    id: 'bai-1',
    code: 'B01',
    order: 1,
    kind: 'lesson',
    topicId: 'chu-de-1',
    numberLabel: 'Bài 1',
    title: 'Em có thể làm gì với máy tính?',
    hasSampleContent: true,
    defaultPpct: {
      periods: '2 tiết',
      week: 'Tuần 1 và tuần 2',
      objectives:
        'Nêu và phân loại được một số việc có thể làm với máy tính trong học tập, sáng tạo, giao tiếp, giải trí và giải quyết công việc; nhận biết không tin tưởng tuyệt đối vào kết quả do AI tạo ra và con người chịu trách nhiệm cuối cùng.',
      digitalCompetency: '2.3.CB2a (T1); 2.3.CB2b (T2)',
      aiIntegration:
        '5.A1.MR1 – Trình bày được con người chịu trách nhiệm cuối cùng về mọi quyết định hoặc kết quả do AI tạo ra (T2).',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Chủ đề 2
  {
    id: 'bai-2',
    code: 'B02',
    order: 2,
    kind: 'lesson',
    topicId: 'chu-de-2',
    numberLabel: 'Bài 2',
    title: 'Tìm kiếm thông tin trên website',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 3 – 4',
      objectives:
        'Nhận biết được ô tìm kiếm, bảng chọn danh mục trên website; chọn từ khóa ngắn gọn đúng trọng tâm để tìm kiếm, mở đọc và trích xuất thông tin chính xác; tránh quảng cáo và tin chưa kiểm chứng.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Chủ đề 3
  {
    id: 'bai-3',
    code: 'B03',
    order: 3,
    kind: 'lesson',
    topicId: 'chu-de-3',
    numberLabel: 'Bài 3',
    title: 'Tìm kiếm thông tin trong giải quyết vấn đề',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 5 – 6',
      objectives:
        'Xác định được thông tin cần tìm để giải quyết vấn đề thực tế; chọn nguồn tin đáng tin cậy, đối chiếu loại bỏ tin sai lệch và vận dụng thông tin tìm được vào lập kế hoạch hợp lí, an toàn.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-4',
    code: 'B04',
    order: 4,
    kind: 'lesson',
    topicId: 'chu-de-3',
    numberLabel: 'Bài 4',
    title: 'Cây thư mục',
    hasSampleContent: true,
    defaultPpct: {
      periods: '2 tiết',
      week: 'Tuần 7 – 8',
      objectives:
        'Hiểu cấu trúc cây thư mục; thực hiện được tạo thư mục, tạo tệp, kéo thả di chuyển, đổi tên và tìm kiếm tệp tin hợp lí.',
      digitalCompetency:
        'Khai thác, lưu trữ và quản lí thông tin số khoa học trên thiết bị học tập.',
      aiIntegration:
        'Nhận biết cách đặt tên tệp và phân loại thư mục rõ ràng để trợ lí số dễ tìm kiếm thông tin.',
      approved: true,
      readinessStatus: 'completed',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Chủ đề 4
  {
    id: 'bai-5',
    code: 'B05',
    order: 5,
    kind: 'lesson',
    topicId: 'chu-de-4',
    numberLabel: 'Bài 5',
    title: 'Bản quyền nội dung thông tin',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 9 – 10',
      objectives:
        'Hiểu được khái niệm bản quyền nội dung thông tin; nhận biết tài nguyên được phép sử dụng hay cấm sao chép; biết ghi nguồn trích dẫn đầy đủ, trung thực và tránh dùng phần mềm bẻ khóa.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Chủ đề 5
  {
    id: 'bai-6',
    code: 'B06',
    order: 6,
    kind: 'lesson',
    topicId: 'chu-de-5',
    numberLabel: 'Bài 6',
    title: 'Định dạng kí tự và bố trí hình ảnh trong văn bản',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 11 – 12',
      objectives:
        'Thực hiện được định dạng kí tự (phông chữ, cỡ chữ, in đậm/in nghiêng/gạch chân, màu chữ, căn lề) và chèn, thay đổi kích thước, bố trí hình ảnh (Wrap Text) hài hòa trong văn bản.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-7',
    code: 'B07',
    order: 7,
    kind: 'lesson',
    topicId: 'chu-de-5',
    numberLabel: 'Bài 7',
    title: 'Thực hành soạn thảo văn bản',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 13 – 14',
      objectives:
        'Thực hành tạo và hoàn thiện sản phẩm văn bản thực tế (thiệp mời, bản tin, bảng nội quy): gõ và sửa chữ, sao chép – dán, định dạng kí tự và danh sách, chèn và bố trí ảnh đúng chủ đề, đặt tên tệp rõ nghĩa và lưu bài.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-8a',
    code: 'B08A',
    order: 8,
    kind: 'lesson',
    topicId: 'chu-de-5',
    numberLabel: 'Bài 8A',
    title: 'Làm quen với phần mềm đồ họa',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 15 – 16',
      objectives:
        'Nhận biết giao diện và các công cụ cơ bản của phần mềm đồ họa; thực hành vẽ hình mẫu (chữ nhật, tròn, tam giác, ngôi sao), tô màu hình và nền, chọn/di chuyển/đổi kích thước, vẽ nét tự do, dùng Tẩy và Hoàn tác để sửa lỗi.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-9a',
    code: 'B09A',
    order: 9,
    kind: 'lesson',
    topicId: 'chu-de-5',
    numberLabel: 'Bài 9A',
    title: 'Sử dụng phần mềm đồ họa tạo sản phẩm số',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 17',
      objectives:
        'Vận dụng phần mềm đồ họa thiết kế và hoàn thiện sản phẩm số đơn giản (thiệp chúc mừng 20/11, biển báo lớp học xanh, áp phích ngày hội): kết hợp hình vẽ, nhân bản chi tiết, chèn chữ thông điệp nổi bật, đặt tên tệp khoa học và lưu/xuất sản phẩm.',
      digitalCompetency: 'Chờ giáo viên đối chiếu mã năng lực số theo PPCT.',
      aiIntegration:
        'Chờ giáo viên rà soát định hướng tích hợp AI phù hợp lớp 5 theo PPCT.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Ôn tập học kỳ I
  {
    id: 'on-tap-hk1',
    code: 'OT-HK1',
    order: 9.5,
    kind: 'review',
    topicId: 'on-tap',
    numberLabel: 'Ôn tập HK I',
    title: 'Ôn tập học kỳ I',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 1–2 tiết)',
      week: 'Tuần 18',
      objectives:
        'Hệ thống hóa kiến thức từ Bài 1 đến Bài 9A qua sơ đồ tư duy tương tác, bộ câu hỏi luyện tập tổng hợp và 3 nhiệm vụ thực hành tích hợp (tìm kiếm & bản quyền, cây thư mục, tạo sản phẩm văn bản hoặc đồ họa) – nội dung đang chờ giáo viên rà soát và duyệt theo PPCT.',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung hoạt động ôn tập tích hợp AI.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Chủ đề 6
  {
    id: 'bai-10',
    code: 'B10',
    order: 10,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 10',
    title: 'Cấu trúc tuần tự',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 19 – 20',
      objectives:
        'Nhận biết cấu trúc tuần tự trong chương trình trực quan; lắp ghép, chạy thử và phát hiện – sửa lỗi sai thứ tự lệnh (Chờ giáo viên đối chiếu PPCT và duyệt).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-11',
    code: 'B11',
    order: 11,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 11',
    title: 'Cấu trúc lặp',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 21 – 22',
      objectives:
        'Nhận biết việc lặp đi lặp lại trong bài toán; sử dụng khối Lặp lại (n) lần để rút gọn chương trình và kết hợp cấu trúc tuần tự với cấu trúc lặp (Chờ giáo viên đối chiếu PPCT và duyệt).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-12',
    code: 'B12',
    order: 12,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 12',
    title: 'Thực hành sử dụng lệnh lặp',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 23 – 24',
      objectives:
        'Vận dụng cấu trúc lặp kết hợp bút vẽ để tạo chương trình vẽ hình vuông, tam giác đều, lục giác đều; phát hiện và sửa lỗi số lần lặp hoặc góc quay (Chờ giáo viên đối chiếu PPCT và duyệt).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-13',
    code: 'B13',
    order: 13,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 13',
    title: 'Cấu trúc rẽ nhánh',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 25 – 26',
      objectives:
        'Nhận biết cấu trúc rẽ nhánh dạng thiếu (nếu... thì) và dạng đủ (nếu... thì... nếu không) trong thực tế và lập trình trực quan; tạo, chạy thử và kiểm chứng chương trình có rẽ nhánh trong cả trường hợp điều kiện Đúng và Sai (nội dung đang chờ giáo viên rà soát và duyệt theo PPCT).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-14',
    code: 'B14',
    order: 14,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 14',
    title: 'Sử dụng biến trong chương trình',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 27 – 28',
      objectives:
        'Hiểu khái niệm biến là nơi lưu trữ giá trị thay đổi được; tạo biến, gán giá trị ban đầu (Đặt biến thành...) và thay đổi giá trị biến (Thay đổi biến một lượng...) trong vòng lặp và trò chơi tính điểm trực quan (nội dung đang chờ giáo viên rà soát và duyệt theo PPCT).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-15',
    code: 'B15',
    order: 15,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 15',
    title: 'Sử dụng biểu thức trong chương trình',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 29 – 30',
      objectives:
        'Sử dụng biểu thức số học (+, -, ×, ÷) và biểu thức so sánh (>, <, =) trong chương trình lập trình trực quan; kết hợp biến, biểu thức và cấu trúc rẽ nhánh để tính toán tự động và kiểm tra điều kiện (nội dung đang chờ giáo viên rà soát và duyệt theo PPCT).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  {
    id: 'bai-16',
    code: 'B16',
    order: 16,
    kind: 'lesson',
    topicId: 'chu-de-6',
    numberLabel: 'Bài 16',
    title: 'Từ kịch bản đến chương trình',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 3 tiết)',
      week: 'Tuần 31 – 33',
      objectives:
        'Trình bày được quy trình 5 bước chuyển từ kịch bản sang chương trình Scratch; hoàn thiện chương trình còn thiếu lệnh và tự xây dựng sản phẩm tổng hợp "Em yêu trường em" kết hợp tuần tự, lặp, rẽ nhánh, biến, biểu thức cùng lưu minh chứng sản phẩm (nội dung đang chờ giáo viên rà soát và duyệt theo PPCT).',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung định hướng tích hợp AI phù hợp lớp 5.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
  // Ôn tập học kỳ II
  {
    id: 'on-tap-hk2',
    code: 'OT-HK2',
    order: 17,
    kind: 'review',
    topicId: 'on-tap',
    numberLabel: 'Ôn tập HK II',
    title: 'Ôn tập học kỳ II',
    hasSampleContent: true,
    defaultPpct: {
      periods: 'Chờ đối chiếu PPCT (dự kiến 2 tiết)',
      week: 'Tuần 34 – 35',
      objectives:
        'Hệ thống hóa 6 mạch lập trình trực quan Scratch từ Bài 10 đến Bài 16 (tuần tự, lặp, rẽ nhánh, biến, biểu thức, từ kịch bản đến chương trình) qua sơ đồ tư duy, luyện tập 30 câu hỏi và 3 nhiệm vụ lập trình tổng hợp – nội dung đang chờ giáo viên rà soát và duyệt theo PPCT.',
      digitalCompetency: 'Chờ giáo viên cập nhật mã năng lực số tương ứng.',
      aiIntegration: 'Chờ giáo viên bổ sung hoạt động ôn tập tích hợp AI.',
      approved: false,
      readinessStatus: 'pending-approval',
      selfStudyVideoUrl: '',
      selfStudyVideoTitle: '',
      qrTargetUrl: '',
      qrCaption: '',
    },
  },
];

export function createDefaultPpctMap(): Record<string, LessonPpctMeta> {
  const map: Record<string, LessonPpctMeta> = {};
  for (const item of CURRICULUM_ITEMS) {
    map[item.id] = {
      ...item.defaultPpct,
      readinessStatus:
        item.defaultPpct.readinessStatus ||
        (item.hasSampleContent && item.defaultPpct.approved
          ? 'completed'
          : 'pending-approval'),
      selfStudyVideoUrl: item.defaultPpct.selfStudyVideoUrl || '',
      selfStudyVideoTitle: item.defaultPpct.selfStudyVideoTitle || '',
      qrTargetUrl: item.defaultPpct.qrTargetUrl || '',
      qrImageDataUrl: item.defaultPpct.qrImageDataUrl || '',
      qrCaption: item.defaultPpct.qrCaption || '',
    };
  }
  return map;
}

export function resolveLessonReadiness(
  item: CurriculumItem,
  meta?: LessonPpctMeta
): LessonReadinessStatus {
  const activeMeta = meta || item.defaultPpct;
  if (activeMeta.readinessStatus) {
    if (
      activeMeta.readinessStatus === 'completed' &&
      !item.hasSampleContent
    ) {
      return activeMeta.approved ? 'in-progress' : 'pending-approval';
    }
    return activeMeta.readinessStatus;
  }
  if (item.hasSampleContent && activeMeta.approved) {
    return 'completed';
  }
  if (activeMeta.approved) {
    return 'in-progress';
  }
  return 'pending-approval';
}

export function getLessonReadinessLabel(status: LessonReadinessStatus): string {
  switch (status) {
    case 'completed':
      return 'Đã hoàn thiện';
    case 'in-progress':
      return 'Đang xây dựng';
    case 'pending-approval':
    default:
      return 'Chờ giáo viên duyệt nội dung';
  }
}

// Danh sách 8 lớp khối 5 & học sinh giả lập phục vụ kiểm thử (chưa nhập thông tin thật)
export const SIMULATED_CLASSES: SimulatedClass[] = [
  {
    id: '5A1',
    name: 'Lớp 5A1 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A2',
    name: 'Lớp 5A2 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A3',
    name: 'Lớp 5A3 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A4',
    name: 'Lớp 5A4 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A5',
    name: 'Lớp 5A5 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A6',
    name: 'Lớp 5A6 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A7',
    name: 'Lớp 5A7 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
  {
    id: '5A8',
    name: 'Lớp 5A8 (Giả lập)',
    schoolYear: '2026–2027',
    note: 'Lớp giả lập kiểm thử · Tiểu học Thuận Giao',
  },
];

export const SIMULATED_STUDENTS: SimulatedStudent[] = [
  { id: 'HS-5A1-01', classId: '5A1', stt: 1, name: 'Học sinh giả lập 01', isSimulated: true },
  { id: 'HS-5A1-02', classId: '5A1', stt: 2, name: 'Học sinh giả lập 02', isSimulated: true },
  { id: 'HS-5A2-01', classId: '5A2', stt: 1, name: 'Học sinh giả lập 03', isSimulated: true },
  { id: 'HS-5A2-02', classId: '5A2', stt: 2, name: 'Học sinh giả lập 04', isSimulated: true },
  { id: 'HS-5A3-01', classId: '5A3', stt: 1, name: 'Học sinh giả lập 05', isSimulated: true },
  { id: 'HS-5A3-02', classId: '5A3', stt: 2, name: 'Học sinh giả lập 06', isSimulated: true },
  { id: 'HS-5A4-01', classId: '5A4', stt: 1, name: 'Học sinh giả lập 07', isSimulated: true },
  { id: 'HS-5A4-02', classId: '5A4', stt: 2, name: 'Học sinh giả lập 08', isSimulated: true },
  { id: 'HS-5A5-01', classId: '5A5', stt: 1, name: 'Học sinh giả lập 09', isSimulated: true },
  { id: 'HS-5A5-02', classId: '5A5', stt: 2, name: 'Học sinh giả lập 10', isSimulated: true },
  { id: 'HS-5A6-01', classId: '5A6', stt: 1, name: 'Học sinh giả lập 11', isSimulated: true },
  { id: 'HS-5A6-02', classId: '5A6', stt: 2, name: 'Học sinh giả lập 12', isSimulated: true },
  { id: 'HS-5A7-01', classId: '5A7', stt: 1, name: 'Học sinh giả lập 13', isSimulated: true },
  { id: 'HS-5A7-02', classId: '5A7', stt: 2, name: 'Học sinh giả lập 14', isSimulated: true },
  { id: 'HS-5A8-01', classId: '5A8', stt: 1, name: 'Học sinh giả lập 15', isSimulated: true },
  { id: 'HS-5A8-02', classId: '5A8', stt: 2, name: 'Học sinh giả lập 16', isSimulated: true },
];

// Không tự tạo sẵn điểm số, kết quả thực hành hoặc số liệu khảo sát giả.
// Dữ liệu thực hành chỉ được ghi nhận khi học sinh (hoặc giáo viên dùng hồ sơ giả lập) thực sự thao tác và bấm Kiểm tra kết quả.
export const INITIAL_SIMULATED_PRACTICE_RECORDS: PracticeAttemptRecord[] = [];
