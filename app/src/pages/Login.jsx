import { Link, useNavigate } from "react-router-dom"
import Header from "../layout/Header"
import "../styles/LoginSignup.css"
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, password } = form;

    try {
      const res = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.msg);
      } else {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userInfo", JSON.stringify(data.userInfo));
        alert("登录成功");
        navigate("/chat");
      }
    } catch (err) {
      setError("服务器错误\n" + err);
    }
  };

  return (
      <div style={{ display: "flex", flexDirection: "column", backgroundColor: "#F5F9FF" }}>
        <Header />
        <div style={{display: 'grid', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
          <div className="form-container">
            <div className="form-box">
              <div className="form-header">
                <h1>欢迎</h1>
                登录以继续
              </div>

              {error && <p className="error-text">{error}</p>}

              <form onSubmit={handleSubmit}>
                {/* 用户名 */}
                <div className="form-group">
                  <i className="fas fa-user input-icon"></i>
                  <input type="text" id="username" placeholder="用户名" className="form-control" value={form.username} onChange={handleChange} />
                </div>
                {/* 密码 */}
                <div className="form-group">
                  <i className="fas fa-lock input-icon"></i>
                  <input type="password" id="password" placeholder="密码" className="form-control" value={form.password} onChange={handleChange}/>
                  {/*<button className="toggle-password" id="togglePassword">*/}
                  {/*  <i className="fas fa-eye"></i> /!*查看密码*!/*/}
                  {/*</button>*/}
                </div>
                {/* 记住密码 */}
                <div className="form-opinion">
                  <label className="remember-me">
                    <input type="checkbox" /> 记住我
                  </label> <br />
                  <Link to="#">忘记密码</Link>
                </div> <br />
                {/* 提交按钮 */}
                <button type="submit" className="submit-button">登 录</button>
              </form> <br />
              {/* 注册链接 */}
              <div className="register-option" style={{textAlign: 'center'}}>
              还没有账号？ <Link to="/signup">立即注册</Link>
              </div> <br /> <br /> <br />
            </div>
          </div>
        </div>
      </div>
  )
}

export default Login