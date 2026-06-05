import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/index.css'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Sighup.jsx'
import NotFound from './pages/NotFound.jsx'
import Chat from './pages/Chat.jsx'
import ProtectedRoute from './layout/ProtectedRoute.jsx'
import User from './pages/User.jsx'
import Discovery from './pages/Discovery.jsx'
import Document from './pages/Document.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />}/>
        <Route path='/discovery' element={<Discovery />}></Route>
        <Route path='/document' element={<Document />}></Route>
        <Route path='/chat' element={<ProtectedRoute><Chat /><ProtectedRoute /></ProtectedRoute>}/>
        <Route path='/user' element={<ProtectedRoute><User /><ProtectedRoute /></ProtectedRoute>}/>

        <Route path="/" element={<Home />} />
        <Route path='/*' element={<NotFound />}/>
        
        {/* <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
