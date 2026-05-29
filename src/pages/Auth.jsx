import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, ArrowRightOutlined } from '@ant-design/icons';
import './Auth.css';

const Auth = () => {
  const navigate = useNavigate();
  // State quản lý xem đang ở chế độ 'login' (đăng nhập) hay 'register' (đăng ký)
  const [isLogin, setIsLogin] = useState(true);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Giả lập đăng nhập thành công
      alert(`Chào mừng ${formData.username} trở lại với SecureService!`);
      navigate('/');
    } else {
      if (formData.password !== formData.confirmPassword) {
        alert('Mật khẩu xác nhận không trùng khớp!');
        return;
      }
      alert('Đăng ký tài khoản thành công! Hãy đăng nhập nhé.');
      setIsLogin(true); // Đăng ký xong tự chuyển về trang đăng nhập
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card-box">
        {/* Tiêu đề động tùy thuộc vào chế độ */}
        <div className="auth-card-header">
          <h2>{isLogin ? 'Đăng Nhập Hệ Thống' : 'Tạo Tài Khoản Mới'}</h2>
          <p>{isLogin ? 'Vui lòng điền thông tin tài khoản an ninh của bạn' : 'Tham gia hệ sinh thái bảo mật SecureService ngay hôm nay'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-main-form">
          {/* Tên đăng nhập (Cả Login và Register đều cần) */}
          <div className="auth-input-group">
            <label>Tên đăng nhập *</label>
            <div className="input-with-icon">
              <UserOutlined className="input-field-icon" />
              <input 
                type="text" 
                required 
                placeholder="Nhập tài khoản của bạn"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>
          </div>

          {/* Các trường bổ sung chỉ xuất hiện khi ĐĂNG KÝ */}
          {!isLogin && (
            <>
              <div className="auth-input-group">
                <label>Địa chỉ Email *</label>
                <div className="input-with-icon">
                  <MailOutlined className="input-field-icon" />
                  <input 
                    type="email" 
                    required 
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label>Số điện thoại *</label>
                <div className="input-with-icon">
                  <PhoneOutlined className="input-field-icon" />
                  <input 
                    type="tel" 
                    required 
                    placeholder="Nhập số điện thoại nhận mã OTP"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
            </>
          )}

          {/* Mật khẩu (Cả Login và Register đều cần) */}
          <div className="auth-input-group">
            <label>Mật khẩu *</label>
            <div className="input-with-icon">
              <LockOutlined className="input-field-icon" />
              <input 
                type="password" 
                required 
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          {/* Nhập lại mật khẩu (Chỉ xuất hiện khi ĐĂNG KÝ) */}
          {!isLogin && (
            <div className="auth-input-group">
              <label>Xác nhận mật khẩu *</label>
              <div className="input-with-icon">
                <LockOutlined className="input-field-icon" />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                />
              </div>
            </div>
          )}

          {/* Link quên mật khẩu khi ở màn hình đăng nhập */}
          {isLogin && <div className="forgot-pwd-link">Quên mật khẩu?</div>}

          {/* Nút bấm submit */}
          <button type="submit" className="auth-submit-btn">
            {isLogin ? 'Đăng Nhập Ngay' : 'Hoàn Tất Đăng Ký'} <ArrowRightOutlined />
          </button>
        </form>

        {/* Khối chuyển đổi qua lại giữa Login và Register */}
        <div className="auth-switch-footer">
          {isLogin ? (
            <p>Bạn chưa có tài khoản? <span onClick={() => setIsLogin(false)}>Đăng ký ngay</span></p>
          ) : (
            <p>Bạn đã có tài khoản rồi? <span onClick={() => setIsLogin(true)}>Đăng nhập tại đây</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;