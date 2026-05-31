import Header from "../layout/Header.jsx";
import '../styles/User.css'
import {useNavigate} from "react-router-dom";

function User() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || '{}')

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("userInfo");
    localStorage.removeItem("token");
    navigate('/')
  }

  return (
    <div style={{display: 'flex', flexDirection: 'column', backgroundColor: '#F5F9FF'}}>
      <Header />
      <div style={{display: 'grid', justifyContent: 'center', alignContent: 'center', marginTop: '100px'}}>
        <div className='user-ifmt-box'>
          <p>头像</p> <i></i> <img src={`http://localhost:3001/api/files/user-icons/default.bmp`} alt=""/>
          <p>昵称</p> <i></i> <div className='left-element'>{userInfo.username}</div>
          <p>ID</p> <i></i> <div className='left-element'>...</div>
          <p></p> <p></p> <p></p>
          <p></p> <button className='logout-button' onClick={logout}>退出登录</button> <p></p>

        </div>
      </div>
    </div>
  )
}

export default User;