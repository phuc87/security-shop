import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserOutlined, MailOutlined, LockOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();

  // State lưu thông tin đăng ký
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  // Hàm xử lý thay đổi input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Hàm xử lý Đăng ký
  const handleRegister = (e) => {
    e.preventDefault();
    const { fullName, email, password, confirmPassword } = formData;

    // Kiểm tra cơ bản
    if (!fullName || !email || !password || !confirmPassword) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }
    if (password !== confirmPassword) {
      alert('Mật khẩu xác nhận không trùng khớp!');
      return;
    }

    // Giả lập thành công
    alert('Đăng ký tài khoản thành công! Chào mừng ' + fullName);
    navigate('/login'); // Đăng ký xong cho sang trang đăng nhập luôn
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <div className="register-header">
          <h2>Tạo Tài Khoản</h2>
          <p>Tham gia SecureService để bảo vệ ngôi nhà của bạn</p>
        </div>

        <form onSubmit={handleRegister} className="register-form">
          {/* Họ tên */}
          <div className="input-group">
            <label>Họ và Tên</label>
            <div className="input-wrapper">
              <UserOutlined className="input-icon" />
              <input 
                name="fullName"
                type="text" 
                placeholder="Ví dụ: Nguyễn Văn A" 
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email</label>
            <div className="input-wrapper">
              <MailOutlined className="input-icon" />
              <input 
                name="email"
                type="email" 
                placeholder="example@gmail.com" 
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Mật khẩu */}
          <div className="input-group">
            <label>Mật khẩu</label>
            <div className="input-wrapper">
              <LockOutlined className="input-icon" />
              <input 
                name="password"
                type={showPassword ? 'text' : 'password'} 
                placeholder="Ít nhất 6 ký tự..." 
                value={formData.password}
                onChange={handleChange}
              />
              <div className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              </div>
            </div>
          </div>

          {/* Xác nhận mật khẩu */}
          <div className="input-group">
            <label>Xác nhận mật khẩu</label>
            <div className="input-wrapper">
              <LockOutlined className="input-icon" />
              <input 
                name="confirmPassword"
                type="password" 
                placeholder="Nhập lại mật khẩu..." 
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="register-btn">Đăng Ký Ngay</button>
        </form>

        <div className="register-footer">
          <p>Đã có tài khoản? <span onClick={() => navigate('/login')}>Đăng nhập ngay</span></p>
        </div>
      </div>
    </div>
  );
};

export default Register;