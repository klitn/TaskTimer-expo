# 🍅 Pomodoro Timer - Ứng dụng quản lý thời gian làm việc

<div align="center">

![Pomodoro Timer](./assets/icon.png)

**Ứng dụng Pomodoro Timer giúp bạn tăng năng suất làm việc với phương pháp Pomodoro**

[![Expo](https://img.shields.io/badge/Expo-SDK%2054-blue.svg)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.81.4-61dafb.svg)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

</div>

---

## Giới thiệu

**Pomodoro Timer** là một ứng dụng di động được xây dựng bằng React Native và Expo, giúp bạn quản lý thời gian làm việc hiệu quả theo phương pháp Pomodoro. Ứng dụng hỗ trợ:

- Timer làm việc/nghỉ ngơi tùy chỉnh
- Thông báo khi kết thúc phiên
- Theo dõi lịch sử và thống kê

---

## Tính năng

#### 1. **Timer Pomodoro**
- Chế độ Work (mặc định 25 phút)
- Chế độ Break (mặc định 5 phút)
- Chuyển đổi tự động giữa các chế độ
- Điều khiển: Start, Pause, Resume, Reset
- Hiển thị tiến độ bằng vòng tròn động (Circular Progress)

#### 2. **Thông báo & Phản hồi xúc giác**
- Thông báo local khi kết thúc phiên (expo-notifications)
- Phản hồi rung (Haptic Feedback) khi tương tác
- Hỗ trợ cả Expo Go và Development Build
- Thông báo nền (Background Notifications)

#### 3. **Lưu trữ dữ liệu**
- Lưu lịch sử phiên làm việc vào AsyncStorage
- Lưu cài đặt người dùng (thời gian Work/Break)
- Xem lịch sử theo ngày
- Xóa lịch sử

#### 4. **Hoạt động nền**
- Timer chạy trong nền (expo-keep-awake)
- Giữ màn hình sáng khi timer đang chạy
- Thông báo khi app ở background

#### 5. **Tùy chỉnh thời gian**
- Cài đặt thời gian Work tùy chỉnh
- Cài đặt thời gian Break tùy chỉnh
- Lưu cài đặt vĩnh viễn
- Reset về mặc định

#### 6. **Thống kê & Biểu đồ**
-  Biểu đồ phiên làm việc theo tuần (Line Chart)
- Biểu đồ Work vs Break (Bar Chart)
- Tổng số phiên hoàn thành
- Tổng thời gian làm việc
- Phiên dài nhất
- Thống kê Work/Break riêng biệt

---

## 📱 Screenshots

### Màn hình Timer - Work Time
<img src="./assets/screens/worktime.jpg" width="250" alt="Work Time Screen">

Màn hình chính với timer làm việc, hiển thị vòng tròn tiến độ và các nút điều khiển.

---

### Màn hình Timer - Break Time
<img src="./assets/screens/breaktime.jpg" width="250" alt="Break Time Screen">

Giao diện timer khi ở chế độ nghỉ ngơi với màu xanh dương nhạt.

---

### Thông báo
<img src="./assets/screens/notification.jpg" width="250" alt="Notification Screen">

Thông báo local khi kết thúc phiên làm việc hoặc nghỉ ngơi.

---

### Lịch sử
<img src="./assets/screens/history.jpg" width="250" alt="History Screen">

Xem lịch sử các phiên đã hoàn thành, phân loại theo Work/Break.

---

### Thống kê
<img src="./assets/screens/statistic.jpg" width="250" alt="Statistics Screen">

Biểu đồ và thống kê chi tiết về năng suất làm việc.

---

### Cài đặt
<img src="./assets/screens/setting.jpg" width="250" alt="Settings Screen">

Tùy chỉnh thời gian Work và Break theo nhu cầu cá nhân.

---

## 🛠️ Công nghệ sử dụng

### Core Technologies
- **React Native** `0.81.4` - Framework di động
- **Expo SDK** `~54.0.12` - Nền tảng phát triển
- **TypeScript** `~5.9.2` - Type safety

### Expo Modules
- **expo-notifications** `~0.32.12` - Thông báo local
- **expo-keep-awake** `~15.0.7` - Giữ màn hình sáng
- **expo-haptics** `~15.0.7` - Phản hồi rung
- **expo-status-bar** `~3.0.8` - Thanh trạng thái
- **expo-constants** `~18.0.9` - Hằng số hệ thống

### Third-party Libraries
- **@react-native-async-storage/async-storage** `2.2.0` - Lưu trữ dữ liệu
- **react-native-chart-kit** `^6.12.0` - Biểu đồ
- **react-native-svg** `^15.12.1` - SVG graphics
- **@expo/vector-icons** - Icons (built-in với Expo)

---

## Cài đặt

### Yêu cầu hệ thống
- Node.js >= 16.x
- npm hoặc yarn
- Expo CLI (local)
- iOS Simulator / Android Emulator hoặc thiết bị thật

### Các bước cài đặt

1. **Clone repository**
```bash
git clone <repository-url>
cd pomodoro-expo
```

2. **Cài đặt dependencies**
```bash
npm install
# hoặc
yarn install
```

3. **Khởi chạy ứng dụng**

**Sử dụng Expo CLI (Khuyến nghị):**
```bash
npx expo start
```

**Hoặc sử dụng npm scripts:**
```bash
npm start          # Khởi động Metro bundler
npm run android    # Chạy trên Android
npm run ios        # Chạy trên iOS
npm run web        # Chạy trên web browser
```

4. **Quét QR code**
- Cài đặt **Expo Go** app trên điện thoại
- Quét QR code từ terminal
- Hoặc nhấn `a` cho Android Emulator, `i` cho iOS Simulator

## Cấu trúc dự án

```
pomodoro-expo/
├── assets/                      # Tài nguyên tĩnh
│   ├── screens/                 # Screenshots cho README
│   │   ├── worktime.jpg
│   │   ├── breaktime.jpg
│   │   ├── notification.jpg
│   │   ├── history.jpg
│   │   ├── statistic.jpg
│   │   └── setting.jpg
│   ├── icon.png
│   ├── splash-icon.png
│   └── adaptive-icon.png
├── src/
│   ├── components/              # React Components
│   │   ├── TimerDisplay.tsx     # Màn hình timer chính
│   │   ├── CircularProgress.tsx # Vòng tròn tiến độ
│   │   ├── HistoryScreen.tsx    # Màn hình lịch sử
│   │   ├── StatsScreen.tsx      # Màn hình thống kê
│   │   └── SettingsScreen.tsx   # Màn hình cài đặt
│   ├── services/                # Business Logic
│   │   ├── NotificationService.ts        # Service thông báo chính
│   │   ├── AlternativeNotificationService.ts  # Service cho Expo Go
│   │   └── StorageService.ts    # AsyncStorage service
│   ├── hooks/                   # Custom React Hooks
│   │   └── useTimer.ts          # Hook quản lý timer
│   ├── styles/                  # Styles
│   │   └── globalStyles.ts      # Global style definitions
│   ├── types/                   # TypeScript Types
│   │   └── index.ts             # Type definitions
│   └── utils/                   # Utilities
│       └── constants.ts         # Hằng số (colors, durations, etc.)
├── App.tsx                      # Root component
├── index.ts                     # Entry point
├── app.json                     # Expo configuration
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
└── README.md                    # Documentation
```
