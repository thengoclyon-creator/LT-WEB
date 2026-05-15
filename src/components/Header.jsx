import React, { useState } from 'react';
import { Search, ShoppingCart, MapPin, Menu, Smartphone, Laptop, Watch, Tablet, Headphones, User } from 'lucide-react';
import './Header.css';

const Header = ({ cartCount }) => {
  const [search, setSearch] = useState('');

  return (
    <header className="header-wrapper">
      <div className="header-top">
        <div className="container header-container">
          <div className="logo">
            <a href="/">
              <span className="logo-text">thegioididong</span>
            </a>
          </div>

          <div className="location-selector">
            <MapPin size={18} />
            <span>Xem giá, tồn kho tại: <br/><strong>Hồ Chí Minh</strong></span>
          </div>

          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Bạn tìm gì..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button><Search size={20} /></button>
          </div>

          <div className="header-actions">
            <div className="action-item">
              <span>Lịch sử đơn hàng</span>
            </div>
            <div className="action-item cart-btn">
              <div className="cart-icon-wrapper">
                <ShoppingCart size={22} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </div>
              <span>Giỏ hàng</span>
            </div>
            <div className="action-item">
              <User size={22} />
              <span>Đăng nhập</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container nav-container">
          <div className="nav-item active">
            <Smartphone size={18} />
            <span>Điện thoại</span>
          </div>
          <div className="nav-item">
            <Laptop size={18} />
            <span>Laptop</span>
          </div>
          <div className="nav-item">
            <Tablet size={18} />
            <span>Tablet</span>
          </div>
          <div className="nav-item">
            <Headphones size={18} />
            <span>Phụ kiện</span>
          </div>
          <div className="nav-item">
            <Watch size={18} />
            <span>Smartwatch</span>
          </div>
          <div className="nav-item">
            <Watch size={18} />
            <span>Đồng hồ</span>
          </div>
          <div className="nav-item">
            <Smartphone size={18} />
            <span>Máy cũ giá rẻ</span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
