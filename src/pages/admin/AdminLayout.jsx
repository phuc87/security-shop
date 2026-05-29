import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  DashboardOutlined, 
  ShoppingOutlined, 
  OrderedListOutlined, 
  UserOutlined, 
  LogoutOutlined,
  HomeOutlined 
} from '@ant-design/icons';
import './AdminLayout.css';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Danh sách menu bên thanh điều hướng Admin
  const menuItems = [
    { name: 'Dashboard', icon: <DashboardOutlined />, path: '/admin' },
    { name: 'Sản phẩm', icon: <ShoppingOutlined />, path: '/admin/products' },
  ];

  return (
    <div className="admin-container">
      {/* SIDEBAR BÊN TRÁI */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h3>SECURE <span>ADMIN</span></h3>
        </div>
        
        <div className="admin-menu">
          {menuItems.map((item) => (
            <div 
              key={item.path}
              className={`admin-menu-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              {item.icon}
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        <div className="admin-sidebar-footer">
          <div className="admin-menu-item" onClick={() => navigate('/')}>
            <HomeOutlined /> <span>Về trang chủ</span>
          </div>
          <div className="admin-menu-item logout" onClick={() => navigate('/login')}>
            <LogoutOutlined /> <span>Đăng xuất</span>
          </div>
        </div>
      </aside>

      {/* VÙNG NỘI DUNG HIỂN THỊ BÊN PHẢI */}
      <main className="admin-main-content">
        <header className="admin-topbar">
          <h4>
            {location.pathname === '/admin' ? 'Dashboard Thống Kê' : 'Quản Lý Kho Hàng'}
          </h4>
          <div className="admin-profile">
            <span>Chào, Quản trị viên</span>
            <div className="admin-avatar-mini">A</div>
          </div>
        </header>
        
        <div className="admin-page-body">
          <Outlet /> {/* Thẻ này cực kỳ quan trọng để các trang con như Dashboard, ManageProducts hiển thị ở đây */}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;