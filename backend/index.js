const path = require('path');
const fs = require('fs');

// 获取可写入的根目录（pkg 环境下指向 exe 所在目录，否则保持原样）
function getWritableDir() {
  if (process.pkg) {
    // pkg 打包后，process.execPath 是 exe 的真实路径
    return path.dirname(process.execPath);
  } else {
    // 开发环境下，使用当前工作目录
    return process.cwd();
  }
}

const express = require('express');
const cors = require('cors');
const { Database } = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const multer = require('multer');

const app = express();
app.use(cors());
app.use(express.json());

// 开放静态文件访问（让默认头像可以访问）
app.use('/api/files', express.static(path.join(__dirname, 'uploads')));

// JWT秘钥
const SECRET_KEY = 'react-login-secret-2026';

// 文件夹初始化
const baseDir = process.pkg ? path.dirname(process.execPath) : __dirname;
const uploadDir = path.join(baseDir, 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 文件上传配置
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const suffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + suffix + path.extname(file.originalname));
  }
});
// 仅允许图片，限制2MB
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const imgType = ['image/jpeg','image/jpg','image/png','image/gif'];
    if(imgType.includes(file.mimetype)) cb(null, true);
    else cb(new Error('仅支持jpg/png/gif图片'));
  }
});

// 数据库连接
const db = new Database('./database.db', err => {
  err ? console.log(err.message) : console.log('SQLite连接成功');
});

// 用户表
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    icon TEXT NOT NULL
  )
`);

// JWT鉴权中间件
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: '未登录' });
  try {
    req.user = jwt.verify(token, SECRET_KEY);
    next();
  } catch {
    return res.status(401).json({ error: 'token无效或过期' });
  }
};

// 注册
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  db.get('SELECT * FROM users WHERE username = ?', [username], (_, row) => {
    if(row) return res.json({ success: false, msg: '用户名已存在' });
    db.run('INSERT INTO users (username,password,icon) VALUES (?,?,?)',
      [username, password, 'user-icons/default.bmp'],
      () => res.json({ success: true, msg: '注册成功' })
    );
  });
});

// 登录
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  db.get('SELECT * FROM users WHERE username=? AND password=?',[username,password],(_,row)=>{
    if(!row) return res.json({success:false,msg:'账号或密码错误'});
    const token = jwt.sign({userId:row.id,username:row.username},SECRET_KEY,{expiresIn:'2h'});
    res.json({
      success:true,
      msg:'登录成功',
      token,
      userInfo:{id:row.id,username:row.username,icon:row.icon}
    });
  });
});

// 获取个人信息（含头像）
app.get('/api/user/info', authMiddleware, (req, res) => {
  const uid = req.user.userId;
  db.get('SELECT id,username,icon FROM users WHERE id=?',[uid],(_,row)=>{
    res.json({success:true,data:row});
  });
});

// 修改头像接口
app.post('/api/user/updateIcon', authMiddleware, upload.single('avatar'), (req, res) => {
  if(!req.file) return res.status(400).json({success:false,msg:'请上传图片'});
  const iconUrl = `/api/files/${req.file.filename}`;
  const userId = req.user.userId;
  // 更新数据库头像地址
  db.run('UPDATE users SET icon=? WHERE id=?',[iconUrl,userId],err=>{
    if(err) return res.json({success:false,msg:'头像更新失败'});
    res.json({success:true,msg:'头像修改成功',icon:iconUrl});
  });
});

// 通用文件上传
app.post('/api/upload', authMiddleware, upload.single('file'), (req, res) => {
  if(!req.file) return res.status(400).json({error:'请选择文件'});
  const fileUrl = `/api/files/${req.file.filename}`;
  res.json({success:true,data:{originalName:req.file.originalname,fileName:req.file.filename,size:req.file.size,url:fileUrl}});
});

// 访问文件
app.get('/api/files/:filename', (req, res) => {
  const filePath = path.join(__dirname,'uploads',req.params.filename);
  const safePath = path.join(__dirname,'uploads');
  if(!filePath.startsWith(safePath)) return res.status(403).json({error:'禁止访问'});
  res.sendFile(filePath,err=>{
    if(err) res.status(404).json({error:'文件不存在'});
  });
});

app.listen(3001, () => {
  console.log('后端运行：http://localhost:3001');
});
