# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Tô Anh Tuấn
- Lớp: CNTT2
- Ngày làm: 10/12/2026

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Fast; bật hỏi trước cho cả lệnh terminal và thay đổi tệp

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 đạt; hỏng (nếu có): không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`M todo.js`, `1 file changed, 20 insertions(+), 2 deletions(-)`) |
| Chạy thật | `node todo.js add "Nộp báo cáo" --han 2026-12-20`, `node todo.js add "A" --han 2026-02-30` | Lệnh hợp lệ in `Đã thêm #4: Nộp báo cáo (hạn 2026-12-20)`; ngày sai in `Ngày không hợp lệ: "2026-02-30".` (mã thoát 1) |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không in khác biệt nào (mã thoát 0, hai bản giống hệt nhau) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Hàm `isValidDate` kiểm tra định dạng `YYYY-MM-DD` và đối chiếu lịch thật bằng `Date.UTC` | Giữ | Chặn được cả ngày sai định dạng lẫn ngày không có thật như `2026-02-30`, có thể dùng lại ở Bước 3 |
| Hàm `add` chỉ gắn `task.due` khi có `--han`, không có `--han` thì không có khóa `due` | Giữ | Đạt 10/10 `kiem_tra.js 1`, giữ nguyên cấu trúc cũ cho việc không hạn |
| Không thấy chỗ hỏng hay tệp thừa ngoài `todo.js` | Giữ | `git status --short` chỉ có `M todo.js`, `ban_luu_b1.txt` và `ban_sau_b1.txt` trùng khớp |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Fast; bật hỏi trước cho cả lệnh terminal và thay đổi tệp

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 đạt; hỏng (nếu có): không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`M todo.js`, `1 file changed, 1 insertion(+), 1 deletion(-)`) |
| Chạy thật | `node todo.js add "Nộp báo cáo" --han 2026-12-20`, `node todo.js done 4`, `node todo.js list` | Việc #1–#3 giữ nguyên định dạng cũ, việc #4 in `#4 [x] Nộp báo cáo (hạn 2026-12-20)` |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không in khác biệt nào (mã thoát 0, hai bản giống hệt nhau) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Hàm `list` chỉ nối thêm `${t.due ? \` (hạn ${t.due})\` : ''}` đúng 1 dòng | Giữ | Gọn, rõ, tương thích hoàn toàn dữ liệu cũ không có trường `due`, đạt 14/14 `kiem_tra.js 2` |
| Không thấy chỗ hỏng hay tệp thừa ngoài `todo.js` | Giữ | `git status --short` chỉ có `M todo.js`, `ban_luu_b2.txt` và `ban_sau_b2.txt` giống hệt nhau |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Fast; bật hỏi trước cho cả lệnh terminal và thay đổi tệp

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 đạt; hỏng (nếu có): không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`M todo.js`, `1 file changed, 25 insertions(+), 2 deletions(-)`) |
| Chạy thật | `node todo.js due 2026-12-20`, `node todo.js due 2026-12-01`, `node todo.js due 2026-13-40` | `due 2026-12-20` in `#4 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)` và `#5 [ ] Họp nhóm (hạn 2026-12-20)`; `due 2026-12-01` in `Không có việc đến hạn.`; `due 2026-13-40` báo `Ngày không hợp lệ: "2026-13-40".` (mã thoát 1) |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không in khác biệt nào (mã thoát 0, hai bản giống hệt nhau) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Hàm `todayString` dùng `getFullYear()`, `getMonth() + 1`, `getDate()` theo giờ máy thay vì `toISOString()` | Giữ | Tránh lỗi lệch ngày do múi giờ UTC+7 ở Việt Nam |
| Hàm `due` dùng lại `isValidDate`, lọc `!t.done && typeof t.due === 'string' && t.due <= target`, sắp xếp theo `due` rồi `id`, chỉ gắn `, quá hạn` khi `t.due < target`, không gọi `save()` | Giữ | Đạt 20/20 `kiem_tra.js 3`, chỉ đọc và không đụng `todos.json` |
| Không thấy chỗ hỏng hay tệp thừa ngoài `todo.js` | Giữ | `git status --short` chỉ có `M todo.js`, `ban_luu_b3.txt` và `ban_sau_b3.txt` giống hệt nhau |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20
