<div align="center">

# 🏋️ 健身工作坊 GreenForce Fitness

**東吳大學資料庫設計課程期末專題 — 以健身中心為主題的全端網站**

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18-000000?logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-4a9268)

<img src="./picture/首頁.png" width="800" alt="首頁截圖"/>

</div>

---

## ✨ 功能特色

| 功能 | 說明 |
|------|------|
| 🏠 **Hero 首頁** | 全螢幕背景、統計數字列（教練數／課程類別／器材品項）、教練卡片 hover 特效、CTA 行動呼籲 |
| 📚 **5 大課程介紹** | 上肢／下肢／核心／有氧／瑜伽，共 13 支子課程，各附動作說明與 YouTube 示範影片連結 |
| 👨‍🏫 **教練個人頁** | 4 位教練獨立頁面，含照片、職稱、專業背景與課程費用 |
| 🛒 **健身器材購物** | 12 件商品、5 類分類篩選、購物車側欄（增減數量／刪除）、結帳確認 Modal |
| 📦 **訂單歷史紀錄** | 即時從資料庫撈取所有訂單，顯示商品清單、數量、單價、總金額與時間 |
| 📋 **意見回饋問卷** | 8 個欄位的多項式問卷，送出後真正寫入 SQLite，含彩色滿意度標籤頁面 |
| 🔐 **會員登入／註冊** | 深色霓虹綠主題，XHR 非同步驗證，帳號密碼持久化至資料庫 |
| 🎨 **統一設計系統** | 全站共用 `main.css`，深綠色系 + `backdrop-filter` 毛玻璃 sticky header |

---

## 🛠️ 技術堆疊

| 層級 | 技術 | 說明 |
|------|------|------|
| 前端 | HTML5、CSS3 | 共用設計系統 `/css/main.css`（變數、元件、版型） |
| 字型 | Google Fonts | Inter（英文）、Noto Sans TC（中文） |
| 後端 | Node.js + Express.js | RESTful API，監聽 port 3000 |
| 資料庫 | SQLite3 | 輕量嵌入式，自動建表，無需額外安裝資料庫伺服器 |
| 套件 | `express ^4.18.2`、`sqlite3 ^5.1.7` | 見 `class_3_for_sqlite/package.json` |

---

## 🚀 快速啟動

### 前置條件

