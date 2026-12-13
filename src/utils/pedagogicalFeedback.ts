import {
  PracticeAttemptRecord,
  ValidationResult,
} from '../types/curriculum';
import { StudentProgressProfile } from './progressTracking';

export interface CheckPedagogicalFeedback {
  headline: string;
  mainMessage: string;
  progressMessage: string | null;
  skillSuggestion: string | null;
  tone: 'success' | 'improved' | 'encourage';
}

const SKILL_SUGGESTIONS: Record<string, string> = {
  // Bài 4 – Cây thư mục
  'create-folder':
    'Gợi ý kỹ năng Tạo thư mục: Trước khi bấm "+ Tạo thư mục", em hãy nhấp chọn đúng thư mục mẹ (hoặc Ổ đĩa D:) ở cây bên trái nhé.',
  'create-file':
    'Gợi ý kỹ năng Tạo tệp giả lập: Em mở đúng thư mục cần lưu, bấm "+ Tạo tệp giả lập" rồi chọn đúng loại tệp (.docx hoặc .pptx).',
  'move-file':
    'Gợi ý kỹ năng Di chuyển tệp: Em có thể kéo thả tệp trực tiếp sang thư mục đích ở cây bên trái hoặc dùng nút "Di chuyển tới...".',
  'rename-node':
    'Gợi ý kỹ năng Đổi tên: Em nhấp chọn tệp/thư mục cần sửa, bấm nút "Đổi tên" và gõ đúng tên mới (phần đuôi tệp được giữ tự động).',
  'search-file':
    'Gợi ý kỹ năng Tìm kiếm tệp: Em gõ tên tệp hoặc phần mở rộng (.png, .pptx) vào ô "Tìm tệp hoặc thư mục..." để mở nhanh vị trí tệp.',
  // Bài 1 – Em có thể làm gì với máy tính?
  'l1-choose-tool':
    'Gợi ý kỹ năng Chọn công cụ phù hợp: Em đọc kĩ công việc cần gõ chữ (Soạn thảo), vẽ tranh (Đồ họa), thuyết trình (Trình chiếu) hay tìm tin trên web (Trình duyệt).',
  'l1-classify-use':
    'Gợi ý kỹ năng Phân loại hoạt động: Em xem hoạt động đó phục vụ Học tập, Sáng tạo, Giao tiếp/Giải trí lành mạnh hay là việc cần kiểm chứng/tránh làm nhé.',
  'l1-plan-steps':
    'Gợi ý kỹ năng Sắp xếp các bước: Em nhớ trình tự tự nhiên: Đọc yêu cầu → Chuẩn bị tư liệu → Làm trên phần mềm → Kiểm tra lỗi → Đặt tên & lưu tệp.',
  'l1-verify-ai':
    'Gợi ý kỹ năng Kiểm chứng AI: Không chép nguyên văn câu trả lời của AI; hãy đối chiếu sách giáo khoa Tin học 5 và hỏi cô giáo hoặc cha mẹ.',
  'l1-human-responsibility':
    'Gợi ý kỹ năng Chịu trách nhiệm cuối cùng (5.A1.MR1): Chính em là người quyết định sử dụng sản phẩm và chịu trách nhiệm cuối cùng về bài nộp.',
  // Bài 2 – Tìm kiếm thông tin trên website
  'l2-website-parts':
    'Gợi ý kỹ năng Nhận biết thành phần website: Em nhìn thanh địa chỉ ở trên cùng, thanh bảng chọn danh mục (Khoa học, Lịch sử – Địa lí...) và ô tìm kiếm có hình kính lúp nhé.',
  'l2-choose-keyword':
    'Gợi ý kỹ năng Chọn từ khóa: Thay vì gõ cả câu hỏi dài, em hãy nhập 2–4 từ khóa chính (ví dụ "Hệ Mặt Trời" hoặc "báo tường") rồi nhấn Tìm kiếm.',
  'l2-search-navigate':
    'Gợi ý kỹ năng Tìm kiếm & duyệt danh mục: Em có thể dùng ô tìm kiếm hoặc bấm bảng chọn danh mục để lọc đúng bài viết, sau đó bấm "Đọc bài viết" để xem chi tiết.',
  'l2-extract-info':
    'Gợi ý kỹ năng Trích xuất thông tin: Khi mở bài viết, em đọc kĩ đoạn văn và hộp "Thông tin nổi bật" để chọn chính xác số liệu, mốc thời gian và địa danh.',
  'l2-verify-safe':
    'Gợi ý kỹ năng Duyệt web an toàn: Hãy kiểm tra dòng "Nguồn" của bài viết; tránh lưu hoặc nhấp vào các khung có nhãn "Quảng cáo" hay "Tin chưa kiểm chứng".',
  // Bài 3 – Tìm kiếm thông tin trong giải quyết vấn đề
  'l3-identify-need':
    'Gợi ý kỹ năng Xác định thông tin cần tìm: Trước khi lập kế hoạch, em hãy mở đọc đầy đủ các thẻ nguồn thông tin (giờ mở cửa, thời tiết, nội quy, bảng giá) để không bỏ sót dữ kiện nhé.',
  'l3-select-source':
    'Gợi ý kỹ năng Chọn nguồn tin cậy: Em ưu tiên nguồn chính thống (nhà trường, Đài Khí tượng, Bảo tàng, bảng giá rõ ràng) và tránh tin đồn ẩn danh.',
  'l3-compare-filter':
    'Gợi ý kỹ năng Đối chiếu & lọc tin: Hãy loại bỏ tin đồn, quảng cáo lạ hoặc món đồ không phục vụ đúng mục tiêu ban đầu của nhiệm vụ.',
  'l3-apply-solution':
    'Gợi ý kỹ năng Vận dụng giải quyết vấn đề: Em đối chiếu số liệu vừa tra cứu (giờ mở cửa, thời tiết, ngân sách ≤ 300.000đ) để chọn phương án hợp lí và an toàn nhất.',
  'l3-order-plan':
    'Gợi ý kỹ năng Sắp xếp kế hoạch: Nhớ trình tự hợp lí: Kiểm tra nguồn chính thức → Loại bỏ tin đồn → Chuẩn bị phương án an toàn → Thông báo cho mọi người.',
  // Bài 5 – Bản quyền nội dung thông tin
  'l5-understand-copyright':
    'Gợi ý kỹ năng Hiểu bản quyền: Mọi văn bản, tranh ảnh, âm nhạc, phần mềm đều có tác giả sáng tạo và cần được tôn trọng.',
  'l5-identify-protected':
    'Gợi ý kỹ năng Nhận biết tài liệu bảo hộ: Hãy đọc kĩ dòng giấy phép — ảnh tự chụp hoặc chia sẻ miễn phí có ghi nguồn được dùng, còn tài liệu ghi "© Cấm sao chép" phải loại bỏ.',
  'l5-cite-source':
    'Gợi ý kỹ năng Ghi nguồn trích dẫn: Một dòng trích dẫn chuẩn cần nêu đủ Tên tác phẩm, Tên tác giả/đơn vị và Nguồn sách hoặc địa chỉ website cụ thể (không ghi chung chung "Google").',
  'l5-legal-use':
    'Gợi ý kỹ năng Dùng tài nguyên hợp pháp: Không tải phần mềm bẻ khóa (crack) và không sao chép bài của người khác rồi xóa tên tác giả.',
  'l5-fix-violation':
    'Gợi ý kỹ năng Sửa lỗi bản quyền: Hãy xin phép tác giả, giữ nguyên chữ kí trên tranh vẽ và tự viết bằng lời văn của mình (trích dẫn trong ngoặc kép nếu dùng câu của tác giả khác).',
  // Bài 6 – Định dạng kí tự và bố trí hình ảnh trong văn bản
  'l6-font-size':
    'Gợi ý kỹ năng Phông & Cỡ chữ: Nhấp chọn đúng vùng (Tiêu đề / Đoạn nội dung / Chú thích) trước khi đổi phông chữ (Times New Roman / Arial) và cỡ chữ phù hợp.',
  'l6-style-color':
    'Gợi ý kỹ năng Kiểu & Màu chữ: Dùng B (In đậm), I (In nghiêng), U (Gạch chân) và màu chữ hài hòa; đoạn nội dung dài nên để màu đen và tắt In đậm cho dễ đọc.',
  'l6-alignment':
    'Gợi ý kỹ năng Căn lề: Nhớ nguyên tắc trình bày cân đối — Tiêu đề căn giữa, Đoạn nội dung căn trái, Tên tác giả / Chú thích căn phải.',
  'l6-insert-image':
    'Gợi ý kỹ năng Chèn hình ảnh: Em bấm nút "Chèn ảnh minh họa" màu xanh lá ở thanh công cụ hình ảnh để đưa tranh vào bài viết.',
  'l6-wrap-layout':
    'Gợi ý kỹ năng Bố trí hình ảnh (Wrap Text): Sau khi chèn ảnh, em chọn đúng kiểu Wrap Text ("Bao quanh chữ – Bên trái/phải") và chỉnh cỡ ảnh về mức "Vừa".',
  // Bài 7 – Thực hành soạn thảo văn bản
  'l7-type-edit':
    'Gợi ý kỹ năng Gõ & chỉnh sửa chữ: Em chọn đúng vùng Tiêu đề / Đoạn nội dung / Chú thích rồi nhập hoặc sửa đầy đủ thông tin, tránh bỏ sót chữ hoặc viết sai chính tả.',
  'l7-format-hierarchy':
    'Gợi ý kỹ năng Định dạng phân cấp: Tiêu đề nên to (cỡ 20–24), in đậm, căn giữa; đoạn nội dung cỡ 14, màu đen, tắt in đậm; chú thích cuối trang nhỏ gọn (cỡ 12), in nghiêng, căn phải.',
  'l7-copy-paste':
    'Gợi ý kỹ năng Sao chép – Dán & Danh sách: Em bấm Sao chép rồi Dán đúng câu khẩu hiệu/quy tắc từ Bảng tư liệu, và bật nút "Gạch đầu dòng" khi trình bày bảng nội quy.',
  'l7-insert-layout-img':
    'Gợi ý kỹ năng Chọn & bố trí ảnh theo chủ đề: Em mở mục "Kho ảnh" chọn đúng hình phù hợp chủ đề bài viết (Thiệp mời / Giao thông / Phòng Tin học), chỉnh cỡ Vừa và Wrap Text hợp lí.',
  'l7-save-review':
    'Gợi ý kỹ năng Đặt tên & Lưu tệp: Em gõ tên tệp ngắn gọn, rõ chủ đề (vd: Thiep_moi_lop_5.docx, Ban_tin_ATGT.docx, Noi_quy_Tin_hoc_5.docx) rồi bấm nút "Lưu tệp (Ctrl+S)".',
  // Bài 8A – Làm quen với phần mềm đồ họa
  'l8a-interface-tools':
    'Gợi ý kỹ năng Làm quen công cụ đồ họa: Em quan sát thanh Công cụ phía trên để chọn đúng công cụ tạo hình, tô màu, di chuyển hay tẩy xóa nhé.',
  'l8a-draw-shapes':
    'Gợi ý kỹ năng Vẽ hình mẫu cơ bản: Em bấm chọn công cụ Chữ nhật, Hình tròn, Tam giác hoặc Ngôi sao rồi nhấp/kéo chuột trên trang vẽ để tạo hình ngay ngắn.',
  'l8a-fill-color':
    'Gợi ý kỹ năng Chọn & Tô màu: Em chọn màu mong muốn trên Bảng màu, sau đó chọn Thùng tô màu (hoặc chọn hình rồi bấm "Tô màu") và chọn màu nền dịu sáng cho bức tranh.',
  'l8a-edit-transform':
    'Gợi ý kỹ năng Chọn & Chỉnh sửa hình: Em bật công cụ "Chọn / Di chuyển", nhấp vào hình cần chỉnh để kéo vị trí, phóng to/thu nhỏ hoặc đưa lớp lên trên/xuống dưới.',
  'l8a-freehand-erase':
    'Gợi ý kỹ năng Bút vẽ & Tẩy: Dùng công cụ "Bút vẽ" nhấn giữ chuột để vẽ nét tự do; dùng công cụ "Tẩy xóa" nhấp trực tiếp vào hình thừa hoặc nét vẽ nhầm để xóa gọn.',
  // Bài 9A – Sử dụng phần mềm đồ họa tạo sản phẩm số
  'l9a-plan-product':
    'Gợi ý kỹ năng Chọn ý tưởng & Màu nền sản phẩm số: Em chọn màu nền dịu sáng (Hồng phấn, Kem nắng, Xanh lá nhạt, Xanh trời) phù hợp chủ đề thiệp, biển báo hoặc áp phích.',
  'l9a-combine-shapes':
    'Gợi ý kỹ năng Kết hợp hình khối & nét vẽ: Em phối hợp nhiều hình mẫu (Chữ nhật, Tròn, Tam giác, Ngôi sao) cùng Bút vẽ tự do để tạo bố cục sinh động cho sản phẩm.',
  'l9a-add-text-message':
    'Gợi ý kỹ năng Chèn chữ thông điệp: Em bấm công cụ "Chèn chữ", gõ lời chúc/tiêu đề ngắn gọn, chọn cỡ chữ đủ lớn (20–28) và màu đậm nổi bật rồi đặt lên tranh.',
  'l9a-refine-layout':
    'Gợi ý kỹ năng Tinh chỉnh & Nhân bản bố cục: Dùng nút "Nhân bản" để tạo nhiều chi tiết đều nhau, phối ít nhất 3 màu hài hòa và tránh để hình che khuất dòng chữ.',
  'l9a-export-save-product':
    'Gợi ý kỹ năng Lưu sản phẩm đồ họa: Em đặt tên tệp rõ chủ đề (vd: Thiep_20_11.png, Lop_hoc_xanh.png, Ap_phich_CN5.png) rồi bấm nút "Lưu sản phẩm" nhé!',
  // Bài 10 – Cấu trúc tuần tự
  'l10-understand-sequence':
    'Gợi ý kỹ năng Hiểu cấu trúc tuần tự: Trong Scratch, các khối lệnh chạy nối tiếp từ trên xuống dưới, lệnh xếp trước sẽ thực hiện trước.',
  'l10-order-steps':
    'Gợi ý kỹ năng Sắp xếp thứ tự lệnh: Em dùng nút mũi tên Lên/Xuống (hoặc kéo thả khối) để đặt các lệnh theo đúng thứ tự công việc cần làm.',
  'l10-move-control':
    'Gợi ý kỹ năng Điều khiển di chuyển & hướng xoay: Hãy kiểm tra số bước đi và hướng xoay phải/trái để nhân vật đi tới đúng vị trí cột mốc trên sân khấu.',
  'l10-say-sound-action':
    'Gợi ý kỹ năng Hiển thị lời nói & âm thanh: Em thêm khối "Nói [...]" và khối "Phát âm thanh" (hoặc "Đổi trang phục") ở đúng vị trí để nhân vật giao tiếp sinh động.',
  'l10-debug-sequence':
    'Gợi ý kỹ năng Chạy từng bước & sửa lỗi tuần tự: Em bấm nút "Từng bước" để quan sát nhân vật chạy từng khối một, phát hiện khối nào đang nằm sai chỗ để đảo lại nhé!',
  // Bài 11 – Cấu trúc lặp
  'l11-recognize-repetition':
    'Gợi ý kỹ năng Nhận biết hành động lặp: Hãy tìm nhóm lệnh giống hệt nhau xuất hiện liên tiếp để gom gọn vào bên trong khối "Lặp lại [n] lần".',
  'l11-use-repeat-block':
    'Gợi ý kỹ năng Dùng khối Lặp lại (n) lần: Em thêm khối "Lặp lại" màu cam, bấm nút "+ Thêm vào lặp" trên khối đó rồi chọn các lệnh con bên trái để đưa vào trong vòng lặp.',
  'l11-set-repeat-count':
    'Gợi ý kỹ năng Đặt đúng số lần lặp: Em đếm chính xác số nhịp nhảy hoặc số bông hoa cần thực hiện rồi sửa ô số lần lặp ngay trên khối "Lặp lại [n] lần".',
  'l11-optimize-program':
    'Gợi ý kỹ năng Rút gọn chương trình bằng vòng lặp: Thay vì ghép nhiều cặp lệnh lặp đi lặp lại, em hãy xóa bớt các khối thừa bên ngoài và đặt 1 mẫu lệnh gọn vào trong khối Lặp lại.',
  'l11-combine-seq-repeat':
    'Gợi ý kỹ năng Kết hợp tuần tự & lặp: Để thêm lệnh chạy sau vòng lặp (ví dụ "Nói"), em bấm nút "Ra ngoài" trên khối Lặp lại rồi mới thêm khối lệnh mới.',
  // Bài 12 – Thực hành sử dụng lệnh lặp
  'l12-pen-setup':
    'Gợi ý kỹ năng Thiết lập bút vẽ: Nhớ đặt khối "Đặt bút vẽ" (và "Chọn màu bút" nếu cần) ở TRƯỚC vòng lặp thì nhân vật mới vẽ ra nét hình trên sân khấu.',
  'l12-draw-square':
    'Gợi ý kỹ năng Vẽ hình vuông bằng lệnh lặp: Hình vuông có 4 cạnh bằng nhau và góc xoay 90° (360 ÷ 4 = 90). Dùng: Lặp lại 4 lần [Di chuyển 90 bước, Xoay phải 90 độ].',
  'l12-draw-polygon':
    'Gợi ý kỹ năng Áp dụng công thức góc quay đa giác đều: Góc xoay = 360° ÷ số cạnh (Tam giác đều: lặp 3 lần, xoay 120°; Lục giác đều: lặp 6 lần, xoay 60°).',
  'l12-debug-loop':
    'Gợi ý kỹ năng Phát hiện & sửa lỗi trong vòng lặp: Nếu hình vẽ bị dư cạnh hoặc chưa khép kín, em kiểm tra lại hai con số quan trọng nhất: số lần lặp và góc xoay (số lần × góc = 360°).',
  'l12-complete-product':
    'Gợi ý kỹ năng Hoàn thiện chương trình vẽ: Sau vòng lặp vẽ hình, em bấm "Ra ngoài" để thêm khối "Nhấc bút" và khối "Nói [...]" giới thiệu tác phẩm của mình nhé!',
  // Bài 13 – Cấu trúc rẽ nhánh
  'l13-understand-branch':
    'Gợi ý kỹ năng Nhận biết điều kiện Đúng/Sai: Hãy xác định rõ câu điều kiện kiểm tra (ví dụ: Đang có mưa?, Đèn đang xanh?) trước khi chọn hành động bên trong nhánh.',
  'l13-use-if-then':
    'Gợi ý kỹ năng Dùng khối Nếu... thì (dạng thiếu): Em thêm khối "Nếu [...] thì", bấm "+ Thêm vào Thì" rồi chọn lệnh thực hiện khi điều kiện ĐÚNG. Khi điều kiện Sai, khối này sẽ bỏ qua.',
  'l13-use-if-else':
    'Gợi ý kỹ năng Dùng khối Nếu... thì... nếu không (dạng đủ): Đặt lệnh cho trường hợp ĐÚNG vào nhánh "Thì" và lệnh cho trường hợp SAI vào nhánh "Nếu không" để máy tính luôn có cách xử lý phù hợp.',
  'l13-test-true-false':
    'Gợi ý kỹ năng Kiểm chứng hai trường hợp Đúng & Sai: Em hãy gạt công tắc cảm biến ở thanh phía trên sân khấu sang ĐÚNG rồi bấm Chạy, sau đó gạt sang SAI và bấm Chạy lại để kiểm tra đủ cả hai nhánh nhé!',
  'l13-combine-branch-flow':
    'Gợi ý kỹ năng Kết hợp rẽ nhánh với tuần tự & lặp: Hãy kiểm tra lại xem các khối mở đầu (như Nói/Di chuyển) nằm ngoài nhánh hay bên trong nhánh Thì / Nếu không cho đúng yêu cầu đề bài.',
  // Bài 14 – Sử dụng biến trong chương trình
  'l14-understand-var':
    'Gợi ý kỹ năng Hiểu vai trò của biến: Biến giống như chiếc hộp có tên (như Diem, SoBuoc) dùng để ghi nhớ một con số và có thể thay đổi mỗi khi chương trình chạy.',
  'l14-create-init-var':
    'Gợi ý kỹ năng Tạo biến & đặt giá trị ban đầu: Em bấm "+ Tạo biến" (nếu chưa có), rồi đặt khối "Đặt [biến] thành [...]" ngay đầu chương trình để khởi tạo giá trị chuẩn.',
  'l14-change-var':
    'Gợi ý kỹ năng Thay đổi giá trị biến: Dùng khối "Thay đổi [biến] một lượng [+...]" để tăng (hoặc số âm để giảm) giá trị trong chiếc hộp biến, sau đó dùng "Nói giá trị biến" để công bố kết quả.',
  'l14-count-with-loop':
    'Gợi ý kỹ năng Đếm bước với vòng lặp & biến: Đặt khối "Thay đổi [SoBuoc] một lượng [1]" bên TRONG vòng lặp Lặp lại (n) lần, còn khối khởi tạo "Đặt [SoBuoc] thành 0" đặt ở TRƯỚC vòng lặp.',
  'l14-score-game':
    'Gợi ý kỹ năng Tính điểm trong trò chơi với biến & rẽ nhánh: Kết hợp khối "Nếu [Chạm sao?] thì" cùng khối "Thay đổi [Diem] một lượng [10]" để cộng điểm khi đúng và giữ hoặc báo kết quả khi sai.',
  // Bài 15 – Sử dụng biểu thức trong chương trình
  'l15-arithmetic-expr':
    'Gợi ý kỹ năng Lập biểu thức số học (+, -, ×, ÷): Em dùng khối "Đặt [biến] = [a] [+ / - / × / ÷] [b]" hoặc khối "Nói kết quả [a] [phép tính] [b]" rồi nhập đúng hai toán hạng và phép tính cần dùng.',
  'l15-compare-expr':
    'Gợi ý kỹ năng Lập biểu thức so sánh (>, <, =): Trên khối "Nếu [...] thì", em chuyển điều kiện sang chế độ "So sánh biểu thức", chọn tên biến cần kiểm tra, chọn dấu (>, <, >=, <=, =) và nhập giá trị so sánh.',
  'l15-eval-predict':
    'Gợi ý kỹ năng Tính & kiểm tra kết quả biểu thức: Em hãy bấm "Chạy" và xem giá trị hiện trên hộp biến màu cam cùng bong bóng lời nói của nhân vật để đối chiếu với phép tính tay của mình.',
  'l15-expr-in-branch':
    'Gợi ý kỹ năng Dùng biểu thức so sánh trong rẽ nhánh: Đặt nhánh "Thì" xử lý khi điều kiện so sánh ĐÚNG (ví dụ Diem >= 8 → Đạt điểm giỏi) và nhánh "Nếu không" khi điều kiện SAI.',
  'l15-combine-var-expr':
    'Gợi ý kỹ năng Kết hợp biến, biểu thức & rẽ nhánh: Trước tiên tính biến tổng/kết quả bằng biểu thức số học, sau đó dùng chính biến đó trong biểu thức so sánh của khối rẽ nhánh.',
  // Bài 16 – Từ kịch bản đến chương trình
  'l16-analyze-scenario':
    'Gợi ý kỹ năng Phân tích kịch bản thành nhân vật & hành động: Đọc kỹ kịch bản để liệt kê nhân vật cần có, lời thoại, đường đi và điều kiện xử lý trước khi lắp ghép khối lệnh.',
  'l16-order-workflow':
    'Gợi ý kỹ năng Sắp xếp đúng quy trình 5 bước: Nhớ thứ tự chuẩn: 1. Tìm hiểu kịch bản → 2. Chọn nhân vật & phông nền → 3. Lắp ghép chương trình → 4. Chạy thử & sửa lỗi → 5. Lưu sản phẩm.',
  'l16-complete-program':
    'Gợi ý kỹ năng Hoàn thiện chương trình còn thiếu lệnh: Chạy thử chương trình hiện có để thấy thiếu bước nào (lặp, rẽ nhánh hay cập nhật biến) rồi chèn đúng khối lệnh còn thiếu vào đúng vị trí.',
  'l16-design-product':
    'Gợi ý kỹ năng Xây dựng sản phẩm "Em yêu trường em": Kết hợp lời giới thiệu trường học, vòng lặp bước đi, biến đếm/điểm hoặc biểu thức cùng cấu trúc rẽ nhánh để chương trình sinh động và trọn vẹn.',
  'l16-save-evidence':
    'Gợi ý kỹ năng Lưu minh chứng sản phẩm số: Sau khi chạy thử thành công, em bấm nút "Tải mã chương trình (.json)" hoặc "Lưu ảnh sân khấu (.svg)" để lưu sản phẩm gửi cô giáo nhé!',
  // Ôn tập học kỳ I (Bài 1 – Bài 9A)
  'hk1-computer-ai-resp':
    'Gợi ý kỹ năng Sử dụng máy tính & AI có trách nhiệm (Bài 1): Luôn tự suy nghĩ, kiểm chứng thông tin từ sách giáo khoa và dùng máy tính đúng mục đích học tập.',
  'hk1-search-reliable':
    'Gợi ý kỹ năng Tìm kiếm & chọn lọc nguồn tin (Bài 2–3): Đặt từ khóa ngắn gọn, đúng trọng tâm và ưu tiên nguồn chính thống (.gov.vn, nhà trường, cơ quan giáo dục).',
  'hk1-copyright-ethics':
    'Gợi ý kỹ năng Tôn trọng bản quyền & ghi nguồn (Bài 5): Không xóa tên tác giả và luôn ghi rõ nguồn trang web, tên tác giả dưới ảnh hoặc đoạn trích dẫn.',
  'hk1-folder-organize':
    'Gợi ý kỹ năng Tổ chức cây thư mục (Bài 4): Mở đúng thư mục cha trước khi tạo thư mục con, di chuyển tệp đúng nhóm và xóa thư mục thừa gọn gàng.',
  'hk1-word-format':
    'Gợi ý kỹ năng Soạn thảo & trình bày văn bản (Bài 6–7): Định dạng nổi bật tiêu đề, dùng danh sách gạch đầu dòng, bố trí hình ảnh hợp lý và nhớ bấm Lưu tệp (.docx).',
  'hk1-graphics-design':
    'Gợi ý kỹ năng Thiết kế sản phẩm đồ họa (Bài 8A–9A): Kết hợp ít nhất 2 loại hình khối, phối màu nền/hình hài hòa, chèn chữ thông điệp tương phản dễ đọc và lưu tệp.',
  // Ôn tập học kỳ II (Bài 10 – Bài 16)
  'hk2-sequence-loop':
    'Gợi ý kỹ năng Tuần tự & Vòng lặp (Bài 10–12): Đặt lệnh khởi tạo (Nói, Đặt bút) trước vòng lặp; với hình vuông dùng Lặp 4 lần [Di chuyển, Xoay 90°].',
  'hk2-branching':
    'Gợi ý kỹ năng Cấu trúc rẽ nhánh (Bài 13): Dùng "Nếu... thì... Nếu không" khi cần xử lý riêng cả hai trường hợp Đúng và Sai, và kiểm thử đủ cả hai tình huống.',
  'hk2-variables':
    'Gợi ý kỹ năng Biến trong chương trình (Bài 14): Luôn khởi tạo giá trị biến ở đầu chương trình, cập nhật đúng lượng thay đổi và dùng "Nói giá trị biến" để hiển thị.',
  'hk2-expressions':
    'Gợi ý kỹ năng Biểu thức số học & so sánh (Bài 15): Dùng biểu thức cộng/trừ/nhân/chia để máy tính tự tính và kiểm tra kỹ dấu so sánh (>= khác với >).',
  'hk2-debug-trace':
    'Gợi ý kỹ năng Đọc hiểu & Sửa lỗi chương trình (Bài 10–16): Chạy thử từng bước, quan sát biến và sân khấu để phát hiện lệnh sai vị trí, thiếu lặp hoặc sai điều kiện.',
  'hk2-scenario-product':
    'Gợi ý kỹ năng Tạo & Lưu sản phẩm lập trình (Bài 16): Kết hợp tuần tự, lặp/rẽ nhánh và biến theo kịch bản, chạy thử không chạm biên rồi bấm Lưu (.json hoặc .svg).',
};

