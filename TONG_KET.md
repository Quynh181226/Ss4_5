# Tổng kết

Họ tên: Tô Anh Tuấn
Lớp: CNTT2

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 10/10 | 10/10 | Không |
| 2 | 1 | 0 | 14/14 | 14/14 | Không |
| 3 | 1 | 0 | 20/20 | 20/20 | Không |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên việc rỗng khi chỉ truyền `--han <ngày>` | `node todo.js add --han 2026-12-20` | In `Tên việc không được rỗng.`, mã thoát 1, `todos.json` giữ nguyên | **Giữ** — đúng hợp đồng cũ ("Tên việc không được rỗng") kể cả khi có `--han`. |
| Ngày `29/02` năm không nhuận vs năm nhuận | `node todo.js add "Không nhuận" --han 2026-02-29` và `node todo.js add "Năm nhuận" --han 2024-02-29` | `2026-02-29` báo `Ngày không hợp lệ: "2026-02-29".` (mã 1); `2024-02-29` in `Đã thêm #6: Năm nhuận (hạn 2024-02-29)` (mã 0) | **Giữ** — hàm `isValidDate` kiểm đúng cả quy tắc năm nhuận trên lịch thật. |
| Chạy `due` trên dữ liệu cũ hoàn toàn không có trường `due` | Chép `mau_du_lieu/todos_cu.json` sang `todos.json`, chạy `node todo.js due 2026-12-31` | In `Không có việc đến hạn.`, mã thoát 0, không sập và không sửa `todos.json` | **Giữ** — tương thích an toàn với dữ liệu cũ không có trường `due`. |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Kiểm tra ngày không kiểm lịch thật (`2026-02-30`) | Không | `node kiem_tra.js 1` (10/10) và thử phá `2026-02-29` đều trả mã 1; diff cho thấy dùng `Date.UTC` đối chiếu lại năm/tháng/ngày. |
| Gán `due: null` cho việc không có `--han` | Không | `node kiem_tra.js 1` tình huống `Lưu trường due trong todos.json; việc không hạn không có due` đạt; diff chỉ gán `task.due` khi `due !== null`. |
| Tính "hôm nay" bằng UTC (`toISOString()`) thay vì giờ máy | Không | Đọc diff hàm `todayString()` thấy dùng `getFullYear()`, `getMonth() + 1`, `getDate()`; `node kiem_tra.js 3` đạt. |
| Nhầm `<=` với `<` ở nhãn `, quá hạn` hoặc quên xếp theo `id` | Không | `node kiem_tra.js 3` (20/20) và chạy thật `node todo.js due 2026-12-20` in đúng `#4 ... (hạn 2026-12-18, quá hạn)` và `#5 ... (hạn 2026-12-20)`. |
| Quên kiểm tra tên việc rỗng khi chỉ truyền `--han` | Không | Thử phá `node todo.js add --han 2026-12-20` báo `Tên việc không được rỗng.` và thoát mã 1. |

Rủi ro không đoán trước: Khác biệt mã hóa và ký tự xuống dòng (CRLF/LF và UTF-16LE khi dùng dấu `>` trên Windows PowerShell 5.1) khi tạo `ban_luu_bK.txt` và `ban_sau_bK.txt`, có thể làm `git diff --no-index` báo file nhị phân nếu không xuất nhất quán bằng UTF-8.

## 4. Một lần "đã xong" nhưng chưa đúng

Trong quá trình làm Bài 6, nhờ viết khung rõ ràng và chia nhỏ thành 3 bước độc lập, cả 3 bước đều đạt ngay lần đầu ở bộ kiểm tra (10/10, 14/14, 20/20) và diff sạch chỉ đụng `todo.js`. Tuy nhiên, ở bước so sánh bản lưu trên Windows PowerShell, nếu chỉ nhìn lệnh chạy xong mà không kiểm tra `git diff --no-index ../ban_luu_bK.txt ../ban_sau_bK.txt` và định dạng tệp xuất ra thì rất dễ bỏ qua cảnh báo CRLF/mã hóa; việc tự chạy đối chiếu trực tiếp giúp chắc chắn hai bản giống nhau hoàn toàn về nội dung.

## 5. Nếu làm lại

Viết 3 điều bạn sẽ đổi (ở khung, ở cách chia bước, hoặc ở cách kiểm), mỗi điều một câu và nêu lý do dựa trên điều bạn thấy khi làm.

1. Ghi rõ trong `Ràng buộc` của khung Bước 1 tình huống `add --han <ngày>` (tên việc rỗng kèm `--han`) để biến nó thành tiêu chí bắt buộc thay vì chờ tới Chặng 5 mới thử phá.
2. Ghi rõ trong `Bối cảnh` và quy trình kiểm cách xuất `ban_luu`/`ban_sau` bằng UTF-8 thống nhất trên Windows để tránh cảnh báo CRLF/UTF-16 của PowerShell khi chạy `git diff --no-index`.
3. Bổ sung thêm tình huống thử phá cho trường hợp đặt `--han` sai vị trí (ví dụ ở giữa câu) hoặc truyền dư tham số ở `due` để đối chiếu kỹ hơn với ranh giới của `HOP_DONG_V2.md`.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
60d4a2d Bước 3: lệnh due
626dcdd Yêu cầu bước 3
f747b6d Bước 2: list hiện hạn
b9ccfbe Yêu cầu bước 2
c41e5dd Bước 1: add có hạn
45ed251 Yêu cầu bước 1
bded587 Thiết kế: hạn của việc
6704375 Điểm xuất phát

20/20 tình huống đạt.
```
