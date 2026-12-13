import {
  HintLevelsContent,
  LessonTab,
  QuizQuestion,
  TaskDifficulty,
  TaskProgress,
  ValidationResult,
  ValidationStepResult,
} from '../types/curriculum';

export const LESSON_8A_CRITERIA_VERSION = 'bai-8a-v1';

export type Lesson8ASkillKey =
  | 'l8a-interface-tools'
  | 'l8a-draw-shapes'
  | 'l8a-fill-color'
  | 'l8a-edit-transform'
  | 'l8a-freehand-erase';

export interface Lesson8ASkillDef {
  key: Lesson8ASkillKey;
  label: string;
  description: string;
}

export const LESSON_8A_SKILLS: Lesson8ASkillDef[] = [
  {
    key: 'l8a-interface-tools',
    label: 'Nhận biết các vùng và công cụ trên phần mềm đồ họa',
    description:
      'Phân biệt được vùng vẽ, hộp công cụ vẽ hình, bút vẽ, thùng tô màu, bảng chọn màu và công cụ chỉnh sửa.',
  },
  {
    key: 'l8a-draw-shapes',
    label: 'Vẽ và kết hợp các hình mẫu cơ bản',
    description:
      'Sử dụng công cụ Hình chữ nhật, Hình tròn, Hình tam giác, Ngôi sao để tạo đối tượng trên trang vẽ.',
  },
  {
    key: 'l8a-fill-color',
    label: 'Chọn màu và tô màu cho hình vẽ, nền tranh',
    description:
      'Biết chọn màu từ bảng màu, dùng công cụ Thùng tô màu để tô màu hình và màu nền hài hòa.',
  },
  {
    key: 'l8a-edit-transform',
    label: 'Chọn, di chuyển và thay đổi kích thước đối tượng',
    description:
      'Sử dụng công cụ Chọn để dịch chuyển vị trí, phóng to/thu nhỏ và sắp xếp các hình khớp nhau.',
  },
  {
    key: 'l8a-freehand-erase',
    label: 'Vẽ nét tự do và dùng Tẩy sửa chi tiết thừa',
    description:
      'Biết dùng Bút vẽ tự do vẽ nét trang trí và dùng Tẩy hoặc Hoàn tác để loại bỏ chi tiết vẽ sai.',
  },
];

// ===== KIỂU DỮ LIỆU CHUNG CHO MÔI TRƯỜNG ĐỒ HỌA MÔ PHỎNG (BÀI 8A & BÀI 9A) =====
export type GraphicsToolId =
  | 'select'
  | 'rect'
  | 'circle'
  | 'triangle'
  | 'star'
  | 'line'
  | 'pencil'
  | 'text'
  | 'fill'
  | 'eraser';

export type GraphicsShapeType =
  | 'rect'
  | 'circle'
  | 'triangle'
  | 'star'
  | 'line'
  | 'text';

export interface GraphicsShape {
  id: string;
  type: GraphicsShapeType;
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  text?: string;
  fontSize?: number;
  tag?: string; // Dùng để nhận biết hình mẫu có sẵn (vd: 'defect' ở Nhiệm vụ 3 Bài 8A)
}

export interface GraphicsStroke {
  id: string;
  points: { x: number; y: number }[];
  color: string;
  strokeWidth: number;
}

export interface GraphicsCanvasState {
  backgroundColor: string;
  shapes: GraphicsShape[];
  strokes: GraphicsStroke[];
  usedTools: GraphicsToolId[];
  fileName: string;
  saved: boolean;
}

export const GRAPHICS_PALETTE: { hex: string; label: string; swatchClass: string }[] = [
  { hex: '#dc2626', label: 'Đỏ', swatchClass: 'bg-red-600' },
  { hex: '#ea580c', label: 'Cam', swatchClass: 'bg-orange-600' },
  { hex: '#facc15', label: 'Vàng', swatchClass: 'bg-yellow-400' },
  { hex: '#16a34a', label: 'Xanh lá', swatchClass: 'bg-green-600' },
  { hex: '#2563eb', label: 'Xanh dương', swatchClass: 'bg-blue-600' },
  { hex: '#7c3aed', label: 'Tím', swatchClass: 'bg-violet-600' },
  { hex: '#ec4899', label: 'Hồng', swatchClass: 'bg-pink-500' },
  { hex: '#92400e', label: 'Nâu', swatchClass: 'bg-amber-800' },
  { hex: '#0f172a', label: 'Đen', swatchClass: 'bg-slate-900' },
  { hex: '#ffffff', label: 'Trắng', swatchClass: 'bg-white border border-slate-300' },
];

export const GRAPHICS_BG_OPTIONS: {
  hex: string;
  label: string;
  swatchClass: string;
}[] = [
  { hex: '#ffffff', label: 'Trắng', swatchClass: 'bg-white' },
  { hex: '#e0f2fe', label: 'Xanh trời', swatchClass: 'bg-sky-100' },
  { hex: '#fef9c3', label: 'Kem nắng', swatchClass: 'bg-yellow-100' },
  { hex: '#dcfce7', label: 'Xanh lá nhạt', swatchClass: 'bg-green-100' },
  { hex: '#fce7f3', label: 'Hồng phấn', swatchClass: 'bg-pink-100' },
];

export interface Lesson8AWorkspaceState {
  task1Canvas: GraphicsCanvasState;
  task2Canvas: GraphicsCanvasState;
  task3Canvas: GraphicsCanvasState;
}

// ===== BƯỚC 1: KHÁM PHÁ — LÀM QUEN PHẦN MỀM ĐỒ HỌA =====
export type Lesson8AExploreAreaId =
  | 'canvas'
  | 'shapes'
  | 'pencil'
  | 'fill-color'
  | 'select-edit'
  | 'eraser-undo';

export interface Lesson8AExploreArea {
  id: Lesson8AExploreAreaId;
  shortLabel: string;
  title: string;
  summary: string;
  robotExplain: string;
  tip: string;
}

