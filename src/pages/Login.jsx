import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserOutlined, LockOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  
  // Trạng thái lưu thông tin form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Hàm xử lý khi nhấn nút Đăng nhập
  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      alert('Vui lòng nhập đầy đủ Email và Mật khẩu!');
      return;
    }

    // Tạm thời làm chức năng giả lập (Mock Login) để test luồng
    if (email === 'admin@gmail.com' && password === '123456') {
      alert('Đăng nhập thành công tài khoản Admin!');
      navigate('/'); // Quay về trang chủ
    } else {
      alert('Tài khoản hoặc mật khẩu không chính xác! (Thử: admin@gmail.com / 123456)');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h2>Chào Mừng Trở Lại</h2>
          <p>Đăng nhập để quản lý thiết bị an ninh của bạn</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {/* Ô nhập Email */}
          <div className="input-group">
            <label>Email</label>
            <div className="input-wrapper">
              <UserOutlined className="input-icon" />
              <input 
                type="email" 
                placeholder="Nhập email của bạn..." 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Ô nhập Mật khẩu */}
          <div className="input-group">
            <label>Mật khẩu</label>
            <div className="input-wrapper">
              <LockOutlined className="input-icon" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Nhập mật khẩu..." 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {/* Nút ẩn hiện mật khẩu */}
              <div className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Ghi nhớ đăng nhập</label>
            </div>
            <span className="forgot-password" onClick={() => alert('Chức năng đang phát triển!')}>
              Quên mật khẩu?
            </span>
          </div>

          <button type="submit" className="login-btn">Đăng Nhập</button>
        </form>

        <div className="login-footer">
          <p>Chưa có tài khoản? <span onClick={() => navigate('/register')}>Đăng ký ngay</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;