- [Node.js](https://nodejs.org/) v18 以上
- npm（隨 Node.js 一起安裝）

### 安裝與啟動

```bash
# 1. Clone 專案
git clone https://github.com/Yuchen1222/fitness-fullstack-webapp.git
cd fitness-fullstack-webapp

# 2. 進入後端目錄並安裝依賴
cd class_3_for_sqlite
npm install

# 3. 啟動伺服器
node index.js
# → Express app listening at http://localhost:3000
```

開啟瀏覽器訪問：

```
http://localhost:3000
```

> **Port 衝突？** 執行 `lsof -ti:3000 | xargs kill` 終止佔用程序後再重啟。

> **資料庫**：首次啟動會自動建立 `test_user.db` 與所有資料表，無需手動設定。

---

## 📸 頁面截圖

<table>
  <tr>
    <td align="center"><b>專業課程介紹</b></td>
    <td align="center"><b>健身器材商店</b></td>
  </tr>
  <tr>
    <td><img src="./picture/專業課程介紹.png" width="380"/></td>
    <td><img src="./picture/專業健身器材.png" width="380"/></td>
  </tr>
  <tr>
    <td align="center"><b>購物車</b></td>
    <td align="center"><b>訂單歷史紀錄</b></td>
  </tr>
  <tr>
    <td><img src="./picture/購物車.png" width="380"/></td>
    <td><img src="./picture/訂單歷史紀錄.png" width="380"/></td>
  </tr>
  <tr>
    <td align="center"><b>意見回饋問卷</b></td>
    <td align="center"><b>登入頁面</b></td>
  </tr>
  <tr>
    <td><img src="./picture/問卷.png" width="380"/></td>
    <td><img src="./picture/登入.png" width="380"/></td>
  </tr>
</table>

---

## 📄 頁面說明

### 🏠 首頁
**路由：** `http://localhost:3000` 或 `/start/start1.html`

- 全螢幕 Hero 區（背景圖 + 深色漸層遮罩）
- 統計數字列（4+ 位教練、5 大課程、12+ 件器材、100% 滿意度）
- 教練團隊卡片（hover 上浮效果）
- 特色說明區（深綠背景）
- CTA 行動呼籲區塊（立即預約 / 瀏覽課程）

### 👤 關於我們
**路由：** `/index1.html`

- 品牌使命說明
- 4 位教練介紹卡片，各附連結至個人頁面

### 📚 課程介紹
**路由：** `/class/course.html`

5 大課程類別，每類含圖示、說明與子課程連結：

| 類別 | 子課程 | 費用 |
|------|--------|------|
| 上肢訓練 💪 | 肩膀、手臂、背部 | NT$ 500 / 小時 |
| 下肢訓練 🦵 | 大腿、小腿、臀部 | NT$ 500 / 小時 |
| 核心訓練 🧱 | 腹部、腰背 | NT$ 800 / 小時 |
| 有氧訓練 🏃 | 慢跑、跳繩 | NT$ 600 / 小時 |
| 瑜伽伸展 🧘 | 瑜伽、普拉提、伸展 | NT$ 600 / 小時 |

各子頁面包含動作名稱、說明文字與 YouTube 示範影片連結。

### 👨‍🏫 教練介紹

每位教練有獨立頁面，包含照片、職稱與專業背景：

| 教練 | 職稱 | 專長 |
|------|------|------|
| Johnny 醫師 | 營養師 | 個人化飲食計劃、營養諮詢 |
| Yuchen 教練 | 有氧運動專家 | 心肺訓練、有氧燃脂 |
| Ethan 教練 | 重量訓練專家 | 力量訓練、肌肉塑造 |
| Henry 教練 | 健身教練 | 全方位體能訓練 |

### 🛒 器材購買
**路由：** `/shop.html`

- 商品卡片網格（12 件器材）
- 分類篩選 Tab（全部／上肢／下肢／有氧／核心／瑜伽）
- 購物車側欄（可增減數量、刪除商品、即時計算總金額）
- 結帳確認 Modal（填入帳號，送出後 POST 至後端寫入資料庫）
- 結帳成功後可直接跳轉訂單紀錄頁

### 📦 訂單歷史
**路由：** `/orders.html`

- 從 `/orders` API 取得所有訂單並動態渲染
- 顯示：訂單編號、帳號、商品清單（名稱／數量／單價）、總金額、下單時間

### 📬 聯絡我們
**路由：** `/connection/connection1.html`

- 電話、Email、地址資訊卡片
- 連結至意見回饋問卷與問卷紀錄頁

### 📋 意見回饋
**路由：** `/connection/comment.html`

問卷欄位：到訪日期、使用時數、使用器材（複選）、器材滿意度（1–5）、課程（複選）、教學品質（1–5）、年齡層、自由意見。送出後真正存入 SQLite 資料庫。

### 📊 問卷紀錄
**路由：** `/feedbacks.html`

顯示所有問卷，含彩色滿意度標籤（綠／黃／紅）、器材與課程標籤、意見內容。

### 🔐 登入 / 註冊
**路由：** `/loginpage`（登入）、`/user`（註冊）

- 深黑背景 + 霓虹綠邊框發光動畫
- 登入：XHR POST 至 `/login`，驗證成功跳轉首頁
- 註冊：XHR POST 至 `/addUser`，寫入資料庫後跳轉登入頁

---

## 🏗️ 系統架構

### 資料庫 ER 圖

```mermaid
erDiagram
    USER {
        string 帳號 PK "主鍵"
        string 信箱
        string 密碼
    }
    ORDERS {
        int    id     PK "AUTOINCREMENT"
        string 帳號   FK "對應 USER.帳號"
        text   商品清單   "JSON 字串"
        int    總金額
        text   時間
    }
    FEEDBACK {
        int    id       PK "AUTOINCREMENT"
        text   到訪日期
        text   使用時數
        text   使用器材
        text   器材滿意度
        text   參加課程
        text   教學品質
        text   年齡層
        text   意見
        text   時間
    }

    USER ||--o{ ORDERS : "下單"
```

### 前後端架構

```
瀏覽器（HTML / CSS / Vanilla JS）
        │  XHR / form submit
        ▼
Express.js（port 3000）
        │
        ├── 靜態服務  ../（根目錄所有 HTML）
        ├── 靜態服務  views/（Login.html, Sign.html）
        │
        ├── GET  /              → start/start1.html
        ├── GET  /loginpage     → views/Login.html
        ├── GET  /user          → views/Sign.html
        │
        ├── POST /login         → 驗證帳號密碼
        ├── POST /addUser       → 新增使用者
        ├── POST /order         → 建立訂單
        ├── POST /feedback      → 提交問卷
        │
        ├── GET  /users         → JSON
        ├── GET  /orders        → JSON
        └── GET  /feedbacks     → JSON
              │
              ▼
        SQLite3（test_user.db）
        ┌─────────┬──────────┬──────────┐
        │  user   │  orders  │ feedback │
        └─────────┴──────────┴──────────┘
```

### 專案結構

```
fitness-fullstack-webapp/
├── css/
│   └── main.css                # 全站共用設計系統
├── start/
│   ├── start1.html             # 首頁
│   └── *.jpg / *.png           # 首頁圖片資源
├── class/
│   ├── course.html             # 課程總覽
│   ├── upper1–3.html           # 上肢訓練
│   ├── lower1–3.html           # 下肢訓練
│   ├── main1–2.html            # 核心訓練
│   ├── air1–2.html             # 有氧訓練
│   └── other1–3.html           # 瑜伽伸展
├── coach/
│   ├── Johnny.html             # 營養師頁面
│   ├── Yuchen.html             # 有氧教練頁面
│   ├── Ethan.html              # 重量訓練教練頁面
│   ├── Henry.html              # 健身教練頁面
│   └── *.jpg                   # 教練照片
├── connection/
│   ├── connection1.html        # 聯絡我們
│   └── comment.html            # 意見回饋問卷
├── class_3_for_sqlite/
│   ├── index.js                # Express 伺服器（所有路由與 DB 邏輯）
│   ├── package.json
│   ├── test_user.db            # SQLite 資料庫（自動生成）
│   └── views/
│       ├── Login.html          # 登入頁（深色主題）
│       ├── Sign.html           # 註冊頁（深色主題）
│       └── user.html           # 使用者資料頁
├── picture/                    # 網站截圖（README 用）
├── index1.html                 # 關於我們
├── shop.html                   # 器材購買（含購物車）
├── orders.html                 # 訂單歷史紀錄
└── feedbacks.html              # 問卷回饋紀錄
```

---

## 📡 API Reference

後端位於 `class_3_for_sqlite/index.js`，監聽 **port 3000**。

### 使用者

#### `POST /addUser` — 新增使用者
```json
// Request Body
{ "帳號": "user01", "信箱": "user01@example.com", "密碼": "password123" }

// Response：成功時直接 redirect 到 /loginpage
```

#### `POST /login` — 登入驗證
```json
// Request Body
{ "帳號": "user01", "密碼": "password123" }

// 成功 Response (200)
{ "success": true, "message": "Login successful.", "user": { "帳號": "user01", ... } }

// 失敗 Response (401)
{ "success": false, "message": "Invalid credentials." }
```

#### `GET /users` — 取得所有使用者
```json
// Response (200)
{ "users": [ { "帳號": "user01", "信箱": "user01@example.com" }, ... ] }
```

---

### 訂單

#### `POST /order` — 建立訂單
```json
// Request Body
{
  "帳號": "user01",
  "商品清單": [
    { "name": "可調式啞鈴組", "qty": 1, "price": 3800 },
    { "name": "折疊跑步機",   "qty": 1, "price": 18000 }
  ],
  "總金額": 21800
}

// Response (200)
{ "success": true, "id": 5 }
```

#### `GET /orders` — 取得所有訂單
```json
// Response (200)
{
  "orders": [
    {
      "id": 5,
      "帳號": "user01",
      "商品清單": "[{\"name\":\"可調式啞鈴組\",\"qty\":1,\"price\":3800}]",
      "總金額": 21800,
      "時間": "2024/12/20 14:30:00"
    }
  ]
}
```

---

### 問卷

#### `POST /feedback` — 提交意見回饋
```json
// Request Body
{
  "到訪日期": "2024-12-20",
  "使用時數": "2",
  "使用器材": "跑步機,啞鈴",
  "器材滿意度": "5",
  "參加課程": "有氧訓練,核心訓練",
  "教學品質": "4",
  "年齡層": "20-29",
  "意見": "設備很新，教練很專業！"
}

// Response (200)
{ "success": true, "id": 12 }
```

#### `GET /feedbacks` — 取得所有問卷
```json
// Response (200)
{
  "feedbacks": [
    {
      "id": 12,
      "到訪日期": "2024-12-20",
      "器材滿意度": "5",
      "意見": "設備很新，教練很專業！",
      "時間": "2024/12/20 15:00:00"
    }
  ]
}
```

---

## 🎨 設計系統

全站共用 `/css/main.css`，定義統一的設計語言：

### 色彩

| 用途 | CSS 變數 | 色碼 |
|------|----------|------|
| 主色深綠 | `--color-primary` | `#1D3124` |
| 強調綠 | `--color-accent` | `#4a9268` |
| 鼠尾草綠 | `--color-sage` | `#BACEC1` |
| 頁面底色 | `--color-bg` | `#f4f7f5` |
| 登入頁背景 | — | `#0a1510` |

### 元件清單

| 元件 class | 說明 |
|-----------|------|
| `site-header` | 深色 sticky header，`backdrop-filter` 毛玻璃效果 |
| `main-nav` | 白色連結，active/hover 半透明背景 |
| `page-hero` | 全寬深綠漸層 banner |
| `card` | 白底圓角卡片，hover 上浮 + 加深陰影 |
| `btn-primary` | 主要操作按鈕（深綠底） |
| `btn-outline` | 次要操作按鈕（透明底綠框） |
| `exercise-card` | 課程子頁動作卡片（左側綠色邊線） |
| `form-group` | 統一表單欄位樣式 |

---

## ❓ FAQ

**Q1. 啟動後瀏覽器顯示「無法連線」？**
> 確認你是在 `class_3_for_sqlite/` 目錄下執行 `node index.js`，並開啟 `http://localhost:3000`。直接用瀏覽器開 HTML 檔案會因缺少後端而無法使用資料庫功能。

**Q2. Port 3000 被佔用怎麼辦？**
> 執行 `lsof -ti:3000 | xargs kill` 終止佔用程序，再重新啟動伺服器。

**Q3. 資料庫是否需要手動初始化？**
> 不需要。`index.js` 啟動時會自動執行 `CREATE TABLE IF NOT EXISTS`，第一次啟動即自動建表。

**Q4. 結帳後訂單在哪裡查看？**
> 結帳成功後可點選跳轉按鈕，或直接開啟 `/orders.html`（頁面會向 `/orders` API 取資料）。

**Q5. 問卷送出後看不到紀錄？**
> 確認伺服器仍在運行，再開啟 `/feedbacks.html`，頁面向 `/feedbacks` API 動態撈取資料並渲染。

---

## 👥 團隊成員

| 成員 | 負責頁面 |
|------|---------|
| 宇晨 | 有氧訓練、首頁、設計系統 |
| 祥偉 | 重量訓練、器材商店 |
| 紀宇 | 下肢訓練、訂單系統 |
| 鶴章 | 核心訓練、意見回饋 |
| Johnny | 營養諮詢、登入／註冊、後端 API |

---

## 📄 License

本專題程式碼以 [MIT License](LICENSE) 授權釋出。

---

<div align="center">

© 2024 健身工作坊 GreenForce Fitness · 東吳大學資料庫設計課程期末專題

</div>
