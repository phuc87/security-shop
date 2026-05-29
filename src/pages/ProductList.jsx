import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  SearchOutlined, 
  AppstoreOutlined, 
  SafetyOutlined, 
  KeyOutlined, 
  AlertOutlined, 
  EnvironmentOutlined, 
  WifiOutlined,
  CheckCircleOutlined,
  ShoppingCartOutlined,
  EyeOutlined 
} from '@ant-design/icons';
import './ProductList.css'; // Đảm bảo dòng này chính xác để nhận diện CSS xanh đen

const ProductList = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Dữ liệu danh mục
  const categories = [
    { id: 'all', name: 'Tất cả sản phẩm', icon: <AppstoreOutlined /> },
    { id: 'lock', name: 'Khóa Cửa Thông Minh', icon: <KeyOutlined /> },
    { id: 'camera', name: 'Camera Giám Sát', icon: <SafetyOutlined /> },
    { id: 'sensor', name: 'Thiết Bị Báo Động', icon: <AlertOutlined /> },
    { id: 'tracker', name: 'Định Vị & Theo Dõi', icon: <EnvironmentOutlined /> },
    { id: 'network', name: 'Thiết Bị Mạng', icon: <WifiOutlined /> },
  ];

  // 2. Dữ liệu hãng sản xuất
  const brands = [
    { id: 'all', name: 'Tất cả các hãng' },
    { id: 'hikvision', name: 'Hikvision' },
    { id: 'dahua', name: 'Dahua Technology' },
    { id: 'ezviz', name: 'Ezviz' },
    { id: 'imou', name: 'Imou' },
    { id: 'xiaomi', name: 'Xiaomi' },
    { id: 'tp-link', name: 'TP-Link' },
  ];

  // 3. Mảng sản phẩm hoàn chỉnh
  const allProducts = [
    { id: 1, category: 'lock', brand: 'xiaomi', name: 'Khóa Cửa Vân Tay Xiaomi E10', price: '3.500.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Xiaomi+Lock' },
    { id: 2, category: 'lock', brand: 'other', name: 'Khóa Cửa Thông Minh Kaadas K9', price: '6.200.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Kaadas+K9' },
    { id: 3, category: 'camera', brand: 'imou', name: 'Camera Trong Nhà Imou Ranger 2', price: '650.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Imou+Ranger+2' },
    { id: 4, category: 'camera', brand: 'ezviz', name: 'Camera Ngoài Trời Ezviz H8c 4MP', price: '1.390.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Ezviz+H8c' },
    { id: 11, category: 'camera', brand: 'hikvision', name: 'Camera IP Hồng Ngoại Hikvision 2MP', price: '1.150.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Hikvision+Cam' },
    { id: 12, category: 'camera', brand: 'dahua', name: 'Camera Thân Ngoài Trời Dahua 4MP', price: '1.250.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Dahua+Cam' },
    { id: 5, category: 'sensor', brand: 'other', name: 'Cảm Biến Má Từ Gắn Cửa Tuya Wi-Fi', price: '180.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=Tuya+Sensor' },
    { id: 9, category: 'network', brand: 'tp-link', name: 'Router Wi-Fi 6 TP-Link Archer AX12', price: '990.000đ', img: 'https://placehold.co/300x200/0f172a/fff?text=TP-Link+AX12' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  // Lấy dữ liệu tìm kiếm từ URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    if (searchParam) { setSearchQuery(searchParam); }
  }, [location]);

  // Bộ lọc logic đa chức năng
  useEffect(() => {
    let result = allProducts;
    if (selectedCategory !== 'all') { result = result.filter(p => p.category === selectedCategory); }
    if (selectedBrand !== 'all') { result = result.filter(p => p.brand === selectedBrand); }
    if (searchQuery.trim() !== '') {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    setFilteredProducts(result);
  }, [selectedCategory, selectedBrand, searchQuery]);

  return (
    <div className="product-page-container">
      {/* THANH TÌM KIẾM ĐẦU TRANG */}
      <div className="product-search-banner">
        <div className="search-box-wrapper">
          <SearchOutlined className="search-banner-icon" />
          <input 
            type="text" 
            placeholder="Tìm kiếm sản phẩm an ninh tại đây..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && <button className="clear-search-btn" onClick={() => setSearchQuery('')}>Xóa</button>}
        </div>
        {/* NÚT GIỎ HÀNG CHUNG Ở ĐẦU TRANG */}
        <button className="floating-cart-btn" onClick={() => navigate('/cart')}>
          <ShoppingCartOutlined /> Giỏ Hàng
        </button>
      </div>

      <div className="product-main-layout">
        {/* BÊN TRÁI: BỘ LỌC */}
        <aside className="product-sidebar">
          <div className="filter-group">
            <h3>Danh Mục Sản Phẩm</h3>
            <ul className="category-list">
              {categories.map((cat) => (
                <li key={cat.id} className={selectedCategory === cat.id ? 'active' : ''} onClick={() => setSelectedCategory(cat.id)}>
                  {cat.icon} <span>{cat.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group">
            <h3>Hãng Sản Xuất</h3>
            <ul className="brand-list">
              {brands.map((b) => (
                <li key={b.id} className={selectedBrand === b.id ? 'brand-active' : ''} onClick={() => setSelectedBrand(b.id)}>
                  <CheckCircleOutlined className="brand-icon" /> <span>{b.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* BÊN PHẢI: DANH SÁCH SẢN PHẨM */}
        <main className="product-list-content">
          <div className="list-header">
            <h2>Kết quả hiển thị ({filteredProducts.length})</h2>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid-layout">
              {filteredProducts.map((product) => (
                <div key={product.id} className="inner-product-card">
                  {/* Click vào hình để xem chi tiết */}
                  <div className="card-img-wrapper" onClick={() => navigate(`/product/${product.id}`)} style={{cursor: 'pointer'}}>
                    <img src={product.img} alt={product.name} />
                    <div className="view-detail-overlay">
                      <EyeOutlined /> Xem chi tiết
                    </div>
                  </div>
                  
                  <div className="inner-product-info">
                    {/* Click vào chữ để xem chi tiết */}
                    <h4 onClick={() => navigate(`/product/${product.id}`)} style={{cursor: 'pointer'}} className="product-title-click">
                      {product.name}
                    </h4>
                    <p className="inner-price">{product.price}</p>
                    
                    {/* CỤM NÚT HÀNH ĐỘNG */}
                    <div className="card-actions-wrapper">
                      <button className="buy-now-btn" onClick={() => alert('Đã thêm vào giỏ hàng!')}>
                        Mua ngay
                      </button>
                      <button className="add-to-cart-icon-btn" onClick={() => navigate('/cart')} title="Đi tới giỏ hàng">
                        <ShoppingCartOutlined />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products-found">
              <p>Không tìm thấy sản phẩm nào phù hợp.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductList;