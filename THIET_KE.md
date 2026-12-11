# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Tô Anh Tuấn
Lớp: CNTT2

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Bổ sung tính năng hạn của việc cho app Todo theo HOP_DONG_V2.md, gồm: thêm việc kèm tùy chọn `--han <YYYY-MM-DD>`, hiển thị `(hạn <ngày>)` trong `list`, và thêm lệnh `due [<ngày>]` để liệt kê việc chưa xong đến hạn hoặc quá hạn.

Bối cảnh: App Todo dòng lệnh chạy bằng Node 22 (JavaScript, chỉ dùng mô-đun có sẵn của Node). Tệp chạy chính là `todo.js` ở thư mục gốc, hiện có ba lệnh `add "<tên việc>"`, `list`, `done <số>`. Dữ liệu lưu trong `todos.json` cùng thư mục (`{ nextId, tasks }`, mỗi việc gồm `{ id, title, done }`, dữ liệu cũ không có trường `due`). Khi lỗi, app in một dòng lý do ra stderr, thoát mã 1 và giữ nguyên dữ liệu.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. Không đổi tên tệp `todos.json`, không làm hỏng hoặc sửa dữ liệu cũ không có trường `due`. Việc thêm không có `--han` thì không được có trường `due` trong JSON. Lệnh `due` chỉ đọc, không ghi `todos.json`. Ba lệnh cũ `add`, `list`, `done` với dữ liệu cũ phải giữ nguyên hành vi.