export const LESSON_8A_EXPLORE_AREAS: Lesson8AExploreArea[] = [
  {
    id: 'canvas',
    shortLabel: 'Trang vẽ (Canvas)',
    title: 'Vùng vẽ (Trang giấy vẽ số)',
    summary:
      'Khu vực rộng nhất ở chính giữa màn hình nơi em đặt hình, vẽ nét và tô màu tạo thành bức tranh.',
    robotExplain:
      'Em có thể coi Trang vẽ giống như tờ giấy vẽ A4 trên bàn học. Mọi nét vẽ, hình khối và màu nền em chọn đều hiển thị trực tiếp ngay tại đây!',
    tip: 'Giữ bố cục tranh cân đối trong trang vẽ, tránh để các hình bị chồng che mất nhau.',
  },
  {
    id: 'shapes',
    shortLabel: 'Hình mẫu cơ bản',
    title: 'Nhóm công cụ Hình mẫu (Chữ nhật, Tròn, Tam giác, Ngôi sao)',
    summary:
      'Giúp tạo nhanh các hình học đều, đẹp mà không bị run tay như vẽ tự do.',
    robotExplain:
      'Từ vài hình cơ bản, em có thể ghép thành rất nhiều vật quen thuộc: Hình chữ nhật + Hình tam giác thành ngôi nhà; Hình tròn màu vàng thành ông mặt trời; Hình tam giác xếp chồng thành cây thông!',
    tip: 'Chọn công cụ hình cần vẽ → nhấp hoặc kéo chuột trên trang vẽ để tạo hình ngay.',
  },
  {
    id: 'pencil',
    shortLabel: 'Bút vẽ tự do',
    title: 'Công cụ Bút vẽ (Pencil / Brush) và Độ dày nét',
    summary:
      'Dùng để vẽ các đường cong mềm mại như đám mây, ngọn cỏ, sóng biển hoặc chi tiết sáng tạo riêng.',
    robotExplain:
      'Với Bút vẽ tự do, em chỉ cần nhấn giữ chuột trái và di chuyển trên trang vẽ. Em còn chọn được nét mảnh, nét vừa hay nét dày cho phù hợp từng chi tiết.',
    tip: 'Vẽ từng nét ngắn chậm rãi sẽ đẹp hơn và dễ nhấn Hoàn tác (Undo) nếu lỡ vẽ lệch!',
  },
  {
    id: 'fill-color',
    shortLabel: 'Thùng tô màu & Bảng màu',
    title: 'Bảng màu và Công cụ Tô màu (Fill Bucket)',
    summary:
      'Giúp tô kín màu cho các hình vẽ hoặc đổi màu nền bức tranh chỉ bằng một cú nhấp chuột.',
    robotExplain:
      'Đầu tiên em chọn màu yêu thích trên Bảng màu, sau đó chọn Thùng tô màu và nhấp vào hình muốn tô (hoặc nhấp ra khoảng trống để tô màu nền bức tranh).',
    tip: 'Phối màu hài hòa: nền tranh nên dùng màu dịu nhạt (xanh trời, kem nắng) để các hình chính nổi bật!',
  },
  {
    id: 'select-edit',
    shortLabel: 'Chọn & Chỉnh sửa',
    title: 'Công cụ Chọn (Select), Di chuyển & Đổi kích thước',
    summary:
      'Cho phép chọn lại hình đã vẽ để kéo sang vị trí khác, phóng to, thu nhỏ hoặc nhân bản thêm hình giống hệt.',
    robotExplain:
      'Điểm kỳ diệu của phần mềm đồ họa so với vẽ trên giấy là em có thể di chuyển mái nhà đặt khít lên thân nhà, hoặc thu nhỏ ông mặt trời bất kỳ lúc nào mà không cần vẽ lại!',
    tip: 'Nhấp vào đối tượng khi đang ở chế độ Chọn → kéo chuột hoặc dùng các nút Phóng to / Thu nhỏ / Di chuyển.',
  },
  {
    id: 'eraser-undo',
    shortLabel: 'Tẩy & Hoàn tác',
    title: 'Công cụ Tẩy (Eraser) và Nút Hoàn tác (Undo)',
    summary:
      'Giúp xóa nhanh chi tiết thừa hoặc quay lại bước ngay trước đó khi lỡ thao tác nhầm.',
    robotExplain:
      'Đừng ngại thử nghiệm khi vẽ trên máy tính! Nếu lỡ vẽ nhầm một nét hoặc thêm thừa hình, em chỉ cần dùng Tẩy nhấp vào hình thừa hoặc bấm Hoàn tác là xong ngay.',
    tip: 'Phím tắt quen thuộc trên máy tính để Hoàn tác là Ctrl + Z.',
  },
];

export const LESSON_8A_EXPLORE_SITUATION = {
  title: 'Tình huống khởi động: Làm sao để vẽ ngôi nhà thẳng đẹp thật nhanh?',
  story:
    'Bạn Nam mở phần mềm đồ họa để vẽ một ngôi nhà nhỏ trên đồng cỏ. Nam định dùng Bút vẽ tự do để vẽ từng bức tường và mái nhà nhưng nét vẽ bị ngoằn ngoèo không thẳng.',
  question: 'Em khuyên bạn Nam nên dùng nhóm công cụ nào để vẽ ngôi nhà vừa nhanh vừa ngay ngắn?',
  choices: [
    {
      id: 'l8a-exp-a',
      label:
        'Dùng nhóm Hình mẫu cơ bản (Hình chữ nhật làm thân nhà, Hình tam giác làm mái nhà), dùng công cụ Chọn ghép khít rồi dùng Thùng tô màu.',
      isCorrect: true,
      feedback:
        'Chính xác! Kết hợp Hình mẫu cơ bản với công cụ Chọn và Thùng tô màu giúp ngôi nhà vừa vuông vắn vừa rực rỡ sắc màu.',
    },
    {
      id: 'l8a-exp-b',
      label: 'Chỉ dùng công cụ Tẩy xóa hết trang vẽ đi không vẽ nữa.',
      isCorrect: false,
      feedback: 'Tẩy chỉ dùng để xóa chi tiết thừa, không dùng để tạo hình ngôi nhà.',
    },
    {
      id: 'l8a-exp-c',
      label: 'Tô đen toàn bộ trang vẽ rồi không thêm hình nào.',
      isCorrect: false,
      feedback: 'Cách đó không tạo ra được bức tranh ngôi nhà theo yêu cầu.',
    },
  ],
};

