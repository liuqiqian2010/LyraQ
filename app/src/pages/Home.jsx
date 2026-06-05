import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import Header from '../layout/Header'
import '../styles/Home.css'


function Home() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', backgroundColor: '#F5F9FF', height: 'auto'}}>
      {Header()}
      <div style={{display: 'grid', justifyContent: 'center', marginTop: '40px', height: '100%'}}>
        <img src={logo} alt="logo" style={{height: '300px', alignSelf: 'center'}}/>
        <div style={{textAlign: 'center', fontSize: '2rem'}}>
          星渠 <br/>
          LyraQ <br />
        </div>
        <Link to="/chat" className='go-chat-btn'>
          开始聊天
        </Link>
      </div>
    </div>
  )
}

export default Home
