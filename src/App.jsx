import React, { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ProductCard from './components/ProductCard';
import { products, banners } from './data/mockData';
import { ChevronRight } from 'lucide-react';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  return (
    <div className="app">
      <Header cartCount={cart.length} />
      
      <main>
        <HeroSlider banners={banners} />

        <div className="container">
          {/* Flash Sale Section */}
          <section className="section-flash-sale">
            <div className="section-header glass">
              <div className="flash-title">
                <img src="https://cdn.tgdd.vn/2024/05/banner/icon-flashsale-32x32-1.png" alt="Flash" />
                <h2>SĂN GIỜ VÀNG</h2>
                <div className="countdown">00 : 45 : 12</div>
              </div>
              <a href="#" className="view-all">Xem tất cả <ChevronRight size={16} /></a>
            </div>
            
            <div className="grid grid-cols-5">
              {products.slice(0, 5).map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </section>

          {/* Featured Phones */}
          <section className="section-products">
            <div className="section-title">
              <h2>ĐIỆN THOẠI NỔI BẬT</h2>
              <div className="category-filters">
                <span>Apple</span>
                <span>Samsung</span>
                <span>Oppo</span>
                <span>Xiaomi</span>
                <a href="#">Xem tất cả 50 mẫu</a>
              </div>
            </div>
            <div className="grid grid-cols-5">
              {products.filter(p => p.category === 'phone').map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </section>

          {/* Laptops */}
          <section className="section-products">
            <div className="section-title">
              <h2>LAPTOP BÁN CHẠY</h2>
              <div className="category-filters">
                <span>MacBook</span>
                <span>Asus</span>
                <span>HP</span>
                <span>Lenovo</span>
                <a href="#">Xem tất cả 120 mẫu</a>
              </div>
            </div>
            <div className="grid grid-cols-4">
              {products.filter(p => p.category === 'laptop' || p.category === 'tablet').map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <h4>Hỗ trợ khách hàng</h4>
            <ul>
              <li>Gọi mua: 1800.1060 (7:30 - 22:00)</li>
              <li>Khiếu nại: 1800.1062 (8:00 - 21:30)</li>
              <li>Bảo hành: 1800.1064 (8:00 - 21:00)</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Về công ty</h4>
            <ul>
              <li>Giới thiệu công ty (MWG.vn)</li>
              <li>Tuyển dụng</li>
              <li>Gửi góp ý, khiếu nại</li>
              <li>Tìm siêu thị (3.385 shop)</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Chính sách</h4>
            <ul>
              <li>Chính sách bảo hành</li>
              <li>Chính sách đổi trả</li>
              <li>Giao hàng & Thanh toán</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Kết nối với chúng tôi</h4>
            <div className="social-links">
              <span>Facebook</span>
              <span>Youtube</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024. Công ty cổ phần Thế Giới Di Động. GPMX: 238/GP-BTTTT do Bộ Thông tin và Truyền thông cấp ngày 04/06/2020.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
