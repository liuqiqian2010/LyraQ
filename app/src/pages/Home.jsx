import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import Header from '../layout/Header'
import '../styles/Home.css'


function Home() {
  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <link rel="stylesheet" href="./styles/Home.css"/>
      {Header()}
      <div style={{display: 'grid', justifyContent: 'center', marginTop: '40px'}}>
        <img src={logo} alt="logo" style={{height: '300px', alignSelf: 'center'}}/>
        <div style={{textAlign: 'center', fontSize: '2rem'}}>
          L N T <br />
        </div>
        <Link to="/chat" className='go-chat-btn'>
          开始聊天
        </Link>
      </div>
    </div>
  )
}

export default Home
