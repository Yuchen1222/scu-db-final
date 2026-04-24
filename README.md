# 健身工作坊 GreenForce Fitness

> 東吳大學網頁設計課程期末專題 — 以健身中心為主題的全端網站

---

## 專案簡介

**健身工作坊**是一個功能完整的健身中心網站，包含課程介紹、教練介紹、器材購買（含購物車與訂單記錄）、會員登入／註冊、意見回饋問卷等功能，前端搭配統一的現代化設計系統，後端使用 Node.js + SQLite 實作資料庫功能。

---

## 技術堆疊

| 層級 | 技術 |
|------|------|
| 前端 | HTML5、CSS3（共用設計系統 `/css/main.css`） |
| 字型 | Google Fonts（Inter、Noto Sans TC） |
| 後端 | Node.js、Express.js |
| 資料庫 | SQLite3 |
| 套件 | `express ^4.18.2`、`sqlite3 ^5.1.7` |

---

## 快速啟動

```bash
# 進入後端目錄
cd class_3_for_sqlite

# 安裝依賴（第一次使用）
npm install

# 啟動伺服器
node index.js
```

伺服器啟動後開啟瀏覽器：

```
http://localhost:3000
```

> 若 port 3000 被佔用，先執行 `lsof -ti:3000 | xargs kill` 再重啟

---

## 專案結構

```
web-final-report-master/
├── css/
│   └── main.css                # 全站共用設計系統（變數、元件、版型）
├── start/
│   ├── start1.html             # 首頁（主要入口）
│   ├── LDE.png                 # 首頁 Hero 背景圖
│   ├── 宇晨_0.jpg、祥偉_0.jpg
│   ├── 紀宇_0.jpg、鶴章.jpg
│   └── Johnny.jpg
├── class/
│   ├── course.html             # 課程總覽
│   ├── upper1–3.html           # 上肢訓練（肩膀、手臂、背部）
│   ├── lower1–3.html           # 下肢訓練（大腿、小腿、臀部）
│   ├── main1–2.html            # 核心訓練（腹部、腰背）
│   ├── air1–2.html             # 有氧訓練（慢跑、跳繩）
│   └── other1–3.html           # 其他課程（瑜伽、普拉提、伸展）
├── coach/
│   ├── Johnny.html             # 營養師 Johnny
│   ├── Yuchen.html             # 有氧教練 Yuchen
│   ├── Ethan.html              # 重量訓練教練 Ethan
│   ├── Henry.html              # 健身教練 Henry
│   └── *.jpg                   # 教練照片
├── connection/
│   ├── connection1.html        # 聯絡我們
│   └── comment.html            # 意見回饋問卷（資料存入 DB）
├── class_3_for_sqlite/
│   ├── index.js                # Express 伺服器主程式
│   ├── package.json
│   ├── test_user.db            # SQLite 資料庫
│   └── views/
│       ├── Login.html          # 登入頁（深色主題）
│       ├── Sign.html           # 註冊頁（深色主題）
│       ├── start1.html         # 首頁（server views 版）
│       └── user.html           # 使用者資料管理頁
├── index1.html                 # 關於我們
├── start.html                  # 首頁（替代版）
├── shop.html                   # 器材購買（含購物車）
├── orders.html                 # 訂單歷史紀錄
└── feedbacks.html              # 問卷回饋紀錄
```

---

## 頁面說明

### 首頁
**路由：** `http://localhost:3000` 或 `/start/start1.html`

- 全螢幕 Hero 區（背景圖 + 漸層遮罩）
- 統計數字列（教練數、課程類別、器材品項）
- 教練團隊卡片（hover 上浮效果）
- 特色說明區（深綠背景）
- CTA 行動呼籲區塊

### 關於我們
**路由：** `/index1.html`

- 使命說明
- 4 位教練介紹卡片，各附連結至個人頁面

### 課程介紹
**路由：** `/class/course.html`

5 大課程類別，每類含圖示、說明與子課程連結按鈕：

| 類別 | 子課程 |
|------|--------|
| 上肢訓練 💪 | 肩膀、手臂、背部 |
| 下肢訓練 🦵 | 大腿、小腿、臀部 |
| 核心訓練 🧱 | 腹部、腰背 |
| 有氧訓練 🏃 | 慢跑、跳繩 |
| 瑜伽伸展 🧘 | 瑜伽、普拉提、伸展 |

