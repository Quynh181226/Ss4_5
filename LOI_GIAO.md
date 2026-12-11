# Lời giao cho từng bước

Họ tên: Tô Anh Tuấn
Lớp: CNTT2

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Mở rộng lệnh `add` trong `todo.js` để hỗ trợ tùy chọn `--han <YYYY-MM-DD>` ở cuối lệnh, kiểm tra ngày hợp lệ theo lịch thật và lưu trường `due` vào `todos.json`.

Bối cảnh: App Todo dòng lệnh chạy bằng Node 22, tệp chính là `todo.js`, hiện có ba lệnh `add`, `list`, `done`. Dữ liệu lưu trong `todos.json` (`{ nextId, tasks }`, mỗi việc gồm `{ id, title, done }`). Chưa có tính năng hạn nào được thêm.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. Không sửa `list` hay `done` ở bước này. Không đổi cấu trúc dữ liệu cũ; việc thêm không có `--han` thì không được có trường `due` trong `todos.json`. Khi ngày sai định dạng, không có thật trên lịch (như `2026-02-30`), thiếu giá trị sau `--han`, hoặc tên việc rỗng thì in một dòng lý do ra stderr, thoát mã 1 và giữ nguyên dữ liệu.

Tiêu chí hoàn thành:
- Thêm việc có hạn (nhiều từ không nháy): chạy `node todo.js add Gửi lịch demo --han 2026-12-21` in `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)` và lưu `due: "2026-12-21"` trong `todos.json`.
- Thêm việc không hạn: chạy `node todo.js add Đặt phòng họp` in `Đã thêm #2: Đặt phòng họp` và object trong `todos.json` không có trường `due`.
- Ngày sai định dạng: chạy `node todo.js add A --han 20-12-2026` in một dòng lý do, thoát mã 1, `todos.json` không đổi.
- Ngày không có thật trên lịch: chạy `node todo.js add A --han 2026-02-30` in một dòng lý do, thoát mã 1, `todos.json` không đổi.
- Thiếu giá trị sau `--han`: chạy `node todo.js add A --han` in một dòng lý do, thoát mã 1, `todos.json` không đổi.
- Lệnh cũ giữ nguyên: chạy `node todo.js list` trên dữ liệu cũ (`mau_du_lieu/todos_cu.json`) và `node todo.js done 1` chạy y như trước.
```

## Bước 2

```text
Mục tiêu: Cập nhật lệnh `list` trong `todo.js` để hiển thị thêm `(hạn <ngày>)` ở cuối dòng cho các việc có trường `due`, giữ nguyên định dạng cho việc không có hạn và dữ liệu cũ.

Bối cảnh: Ở Bước 1 đã hoàn thành `add <tên việc> --han <YYYY-MM-DD>` trong `todo.js`, lưu trường `due` (chuỗi `YYYY-MM-DD`) vào `todos.json` cho việc có hạn và không gắn `due` cho việc không hạn. Lệnh `list` hiện chỉ in `#<số> [ ] <tên việc>` hoặc `#<số> [x] <tên việc>`.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. Không thêm lệnh `due` ở bước này. Không sửa định dạng của việc không có `due` và dữ liệu cũ (`mau_du_lieu/todos_cu.json`). Lệnh `done` không được làm mất trường `due`.

Tiêu chí hoàn thành:
- Danh sách hỗn hợp: có việc #1 "A" hạn `2026-12-20` và #2 "B" không hạn, chạy `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)` và `#2 [ ] B`.
- Việc đã xong có hạn: sau `node todo.js done 1`, chạy `node todo.js list` in `#1 [x] A (hạn 2026-12-20)` và `todos.json` vẫn giữ `due: "2026-12-20"`.
- Tương thích dữ liệu cũ: chép `mau_du_lieu/todos_cu.json` sang `todos.json`, chạy `node todo.js list` in đúng 3 dòng cũ không có `(hạn ...)` và không sập.
- Lệnh Bước 1 và lệnh cũ giữ nguyên: `node todo.js add "C" --han 2026-12-25` vẫn in `Đã thêm #4: C (hạn 2026-12-25)`.
```

## Bước 3

```text
Mục tiêu: Thêm lệnh `due [<ngày>]` vào `todo.js` để in các việc chưa xong có hạn nhỏ hơn hoặc bằng `<ngày>` (mặc định ngày hôm nay của máy), sắp xếp theo hạn tăng dần rồi theo số nhỏ trước, và đánh dấu `, quá hạn` cho việc có hạn nhỏ hơn `<ngày>`.

Bối cảnh: Bước 1 và Bước 2 đã hoàn thành trong `todo.js`: đã có hàm `isValidDate(text)` kiểm tra định dạng `YYYY-MM-DD` và lịch thật, `add <tên> --han <ngày>` lưu trường `due`, và `list` hiển thị `(hạn <ngày>)` cho việc có `due` đồng thời giữ nguyên dữ liệu cũ. Hiện có ba lệnh `add`, `list`, `done`.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. Lệnh `due` chỉ đọc, tuyệt đối không ghi `todos.json`. Lấy ngày hôm nay theo giờ địa phương của máy (không dùng UTC để tránh lệch múi giờ). Chỉ việc có hạn nhỏ hơn hẳn `<ngày>` mới thêm `, quá hạn`; việc có hạn đúng bằng `<ngày>` không thêm `, quá hạn`. Giữ nguyên hành vi của `add`, `list`, `done`.

Tiêu chí hoàn thành:
- Lọc, sắp xếp và đánh dấu quá hạn: với việc #1 hạn `2026-12-18`, #2 hạn `2026-12-20`, #4 hạn `2026-12-18`, #3 không hạn và #6 đã xong hạn `2026-12-15`, chạy `node todo.js due 2026-12-20` in đúng 3 dòng `#1 [ ] ... (hạn 2026-12-18, quá hạn)`, `#4 [ ] ... (hạn 2026-12-18, quá hạn)`, `#2 [ ] ... (hạn 2026-12-20)`.
- Không có việc đến hạn: với danh sách chỉ có việc hạn `2026-12-30`, chạy `node todo.js due 2026-12-01` in `Không có việc đến hạn.` và thoát mã 0.
- Mặc định hôm nay: có việc #1 hạn đúng ngày hôm nay của máy và #2 hạn `2999-01-01`, chạy `node todo.js due` chỉ in việc #1 (không có `, quá hạn`).
- Ngày sai: chạy `node todo.js due 2026-13-40` và `node todo.js due abc` đều in một dòng lý do ra stderr và thoát mã 1.
- Chỉ đọc và tương thích dữ liệu cũ: chạy `node todo.js due 2026-12-31` không làm thay đổi nội dung `todos.json`, và `node todo.js list` trên `mau_du_lieu/todos_cu.json` vẫn in y như trước.
```
