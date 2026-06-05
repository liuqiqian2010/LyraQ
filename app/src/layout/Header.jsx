import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import "../styles/Header.css"

function Header() {
  const token = localStorage.getItem("token");
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || '{}')
  // console.log(userInfo.icon)

  return (
    <header>
      {/* 标题 */}
      <img src={logo} alt="" style={{height: 40, width: 'auto', marginTop: '5px'}}/>
      <div>
        <Link to="/" className="title" style={{}}>星渠 · LyraQ</Link>
      </div>
      {/* 导航栏 */}
      <div className='nav' style={{display: 'flex', justifyContent: 'space-evenly'}}>
        <Link to="/discovery" className='nav-button'>
          <i className="fa-regular fa-compass header-icon"></i>&nbsp; 发现
        </Link>
        <a href="https://github.com/liuqiqian2010/LyraQ" className='nav-button'>
          <i className="fa-solid fa-download header-icon"></i>&nbsp; 下载
        </a>
        <Link to="/document" className='nav-button'>
          <i className="fa-regular fa-file header-icon"></i>&nbsp; 文档
        </Link>
      </div>
      { token? (
        <>
          <div></div>
          <Link to='/user' className='user-ifmt'>
            <p>{userInfo.username}</p>
            <img src={`http://localhost:3001/api/files/${userInfo.icon}`} style={{height: 40, width: 'auto', marginTop: '5px', borderRadius: '20px'}} alt=''/>
          </Link>
        </>
      ) : (
        <>
          {/* 登录注册按钮 */}
          <Link to="/login" className="go-login-button">
            <i className="bi bi-box-arrow-in-right"></i>
            &nbsp; 登录
          </Link>
          <Link to="/signup" className='go-signup-button'>
            注册
          </Link>
        </>
      )}
    </header>
  )
}

export default Header