各子頁面包含動作名稱、說明文字與 YouTube 示範影片連結。

### 教練介紹
每位教練有獨立頁面，包含照片、職稱與專業背景：

| 教練 | 職稱 | 專長 |
|------|------|------|
| Johnny 醫師 | 營養師 | 個人化飲食計劃、營養諮詢 |
| Yuchen 教練 | 有氧運動專家 | 心肺訓練、有氧燃脂 |
| Ethan 教練 | 重量訓練專家 | 力量訓練、肌肉塑造 |
| Henry 教練 | 健身教練 | 全方位體能訓練 |

### 器材購買
**路由：** `/shop.html`

- 商品卡片網格（12 件器材）
- 分類篩選（上肢／下肢／有氧／核心／瑜伽）
- 購物車側欄（可增減數量、刪除商品）
- 結帳確認視窗（填入帳號，送出後存入資料庫）
- 結帳成功可直接跳轉訂單紀錄

### 訂單歷史
**路由：** `/orders.html`

顯示所有訂單，包含訂單編號、帳號、商品清單（名稱/數量/單價）、總金額與時間。

### 聯絡我們
**路由：** `/connection/connection1.html`

- 電話、Email、地址資訊卡片
- 連結至意見回饋問卷與問卷紀錄

### 意見回饋
**路由：** `/connection/comment.html`

問卷欄位：到訪日期、使用時數、使用器材（複選）、器材滿意度、課程（複選）、教學品質、年齡層、自由意見。
送出後真正存入 SQLite 資料庫。

### 問卷紀錄
**路由：** `/feedbacks.html`

顯示所有問卷，含滿意度彩色標籤、器材與課程標籤、意見內容。

### 登入 / 註冊
**路由：** `/loginpage`（登入）、`/user`（註冊）

- 深黑背景 + 霓虹綠邊框發光動畫
- 登入：XHR POST 至 `/login`，驗證成功跳轉首頁
- 註冊：XHR POST 至 `/addUser`，寫入資料庫後跳轉登入頁

---

## 後端 API

後端位於 `class_3_for_sqlite/index.js`，監聽 **port 3000**。

### 資料表

| 資料表 | 欄位 |
|--------|------|
| `user` | 帳號、信箱、密碼 |
| `orders` | id、帳號、商品清單（JSON）、總金額、時間 |
| `feedback` | id、到訪日期、使用時數、使用器材、器材滿意度、參加課程、教學品質、年齡層、意見、時間 |

### 路由列表

| 方法 | 路由 | 說明 |
|------|------|------|
| GET | `/` | 跳轉至首頁 |
| GET | `/loginpage` | 登入頁面 |
| GET | `/user` | 註冊頁面 |
| GET | `/users` | 取得所有使用者（JSON） |
| POST | `/addUser` | 新增使用者 |
| POST | `/login` | 驗證帳號密碼 |
| GET | `/orders` | 取得所有訂單（JSON） |
| POST | `/order` | 建立新訂單 |
| GET | `/feedbacks` | 取得所有問卷（JSON） |
| POST | `/feedback` | 提交問卷 |

---

## 設計系統

全站共用 `/css/main.css`，定義統一的設計語言：

### 色彩

| 用途 | 色碼 |
|------|------|
| 主色深綠 | `#1D3124` |
| 強調綠 | `#4a9268` |
| 鼠尾草綠 | `#BACEC1` |
| 頁面底色 | `#f4f7f5` |
| 登入頁背景 | `#0a1510` |

### 元件

- `site-header` — 深色 sticky header，backdrop-filter 毛玻璃效果
- `main-nav` — 白色連結，active/hover 半透明背景
- `page-hero` — 全寬深綠漸層 banner
- `card` — 白底圓角卡片，hover 上浮 + 加深陰影
- `btn-primary / btn-outline` — 統一按鈕樣式
- `exercise-card` — 課程子頁動作卡片（左側綠色邊線）
- `form-group` — 統一表單欄位樣式

---

## 課程費用

| 課程 | 費用 |
|------|------|
| 上肢課程 | NT$ 500 / 小時 |
| 下肢課程 | NT$ 500 / 小時 |
| 核心課程 | NT$ 800 / 小時 |
| 有氧課程 | NT$ 600 / 小時 |
| 其他課程 | NT$ 600 / 小時 |

---

© 2024 健身工作坊. All rights reserved.