export const LESSON_8A_REAL_PC_ACTIVITY = {
  title: 'Thực hành tương tự trên phần mềm đồ họa máy tính (Paint / Inkscape)',
  subtitle:
    'Sau khi làm quen và thực hành 3 nhiệm vụ trên xưởng vẽ mô phỏng, em có thể thực hành thêm trên máy tính phòng Tin học:',
  steps: [
    'Mở phần mềm đồ họa trên máy tính (ví dụ Paint hoặc Inkscape), quan sát vị trí Hộp công cụ, Bảng màu và Trang vẽ.',
    'Thử vẽ 1 ngôi nhà gồm hình chữ nhật, hình tam giác và ông mặt trời hình tròn; dùng công cụ Tô màu để tô màu từng phần.',
    'Thử nhấn Ctrl + Z (Hoàn tác) khi vẽ nhầm và lưu tranh vào thư mục Tin học của em.',
  ],
  note: 'Em sẽ dùng tiếp kỹ năng này ở Bài 9A để tự tay thiết kế thiệp chúc mừng và áp phích số!',
};

// ===== BƯỚC 2: LUYỆN TẬP (3 TRÒ CHƠI) =====
export const LESSON_8A_MATCH_TOOLS = [
  {
    id: 'l8a-m1',
    toolName: 'Nhóm Hình mẫu (Chữ nhật, Tròn, Tam giác)',
    targetUseId: 'u-shapes',
    explanation: 'Tạo nhanh các hình học chuẩn xác để lắp ghép thành ngôi nhà, cây cối, đồ vật.',
  },
  {
    id: 'l8a-m2',
    toolName: 'Thùng tô màu (Fill Bucket)',
    targetUseId: 'u-fill',
    explanation: 'Đổ màu nhanh vào bên trong hình vẽ hoặc đổi màu nền của trang vẽ.',
  },
  {
    id: 'l8a-m3',
    toolName: 'Công cụ Chọn (Select)',
    targetUseId: 'u-select',
    explanation: 'Chọn đối tượng đã vẽ để di chuyển vị trí, phóng to, thu nhỏ hoặc nhân bản.',
  },
  {
    id: 'l8a-m4',
    toolName: 'Bút vẽ tự do (Pencil)',
    targetUseId: 'u-pencil',
    explanation: 'Vẽ các nét uốn lượn tự do như mây, cỏ, sóng nước, chi tiết trang trí.',
  },
  {
    id: 'l8a-m5',
    toolName: 'Tẩy (Eraser) & Hoàn tác (Undo)',
    targetUseId: 'u-erase',
    explanation: 'Xóa bỏ hình/nét thừa hoặc quay lại thao tác ngay trước đó khi lỡ vẽ nhầm.',
  },
];

export const LESSON_8A_MATCH_USES = [
  { id: 'u-fill', label: 'Tô màu cho bên trong hình vẽ hoặc màu nền trang giấy' },
  { id: 'u-erase', label: 'Xóa chi tiết vẽ lỗi hoặc quay lại bước trước đó' },
  { id: 'u-shapes', label: 'Vẽ nhanh các hình cơ bản đều, thẳng và cân đối' },
  { id: 'u-pencil', label: 'Vẽ tự do theo đường di chuyển của con trỏ chuột' },
  { id: 'u-select', label: 'Chọn đối tượng để di chuyển hoặc thay đổi kích thước' },
];

export const LESSON_8A_CLASSIFY_BUCKETS: {
  id: 'create-tool' | 'edit-color-tool';
  title: string;
  hint: string;
}[] = [
  {
    id: 'create-tool',
    title: 'Công cụ Tạo hình / Vẽ mới',
    hint: 'Thêm hình mẫu, đoạn thẳng, nét vẽ tự do lên trang vẽ',
  },
  {
    id: 'edit-color-tool',
    title: 'Công cụ Chỉnh sửa & Tô màu',
    hint: 'Chọn, di chuyển, thay đổi kích thước, tô màu, tẩy xóa',
  },
];

export const LESSON_8A_CLASSIFY_CARDS: {
  id: string;
  text: string;
  correctBucket: 'create-tool' | 'edit-color-tool';
  explanation: string;
}[] = [
  {
    id: 'l8a-c1',
    text: 'Vẽ một hình tam giác làm mái nhà trên trang vẽ.',
    correctBucket: 'create-tool',
    explanation: 'Tạo hình tam giác thuộc nhóm công cụ vẽ mới.',
  },
  {
    id: 'l8a-c2',
    text: 'Dùng Thùng tô màu đổi màu mái nhà sang màu đỏ tươi.',
    correctBucket: 'edit-color-tool',
    explanation: 'Thùng tô màu thuộc nhóm tô màu và chỉnh sửa.',
  },
  {
    id: 'l8a-c3',
    text: 'Dùng công cụ Chọn kéo ông mặt trời lên góc trên bên phải.',
    correctBucket: 'edit-color-tool',
    explanation: 'Di chuyển đối tượng là thao tác chỉnh sửa hình đã có.',
  },
  {
    id: 'l8a-c4',
    text: 'Dùng Bút vẽ tự do vẽ những ngọn cỏ xanh dưới chân nhà.',
    correctBucket: 'create-tool',
    explanation: 'Bút vẽ tự do tạo ra nét vẽ mới trên trang vẽ.',
  },
  {
    id: 'l8a-c5',
    text: 'Dùng Tẩy xóa một hình khối xám bị vẽ thừa ở giữa tranh.',
    correctBucket: 'edit-color-tool',
    explanation: 'Tẩy dùng để loại bỏ chi tiết lỗi/thừa trong quá trình chỉnh sửa.',
  },
  {
    id: 'l8a-c6',
    text: 'Thêm một hình ngôi sao 5 cánh trang trí cho bức tranh.',
    correctBucket: 'create-tool',
    explanation: 'Chèn thêm hình ngôi sao là thao tác tạo hình mới.',
  },
];

