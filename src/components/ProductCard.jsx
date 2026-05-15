import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const { name, price, originalPrice, discount, image, rating, reviews, installment, isHot, specs } = product;

  return (
    <motion.div 
      className="product-card"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="product-badges">
        {installment && <span className="badge-installment">Trả góp {installment}</span>}
        {isHot && <span className="badge-hot">Mới</span>}
      </div>
      
      <div className="product-image">
        <img src={image} alt={name} loading="lazy" />
      </div>

      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        
        <div className="product-specs">
          {specs && Object.entries(specs).map(([key, val]) => (
            <span key={key} className="spec-tag">{val}</span>
          ))}
        </div>

        <div className="product-price-row">
          <span className="price">{price.toLocaleString()}₫</span>
          {discount > 0 && <span className="discount">-{discount}%</span>}
        </div>
        
        {originalPrice && (
          <div className="original-price">
            <del>{originalPrice.toLocaleString()}₫</del>
          </div>
        )}

        <div className="product-footer">
          <div className="rating">
            <span className="rating-val">{rating}</span>
            <Star size={12} fill="orange" color="orange" />
            <span className="reviews">({reviews})</span>
          </div>
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
