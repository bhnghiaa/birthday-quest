// =========================================================================
// CẤU HÌNH THIỆP MỜI SINH NHẬT — CHỈNH SỬA THÔNG TIN CỦA BẠN TẠI ĐÂY
// =========================================================================
window.PARTY_CONFIG = {
  // Tên chủ tiệc (hiển thị trên màn hình mở đầu, hộp thoại và thẻ thành viên)
  hostName: 'NGHĨA',

  // Tuổi mới (hiển thị dạng LV. 23)
  level: 23,

  // Nhãn nhỏ trên màn hình mở đầu
  badgeText: '16-BIT PARTY EDITION',

  // Thời gian bắt đầu tiệc theo chuẩn ISO 8601 (dùng cho đồng hồ đếm ngược & Google Calendar)
  // Định dạng: YYYY-MM-DDTHH:mm:ss+07:00
  eventDateISO: '2026-12-19T16:00:00+07:00',

  // Thời lượng dự kiến của buổi tiệc (giờ) — dùng khi tạo sự kiện Google Calendar
  eventDurationHours: 6,

  // Thời gian hiển thị trên Lịch Trình & Thẻ Thành Viên
  displayTime: 'Thứ Bảy, 19/12/2026 • 16:00',

  // Tên & địa chỉ điểm tập trung đầu tiên
  venueName: 'AMaze to Escape - Hà Đông — Số 4 Phố Tô Hiến Thành, Yên Phúc, Hà Đông, Hà Nội',

  // Link Google Maps chỉ đường tới điểm tập trung
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=AMaze+to+Escape+Ha+Dong+So+4+Pho+To+Hien+Thanh+Yen+Phuc+Ha+Dong+Ha+Noi',

  // Lộ trình 4 chặng của buổi sinh nhật
  schedule: [
    {
      step: 'CHẶNG 1 • 16:00',
      icon: '🗝️',
      title: 'AMaze to Escape - Hà Đông',
      detail: 'Số 4 Phố Tô Hiến Thành, Yên Phúc, Hà Đông, Hà Nội'
    },
    {
      step: 'CHẶNG 2',
      icon: '🎱',
      title: 'Bắn Bi-a',
      detail: 'So cơ phân tài cao thấp cùng hội bạn'
    },
    {
      step: 'CHẶNG 3',
      icon: '🍻',
      title: 'Quán Nhậu',
      detail: 'Nạp năng lượng, cụng ly chúc mừng lên level'
    },
    {
      step: 'CHẶNG 4 • TẠM KẾT',
      icon: '🎤',
      title: 'Music Box',
      detail: 'Hát hò thật cháy trước khi bước vào phần xuyên đêm!'
    }
  ],

  // 3 chặng ẩn dành cho team đi xuyên đêm (mở khóa bằng nút bí mật)
  secretSchedule: [
    {
      step: 'CHẶNG 5 • ĐÊM KHUYA',
      icon: '🥣',
      title: 'Chợ Đồng Xuân ăn cháo',
      detail: 'Nạp bát cháo nóng hổi giữa đêm Hà Nội'
    },
    {
      step: 'CHẶNG 6 • RẠNG SÁNG',
      icon: '🌊',
      title: 'Khoác vai nhau ra Hồ Tây đi dạo',
      detail: 'Hóng gió Hồ Tây, tâm sự xuyên màn đêm cùng anh em'
    },
    {
      step: 'CHẶNG 7 • BÌNH MINH',
      icon: '🇻🇳',
      title: 'Sáng đi lễ Thượng Cờ',
      detail: 'Đón bình minh — chốt hạ hoàn hảo cho team đi xuyên đêm!'
    }
  ],

  // Dress code / lưu ý vui cho nhóm bạn
  dressCode: 'STREETWEAR PHÁ CÁCH — Tự do phối đồ đường phố thật chất, thật ngầu theo gu riêng của bạn! Xem gợi ý bên dưới 👇',

  // 3 câu thoại RPG chạy chữ của chủ tiệc
  dialogLines: [
    'Chào các đồng chí FWB! Thật vui mừng biết bao khi tớ được trở thành một mảnh ghép của FWB và cùng nhau gắn bó đến tận hôm nay. Thời gian tuy không ngắn nhưng cũng chưa dài lắm...',
    'Nhân dịp level up 23 sắp tới đây, tớ muốn rủ cả nhà cùng ngồi lại, lai rai thêm chút "nước nói" cho ấm bụng, biết đâu có bí mật thầm kín gì đấy lại dễ tuôn ra mà "không kịp trở mồm" !?!',
    'Lịch trình ở trang sau nhé!'
  ],

  // 2 thông báo troll khi bạn bè bấm nút "KHÔNG CÓ GÌ ĐÂU"
  trollMessages: [
    '⚠ Thật không đó?! Nhìn mắt tớ mà nói lại xem 👀',
    '⚠ Đừng có xạo nha, tớ biết thừa là có mà 😏'
  ],

  // Bật hiệu ứng sọc màn hình CRT cổ điển ngay khi mở trang (true / false)
  enableCrtByDefault: true,

  // Link nhận lời thầm kín online (tạo miễn phí tại formspree.io, vd: 'https://formspree.io/f/xxxxxxxx')
  // Khi dán link vào đây, lời nhắn của bạn bè gửi từ điện thoại sẽ bay thẳng về email/inbox của bạn.
  // Nếu để trống '', web vẫn lưu bản test tại trình duyệt hiện tại (xem bằng ?admin=1 hoặc chạm ★ BIRTHDAY PARTY 5 lần).
  secretEndpoint: 'https://formspree.io/f/mkjbzezy'
};
