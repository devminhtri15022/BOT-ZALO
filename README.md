<div align="center">

# 🤖 MT ZALO BOT

### Hệ thống Zalo Bot thời gian thực

Bot Zalo được xây dựng bằng Node.js, hỗ trợ đăng nhập bằng session hoặc mã QR, tự động kết nối lại, quản lý lệnh, lưu trữ dữ liệu và dashboard quản trị.

![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=for-the-badge\&logo=node.js\&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Windows-0078D6?style=for-the-badge\&logo=windows\&logoColor=white)
![Module](https://img.shields.io/badge/Module-ESM-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)

</div>

---

## 📑 Mục lục

* [Giới thiệu](#-giới-thiệu)
* [Tính năng](#-tính-năng)
* [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
* [Cài đặt](#-cài-đặt)
* [Cấu hình](#️-cấu-hình)
* [Khởi chạy](#-khởi-chạy)
* [Quy trình khởi tạo](#-quy-trình-khởi-tạo)
* [Tắt bot an toàn](#-tắt-bot-an-toàn)
* [Cấu trúc dự án](#-cấu-trúc-dự-án)
* [Auto Reconnect](#-auto-reconnect)
* [Lưu ý bảo mật](#-lưu-ý-bảo-mật)
* [Tác giả](#-tác-giả)

---

## 📖 Giới thiệu

**MT ZALO BOT** là hệ thống bot Zalo chạy theo thời gian thực, hướng đến sự ổn định, dễ mở rộng và thuận tiện trong quá trình vận hành.

Dự án sử dụng kiến trúc module, cho phép bổ sung command mới mà không cần chỉnh sửa trực tiếp hệ thống xử lý chính.

---

## ✨ Tính năng

* 🔐 **Đăng nhập thông minh**
  Ưu tiên session đã lưu và tự động chuyển sang quét mã QR khi cần thiết.

* 🔄 **Tự động kết nối lại**
  Thử kết nối lại tối đa 12 lần bằng cơ chế exponential backoff.

* 📦 **Tự động cài package**
  Phát hiện thiếu `node_modules` và tự động chạy `npm install` hoặc `npm ci`.

* ⚡ **Command System**
  Tự động tải các lệnh từ thư mục `Core/Commands`.

* 🗄️ **Database**
  Hỗ trợ lưu trữ và quản lý dữ liệu của bot.

* 🖥️ **Dashboard**
  Cung cấp giao diện quản lý thông qua HTTP server.

* 👑 **Owner System**
  Phân quyền chủ bot bằng biến môi trường `OWNER_ZALO_ID`.

* 🛡️ **Graceful Shutdown**
  Đóng dashboard, dừng listener và lưu database trước khi thoát.

* 🎨 **Logging trực quan**
  Log có màu sắc, banner và trạng thái rõ ràng.

---

## 🧰 Yêu cầu hệ thống

| Thành phần      | Yêu cầu                |
| --------------- | ---------------------- |
| Node.js         | Phiên bản `20` trở lên |
| Package manager | npm, pnpm hoặc yarn    |
| Hệ điều hành    | Windows                |
| Kết nối mạng    | Bắt buộc               |

Kiểm tra phiên bản Node.js và npm:

```bash
node --version
npm --version
```

---

## 🚀 Cài đặt

### 1. Clone repository

```bash
git clone https://github.com/devminhtri15022/BOT-ZALO.git
cd BOT-ZALO
```

Bạn cũng có thể tải source dưới dạng file ZIP và giải nén thủ công.

### 2. Cài đặt dependencies

```bash
npm install
```

> Bot có thể tự động cài package nếu chưa tìm thấy thư mục `node_modules`.

### 3. Tạo file cấu hình

Tạo file `.env` tại thư mục gốc của dự án và thêm các biến môi trường cần thiết.

---

## ⚙️ Cấu hình

Nội dung mẫu cho file `.env`:

```env
# Tên hiển thị của bot
BOT_NAME=MT ZALO

# Đường dẫn database
DB_PATH=./data/bot.db

# Đường dẫn lưu session
SESSION_PATH=./session

# Đường dẫn lưu mã QR
QR_PATH=./qr.png

# UID Zalo của chủ bot
OWNER_ZALO_ID=your_zalo_uid_here

# Mức độ ghi log: info | debug | warn | error
LOG_LEVEL=info
```

> Trong lần chạy đầu tiên, bot sẽ hiển thị UID tài khoản. Hãy sao chép UID đó vào `OWNER_ZALO_ID`, sau đó khởi động lại bot để nhận quyền owner.

---

## ▶️ Khởi chạy

### Chạy trực tiếp

```bash
node zalo.js
```

### Chạy bằng npm

Nếu `package.json` đã khai báo script `start`:

```bash
npm start
```

Khi terminal hiển thị:

```text
══════════════════════════════════════
       MT ZALO đã sẵn sàng!
══════════════════════════════════════
```

Bot đã khởi động thành công và sẵn sàng nhận tin nhắn.

---

## 🔁 Quy trình khởi tạo

Bot sẽ lần lượt thực hiện:

1. Kiểm tra và cài đặt package nếu cần
2. Khởi tạo database
3. Đăng nhập bằng session hoặc mã QR
4. Khởi tạo Zalo adapter
5. Tạo bot instance
6. Tải danh sách command
7. Khởi tạo command router
8. Đăng ký handlers
9. Khởi động dashboard

---

## 🛑 Tắt bot an toàn

Nhấn tổ hợp phím:

```text
Ctrl + C
```

Bot sẽ tự động:

1. Đóng dashboard
2. Dừng listener
3. Ghi dữ liệu còn lại vào database
4. Đóng các kết nối
5. Thoát tiến trình an toàn

Hệ thống cũng xử lý tín hiệu `SIGINT` và `SIGTERM`.

---

## 📁 Cấu trúc dự án

```text
BOT-ZALO/
├── zalo.js                  # File khởi động chính
├── server.js                # HTTP Dashboard
├── package.json             # Thông tin và dependencies
├── package-lock.json        # Khóa phiên bản dependencies
├── .env                     # Biến môi trường (không commit)
├── .env.example             # Cấu hình mẫu
│
├── App/
│   ├── Config.js            # Quản lý cấu hình
│   ├── Database.js          # Quản lý database
│   ├── Session.js           # Quản lý phiên đăng nhập
│   ├── ZcaAdapter.js        # Adapter kết nối Zalo
│   └── BotInstance.js       # Bot instance
│
├── Core/
│   ├── CommandLoader.js     # Tải command
│   ├── CommandRouter.js     # Điều hướng command
│   └── Commands/            # Danh sách lệnh
│
├── Handlers/
│   └── Core.js              # Xử lý sự kiện chính
│
├── Utils/
│   └── Logger.js            # Hệ thống ghi log
│
├── data/                    # Dữ liệu của bot
└── session/                 # Session đăng nhập
```

---

## 🔄 Auto Reconnect

Khi kết nối bị gián đoạn, bot sẽ tự động thử lại với thời gian chờ tăng dần:

|              Lần thử |   Thời gian chờ |
| -------------------: | --------------: |
|                    1 |   Khoảng 3 giây |
|                    2 | Khoảng 5,4 giây |
|    Các lần tiếp theo |        Tăng dần |
| Thời gian chờ tối đa |         60 giây |
|      Tổng số lần thử |          12 lần |

Cơ chế này giúp hạn chế việc gửi yêu cầu liên tục khi mạng hoặc máy chủ gặp sự cố.

---

## ⚡ Tối ưu cài đặt package

Hệ thống hỗ trợ:

* Ưu tiên `npm ci` khi có `package-lock.json`
* Bỏ qua audit và fund trong quá trình tự động cài đặt
* Tối ưu số lượng kết nối song song
* Hỗ trợ registry tùy chỉnh

Đổi registry npm:

```bash
npm config set registry https://registry.npmmirror.com
```

Khôi phục registry chính thức:

```bash
npm config set registry https://registry.npmjs.org
```

---

## 🔒 Lưu ý bảo mật

Không đưa những file sau lên GitHub:

```gitignore
.env
session/
qr.png
data/
node_modules/
*.log
```

Bạn nên tạo file `.env.example` để hướng dẫn cấu hình nhưng không chứa UID, session, token hoặc thông tin đăng nhập thật.

> Không chia sẻ file session hoặc mã QR đăng nhập cho người khác.

---

## 📝 Ghi chú

* Dự án sử dụng **ES Module** với cấu hình `"type": "module"`.
* Nên giữ lại `package-lock.json` để bảo đảm phiên bản dependencies nhất quán.
* Nếu file khởi động thực tế là `index.js`, hãy thay `zalo.js` trong hướng dẫn bằng `index.js`.
* Kiểm tra kỹ file `.gitignore` trước khi push source lên repository công khai.

---

## 👨‍💻 Tác giả

<div align="center">

### MT ZALO

**Zalo Bot • Hệ thống thời gian thực**

Nếu dự án hữu ích, bạn có thể tặng repository một ⭐ để ủng hộ!

</div>