Tiêu chí hoàn thành:
- Thêm việc có hạn: chạy `node todo.js add Đặt phòng họp --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu `due: "2026-12-20"` trong `todos.json`.
- Thêm việc không hạn: chạy `node todo.js add Gửi lịch demo` in `Đã thêm #2: Gửi lịch demo` và object trong `todos.json` không có trường `due`.
- Lỗi ngày ở `add`: chạy `node todo.js add A --han 20-12-2026`, `node todo.js add A --han 2026-02-30`, và `node todo.js add A --han` đều in một dòng lý do, thoát mã 1 và giữ nguyên `todos.json`.
- Hiển thị `list` hỗn hợp: với việc #1 có hạn `2026-12-20` đã xong (`done`) và #2 không hạn, chạy `node todo.js list` in `#1 [x] Đặt phòng họp (hạn 2026-12-20)` và `#2 [ ] Gửi lịch demo`.
- Tương thích dữ liệu cũ: chép `mau_du_lieu/todos_cu.json` sang `todos.json`, chạy `node todo.js list` in đúng 3 dòng như bản cũ, không sập và không thêm `(hạn ...)`.
- Lệnh `due <ngày>`: chạy `node todo.js due 2026-12-20` chỉ in việc chưa xong có hạn `<= 2026-12-20`, xếp theo hạn tăng dần (cùng hạn thì số nhỏ trước), việc có hạn `< 2026-12-20` có `, quá hạn` trước dấu `)`.
- Lệnh `due` mặc định và rỗng: chạy `node todo.js due` dùng ngày hôm nay của máy; khi không có việc phù hợp thì in `Không có việc đến hạn.` và thoát mã 0, `todos.json` không đổi.
- Lệnh `due` ngày sai: chạy `node todo.js due 2026-13-40` và `node todo.js due abc` đều in một dòng lý do và thoát mã 1.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Hỗ trợ `add <tên việc> --han <YYYY-MM-DD>`, kiểm tra ngày hợp lệ (định dạng + lịch thật) và lưu trường `due` vào `todos.json` | `node kiem_tra.js 1` đạt 10/10; `node todo.js add "A" --han 2026-12-20` in `Đã thêm #1: A (hạn 2026-12-20)`; `node todo.js add "A" --han 2026-02-30` thoát mã 1 | Phải có dữ liệu `due` hợp lệ và hàm kiểm tra ngày trước thì các bước hiển thị và truy vấn mới có dữ liệu để chạy và dùng lại. |
| 2 | Cập nhật `list` để in thêm `(hạn <ngày>)` cho việc có `due`, giữ nguyên việc không có `due` và dữ liệu cũ | `node kiem_tra.js 2` đạt 14/14; `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)` cho việc có hạn và không thêm gì với `todos_cu.json` | Bước hiển thị nhỏ, ít rủi ro, dựa trực tiếp vào trường `due` từ Bước 1 và giúp kiểm trực quan bằng `list` trước khi làm `due`. |
| 3 | Thêm lệnh `due [<ngày>]` (lọc chưa xong + có hạn `<= ngày`, mặc định hôm nay, sắp xếp theo hạn rồi id, đánh dấu `, quá hạn`, chỉ đọc) | `node kiem_tra.js 3` đạt 20/20; `node todo.js due 2026-12-20` in đúng thứ tự và nhãn `, quá hạn`; `node todo.js due` dùng ngày máy | Logic nhiều nhánh nhất (lọc, so sánh ngày, sắp xếp, quá hạn, ngày mặc định), nên làm sau cùng khi dữ liệu và kiểm tra ngày đã ổn định. |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Bật hỏi trước cho cả lệnh terminal và thay đổi tệp | Phạm vi nhỏ (chỉ hàm `add` và hàm kiểm tra ngày), đã có khung rõ; bật hỏi trước để soi kỹ kiểm tra ngày thật (`2026-02-30`) và không đụng tệp khác. |
| 2 | Fast | Bật hỏi trước cho cả lệnh terminal và thay đổi tệp | Thay đổi rất gọn (chỉ hàm `list`), chế độ Fast đủ nhanh và chính xác; bật hỏi trước để đảm bảo không làm hỏng dữ liệu cũ. |
| 3 | Fast | Bật hỏi trước cho cả lệnh terminal và thay đổi tệp | Khung bước 3 đã tách rõ từng tiêu chí nên không cần Planning dài, nhưng bước này nhiều nhánh (múi giờ hôm nay, sắp xếp, quá hạn) nên cần duyệt kỹ từng dòng diff trước khi Accept. |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Kiểm tra ngày chỉ dùng regex hoặc `new Date(str)` không kiểm lịch thật | Trong JS, `new Date("2026-02-30")` tự cuộn sang `2026-03-02` nên vẫn ra ngày hợp lệ nếu không đối chiếu lại năm/tháng/ngày. | Chạy `node todo.js add "A" --han 2026-02-30` và `node kiem_tra.js 1`: phải in 1 dòng lỗi, thoát mã 1, `todos.json` không đổi. |
| Gán `due: null` hoặc `due: undefined` cho việc không có `--han` | Agent hay tạo object cố định `{ id, title, done, due }` rồi để `null`, vi phạm yêu cầu "không có trường `due`" và dễ in `(hạn null)` ở `list`. | Chạy `node todo.js add "B"`, kiểm tra `todos.json` và `node kiem_tra.js 1`: object việc không hạn không được chứa khóa `"due"`. |
| Tính "hôm nay" bằng `new Date().toISOString().slice(0, 10)` (UTC thay vì giờ máy) | Ở múi giờ UTC+7 (Việt Nam), trước 07:00 sáng ngày UTC bị lùi 1 ngày so với ngày của máy. | Đọc diff hàm lấy ngày hôm nay (phải dùng `getFullYear()`, `getMonth() + 1`, `getDate()`) và chạy `node kiem_tra.js 3` (tình huống `due` không đưa ngày). |
| So sánh quá hạn dùng `<=` thay vì `<`, hoặc quên xếp theo `id` khi cùng hạn | Hợp đồng ghi hạn `<= ngày` thì hiện, nhưng chỉ hạn `< ngày` mới thêm `, quá hạn`; dễ nhầm dấu `<=` với `<` và quên tiêu chí phụ theo `id`. | Chạy `node kiem_tra.js 3` và chạy tay `node todo.js due 2026-12-20` với 2 việc cùng hạn `2026-12-18` và 1 việc hạn `2026-12-20`: việc `2026-12-20` không được có `, quá hạn`. |
| Quên kiểm tra tên việc rỗng khi chỉ truyền `--han <ngày>` (như `add --han 2026-12-20`) | Khi tách `--han` ở cuối `args`, nếu chỉ kiểm tra `args.length === 0` mà không kiểm tra phần tên trước `--han`, app có thể thêm việc tên rỗng. | Thử phá bằng `node todo.js add --han 2026-12-20`: phải in 1 dòng lỗi, thoát mã 1, giữ nguyên `todos.json`. |
