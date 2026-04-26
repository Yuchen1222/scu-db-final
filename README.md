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
| 🏠 **Hero 首頁** | 全螢幕背景、統計數字列、教練卡片、CTA 行動呼籲 |
| 📚 **5 大課程介紹** | 上肢／下肢／核心／有氧／瑜伽，各附 YouTube 示範影片 |
| 👨‍🏫 **教練個人頁** | 4 位教練獨立頁面，含照片、職稱與專業背景 |
| 🛒 **健身器材購物** | 12 件商品、分類篩選、購物車側欄、結帳確認 |
| 📦 **訂單歷史紀錄** | 顯示所有訂單（商品清單、金額、時間） |
| 📋 **意見回饋問卷** | 多欄位問卷送出後真正存入 SQLite 資料庫 |
| 🔐 **會員登入／註冊** | 深色霓虹風格，XHR 驗證，資料持久化至 DB |
| 🎨 **統一設計系統** | 全站共用 `main.css`，深綠主題 + 毛玻璃 sticky header |

---

## 🚀 快速啟動

```bash
# 1. 進入後端目錄
cd class_3_for_sqlite

# 2. 安裝依賴（第一次使用）
npm install

# 3. 啟動伺服器
node index.js
```

開啟瀏覽器訪問：

```
http://localhost:3000
```

> **Port 衝突？** 執行 `lsof -ti:3000 | xargs kill` 後再重啟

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

## 🏗️ 系統架構

### 資料庫 ER 圖

```mermaid
erDiagram
    USER {
        string account PK "帳號"
        string email      "信箱"
        string password   "密碼"
    }
    ORDERS {
        int      id       PK "訂單 ID"
        string   account  FK "帳號"
        json     items       "商品清單（JSON）"
        int      total       "總金額"
        datetime created_at  "建立時間"
    }
    FEEDBACK {
        int      id               PK "問卷 ID"
        date     visit_date          "到訪日期"
        int      hours               "使用時數"
        string   equipment           "使用器材"
        int      equipment_rating    "器材滿意度"
        string   courses             "參加課程"
        int      teaching_rating     "教學品質"
        string   age_group           "年齡層"
        text     comment             "自由意見"
        datetime created_at          "提交時間"
    }

    USER ||--o{ ORDERS : "下單"
```

### 前後端架構

```
瀏覽器（HTML / CSS / JS）
        │  XHR / form POST
        ▼
Express.js（port 3000）
        │
        ├── GET  靜態頁面（views/）
        ├── POST /login、/addUser
        ├── POST /order、/feedback
        └── GET  /orders、/feedbacks（JSON）
              │
              ▼
         SQLite3（test_user.db）
         ┌──────────┬─────────┬──────────┐
         │  user    │ orders  │ feedback │
         └──────────┴─────────┴──────────┘
```

### 專案結構

```
scu-db-final/
├── css/
│   └── main.css                # 全站共用設計系統（變數、元件、版型）
├── start/
│   └── start1.html             # 首頁（主要入口）
├── class/
│   ├── course.html             # 課程總覽
│   ├── upper1–3.html           # 上肢訓練
│   ├── lower1–3.html           # 下肢訓練
│   ├── main1–2.html            # 核心訓練
│   ├── air1–2.html             # 有氧訓練
│   └── other1–3.html           # 瑜伽伸展
├── coach/
│   ├── Johnny.html / Yuchen.html / Ethan.html / Henry.html
├── connection/
│   ├── connection1.html        # 聯絡我們
│   └── comment.html            # 意見回饋問卷
├── class_3_for_sqlite/
│   ├── index.js                # Express 伺服器主程式
│   ├── package.json
│   ├── test_user.db            # SQLite 資料庫
│   └── views/                  # 伺服器渲染頁面
├── picture/                    # 網站截圖
├── shop.html                   # 器材購買（含購物車）
├── orders.html                 # 訂單歷史紀錄
└── feedbacks.html              # 問卷回饋紀錄
```

---

## 📡 API Reference

後端位於 `class_3_for_sqlite/index.js`，監聽 **port 3000**。

### 路由列表

| 方法 | 路由 | 說明 |
|------|------|------|
| `GET` | `/` | 跳轉至首頁 |
| `GET` | `/loginpage` | 登入頁面 |
| `GET` | `/user` | 註冊頁面 |
| `POST` | `/addUser` | 新增使用者 |
| `POST` | `/login` | 驗證帳號密碼 |
| `GET` | `/users` | 取得所有使用者（JSON） |
| `GET` | `/orders` | 取得所有訂單（JSON） |
| `POST` | `/order` | 建立新訂單 |
| `GET` | `/feedbacks` | 取得所有問卷（JSON） |
| `POST` | `/feedback` | 提交意見回饋問卷 |

### 資料表結構

| 資料表 | 欄位 |
|--------|------|
| `user` | 帳號、信箱、密碼 |
| `orders` | id、帳號、商品清單（JSON）、總金額、時間 |
| `feedback` | id、到訪日期、使用時數、使用器材、器材滿意度、參加課程、教學品質、年齡層、意見、時間 |

---

## 🎨 設計系統

全站共用 `/css/main.css`，統一設計語言：

### 色彩

| 用途 | 色碼 | 預覽 |
|------|------|------|
| 主色深綠 | `#1D3124` | 🟢 |
| 強調綠 | `#4a9268` | 🟩 |
| 鼠尾草綠 | `#BACEC1` | 🪴 |
| 頁面底色 | `#f4f7f5` | ⬜ |
| 登入頁背景 | `#0a1510` | ⬛ |

### 元件

- `site-header` — 深色 sticky header，`backdrop-filter` 毛玻璃效果
- `page-hero` — 全寬深綠漸層 banner
- `card` — 白底圓角卡片，hover 上浮 + 加深陰影
- `btn-primary / btn-outline` — 統一按鈕樣式
- `exercise-card` — 課程子頁動作卡片（左側綠色邊線）
- `form-group` — 統一表單欄位樣式

---

## ❓ FAQ

**Q1. 啟動後瀏覽器顯示「無法連線」？**
> 確認你是在 `class_3_for_sqlite/` 目錄下執行 `node index.js`，並開啟 `http://localhost:3000`（注意不是開啟 HTML 檔案本身）。

**Q2. port 3000 被佔用怎麼辦？**
> 執行 `lsof -ti:3000 | xargs kill` 終止佔用程序，再重新啟動伺服器。

**Q3. 資料庫是否需要手動初始化？**
> 不需要。伺服器首次啟動時會自動建立 `test_user.db` 與三張資料表（`user`、`orders`、`feedback`）。

**Q4. 結帳後訂單在哪裡查看？**
> 結帳成功後可點選跳轉按鈕，或直接開啟 `http://localhost:3000/orders`（需伺服器運行中）或靜態的 `/orders.html`。

**Q5. 問卷資料如何查看？**
> 開啟 `/feedbacks.html`，頁面會向後端 `/feedbacks` 取得所有問卷紀錄並渲染。

---

## 💰 課程費用

| 課程 | 費用 |
|------|------|
| 上肢課程 💪 | NT$ 500 / 小時 |
| 下肢課程 🦵 | NT$ 500 / 小時 |
| 核心課程 🧱 | NT$ 800 / 小時 |
| 有氧課程 🏃 | NT$ 600 / 小時 |
| 瑜伽伸展 🧘 | NT$ 600 / 小時 |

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
