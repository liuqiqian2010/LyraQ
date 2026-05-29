import Header from "../layout/Header.jsx";


function User() {
  const username = localStorage.getItem("username");
  const userInfo = localStorage.getItem("userInfo");

  // const props = {
  //   beforeUpload: (file) => {
  //     console.log('Selected file:', file);
  //     return false; // 阻止自动上传，改为手动提交
  //   },
  //   onRemove: (file) => {
  //     console.log('Removed file:', file);
  //   },
  // };
  console.log(userInfo.icon)

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <Header />
      <div style={{display: 'grid', justifyContent: 'center', alignContent: 'center', marginTop: '100px'}}>
        <div className='user-infromation-container'>
          <p>头像</p> <i></i> <img src={`http://localhost:3001/api/files/user-icons/default.bmp`} alt=""/>
          <p>昵称</p> <i></i> <input type="text" value={username}/>
          <p>ID</p> <i></i> <p>...</p>
          <p></p>
          <button type='reset'>取消</button> <button type='submit'>保存</button>
          <button>退出登录</button>

        </div>
      </div>
    </div>
  )
}

export default User;