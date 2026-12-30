# Tết Việt • Xuân Đinh Mùi 2027

**[Mở Tết Việt 2027](https://duytb-uef.github.io/tet-2027/)** · [Xem một thiệp mẫu](https://duytb-uef.github.io/tet-2027/#thiep=0&recipient=Gia+%C4%91%C3%ACnh&sender=Duy&message=Ch%C3%BAc+c%E1%BA%A3+nh%C3%A0+n%C4%83m+m%E1%BB%9Bi+b%C3%ACnh+an%21)

![Dê vàng giữa hoa mai và mây son trong đêm đón xuân Đinh Mùi](./tet-viet.jpg)

Tết Việt là trang web đón giao thừa và gửi lời chúc đầu năm. Bạn có thể hái lộc, dùng chính lời chúc vừa nhận để làm thiệp, rồi gửi cho người thân qua một đường dẫn.

## Gửi thiệp trong ba bước

1. Chọn **Tạo thiệp Tết** hoặc mở **Lì xì may mắn** rồi chọn **Tạo thiệp với lời chúc này**.
2. Trong **Lời chúc**, nhập tên và chọn nhóm người nhận để lấy gợi ý. Bỏ trống tên người gửi nếu muốn gửi ẩn danh. Trong **Mẫu & chữ**, chọn một trong tám mẫu, kiểu chữ và màu lời chúc. Nhấn **Xem toàn thiệp** để kiểm tra.
3. Chọn **Sao chép liên kết thiệp** để gửi qua tin nhắn. Người nhận chạm vào phong bì để đọc thiệp, nhận lì xì, lưu ảnh hoặc chọn **Gửi lời đáp** để tạo thiệp mới với tên hai bên đã đổi chỗ.

**Thiệp có ảnh hoặc chữ ký** — Vào **Ảnh & ký tên**, chọn ảnh hoặc ký bằng chuột hay ngón tay, rồi bấm **Sao chép liên kết thiệp**. Trình duyệt cắt ảnh thành hình tròn, mã hóa phần ảnh đã cắt, chữ ký và nội dung thiệp rồi lưu bản mã trên Supabase. Cần kết nối mạng khi tạo và mở liên kết này. Nếu muốn giữ dữ liệu trên thiết bị, chọn **Tải ảnh PNG**.

Bạn có thể tải ảnh PNG kích thước **1080 × 1350 px**. Nút **Chia sẻ ảnh** xuất hiện trên thiết bị hỗ trợ chia sẻ tệp từ trình duyệt.

> **Quyền riêng tư** — Phần sau dấu `#` chứa nội dung thiệp chữ hoặc mã thiệp và khóa giải mã cho thiệp có ảnh hay chữ ký. Ai có liên kết đầy đủ đều xem và lưu được thiệp. Chỉ gửi cho người bạn tin tưởng. Thiệp đã lưu không tự hết hạn.

## Trải nghiệm đón xuân

- **Đếm ngược** đến 00:00 ngày 06/02/2027 theo giờ Việt Nam (UTC+7). Nếu đang mở trang lúc giao thừa, bạn sẽ thấy lời chúc năm mới và màn pháo hoa đặc biệt.
- **Lì xì may mắn** cho bạn chọn một trong sáu bao Phúc, Lộc, Thọ, An, Tài và Hỷ để nhận một trong 18 lời chúc cùng số tiền tượng trưng. Không có giao dịch tiền thật.
- **Mỗi ngày một lượt** trên mỗi trình duyệt và từng địa chỉ website. Mở lại trong ngày để xem kết quả cũ. Lượt mới bắt đầu lúc 0 giờ theo giờ Việt Nam. Kết quả lưu trong bộ nhớ trình duyệt. Nếu bạn xóa dữ liệu trang hoặc chặn lưu trữ, giới hạn có thể mất khi tải lại.
- **Thả đèn ước nguyện** để ngắm điều ước bay lên cùng 20 đèn trời. Nội dung chỉ hiển thị trên thiết bị và không được lưu.
- **Khám phá Tết Việt** tập hợp sáu hoạt động. Bạn có thể gieo quẻ để nhận một lời nhắn, quay vòng quay để nhận lời chúc hoặc xem lịch Tết. Các trò chơi chỉ mang tính giải trí.
- **Lịch Tết** hiển thị năm tuần từ 25/01 đến 28/02/2027. Chọn ngày để xem ngày âm và dịp lễ tương ứng. Dữ liệu cố định cho Tết Đinh Mùi, đối chiếu với [lịch âm tháng 2/2027](https://lichxinh.com/blog/lich-am-thang-2-2027).
- **Bắn pháo hoa** bằng nút ở góc trên hoặc chạm vào nền để chọn vị trí nổ.
- **Bật hoặc tắt nhạc** bằng nút loa. Trang thử phát nhạc khi mở. Nếu trình duyệt chặn tự phát, hãy chạm vào trang hoặc nhấn nút loa.

Trang hỗ trợ tùy chọn giảm chuyển động của thiết bị. Khi tùy chọn này được bật, một số hiệu ứng sẽ được rút gọn hoặc tắt.

## Chạy trên máy

Dự án dùng HTML, CSS, JavaScript và Canvas. Không cần cài thư viện hay chạy bước biên dịch.

Mở trực tiếp `index.html` để xem nhanh. Nếu đã cài Python 3, bạn có thể chạy máy chủ cục bộ từ thư mục dự án.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Mở [http://127.0.0.1:8000/](http://127.0.0.1:8000/) và nhấn `Ctrl+C` trong cửa sổ dòng lệnh khi muốn dừng.

**Để gửi thiệp cho người khác**, hãy tạo liên kết từ [trang công khai](https://duytb-uef.github.io/tet-2027/). Liên kết bắt đầu bằng `file://` hoặc trỏ tới `127.0.0.1` chỉ dùng để thử trên máy của bạn.

## Chỉnh sửa dự án

| Tệp | Nội dung |
| --- | --- |
| [index.html](./index.html) | Bố cục, các hộp thoại và thông tin xem trước khi chia sẻ |
| [app.js](./app.js) | Mốc giao thừa, danh sách lời chúc, lì xì, pháo hoa và nhạc nền |
| [style.css](./style.css) và [le-hoi.css](./le-hoi.css), [li-xi.css](./li-xi.css) | Giao diện chính, hiệu ứng giao thừa và bố cục màn hình ngang |
| [thiep.js](./thiep.js) và [thiep.css](./thiep.css) | Vẽ thiệp, xuất PNG, tạo liên kết và gửi lời đáp |
| [giao-thua.js](./giao-thua.js) và [giao-thua.css](./giao-thua.css) | Nhập điều ước và điều khiển hiệu ứng thả đèn |
| [dinh-mui.webp](./dinh-mui.webp), [den-long.svg](./den-long.svg), [mai.svg](./mai.svg) | Tranh nền, đèn lồng và biểu tượng trang |
| [tet-viet.jpg](./tet-viet.jpg) và [nhac-tet-2027.m4a](./nhac-tet-2027.m4a) | Ảnh xem trước khi chia sẻ và nhạc nền |

## Triển khai trên GitHub Pages

Kho này phục vụ trang từ thư mục gốc `/` của nhánh `main`. Tệp `.nojekyll` đi kèm để GitHub Pages phục vụ trực tiếp các tệp tĩnh.

Nếu dùng kho riêng, vào **Settings → Pages**, chọn **Deploy from a branch**, rồi chọn **main** và **/(root)**. Cập nhật địa chỉ `og:image` trong `index.html` và các liên kết trong README cho đúng tên miền mới.

Sau khi triển khai, hãy mở trang trên điện thoại, thử tạo thiệp và mở liên kết trong một cửa sổ riêng tư để kiểm tra trải nghiệm của người nhận.

---

**Thiết kế và phát triển bởi [Trần Bảo Duy](https://github.com/duytb-uef).**