export const LESSON_8A_SITUATION_QUIZ: {
  id: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}[] = [
  {
    id: 'l8a-sit-1',
    situation:
      'Tình huống 1: Em vừa vẽ xong một hình chữ nhật màu xanh nhưng muốn đặt nó dịch sang bên phải một chút. Em dùng công cụ nào?',
    options: [
      'Công cụ Chọn (Select) để nhấp vào hình và di chuyển vị trí.',
      'Xóa cả bức tranh vẽ lại từ đầu.',
      'Dùng Bút vẽ gạch chéo lên hình cũ.',
      'Đổi tên tệp tranh.',
    ],
    correctIndex: 0,
    explanation:
      'Công cụ Chọn cho phép di chuyển, phóng to, thu nhỏ đối tượng rất tiện lợi mà không phải vẽ lại.',
  },
  {
    id: 'l8a-sit-2',
    situation:
      'Tình huống 2: Em lỡ bấm tô màu đen nhầm vào thân ngôi nhà. Cách nhanh nhất để quay lại trạng thái ngay trước đó là gì?',
    options: [
      'Bấm nút Hoàn tác (Undo) hoặc đổi màu rồi tô lại bằng Thùng tô màu.',
      'Tắt máy tính khởi động lại.',
      'Vẽ thêm 10 hình tròn đè lên.',
      'Không thể sửa được nữa.',
    ],
    correctIndex: 0,
    explanation:
      'Nút Hoàn tác (Undo) giúp hủy thao tác nhầm ngay lập tức, hoặc em chọn màu đúng và tô lại.',
  },
  {
    id: 'l8a-sit-3',
    situation:
      'Tình huống 3: Để ghép thành hình một ngôi nhà đơn giản, cặp hình mẫu cơ bản nào phù hợp nhất?',
    options: [
      'Hình chữ nhật (thân nhà) và Hình tam giác (mái nhà).',
      'Chỉ dùng 1 đoạn thẳng duy nhất.',
      'Chỉ dùng công cụ Tẩy.',
      'Chỉ dùng chữ viết mà không vẽ hình.',
    ],
    correctIndex: 0,
    explanation:
      'Hình chữ nhật kết hợp hình tam giác ở phía trên tạo thành hình dáng ngôi nhà rất quen thuộc và cân đối.',
  },
  {
    id: 'l8a-sit-4',
    situation:
      'Tình huống 4: Khi chọn màu nền cho bức tranh phong cảnh ban ngày, màu nào dưới đây giúp các hình vẽ nổi bật và dễ nhìn nhất?',
    options: [
      'Màu xanh trời nhạt hoặc kem nắng dịu mắt.',
      'Màu đen đặc phủ kín cả tranh.',
      'Tô cùng một màu đỏ rực cho cả nền lẫn toàn bộ ngôi nhà.',
      'Không bao giờ được dùng màu sắc.',
    ],
    correctIndex: 0,
    explanation:
      'Màu nền dịu sáng giúp các chi tiết chính trên tranh nổi bật rõ ràng và thẩm mỹ hơn.',
  },
];

// ===== BƯỚC 3: THỰC HÀNH (3 NHIỆM VỤ TRÊN XƯỞNG VẼ MÔ PHỎNG) =====
export function createInitialLesson8ATask1Canvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#ffffff',
    shapes: [],
    strokes: [],
    usedTools: [],
    fileName: 'Hinh_co_ban_8A.png',
    saved: false,
  };
}

export function createInitialLesson8ATask2Canvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#e0f2fe',
    shapes: [],
    strokes: [],
    usedTools: [],
    fileName: 'Ngoi_nha_cua_em.png',
    saved: false,
  };
}

export function createInitialLesson8ATask3Canvas(): GraphicsCanvasState {
  return {
    backgroundColor: '#e0f2fe',
    shapes: [
      {
        id: 'preset-house-body',
        type: 'rect',
        x: 150,
        y: 195,
        w: 150,
        h: 115,
        fill: '#fef9c3',
        stroke: '#92400e',
        strokeWidth: 3,
      },
      {
        id: 'preset-house-roof',
        type: 'triangle',
        x: 135,
        y: 110,
        w: 180,
        h: 90,
        fill: '#dc2626',
        stroke: '#7f1d1d',
        strokeWidth: 3,
      },
      {
        id: 'preset-defect-box',
        type: 'rect',
        x: 345,
        y: 135,
        w: 120,
        h: 90,
        fill: '#94a3b8',
        stroke: '#334155',
        strokeWidth: 3,
        tag: 'defect',
      },
    ],
    strokes: [],
    usedTools: [],
    fileName: 'Sua_tranh_8A.png',
    saved: false,
  };
}

export function createInitialLesson8AWorkspaceState(): Lesson8AWorkspaceState {
  return {
    task1Canvas: createInitialLesson8ATask1Canvas(),
    task2Canvas: createInitialLesson8ATask2Canvas(),
    task3Canvas: createInitialLesson8ATask3Canvas(),
  };
}

export function createInitialLesson8ATaskProgressMap(): Record<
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

export interface Lesson8ATaskDefinition {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  guideText: string;
  hintLevels: HintLevelsContent;
  validate: (state: Lesson8AWorkspaceState) => ValidationResult;
}

