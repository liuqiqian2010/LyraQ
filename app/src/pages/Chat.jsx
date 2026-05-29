import Header from '../layout/Header';
import '../styles/Chat.css'
import logo from '../assets/logo.png'
import userIcon from '../assets/default.png'
import { useEffect, useState, useRef } from 'react';
import io from 'socket.io-client';
import ReactMarkdown from 'react-markdown';


const socket = io('http://localhost:3002')

// 时间格式化
function transformTime(timestamp) {
  // 如果时间戳无效，直接返回空字符串，不报错
  if (!timestamp) return '';

  // 统一转成毫秒（兼容秒/毫秒）
  const time = new Date(Number(timestamp) > 1e12 ? timestamp : timestamp * 1000);

  // 防止 Invalid Date 报错
  if (isNaN(time.getTime())) return '';

  // 东八区格式化
  const offset = time.getTimezoneOffset() * 60000;
  const cnTime = new Date(time.getTime() + offset + 8 * 3600000);

  return cnTime.toISOString().slice(0, 19).replace('T', ' ');
}


function Chat() {
  
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || '{}')

  const [msgs, setMsgs] = useState(new Map([
    ['1779773602', {username: 'ababa', content: 'ababab'}]
  ]))

  const [inputValue, setInputValue] = useState('');
  
  const sendMessage = () => {
    if (!inputValue.trim()) return;
    socket.emit('chatMessage', inputValue);
    setInputValue('');
  };

  const msgContainerRef = useRef(null);

  const scrollToBottom = () => {
    const container = msgContainerRef.current;
    if (!container) return;

    // 判断是否在底部附近
    const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;

    if (isNearBottom) {
      container.scrollTop = container.scrollHeight;
    }
  }

  useEffect(() => {
    // console.log(userInfo.username)
    if (!userInfo?.username) return;

    socket.emit('join', { nickname: userInfo.username });
    socket.emit('history');

    socket.on('history', (historyMsgs) => {
      const map = new Map();
      historyMsgs.forEach(item => {
        map.set(item.time.toString(), {
          username: item.username,
          content: item.content,
          time: item.time
        });
      });
      setMsgs(map);
      scrollToBottom();
    });

    socket.on('chatMessage', (msg) => {
      console.log(msg)
      setMsgs(prev => {
        const newMap = new Map(prev);
        newMap.set(msg.time.toString(), msg);
        return newMap;
      });
      // console.log(msgs)
      scrollToBottom()
    })
    
    return () => {
      socket.off('chatMessage');
      socket.off('history');
    };
  }, [userInfo])

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <Header />

      <div style={{display: 'grid', justifyContent: 'center', alignContent: 'center', marginTop: '100px'}}>
        <div className="chat-box-container">
          <div className="server-list">
            <img src={logo} alt="" style={{height: 40, width: 'auto'}} />
          </div>
          <div className="chat-box">
            <div className='msg-container' ref={msgContainerRef}>
              {[...msgs].map(([timestamp, msg]) => 
              <div className='msg-pop' key={timestamp}>
                <img src={userIcon} className='user-icon'/> <i></i>
                <div style={{maxWidth: '500px', wordWrap: 'break-word'}}>
                  <div className='msg-ifmt'> {msg.username} • {transformTime(timestamp)} </div>
                  <div className='msg-content'>
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
              )}
              {/* <div ref={msgContainerRef } /> */}
            </div>

            <input
                type="text"
                className='input-box'
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button className='send-button' onClick={sendMessage}>
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat;