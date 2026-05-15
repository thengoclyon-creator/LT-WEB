import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './HeroSlider.css';

const HeroSlider = ({ banners }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const next = () => setCurrent(current === banners.length - 1 ? 0 : current + 1);
  const prev = () => setCurrent(current === 0 ? banners.length - 1 : current - 1);

  return (
    <section className="hero-slider">
      <div className="container slider-container">
        <div className="slider-main">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={banners[current]}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="slider-image"
            />
          </AnimatePresence>
          <button className="slider-nav prev" onClick={prev}><ChevronLeft /></button>
          <button className="slider-nav next" onClick={next}><ChevronRight /></button>
          
          <div className="slider-dots">
            {banners.map((_, i) => (
              <span 
                key={i} 
                className={`dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              ></span>
            ))}
          </div>
        </div>
        
        <div className="slider-side">
          <div className="side-banner">
            <img src="https://cdn.tgdd.vn/2024/05/banner/440-280-440x280-1.png" alt="Promo" />
          </div>
          <div className="side-banner">
            <img src="https://cdn.tgdd.vn/2024/05/banner/Sticky-Apple-Pay-390x210-1.png" alt="Promo" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
