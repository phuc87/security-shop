import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SafetyCertificateOutlined, CustomerServiceOutlined, RocketOutlined, EnvironmentOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const featuredProducts = [
    { id: 1, name: 'Camera Trong Nhà Imou 2K', price: '650.000đ', img: 'https://placehold.co/300x200/6b21a8/fff?text=Camera+Indoor' },
    { id: 2, name: 'Camera Ngoài Trời Ezviz 4MP', price: '1.250.000đ', img: 'https://placehold.co/300x200/6b21a8/fff?text=Camera+Outdoor' },
    { id: 3, name: 'Khóa Cửa Vân Tay Thông Minh', price: '3.500.000đ', img: 'https://placehold.co/300x200/6b21a8/fff?text=Smart+Lock' },
    { id: 4, name: 'Cảm Biến Báo Động Gắn Cửa', price: '290.000đ', img: 'https://placehold.co/300x200/6b21a8/fff?text=Sensor' },
  ];

  return (
    <div className="home-page">
      {/* 1. KHỐI GIỚI THIỆU */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Giải Pháp An Ninh Toàn Diện Cho Ngôi Nhà Của Bạn</h1>
          <p>Chuyên cung cấp thiết bị camera giám sát, khóa thông minh chính hãng tích hợp trợ lý ảo AI tư vấn 24/7.</p>
          <button className="hero-btn" onClick={() => navigate('/products')}>Khám phá sản phẩm ngay</button>
        </div>
      </section>

      {/* 2. KHỐI SẢN PHẨM NỔI BẬT */}
      <section className="featured-section">
        <h2 className="section-title">Sản Phẩm Nổi Bật</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
              <img src={product.img} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
                <button className="add-to-cart-btn" onClick={(e) => { e.stopPropagation(); alert('Đã thêm vào giỏ hàng!'); }}>Thêm vào giỏ</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. KHỐI LÝ DO CHỌN SHOP */}
      <section className="why-choose-us">
        <h2 className="section-title">Tại Sao Nên Chọn SecureShop?</h2>
        <div className="reasons-container">
          <div className="reason-item">
            {/* Đã sửa từ ShieldOutlined thành SafetyCertificateOutlined ở đây */}
            <SafetyCertificateOutlined className="reason-icon" />
            <h3>100% Chính Hãng</h3>
            <p>Cam kết thiết bị an ninh nhập khẩu từ các thương hiệu hàng đầu thế giới.</p>
          </div>
          <div className="reason-item">
            <RocketOutlined className="reason-icon" />
            <h3>Lắp Đặt Siêu Tốc</h3>
            <p>Đội ngũ kỹ thuật hỗ trợ khảo sát và lắp đặt tận nơi trong vòng 24 giờ.</p>
          </div>
          <div className="reason-item">
            <CustomerServiceOutlined className="reason-icon" />
            <h3>Hỗ Trợ AI 24/7</h3>
            <p>Trợ lý ảo thông minh luôn sẵn sàng giải đáp kỹ thuật và tư vấn giải pháp mọi lúc.</p>
          </div>
        </div>
      </section>

      {/* 4. KHỐI THÔNG TIN / FOOTER */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-info">
            <h3>SecureShop - Thiết Bị An Ninh</h3>
            <p><EnvironmentOutlined /> Địa chỉ: 123 Đường Nguyễn Văn Linh, Đà Nẵng</p>
            <p><PhoneOutlined /> Số điện thoại: 0123.456.789</p>
            <p><MailOutlined /> Email: support@secureshop.com</p>
          </div>
          <div className="footer-map">
            <div className="map-placeholder">Bản đồ vị trí cửa hàng (Google Maps)</div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 SecureShop Đồ Án Đa Phương Tiện. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;