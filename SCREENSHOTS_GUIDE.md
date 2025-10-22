# 📸 Hướng dẫn Screenshots

## Ảnh màn hình hiện có

Tất cả screenshots được lưu trong `assets/screens/`:

1. **worktime.jpg** - Màn hình timer ở chế độ Work (25 phút)
2. **breaktime.jpg** - Màn hình timer ở chế độ Break (5 phút)
3. **notification.jpg** - Thông báo khi kết thúc phiên
4. **history.jpg** - Màn hình lịch sử các phiên
5. **statistic.jpg** - Màn hình thống kê với biểu đồ
6. **setting.jpg** - Màn hình cài đặt thời gian

## Cách chụp screenshots mới (nếu cần)

### Trên thiết bị thật:

**iOS:**
- Nhấn đồng thời **Power + Volume Up**
- Ảnh lưu trong Photos app

**Android:**
- Nhấn đồng thời **Power + Volume Down**
- Hoặc vuốt 3 ngón tay xuống (tùy thiết bị)
- Ảnh lưu trong Gallery

### Trên Emulator/Simulator:

**iOS Simulator:**
- Menu: `Device > Screenshot`
- Hoặc `Cmd + S`

**Android Emulator:**
- Click icon camera ở thanh công cụ bên phải
- Hoặc `Ctrl + S` (Windows) / `Cmd + S` (Mac)

### Expo Web (Chrome DevTools):

1. Mở DevTools (`F12`)
2. Toggle Device Toolbar (`Ctrl+Shift+M`)
3. Chọn thiết bị (iPhone, Pixel, etc.)
4. Click menu `...` > `Capture screenshot`

## Chỉnh sửa ảnh (optional)

Để ảnh đẹp hơn trong README:

1. **Resize**: Đảm bảo chiều rộng ~750px
2. **Compress**: Sử dụng TinyPNG để giảm dung lượng
3. **Frame**: Thêm khung điện thoại bằng [MockUPhone](https://mockuphone.com)

## Sử dụng trong README

Ảnh đã được reference trong `README.md` như sau:

```markdown
<img src="./assets/screens/worktime.jpg" width="250" alt="Work Time Screen">
```

Nếu thêm ảnh mới, copy format trên và thay đổi:
- Tên file
- Alt text mô tả

## Tips

- Chụp ảnh ở light mode để dễ nhìn
- Điền dữ liệu mẫu trước khi chụp (History, Stats)
- Đảm bảo thời gian timer rõ ràng
- Capture cả thông báo khi popup
