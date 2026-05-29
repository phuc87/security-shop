import React, { useState } from 'react';
import { PhoneOutlined, MailOutlined, HomeOutlined, ClockCircleOutlined, SendOutlined } from '@ant-design/icons';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Tạm thời alert thông báo, sau này viết API sẽ gửi dữ liệu này về Database MySQL
    alert(`Cảm ơn ${formData.name}! Yêu cầu tư vấn của bạn đã được gửi thành công.`);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page-container">
      <div className="contact-header">
        <h1>Liên Hệ Với Chúng Tôi</h1>
        <p>Bạn cần tư vấn giải pháp an ninh hoặc hỗ trợ kỹ thuật? Hãy để lại thông tin, đội ngũ SecureService sẽ liên hệ lại ngay trong vòng 15 phút.</p>
      </div>

      <div className="contact-main-layout">
        {/* BÊN TRÁI: THÔNG TIN LIÊN HỆ */}
        <div className="contact-info-sidebar">
          <h2>Thông Tin Liên Hệ</h2>
          <p className="sidebar-subtext">Đừng ngần ngại liên hệ với chúng tôi qua các kênh trực tiếp dưới đây.</p>

          <div className="info-meta-list">
            <div className="info-meta-item">
              <HomeOutlined className="meta-icon" />
              <div>
                <h4>Địa chỉ Showroom</h4>
                <p>Số 123 Đường Công Nghệ, Quận Hải Châu, Đà Nẵng</p>
              </div>
            </div>

            <div className="info-meta-item">
              <PhoneOutlined className="meta-icon" />
              <div>
                <h4>Hotline Tư Vấn / Kỹ Thuật</h4>
                <p>1900 6789 - 0905.XXX.XXX</p>
              </div>
            </div>

            <div className="info-meta-item">
              <MailOutlined className="meta-icon" />
              <div>
                <h4>Email Hỗ Trợ</h4>
                <p>support@secureservice.vn</p>
              </div>
            </div>

            <div className="info-meta-item">
              <ClockCircleOutlined className="meta-icon" />
              <div>
                <h4>Giờ Làm Việc</h4>
                <p>Thứ 2 - Chủ Nhật: 08:00 - 21:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* BÊN PHẢI: FORM ĐĂNG KÝ TƯ VẤN */}
        <div className="contact-form-block">
          <h2>Gửi Yêu Cầu Tư Vấn Miễn Phí</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group-row">
              <div className="input-box">
                <label>Họ và tên *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Nhập họ và tên của bạn"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="input-box">
                <label>Số điện thoại *</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="Nhập số điện thoại"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="input-box">
              <label>Địa chỉ Email</label>
              <input 
                type="email" 
                placeholder="Nhập địa chỉ email (nếu có)"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="input-box">
              <label>Nội dung cần tư vấn *</label>
              <textarea 
                rows="5" 
                required 
                placeholder="Ví dụ: Tôi muốn lắp đặt 3 camera ngoài trời và 1 khóa cửa vân tay cho nhà phố..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button type="submit" className="submit-contact-btn">
              Gửi yêu cầu ngay <SendOutlined />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;