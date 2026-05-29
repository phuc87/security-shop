import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SearchOutlined, ShoppingCartOutlined, UserOutlined } from '@ant-design/icons';
import './Navbar.css';


const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Lấy đường dẫn hiện tại để tạo hiệu ứng gạch chân

  // Hàm kiểm tra xem trang nào đang được kích hoạt (Active)
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="secure-navbar">
      {/* Cụm 1: Logo kết hợp Icon Khiên Bảo Vệ bên trái */}
      <div className="navbar-logo" onClick={() => navigate('/')}>
        {/* Đã đổi stroke thành #0f172a để cái khiên đồng bộ sang màu xanh đen công nghệ */}
        <svg className="shield-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px' }}>
          <path 
            d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" 
            stroke="#0f172a" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
        <span className="logo-text">SecureService</span>
      </div>

      {/* Cụm 2: Các nút điều hướng ở giữa */}
      <div className="navbar-links">
        <span className={`nav-item ${isActive('/') ? 'active' : ''}`} onClick={() => navigate('/')}>
          Trang chủ
        </span>
        <span className={`nav-item ${isActive('/products') ? 'active' : ''}`} onClick={() => navigate('/products')}>
          Sản phẩm
        </span>
        <span className={`nav-item ${isActive('/about') ? 'active' : ''}`} onClick={() => navigate('/about')}>
          Giới thiệu
        </span>
        <span className={`nav-item ${isActive('/contact') ? 'active' : ''}`} onClick={() => navigate('/contact')}>
          Liên hệ
        </span>
      </div>

      {/* Cụm 3: Tiện ích bên phải (Tìm kiếm, Giỏ hàng, Đăng nhập) */}
      <div className="navbar-actions">
        <SearchOutlined className="action-icon" onClick={() => navigate('/products')} />
        <ShoppingCartOutlined className="action-icon" onClick={() => navigate('/cart')} />
        
        <button className="login-button" onClick={() => navigate('/login')}>
          <UserOutlined style={{ marginRight: '6px' }} />
          Đăng nhập
        </button>
      </div>
    </nav>
  );
};

export default Navbar;