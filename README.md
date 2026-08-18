# MT ZALO BOT

**Zalo Bot • Hệ thống thời gian thực**

Bot Zalo mạnh mẽ, ổn định, hỗ trợ đăng nhập bằng session/QR, tự động kết nối lại, quản lý lệnh, database và dashboard.

---

## Tính năng chính

- **Đăng nhập thông minh**: Ưu tiên session đã lưu, fallback sang quét QR
- **Auto Reconnect mạnh**: Tự động thử lại tối đa 12 lần với exponential backoff
- **Tự động cài package**: Phát hiện thiếu `node_modules` → tự `npm install` (đã tối ưu tốc độ)
- **Command System**: Load lệnh động từ thư mục `Core/Commands`
- **Database**: Hỗ trợ lưu trữ dữ liệu bot
- **Dashboard**: Giao diện quản lý qua HTTP server
- **Graceful Shutdown**: Tắt bot an toàn (đóng dashboard, dừng listener, flush database)
- **Owner System**: Phân quyền owner (role 2) qua `OWNER_ZALO_ID`
- **Logging đẹp**: Banner + log có màu, rõ ràng

---

## Yêu cầu hệ thống

- Node.js `>= 20`
- npm (hoặc pnpm/yarn)
- Hệ điều hành: Windows

---

## Cài đặt

1. Clone hoặc tải source về
2. Tạo file `.env` (xem mục Cấu hình)
3. Chạy bot:

```bash
node index.js
```

> Bot sẽ **tự động cài đặt package** nếu phát hiện thiếu `node_modules`.

### Tối ưu tốc độ cài đặt đã tích hợp

- Sử dụng registry siêu nhanh: `https://registry.npmmirror.com`
- Ưu tiên `npm ci` khi có `package-lock.json`
- Tăng số kết nối song song
- Bỏ audit & fund để giảm thời gian

---

## Cấu hình (`.env`)

```env
# Tên bot
BOT_NAME=MT ZALO

# Đường dẫn database
DB_PATH=./data/bot.db

# Đường dẫn session & QR
SESSION_PATH=./session
QR_PATH=./qr.png

# ID Zalo của Owner (role 2)
OWNER_ZALO_ID=your_zalo_uid_here

# Mức log (info | debug | warn | error)
LOG_LEVEL=info
```

> Lần đầu chạy bot sẽ hiện UID của bạn. Hãy copy UID đó vào `OWNER_ZALO_ID` rồi chạy lại để có full quyền owner.

---

## Cách chạy

```bash
# Chạy bình thường
node index.js

# Hoặc dùng script (nếu có)
npm start
```

Bot sẽ hiện banner và lần lượt khởi tạo:

1. Auto install package (nếu cần)
2. Database
3. Đăng nhập (session / QR)
4. Adapter
5. Bot instance
6. Load commands
7. Command router
8. Handlers
9. Dashboard

Khi thấy dòng:

```
══════════════════════════════════════
 MT ZALO đã sẵn sàng!
══════════════════════════════════════
```

→ Bot đã sẵn sàng nhận tin nhắn.

---

## Tắt bot an toàn

Nhấn `Ctrl + C` (SIGINT) hoặc gửi tín hiệu `SIGTERM`.

Bot sẽ:

1. Đóng Dashboard
2. Dừng Listener
3. Flush Database
4. Thoát sạch sẽ

---

## Cấu trúc thư mục (tóm tắt)

```
├── zalo.js                 # File khởi động chính (file này)
├── App/
│   ├── Config.js
│   ├── Database.js
│   ├── Session.js
│   ├── ZcaAdapter.js
│   └── BotInstance.js
├── Core/
│   ├── CommandLoader.js
│   ├── CommandRouter.js
│   └── Commands/            # Thư mục chứa lệnh
├── Handlers/
│   └── Core.js
├── Utils/
│   └── Logger.js
├── server.js                # Dashboard
├── .env
└── package.json
```

---

## Auto Reconnect

Khi mất kết nối, bot sẽ tự thử lại với delay tăng dần:

- Lần 1: ~3 giây
- Lần 2: ~5.4 giây
- ...
- Tối đa: 60 giây
- Tổng số lần thử: **12 lần**

---

## Ghi chú

- Bot sử dụng **ES Module** (`"type": "module"`)
- Khuyến khích dùng `package-lock.json` để `npm ci` chạy nhanh hơn
- Nếu muốn đổi registry mặc định vĩnh viễn:

```bash
npm config set registry https://registry.npmmirror.com
```

---

## Tác giả

**MT ZALO** — Hệ thống thời gian thực

Chúc anh chạy bot ổn định!
```
