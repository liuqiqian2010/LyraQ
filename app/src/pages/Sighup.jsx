import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "../layout/Header"
import "../styles/LoginSignup.css"

function Signup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPwd: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, password, confirmPwd } = form;  

    if (!username || !password || !confirmPwd) {
      setError("请填写所有字段");
      return;
    }
    if (password !== confirmPwd) {
      setError("两次密码不一致");
      return;
    }
    if (password.length < 8) {
      setError("密码至少8位");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.msg);
      } else {
        alert("注册成功");
        navigate("/login");
      }
    } catch (err) {
      setError("服务器错误\n" + err);
    }
};

  return (
    <div style={{ display: "flex", flexDirection: "column", backgroundColor: "#F5F9FF" }}>
      <Header />
      <div style={{display: 'grid', justifyContent: 'center', alignContent: 'center', height: '100vh'}}>
        <div className="form-container">
          <div className="form-box">
            <div className="form-header">
              <h1>欢迎</h1>
              注册新账号
            </div>

            {error && <p className="error-text">{error}</p>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <i className="fas fa-user input-icon"></i>
                <input type="text" id="username" placeholder="用户名" className="form-control" value={form.username} onChange={handleChange}/>
              </div>
              <div className="form-group">
                <i className="fas fa-lock input-icon"></i>
                <input type="password" id="password" placeholder="密码" className="form-control" value={form.password} onChange={handleChange}/>
                {/*<button className="toggle-password" id="togglePassword" onClick={() => null}>*/}
                {/*  <i className="fas fa-eye"></i> /!*查看密码*!/*/}
                {/*</button>*/}
              </div>
              <div className="form-group">
                <i className="fas fa-lock input-icon"></i>
                <input type="password" id="confirmPwd" placeholder="重复密码" className="form-control" value={form.confirmPwd} onChange={handleChange}/>
              </div> <br />
              <div className="form-opinion">
                <button type="submit" className="submit-button">注 册</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup;
