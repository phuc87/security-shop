import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar'; 
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';    
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import ChatboxAI from './components/ChatboxAI';
import Auth from "./pages/Auth"; // Sử dụng trang Auth tích hợp Đăng nhập/Đăng ký chuẩn xanh đen

// Import các file cấu trúc Admin
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ManageProducts from './pages/admin/ManageProducts';

function AppContent() {
  const location = useLocation();
  
  // Kiểm tra nếu đường dẫn bắt đầu bằng /admin thì sẽ ẩn Navbar và Chatbox của khách đi
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Chỉ hiện Navbar và Chatbox ở giao diện khách hàng */}
      {!isAdminPage && <Navbar />}
      {!isAdminPage && <ChatboxAI />}

      <Routes>
        {/* ================= GIAO DIỆN NGƯỜI DÙNG (USER) ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Auth />} /> {/* Điều hướng thẳng vào form Auth */}
        <Route path="/about" element={<About />} />      
        <Route path="/contact" element={<Contact />} />  
        <Route path="/cart" element={<Cart />} />

        {/* ================= GIAO DIỆN QUẢN TRỊ (ADMIN) ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* Mặc định khi vào /admin sẽ khớp với trang Dashboard thống kê */}
          <Route index element={<Dashboard />} /> 
          
          {/* Khi vào /admin/products sẽ khớp với trang quản lý kho hàng */}
          <Route path="products" element={<ManageProducts />} />
        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;