export const LESSON_8A_TASKS: Lesson8ATaskDefinition[] = [
  {
    id: 'task-1',
    order: 1,
    title: 'Nhiệm vụ 1: Vẽ và tô màu 2 hình cơ bản trên trang vẽ',
    difficulty: 'basic',
    difficultyLabel: 'Mức 1 · Cơ bản',
    story:
      'Làm quen với Xưởng vẽ đồ họa mô phỏng! Em hãy tạo một Hình chữ nhật và một Hình tròn trên trang vẽ, tô 2 màu khác nhau thật nổi bật và đổi màu nền tranh dịu mắt.',
    objectives: [
      'Chọn công cụ Hình chữ nhật và đặt ít nhất 1 Hình chữ nhật lên trang vẽ.',
      'Chọn công cụ Hình tròn và đặt ít nhất 1 Hình tròn lên trang vẽ.',
      'Tô 2 màu khác nhau (không để trắng) cho các hình bằng Bảng màu hoặc Thùng tô màu.',
      'Đổi màu nền trang vẽ sang một màu dịu mắt (Xanh trời, Kem nắng, Xanh lá nhạt hoặc Hồng phấn).',
    ],
    guideText:
      'Trên thanh công cụ bên trên xưởng vẽ: chọn màu → bấm "Hình chữ nhật" rồi nhấp vào trang vẽ; chọn màu khác → bấm "Hình tròn" rồi nhấp vào vị trí khác; chọn một ô ở mục "Màu nền tranh" (hoặc dùng Thùng tô màu).',
    hintLevels: {
      level1:
        'Em kiểm tra đủ 4 bước: (1) Có ít nhất 1 Hình chữ nhật; (2) Có ít nhất 1 Hình tròn; (3) Các hình có ít nhất 2 màu tô khác nhau; (4) Nền tranh đã đổi khỏi màu Trắng sang màu dịu mắt.',
      level2:
        'Bấm công cụ "Hình chữ nhật" rồi bấm lên vùng giấy trắng. Sau đó đổi sang màu khác trên bảng màu, bấm "Hình tròn" rồi bấm lên vùng giấy. Cuối cùng chọn ô "Xanh trời" hoặc "Kem nắng" ở dòng Màu nền tranh!',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 1:',
    },
    validate: (state: Lesson8AWorkspaceState): ValidationResult => {
      const c = state.task1Canvas;
      const hasRect = c.shapes.some((s) => s.type === 'rect');
      const hasCircle = c.shapes.some((s) => s.type === 'circle');
      const distinctColors = new Set(
        c.shapes
          .filter((s) => s.type !== 'line' && s.fill !== '#ffffff')
          .map((s) => s.fill)
      );
      const colorOk = distinctColors.size >= 2;
      const bgOk = c.backgroundColor !== '#ffffff';

      const steps: ValidationStepResult[] = [
        {
          label: 'Vẽ ít nhất 1 Hình chữ nhật lên trang vẽ',
          done: hasRect,
          skillKey: 'l8a-draw-shapes',
          skillLabel: 'Vẽ và kết hợp các hình mẫu cơ bản',
          errorFeedback:
            'Trang vẽ chưa có Hình chữ nhật. Em bấm công cụ "Hình chữ nhật" rồi nhấp vào vùng giấy vẽ nhé.',
          hintStep:
            'Bước 1: Chọn công cụ "Hình chữ nhật" trên thanh công cụ rồi nhấp vào trang vẽ.',
        },
        {
          label: 'Vẽ ít nhất 1 Hình tròn lên trang vẽ',
          done: hasCircle,
          skillKey: 'l8a-draw-shapes',
          skillLabel: 'Vẽ và kết hợp các hình mẫu cơ bản',
          errorFeedback:
            'Trang vẽ chưa có Hình tròn. Em bấm công cụ "Hình tròn" rồi nhấp vào một khoảng trống trên giấy nhé.',
          hintStep:
            'Bước 2: Chọn công cụ "Hình tròn" rồi nhấp vào vị trí trống trên trang vẽ.',
        },
        {
          label: 'Tô ít nhất 2 màu khác nhau (khác màu trắng) cho các hình',
          done: colorOk,
          skillKey: 'l8a-fill-color',
          skillLabel: 'Chọn màu và tô màu cho hình vẽ, nền tranh',
          errorFeedback:
            'Các hình đang cùng một màu (hoặc để trắng). Em hãy chọn Thùng tô màu → chọn màu khác trên bảng màu rồi nhấp vào một hình để tô.',
          hintStep:
            'Bước 3: Chọn Thùng tô màu, chọn một màu khác trên Bảng màu rồi bấm vào hình để tô màu mới.',
        },
        {
          label: 'Đổi màu nền trang vẽ sang màu dịu mắt',
          done: bgOk,
          skillKey: 'l8a-interface-tools',
          skillLabel: 'Nhận biết các vùng và công cụ trên phần mềm đồ họa',
          errorFeedback:
            'Màu nền trang vẽ vẫn đang là Trắng. Em hãy bấm chọn 1 màu nền dịu mắt (Xanh trời, Kem nắng...) ở thanh Màu nền.',
          hintStep:
            'Bước 4: Ở mục "Màu nền tranh", bấm chọn ô "Xanh trời" hoặc "Kem nắng".',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Tuyệt vời! Em đã làm quen thành thạo cách chọn công cụ hình cơ bản, tô màu và đổi màu nền tranh.'
          : `Em đã đạt ${passedCount}/${steps.length} yêu cầu. Xem gợi ý các bước chưa xong bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-2',
    order: 2,
    title: 'Nhiệm vụ 2: Lắp ghép bức tranh "Ngôi nhà dưới ánh mặt trời"',
    difficulty: 'medium',
    difficultyLabel: 'Mức 2 · Vận dụng',
    story:
      'Hãy dùng các hình mẫu cơ bản để lắp ghép bức tranh "Ngôi nhà dưới ánh mặt trời": Hình chữ nhật làm thân nhà, Hình tam giác đặt phía trên làm mái nhà và Hình tròn màu vàng/cam làm ông mặt trời. Dùng công cụ Chọn để căn chỉnh vị trí thật cân đối!',
    objectives: [
      'Vẽ Hình chữ nhật (làm thân nhà) và Hình tam giác (làm mái nhà).',
      'Vẽ Hình tròn màu Vàng hoặc Cam làm ông mặt trời trên bầu trời.',
      'Sử dụng công cụ Chọn (Select) hoặc Thùng tô màu để chỉnh sửa/căn chỉnh các hình trên tranh.',
      'Phối ít nhất 3 màu khác nhau cho bức tranh sinh động.',
    ],
    guideText:
      'Tạo lần lượt Hình chữ nhật, Hình tam giác và Hình tròn (màu Vàng hoặc Cam). Sau đó bấm công cụ "Chọn" để kéo thả (hoặc bấm nút mũi tên/phóng to thu nhỏ) đặt mái tam giác ngay trên thân hình chữ nhật, rồi tô màu hài hòa.',
    hintLevels: {
      level1:
        'Kiểm tra đủ 4 phần: (1) Có Hình chữ nhật + Hình tam giác; (2) Có Hình tròn màu Vàng hoặc Cam; (3) Đã dùng công cụ Chọn (Select) để căn chỉnh vị trí/kích thước hoặc Thùng tô màu; (4) Toàn tranh có ít nhất 3 màu hình khác nhau.',
      level2:
        'Nếu chưa có đủ 3 hình, em chọn lần lượt Hình chữ nhật, Hình tam giác và Hình tròn (chọn màu Vàng/Cam trước khi vẽ hoặc dùng Thùng tô màu sau). Nhớ bấm công cụ "Chọn" rồi nhấp vào mái nhà để di chuyển cho khít thân nhà nhé!',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 2:',
    },
    validate: (state: Lesson8AWorkspaceState): ValidationResult => {
      const c = state.task2Canvas;
      const hasBodyAndRoof =
        c.shapes.some((s) => s.type === 'rect') &&
        c.shapes.some((s) => s.type === 'triangle');
      const hasSun = c.shapes.some(
        (s) =>
          s.type === 'circle' &&
          (s.fill === '#facc15' || s.fill === '#ea580c')
      );
      const usedEditOrFill =
        c.usedTools.includes('select') || c.usedTools.includes('fill');
      const distinctColors = new Set(
        c.shapes
          .filter((s) => s.type !== 'line' && s.fill !== '#ffffff')
          .map((s) => s.fill)
      );
      const colorVarietyOk = distinctColors.size >= 3;

      const steps: ValidationStepResult[] = [
        {
          label: 'Vẽ đủ Hình chữ nhật (thân nhà) và Hình tam giác (mái nhà)',
          done: hasBodyAndRoof,
          skillKey: 'l8a-draw-shapes',
          skillLabel: 'Vẽ và kết hợp các hình mẫu cơ bản',
          errorFeedback:
            'Bức tranh cần có cả Hình chữ nhật (thân nhà) và Hình tam giác (mái nhà).',
          hintStep:
            'Bước 1: Dùng công cụ "Hình chữ nhật" vẽ thân nhà và "Hình tam giác" vẽ mái nhà.',
        },
        {
          label: 'Vẽ Hình tròn màu Vàng hoặc Cam làm ông mặt trời',
          done: hasSun,
          skillKey: 'l8a-fill-color',
          skillLabel: 'Chọn màu và tô màu cho hình vẽ, nền tranh',
          errorFeedback:
            'Chưa có Hình tròn màu Vàng hoặc Cam làm ông mặt trời. Em hãy vẽ Hình tròn và chọn màu Vàng (hoặc Cam) tô cho hình nhé.',
          hintStep:
            'Bước 2: Chọn màu Vàng (hoặc Cam) trên bảng màu → chọn "Hình tròn" → đặt ở góc trên trang vẽ.',
        },
        {
          label: 'Dùng công cụ Chọn (chỉnh vị trí/cỡ) hoặc Thùng tô màu',
          done: usedEditOrFill,
          skillKey: 'l8a-edit-transform',
          skillLabel: 'Chọn, di chuyển và thay đổi kích thước đối tượng',
          errorFeedback:
            'Em hãy thử bấm công cụ "Chọn" để nhấp di chuyển/căn chỉnh mái nhà cho khít thân nhà (hoặc dùng Thùng tô màu để tô lại một hình).',
          hintStep:
            'Bước 3: Bấm công cụ "Chọn" rồi kéo nhẹ mái nhà đặt cân đối ngay trên thân nhà.',
        },
        {
          label: 'Phối ít nhất 3 màu khác nhau trên bức tranh',
          done: colorVarietyOk,
          skillKey: 'l8a-fill-color',
          skillLabel: 'Chọn màu và tô màu cho hình vẽ, nền tranh',
          errorFeedback:
            'Các hình trên tranh đang hơi ít màu. Em hãy tô ít nhất 3 màu khác nhau (vd: mái Đỏ, thân Xanh/Kem, mặt trời Vàng).',
          hintStep:
            'Bước 4: Dùng Thùng tô màu để tô mái nhà, thân nhà và mặt trời bằng 3 màu khác nhau.',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Xuất sắc! Ngôi nhà dưới ánh mặt trời của em rất cân đối và rực rỡ sắc màu!'
          : `Em đã hoàn thành ${passedCount}/${steps.length} yêu cầu. Hãy kiểm tra lại các bước chưa đạt bên dưới nhé!`,
      };
    },
  },
  {
    id: 'task-3',
    order: 3,
    title: 'Nhiệm vụ 3: Chỉnh sửa tranh — Xóa hình thừa, vẽ tự do và thêm ngôi sao',
    difficulty: 'advanced',
    difficultyLabel: 'Mức 3 · Nâng cao',
    story:
      'Bức tranh ngôi nhà mẫu đang bị vướng một khối hình chữ nhật màu xám vẽ thừa ở bên phải! Em hãy dùng Tẩy (hoặc Chọn → Xóa) loại bỏ khối xám bị thừa, vẽ thêm nét trang trí bằng Bút vẽ tự do (cỏ hoặc mây), thêm 1 Ngôi sao màu vàng và lưu tệp tranh.',
    objectives: [
      'Xóa bỏ khối hình chữ nhật màu xám bị vẽ thừa bên phải ngôi nhà (bằng công cụ Tẩy hoặc nút Xóa).',
      'Giữ nguyên ngôi nhà (thân nhà + mái nhà) đã vẽ sẵn.',
      'Dùng Bút vẽ tự do (Pencil) vẽ ít nhất 1 nét trang trí (cỏ xanh, mây hoặc hàng rào).',
      'Thêm ít nhất 1 Hình ngôi sao màu Vàng hoặc Cam trên bầu trời.',
      'Bấm nút Lưu tệp tranh sau khi hoàn thiện.',
    ],
    guideText:
      'Chọn công cụ "Tẩy" rồi nhấp vào khối màu xám bên phải để xóa sạch. Sau đó chọn "Bút vẽ tự do", chọn màu xanh lá/trắng và kéo chuột vẽ cỏ hoặc mây. Tiếp theo chọn màu Vàng + "Ngôi sao" nhấp lên bầu trời, rồi bấm "Lưu tệp".',
    hintLevels: {
      level1:
        'Kiểm tra đủ 5 yêu cầu: (1) Khối màu xám thừa đã bị xóa; (2) Vẫn còn thân nhà và mái nhà; (3) Đã vẽ ít nhất 1 nét bằng Bút vẽ tự do; (4) Đã thêm Hình ngôi sao màu Vàng/Cam; (5) Đã bấm nút Lưu tệp.',
      level2:
        'Nếu lỡ xóa nhầm ngôi nhà, em bấm nút "Hoàn tác (Undo)" hoặc "Làm lại nhiệm vụ" để khôi phục! Nhớ chỉ nhấp Tẩy vào đúng khối màu xám bên phải, sau đó dùng Bút vẽ, thêm Ngôi sao vàng và bấm Lưu tệp.',
      level3: 'Robot Bít Bốp hướng dẫn từng bước Nhiệm vụ 3:',
    },
    validate: (state: Lesson8AWorkspaceState): ValidationResult => {
      const c = state.task3Canvas;
      const defectRemoved = !c.shapes.some((s) => s.tag === 'defect');
      const houseIntact =
        c.shapes.some((s) => s.type === 'rect' && s.tag !== 'defect') &&
        c.shapes.some((s) => s.type === 'triangle');
      const hasFreehand = c.strokes.length >= 1;
      const hasStar = c.shapes.some(
        (s) =>
          s.type === 'star' &&
          (s.fill === '#facc15' || s.fill === '#ea580c')
      );
      const savedOk = c.saved;

      const steps: ValidationStepResult[] = [
        {
          label: 'Xóa bỏ khối hình chữ nhật màu xám bị vẽ thừa',
          done: defectRemoved,
          skillKey: 'l8a-freehand-erase',
          skillLabel: 'Vẽ nét tự do và dùng Tẩy sửa chi tiết thừa',
          errorFeedback:
            'Khối hình chữ nhật màu xám bên phải vẫn còn. Em hãy chọn công cụ "Tẩy" rồi nhấp vào khối xám đó để xóa đi nhé.',
          hintStep:
            'Bước 1: Chọn công cụ "Tẩy" (Eraser) trên thanh công cụ rồi bấm vào khối hình màu xám.',
        },
        {
          label: 'Giữ nguyên ngôi nhà (thân chữ nhật và mái tam giác)',
          done: houseIntact,
          skillKey: 'l8a-edit-transform',
          skillLabel: 'Chọn, di chuyển và thay đổi kích thước đối tượng',
          errorFeedback:
            'Ôi, ngôi nhà bị thiếu mất thân hoặc mái rồi! Em hãy bấm "Hoàn tác" hoặc vẽ bổ sung lại thân chữ nhật và mái tam giác nhé.',
          hintStep:
            'Bước 2: Kiểm tra ngôi nhà vẫn đủ Hình chữ nhật (thân) và Hình tam giác (mái).',
        },
        {
          label: 'Vẽ ít nhất 1 nét trang trí bằng Bút vẽ tự do (Pencil)',
          done: hasFreehand,
          skillKey: 'l8a-freehand-erase',
          skillLabel: 'Vẽ nét tự do và dùng Tẩy sửa chi tiết thừa',
          errorFeedback:
            'Chưa có nét vẽ tự do. Em chọn công cụ "Bút vẽ tự do", nhấn giữ chuột và kéo trên trang vẽ để vẽ ngọn cỏ hoặc đám mây.',
          hintStep:
            'Bước 3: Chọn công cụ "Bút vẽ tự do", nhấn giữ chuột và kéo vẽ 1 nét cỏ hoặc đám mây.',
        },
        {
          label: 'Thêm ít nhất 1 Hình ngôi sao màu Vàng hoặc Cam',
          done: hasStar,
          skillKey: 'l8a-draw-shapes',
          skillLabel: 'Vẽ và kết hợp các hình mẫu cơ bản',
          errorFeedback:
            'Em hãy chọn màu Vàng (hoặc Cam) → chọn công cụ "Ngôi sao" → nhấp lên khoảng trời để thêm ngôi sao nhé.',
          hintStep:
            'Bước 4: Chọn màu Vàng → chọn công cụ "Ngôi sao" → nhấp vào phần trời trên tranh.',
        },
        {
          label: 'Bấm nút Lưu tệp tranh sau khi hoàn thiện',
          done: savedOk,
          skillKey: 'l8a-interface-tools',
          skillLabel: 'Nhận biết các vùng và công cụ trên phần mềm đồ họa',
          errorFeedback:
            'Bức tranh đã đẹp lắm rồi! Em bấm nút "Lưu tệp" ở thanh trên cùng của Xưởng vẽ để hoàn tất nhé.',
          hintStep:
            'Bước 5: Bấm nút "Lưu tệp" ở góc trên bên phải thanh tiêu đề Xưởng vẽ.',
        },
      ];

      const passedCount = steps.filter((s) => s.done).length;
      const passed = passedCount === steps.length;
      return {
        passed,
        steps,
        summaryMessage: passed
          ? 'Hoàn hảo! Em đã biết dùng Tẩy loại bỏ chi tiết thừa, vẽ nét tự do, thêm hình ngôi sao và lưu sản phẩm rất chuyên nghiệp!'
          : `Em đã đạt ${passedCount}/${steps.length} bước. Hãy xem các mục chưa đạt bên dưới để sửa tiếp nhé!`,
      };
    },
  },
];

// ===== BƯỚC 4: TỰ ĐÁNH GIÁ & 5 CÂU HỎI CỦNG CỐ =====
export interface Lesson8ASelfCheckSkill {
  id: string;
  skillKey: Lesson8ASkillKey;
  statement: string;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_8A_SELF_CHECK_SKILLS: Lesson8ASelfCheckSkill[] = [
  {
    id: 'l8a-sc-1',
    skillKey: 'l8a-interface-tools',
    statement:
      'Em nhận biết được vùng vẽ, hộp công cụ vẽ hình, bảng màu và nút Lưu trên phần mềm đồ họa.',
    reviewTab: 'discover',
    reviewLabel: 'Xem lại Bước 1: Khám phá công cụ',
  },
  {
    id: 'l8a-sc-2',
    skillKey: 'l8a-draw-shapes',
    statement:
      'Em vẽ và kết hợp được các hình mẫu cơ bản (Chữ nhật, Tròn, Tam giác, Ngôi sao).',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1 & 2',
  },
  {
    id: 'l8a-sc-3',
    skillKey: 'l8a-fill-color',
    statement:
      'Em biết chọn màu hài hòa và sử dụng Thùng tô màu để tô hình và nền tranh.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 1',
  },
  {
    id: 'l8a-sc-4',
    skillKey: 'l8a-edit-transform',
    statement:
      'Em biết dùng công cụ Chọn để di chuyển vị trí và phóng to/thu nhỏ đối tượng.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 2',
  },
  {
    id: 'l8a-sc-5',
    skillKey: 'l8a-freehand-erase',
    statement:
      'Em sử dụng được Bút vẽ tự do, Tẩy và nút Hoàn tác khi cần chỉnh sửa tranh.',
    reviewTab: 'tasks',
    reviewLabel: 'Thực hành lại Nhiệm vụ 3',
  },
];

export interface Lesson8AQuizQuestion extends QuizQuestion {
  relatedSkillKey: Lesson8ASkillKey;
  reviewTab: LessonTab;
  reviewLabel: string;
}

export const LESSON_8A_FINAL_QUIZ: Lesson8AQuizQuestion[] = [
  {
    id: 'l8a-q1',
    prompt:
      'Phần mềm đồ họa trên máy tính giúp em thực hiện công việc chính nào sau đây?',
    options: [
      'Vẽ tranh, tạo hình khối, tô màu và thiết kế sản phẩm đồ họa số',
      'Chỉ dùng để tính phép chia số thập phân',
      'Chỉ dùng để mở cây thư mục ổ đĩa',
      'Chỉ dùng để nghe nhạc trực tuyến',
    ],
    correctIndex: 0,
    explanation:
      'Phần mềm đồ họa cung cấp công cụ vẽ, tạo hình, tô màu và chỉnh sửa để tạo tranh ảnh, thiệp, áp phích.',
    relatedSkillKey: 'l8a-interface-tools',
    reviewTab: 'discover',
    reviewLabel: 'Bước 1: Khám phá phần mềm đồ họa',
  },
  {
    id: 'l8a-q2',
    prompt:
      'Để vẽ nhanh một mái nhà có 3 cạnh thẳng đều nhau, em chọn công cụ nào?',
    options: [
      'Hình tam giác trong nhóm Hình mẫu cơ bản',
      'Công cụ Tẩy (Eraser)',
      'Nút Hoàn tác (Undo)',
      'Thùng tô màu (Fill Bucket)',
    ],
    correctIndex: 0,
    explanation:
      'Công cụ Hình tam giác tạo nhanh hình 3 cạnh thẳng và cân đối làm mái nhà.',
    relatedSkillKey: 'l8a-draw-shapes',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l8a-q3',
    prompt:
      'Công cụ có biểu tượng chiếc thùng đổ sơn (Fill Bucket) dùng để làm gì?',
    options: [
      'Tô màu cho bên trong hình vẽ hoặc đổi màu nền bức tranh',
      'Xóa toàn bộ tệp tin trên máy tính',
      'Đổi phông chữ sang in nghiêng',
      'Di chuyển vị trí hình sang phải',
    ],
    correctIndex: 0,
    explanation:
      'Thùng tô màu giúp đổ màu nhanh vào vùng kín của hình hoặc nền trang vẽ.',
    relatedSkillKey: 'l8a-fill-color',
    reviewTab: 'practice',
    reviewLabel: 'Bước 2: Ghép công cụ',
  },
  {
    id: 'l8a-q4',
    prompt:
      'Khi muốn dịch chuyển một hình tròn đã vẽ sang góc khác của bức tranh, em dùng công cụ nào?',
    options: [
      'Công cụ Chọn (Select)',
      'Bút vẽ tự do (Pencil)',
      'Công cụ Tẩy (Eraser)',
      'Hình chữ nhật',
    ],
    correctIndex: 0,
    explanation:
      'Công cụ Chọn cho phép chọn đối tượng đã vẽ để di chuyển hoặc điều chỉnh kích thước.',
    relatedSkillKey: 'l8a-edit-transform',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 2',
  },
  {
    id: 'l8a-q5',
    prompt:
      'Nếu lỡ vẽ nhầm một nét bút trên bức tranh, em nên xử lí thế nào cho nhanh nhất?',
    options: [
      'Bấm nút Hoàn tác (Undo) hoặc dùng công cụ Tẩy xóa riêng nét vẽ nhầm',
      'Xóa bỏ cả bức tranh vẽ lại từ đầu',
      'Tắt máy tính mà không lưu',
      'Tô màu trắng che kín hết các hình đẹp khác',
    ],
    correctIndex: 0,
    explanation:
      'Hoàn tác (Undo) hoặc Tẩy giúp sửa đúng chi tiết nhầm mà vẫn giữ nguyên phần tranh đẹp đã vẽ.',
    relatedSkillKey: 'l8a-freehand-erase',
    reviewTab: 'tasks',
    reviewLabel: 'Bước 3: Nhiệm vụ 3',
  },
];
