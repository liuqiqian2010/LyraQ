const express = require('express');
const Database = require('better-sqlite3');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});
let userList = []

const db = new Database('./database.db', { verbose: null })

// db.exec(`DROP TABLE IF EXISTS logs;`);
db.exec(`
  CREATE TABLE IF NOT EXISTS logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    time INTEGER NOT NULL,
    username TEXT NOT NULL,
    content TEXT NOT NULL
  )
`);

const getLastMsg = db.prepare('SELECT * FROM logs ORDER BY id DESC LIMIT 1');
const insertMsg = db.prepare('INSERT INTO logs (time, username, content) VALUES (?, ?, ?)');
const updateMsg = db.prepare('UPDATE logs SET content = ? WHERE id = ?');
const getHistory = db.prepare('SELECT * FROM logs ORDER BY id ASC LIMIT 50');

io.on('connection', (socket) => {
  console.log('一个用户连接了:', socket.id);

  socket.on('join', (userdata) => {
    if (!userdata?.nickname) return;
    if (userList.includes(userdata.nickname)) return;

    socket.nickname = userdata.nickname;
    io.emit('notification', `${userdata.nickname} 加入了聊天室`);
    userList.push(userdata.nickname);
  })
  socket.on('disconnect', () => {
    if (socket.nickname) {
      io.emit('notification', `${socket.nickname} 离开了聊天室`)
      userList = userList.filter(name => name !== socket.nickname);
    }
  })
  socket.on('chatMessage', (content) => {
    if (!socket.nickname || !content?.trim()) return;
    const time = Math.floor(Date.now() / 1000);

    console.log(content)

    const lastRow = getLastMsg.get();
    if (
      lastRow &&
      lastRow.username === socket.nickname &&
      time - lastRow.time <= 300
    ) {
      // 同一个人，五分钟内，追加到上一条消息
      updateMsg.run(`${lastRow.content}\n${content.trim()}`, lastRow.id);
    } else {
      // 新消息
      insertMsg.run(time, socket.nickname, content.trim());
    }

    // 广播消息给所有客户端
    io.emit('chatMessage', {
      user: socket.nickname,
      content: content.trim(),
      time: time
    });
  })
  socket.on('history', () => {
    const rows = getHistory.all();
    socket.emit('history', rows);
  })
})

server.listen(3002, () => console.log('服务运行在 http://localhost:3002'));