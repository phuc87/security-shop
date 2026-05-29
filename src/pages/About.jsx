import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SafetyOutlined, CustomerServiceOutlined, GlobalOutlined, ArrowRightOutlined } from '@ant-design/icons';
import './About.css'; // Import đúng file CSS của About

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="intro-page-container">
      {/* 1. BANNER CHÀO MỪNG */}
      <section className="intro-hero-banner">
        <div className="hero-overlay">
          <h1>Giải Pháp An Ninh Toàn Diện Cho Mọi Nhà</h1>
          <p>SecureService - Đơn vị tiên phong cung cấp thiết bị bảo mật, khóa thông minh và hệ thống giám sát cao cấp tại Việt Nam.</p>
          <button className="explore-now-btn" onClick={() => navigate('/products')}>
            Khám phá sản phẩm ngay <ArrowRightOutlined />
          </button>
        </div>
      </section>

      {/* 2. CÂU CHUYỆN THƯƠNG HIỆU */}
      <section className="intro-story-section">
        <div className="story-content">
          <h2>Về SecureService</h2>
          <p>
            Được thành lập với sứ mệnh mang lại sự an tâm tuyệt đối cho các gia đình và doanh nghiệp, 
            <strong> SecureService</strong> không ngừng cập nhật những công nghệ an ninh hàng đầu thế giới.
          </p>
          <p>
            Từ các dòng khóa cửa vân tay một chạm, camera trí tuệ nhân tạo AI phát hiện chuyển động, 
            cho đến hệ thống báo động tích hợp mạng cảm biến... tất cả đều được chúng tôi tuyển chọn kỹ lưỡng.
          </p>
        </div>
        <div className="story-stats">
          <div className="stat-card">
            <h3>5.000+</h3>
            <p>Khách hàng tin dùng</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Sản phẩm chính hãng</p>
          </div>
        </div>
      </section>

      {/* 3. GIÁ TRỊ CỐT LÕI */}
      <section className="intro-values-section">
        <h2 className="section-title">Giá Trị Cốt Lõi Của Chúng Tôi</h2>
        <div className="values-grid">
          <div className="value-card">
            <SafetyOutlined className="value-icon" />
            <h3>An Toàn Tuyệt Đối</h3>
            <p>Đặt sự an toàn của khách hàng lên hàng đầu với các giải pháp công nghệ bảo mật mã hóa tiên tiến nhất.</p>
          </div>

          <div className="value-card">
            <GlobalOutlined className="value-icon" />
            <h3>Công Nghệ Đi Đầu</h3>
            <p>Liên tục cập nhật các thiết bị thông minh, hệ sinh thái Smarthome tích hợp điều khiển từ xa qua Wi-Fi/4G.</p>
          </div>

          <div className="value-card">
            <CustomerServiceOutlined className="value-icon" />
            <h3>Hỗ Trợ Kỹ Thuật 24/7</h3>
            <p>Đội ngũ kỹ thuật viên giàu kinh nghiệm luôn sẵn sàng lắp đặt, cấu hình và hỗ trợ bạn xử lý sự cố mọi lúc.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;