const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = 3000;

app.use(express.static('views'));
app.use(express.static(path.join(__dirname, '..')));
app.use(express.json());

// ── 資料庫連線 ──
const dbPath = path.join(__dirname, 'test_user.db');
const db = new sqlite3.Database(dbPath);

db.run(`CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  帳號 TEXT,
  商品清單 TEXT,
  總金額 INTEGER,
  時間 TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  到訪日期 TEXT,
  使用時數 TEXT,
  使用器材 TEXT,
  器材滿意度 TEXT,
  參加課程 TEXT,
  教學品質 TEXT,
  年齡層 TEXT,
  意見 TEXT,
  時間 TEXT
)`);

// ── 頁面路由 ──
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'start', 'start1.html'));
});

app.get('/user', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'Sign.html'));
});

app.get('/loginpage', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'Login.html'));
});

// ── 使用者 API ──
app.get('/users', (req, res) => {
  db.all('SELECT * FROM user', (err, rows) => {
    if (err) {
      console.error('Error querying users:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    } else {
      res.json({ users: rows });
    }
  });
});

app.post('/addUser', (req, res) => {
  const { 帳號, 信箱, 密碼 } = req.body;
  db.run(
    'INSERT INTO user (帳號,信箱,密碼) VALUES (?, ?, ?)',
    [帳號, 信箱, 密碼],
    function(err) {
      if (err) {
        console.error('Error adding user:', err);
        res.status(500).json({ success: false, message: 'Internal server error.' });
      } else {
        res.redirect('/loginpage');
      }
    }
  );
});

app.post('/login', (req, res) => {
  const { 帳號, 密碼 } = req.body;
  db.get(
    'SELECT * FROM user WHERE 帳號 = ? AND 密碼 = ?',
    [帳號, 密碼],
    (err, row) => {
      if (err) {
        console.error('Error querying login:', err);
        res.status(500).json({ success: false, message: 'Internal server error.' });
      } else if (row) {
        res.json({ success: true, message: 'Login successful.', user: row });
      } else {
        res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }
    }
  );
});

// ── 訂單 API ──
app.post('/order', (req, res) => {
  const { 帳號, 商品清單, 總金額 } = req.body;
  const 時間 = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' });
  db.run(
    'INSERT INTO orders (帳號,商品清單,總金額,時間) VALUES (?,?,?,?)',
    [帳號 || '訪客', JSON.stringify(商品清單), 總金額, 時間],
    function(err) {
      if (err) {
        console.error('Error saving order:', err);
        res.status(500).json({ success: false });
      } else {
        res.json({ success: true, id: this.lastID });
      }
    }
  );
});

app.get('/orders', (req, res) => {
  db.all('SELECT * FROM orders ORDER BY id DESC', (err, rows) => {
    if (err) res.status(500).json({ error: 'Internal Server Error' });
    else res.json({ orders: rows });
  });
});

// ── 問卷 API ──
app.post('/feedback', (req, res) => {
  const f = req.body;
  const 時間 = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' });
  db.run(
    `INSERT INTO feedback (到訪日期,使用時數,使用器材,器材滿意度,參加課程,教學品質,年齡層,意見,時間)
     VALUES (?,?,?,?,?,?,?,?,?)`,
    [f.到訪日期, f.使用時數, f.使用器材, f.器材滿意度, f.參加課程, f.教學品質, f.年齡層, f.意見, 時間],
    function(err) {
      if (err) {
        console.error('Error saving feedback:', err);
        res.status(500).json({ success: false });
      } else {
        res.json({ success: true, id: this.lastID });
      }
    }
  );
});

app.get('/feedbacks', (req, res) => {
  db.all('SELECT * FROM feedback ORDER BY id DESC', (err, rows) => {
    if (err) res.status(500).json({ error: 'Internal Server Error' });
    else res.json({ feedbacks: rows });
  });
});

// ── 關閉資料庫 ──
process.on('exit', () => {
  db.close();
  console.log('SQLite connection closed');
});

app.listen(port, () => {
  console.log(`Express app listening at http://localhost:${port}`);
});
