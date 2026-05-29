import React from 'react';
import { DollarCircleOutlined, ShoppingCartOutlined, UserOutlined, AlertOutlined } from '@ant-design/icons';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { id: 1, title: 'Doanh Thu Tháng', value: '45,200,000 đ', icon: <DollarCircleOutlined />, color: '#10b981' },
    { id: 2, title: 'Đơn Hàng Mới', value: '12 Đơn', icon: <ShoppingCartOutlined />, color: '#3b82f6' },
    { id: 3, title: 'Khách Hàng', value: '1,240 User', icon: <UserOutlined />, color: '#f59e0b' },
    { id: 4, title: 'Cảnh Báo Kho', value: '2 Thiết bị', icon: <AlertOutlined />, color: '#ef4444' },
  ];

  return (
    <div className="dashboard-wrapper">
      <div className="stats-grid">
        {stats.map(item => (
          <div key={item.id} className="stat-card">
            <div className="stat-info">
              <p className="stat-title">{item.title}</p>
              <h3 className="stat-value">{item.value}</h3>
            </div>
            <div className="stat-icon-box" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="recent-orders-block">
        <h3>Đơn hàng hệ thống vừa nhận</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Mã Đơn</th>
              <th>Khách Hàng</th>
              <th>Sản Phẩm</th>
              <th>Tổng Tiền</th>
              <th>Trạng Thái</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#SEC-9481</td>
              <td>Nguyễn Văn A</td>
              <td>Camera Ezviz H8c 3MP x1</td>
              <td>1,250,000 đ</td>
              <td><span className="status-badge pending">Chờ xử lý</span></td>
            </tr>
            <tr>
              <td>#SEC-9480</td>
              <td>Trần Thị B</td>
              <td>Khóa Vân Tay Xiaomi E10 x1</td>
              <td>2,990,000 đ</td>
              <td><span className="status-badge success">Đã giao</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;