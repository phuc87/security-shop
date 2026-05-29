import React from 'react';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import './ManageProducts.css';

const ManageProducts = () => {
  const products = [
    { id: 1, name: 'Camera Ngoài Trời Ezviz H8c', category: 'Camera Wifi', price: '1,250,000 đ', stock: 45 },
    { id: 2, name: 'Khóa Cửa Vân Tay Xiaomi E10', category: 'Khóa Thông Minh', price: '2,990,000 đ', stock: 12 },
    { id: 3, name: 'Bộ Báo Động Trung Tâm Tuya Zigbee', category: 'Hệ Thống Báo Động', price: '1,850,000 đ', stock: 8 },
  ];

  return (
    <div className="manage-products-container">
      <div className="action-top-bar">
        <input type="text" placeholder="Tìm tên thiết bị an ninh..." className="admin-search-input" />
        <button className="add-product-btn" onClick={() => alert('Chức năng thêm sản phẩm')}>
          <PlusOutlined /> Thêm thiết bị mới
        </button>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên Sản Phẩm</th>
              <th>Danh Mục</th>
              <th>Giá Bán</th>
              <th>Số Lượng Kho</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td className="product-name-td">{prod.name}</td>
                <td>{prod.category}</td>
                <td className="product-price-td">{prod.price}</td>
                <td>
                  <span className={`stock-text ${prod.stock < 15 ? 'low-stock' : ''}`}>
                    {prod.stock} cái
                  </span>
                </td>
                <td>
                  <div className="action-buttons-group">
                    <button className="icon-action-btn edit" title="Sửa"><EditOutlined /></button>
                    <button className="icon-action-btn delete" title="Xóa"><DeleteOutlined /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;