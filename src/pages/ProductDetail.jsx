import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, ShoppingCartOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  // Mảng danh sách sản phẩm mẫu để tìm kiếm theo ID cho khớp với trang ProductList
  const allProducts = [
    { id: 1, category: 'Khóa cửa thông minh', brand: 'Xiaomi', name: 'Khóa Cửa Vân Tay Xiaomi E10', price: '3.500.000đ', img: 'https://placehold.co/500x400/0f172a/fff?text=Xiaomi+Lock+E10', desc: 'Khóa cửa thông minh Xiaomi E10 là dòng sản phẩm khóa cửa vân tay thế hệ mới, tích hợp nhiều phương thức mở khóa an toàn như vân tay, mật khẩu, chìa khóa cơ, và quản lý qua ứng dụng Mi Home.' },
    { id: 2, category: 'Khóa cửa thông minh', brand: 'Kaadas', name: 'Khóa Cửa Thông Minh Kaadas K9', price: '6.200.000đ', img: 'https://placehold.co/500x400/0f172a/fff?text=Kaadas+K9', desc: 'Khóa cửa Kaadas K9 nổi bật với thiết kế kéo đẩy (Push/Pull) hiện đại, cảm biến vân tay đỉnh cao ngay trên tay cầm giúp mở cửa chỉ với 1 chạm nhanh chóng.' },
    { id: 3, category: 'Camera Giám Sát', brand: 'Imou', name: 'Camera Trong Nhà Imou Ranger 2', price: '650.000đ', img: 'https://placehold.co/500x400/0f172a/fff?text=Imou+Ranger+2', desc: 'Camera IP Wi-Fi Imou Ranger 2 mang đến góc nhìn 360 độ, tích hợp tính năng phát hiện người bằng AI thông minh và còi báo động chống trộm hiệu quả.' },
    { id: 4, category: 'Camera Giám Sát', brand: 'Ezviz', name: 'Camera Ngoài Trời Ezviz H8c 4MP', price: '1.390.000đ', img: 'https://placehold.co/500x400/0f172a/fff?text=Ezviz+H8c', desc: 'Ezviz H8c 4MP là dòng camera PTZ ngoài trời xoay 4 chiều cực kỳ sắc nét, hỗ trợ phòng vệ chủ động bằng đèn chớp và còi hú công suất lớn.' },
    { id: 11, category: 'Camera Giám Sát', brand: 'Hikvision', name: 'Camera IP Hồng Ngoại Hikvision 2MP', price: '1.150.000đ', img: 'https://placehold.co/500x400/0f172a/fff?text=Hikvision+Cam', desc: 'Camera IP hồng ngoại cao cấp từ Hikvision đạt tiêu chuẩn chống nước IP67, tầm xa hồng ngoại 30m, phù hợp cho lắp đặt nhà xưởng và ngoài trời.' }
  ];

  // Tìm sản phẩm khớp với ID trên đường dẫn URL (nếu không tìm thấy sẽ lấy sản phẩm đầu tiên)
  const product = allProducts.find(p => p.id === parseInt(id)) || allProducts[0];

  return (
    <div className="detail-page-container">
      {/* Nút quay lại */}
      <button className="back-btn" onClick={() => navigate('/products')}>
        <ArrowLeftOutlined /> Quay lại danh sách
      </button>

      <div className="detail-main-layout">
        {/* BÊN TRÁI: ẢNH SẢN PHẨM */}
        <div className="detail-image-block">
          <img src={product.img} alt={product.name} />
        </div>

        {/* BÊN PHẢI: THÔNG TIN CHI TIẾT & ĐẶT MUA */}
        <div className="detail-info-block">
          <span className="product-tag">{product.category}</span>
          <h2>{product.name}</h2>
          <p className="product-brand">Thương hiệu: <strong>{product.brand}</strong></p>
          <div className="product-detail-price">{product.price}</div>
          
          <p className="short-desc">{product.desc}</p>

          {/* Chính sách cam kết an ninh */}
          <div className="security-trust-badge">
            <SafetyCertificateOutlined className="trust-icon" />
            <span>Sản phẩm chính hãng 100% - Bảo hành an ninh 24 tháng</span>
          </div>

          <div className="purchase-section">
            <div className="quantity-selector">
              <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            
            <button className="add-to-cart-big-btn" onClick={() => alert('Đã thêm vào giỏ hàng!')}>
              <ShoppingCartOutlined /> Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;