export function buildCheckPedagogicalFeedback(params: {
  validation: ValidationResult;
  previousTaskRecords: PracticeAttemptRecord[];
  currentTurnErrors: number;
}): CheckPedagogicalFeedback {
  const { validation, previousTaskRecords, currentTurnErrors } = params;
  const passedSteps = validation.steps.filter((s) => s.done).length;
  const totalSteps = validation.steps.length;
  const currentPercent =
    totalSteps > 0 ? Math.round((passedSteps / totalSteps) * 100) : 0;

  const prevLatest =
    previousTaskRecords.length > 0
      ? previousTaskRecords[previousTaskRecords.length - 1]
      : null;
  const prevPercent =
    prevLatest && prevLatest.totalSteps > 0
      ? Math.round((prevLatest.passedSteps / prevLatest.totalSteps) * 100)
      : null;

  const prevErrors = prevLatest
    ? prevLatest.turnErrors ?? prevLatest.wrongActions ?? 0
    : null;

  const hasImproved =
    prevLatest !== null &&
    prevPercent !== null &&
    (currentPercent > prevPercent ||
      (prevLatest.completionStatus === 'Chưa hoàn thành' &&
        validation.passed) ||
      (validation.passed &&
        prevErrors !== null &&
        currentTurnErrors < prevErrors));

  const failedSteps = validation.steps.filter((s) => !s.done);
  const firstFailedSkill = failedSteps.find((s) => s.skillKey)?.skillKey;
  const recentUnfinishedCount =
    previousTaskRecords.filter((r) => r.completionStatus === 'Chưa hoàn thành')
      .length + (validation.passed ? 0 : 1);

  if (validation.passed) {
    return {
      headline: 'Hoàn thành nhiệm vụ!',
      mainMessage:
        'Em đã thực hiện đúng nhiệm vụ. Hãy thử sức với nhiệm vụ tiếp theo nhé!',
      progressMessage: hasImproved
        ? 'Em đã tiến bộ so với lần thực hành trước!'
        : null,
      skillSuggestion: null,
      tone: 'success',
    };
  }

  const suggestion = firstFailedSkill
    ? SKILL_SUGGESTIONS[firstFailedSkill] || null
    : null;

  return {
    headline: 'Tiếp tục hoàn thiện từng bước',
    mainMessage:
      'Em đã làm được một số bước. Hãy xem lại những bước chưa đúng nhé!',
    progressMessage: hasImproved
      ? 'Em đã tiến bộ so với lần thực hành trước!'
      : null,
    skillSuggestion:
      suggestion && recentUnfinishedCount >= 2
        ? `Luyện thêm kỹ năng: ${suggestion}`
        : suggestion,
    tone: hasImproved ? 'improved' : 'encourage',
  };
}

