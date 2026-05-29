import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, ShoppingCartOutlined, DeleteOutlined } from '@ant-design/icons';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();

  // Đây là dữ liệu demo giỏ hàng, sau này làm Backend bạn sẽ lấy từ State hoặc API/Database
  const cartItems = [
    { id: 3, name: 'Camera Trong Nhà Imou Ranger 2', price: '650.000đ', quantity: 1, img: 'https://placehold.co/100x100/0f172a/fff?text=Imou' },
    { id: 11, name: 'Camera IP Hồng Ngoại Hikvision 2MP', price: '1.150.000đ', quantity: 2, img: 'https://placehold.co/100x100/0f172a/fff?text=Hikvision' }
  ];

  return (
    <div className="cart-page-container">
      {/* Nút quay lại trang sản phẩm */}
      <button className="back-to-products-btn" onClick={() => navigate('/products')}>
        <ArrowLeftOutlined /> Tiếp tục mua sắm
      </button>

      <h2 className="cart-title"><ShoppingCartOutlined /> Giỏ Hàng Của Bạn</h2>

      <div className="cart-main-layout">
        {/* BÊN TRÁI: DANH SÁCH SẢN PHẨM TRONG GIỎ */}
        <div className="cart-items-section">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item-card">
              <img src={item.img} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p className="cart-item-price">{item.price}</p>
              </div>
              <div className="cart-item-quantity">
                <button>-</button>
                <span>{item.quantity}</span>
                <button>+</button>
              </div>
              <button className="remove-item-btn" onClick={() => alert('Xóa sản phẩm khỏi giỏ!')}>
                <DeleteOutlined />
              </button>
            </div>
          ))}
        </div>

        {/* BÊN PHẢI: TỔNG KẾT ĐƠN HÀNG & THANH TOÁN */}
        <div className="cart-summary-section">
          <h3>Tóm tắt đơn hàng</h3>
          <div className="summary-row">
            <span>Tạm tính:</span>
            <strong>2.950.000đ</strong>
          </div>
          <div className="summary-row">
            <span>Phí vận chuyển:</span>
            <span className="free-shipping">Miễn phí</span>
          </div>
          <hr />
          <div className="summary-row total-row">
            <span>Tổng tiền:</span>
            <span className="grand-total">2.950.000đ</span>
          </div>
          <button className="checkout-btn" onClick={() => alert('Chức năng đặt hàng đang được xây dựng!')}>
            Tiến hành thanh toán
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;