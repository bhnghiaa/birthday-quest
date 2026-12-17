# Birthday Party — Thiệp Mời Sinh Nhật 16-Bit

Website thiệp mời sinh nhật phong cách game RPG 16-bit cổ điển, không cần backend, mở link là chạy ngay trên cả điện thoại lẫn máy tính.

## 1. Chỉnh sửa thông tin buổi tiệc

Mở file `config.js` và sửa các trường trong `window.PARTY_CONFIG`:
- `hostName`: Tên của bạn
- `level`: Tuổi mới
- `eventDateISO`: Ngày giờ tổ chức theo định dạng `YYYY-MM-DDTHH:mm:ss+07:00` (dùng cho đồng hồ đếm ngược & Google Calendar)
- `displayTime`: Chuỗi ngày giờ hiển thị trên thiệp
- `venueName` & `mapsUrl`: Tên địa điểm và link Google Maps
- `dressCode`: Lưu ý trang phục / đồ cần mang
- `dialogLines`: 3 câu thoại RPG mời bạn bè

## 2. Xem thử trên máy (Local)

Bạn có thể mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy một server tĩnh nhỏ:

```bash
cd /Users/buihainghia/Desktop/birthday-quest
python3 -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## 3. Đưa lên mạng miễn phí để gửi link cho bạn bè

Vì đây là web tĩnh thuần HTML/CSS/JS, bạn có thể deploy miễn phí trong 1 phút bằng một trong các cách sau:
- **Netlify Drop:** Truy cập `https://app.netlify.com/drop` và kéo thả cả thư mục `birthday-quest` vào là có link ngay.
- **Vercel:** Chạy `npx vercel` trong thư mục dự án (hoặc đẩy lên GitHub rồi import vào Vercel).
- **GitHub Pages:** Đẩy thư mục lên repo GitHub, bật *Settings → Pages → Deploy from branch*.

## 4. Cách nhận lời thầm kín từ điện thoại bạn bè (Miễn phí)

Mặc định web sẽ lưu bản test vào trình duyệt hiện tại (bạn có thể xem lại bằng cách thêm `?admin=1` vào cuối URL hoặc chạm vào dòng **`★ BIRTHDAY PARTY`** ở góc trên 5 lần).

Để bạn bè mở link từ điện thoại gửi tin nhắn bay thẳng về hộp thư của bạn:
1. Tạo 1 form miễn phí tại `https://formspree.io` và copy đường dẫn endpoint (dạng `https://formspree.io/f/xxxxxxxx`).
2. Mở file `config.js`, dán đường dẫn đó vào trường `secretEndpoint`.
3. Từ giờ mỗi khi bạn bè bấm **Gửi bí mật**, tin nhắn sẽ được lưu trên Formspree và gửi về email của bạn để đọc bất cứ lúc nào!