export interface StudentPedagogicalSummary {
  mood: 'celebrate' | 'happy' | 'guide';
  headline: string;
  messages: string[];
  focusedSkillTip: string | null;
}

export function buildStudentPedagogicalSummary(
  profile: StudentProgressProfile,
  lessonLabel: string = 'bài học này'
): StudentPedagogicalSummary {
  if (profile.totalRuns === 0) {
    return {
      mood: 'guide',
      headline: 'Bít Bốp sẵn sàng đồng hành cùng em!',
      messages: [
        `Em hãy mở ${lessonLabel}, thử từng bước thực hành và bấm "Kiểm tra kết quả" để Bít Bốp xem bài và đồng hành cùng em nhé.`,
      ],
      focusedSkillTip: null,
    };
  }

  const messages: string[] = [];

  if (profile.completedTasksCount === profile.totalTasksCount) {
    messages.push(
      `Em đã thực hiện đúng tất cả ${profile.totalTasksCount} nhiệm vụ của ${lessonLabel}. Tuyệt vời lắm!`
    );
  } else if (profile.latestRecord?.completionStatus === 'Hoàn thành') {
    messages.push(
      'Em đã thực hiện đúng nhiệm vụ. Hãy thử sức với nhiệm vụ tiếp theo nhé!'
    );
  } else {
    messages.push(
      'Em đã làm được một số bước. Hãy xem lại những bước chưa đúng nhé!'
    );
  }

  const hasImprovedAnyTask = profile.perTask.some(
    (t) =>
      t.runCount >= 2 &&
      ((t.deltaPercentagePoints !== null && t.deltaPercentagePoints > 0) ||
        (t.firstRun?.completionStatus === 'Chưa hoàn thành' &&
          t.latestRun?.completionStatus === 'Hoàn thành'))
  );

  if (hasImprovedAnyTask) {
    messages.push('Em đã tiến bộ so với lần thực hành trước!');
  }

  // Kiểm tra nếu học sinh gặp khó khăn nhiều lần ở một nhiệm vụ / kỹ năng cụ thể
  const repeatedDifficultyTask = profile.perTask.find((t) => {
    const failedRuns = t.runs.filter(
      (r) => r.completionStatus === 'Chưa hoàn thành'
    ).length;
    return failedRuns >= 2 && !t.completedEver;
  });

  const skillToReinforce = profile.skillsToPractice.find(
    (sk) => sk.status === 'needs-improvement'
  );

  let focusedSkillTip: string | null = null;
  if (skillToReinforce) {
    const tipText = SKILL_SUGGESTIONS[skillToReinforce.key];
    focusedSkillTip = tipText
      ? `${skillToReinforce.label}: ${tipText}`
      : `${skillToReinforce.label}: ${skillToReinforce.description}`;
  } else if (repeatedDifficultyTask) {
    focusedSkillTip = `Ở ${repeatedDifficultyTask.taskTitle}, em hãy mở Gợi ý 3 mức của Robot Bít Bốp để kiểm tra từng bước nhỏ nhé.`;
  }

  return {
    mood:
      profile.completedTasksCount === profile.totalTasksCount
        ? 'celebrate'
        : hasImprovedAnyTask ||
          profile.latestRecord?.completionStatus === 'Hoàn thành'
        ? 'happy'
        : 'guide',
    headline: hasImprovedAnyTask
      ? 'Nhận xét của Robot Bít Bốp: Em có tiến bộ rõ rệt!'
      : profile.latestRecord?.completionStatus === 'Hoàn thành'
      ? 'Nhận xét của Robot Bít Bốp: Làm rất tốt!'
      : 'Nhận xét của Robot Bít Bốp: Cố gắng từng bước nhé!',
    messages,
    focusedSkillTip,
  };
}
