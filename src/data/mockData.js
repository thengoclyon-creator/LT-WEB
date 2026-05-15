export const categories = [
  { id: 'phone', name: 'Điện thoại', icon: 'Smartphone' },
  { id: 'laptop', name: 'Laptop', icon: 'Laptop' },
  { id: 'tablet', name: 'Tablet', icon: 'Tablet' },
  { id: 'watch', name: 'Đồng hồ', icon: 'Watch' },
  { id: 'accessories', name: 'Phụ kiện', icon: 'Headphones' },
];

export const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max 256GB',
    category: 'phone',
    price: 34990000,
    originalPrice: 36990000,
    discount: 5,
    image: 'https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumb-600x600.jpg',
    rating: 4.8,
    reviews: 125,
    isHot: true,
    installment: '0%',
    specs: {
      screen: '6.7"',
      chip: 'A17 Pro',
      ram: '8GB',
      storage: '256GB'
    }
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra 5G',
    category: 'phone',
    price: 29990000,
    originalPrice: 33990000,
    discount: 12,
    image: 'https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumb-600x600.jpg',
    rating: 4.9,
    reviews: 89,
    isHot: true,
    installment: '0%',
    specs: {
      screen: '6.8"',
      chip: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '256GB'
    }
  },
  {
    id: 3,
    name: 'MacBook Air M2 13 inch',
    category: 'laptop',
    price: 26490000,
    originalPrice: 28990000,
    discount: 8,
    image: 'https://cdn.tgdd.vn/Products/Images/44/282827/apple-macbook-air-m2-2022-silver-600x600.jpg',
    rating: 4.7,
    reviews: 56,
    isHot: false,
    installment: '0%',
    specs: {
      screen: '13.6"',
      chip: 'Apple M2',
      ram: '8GB',
      storage: '256GB'
    }
  },
  {
    id: 4,
    name: 'iPad Pro M2 11 inch WiFi',
    category: 'tablet',
    price: 21990000,
    originalPrice: 23990000,
    discount: 8,
    image: 'https://cdn.tgdd.vn/Products/Images/522/294101/ipad-pro-m2-11-inch-wifi-space-grey-thumb-600x600.jpg',
    rating: 4.9,
    reviews: 34,
    isHot: true,
    installment: '0%',
    specs: {
      screen: '11"',
      chip: 'Apple M2',
      ram: '8GB',
      storage: '128GB'
    }
  },
  {
    id: 5,
    name: 'Apple Watch Series 9 GPS 41mm',
    category: 'watch',
    price: 10490000,
    originalPrice: 11290000,
    discount: 7,
    image: 'https://cdn.tgdd.vn/Products/Images/7077/314275/apple-watch-s9-41mm-pink-thumb-600x600.jpg',
    rating: 4.6,
    reviews: 12,
    isHot: false,
    installment: '0%',
    specs: {
      screen: '41mm',
      chip: 'S9 SiP',
      battery: '18 hours'
    }
  },
  {
    id: 6,
    name: 'Sony WH-1000XM5',
    category: 'accessories',
    price: 7990000,
    originalPrice: 9490000,
    discount: 15,
    image: 'https://cdn.tgdd.vn/Products/Images/54/282697/sony-wh-1000xm5-den-thumb-600x600.jpg',
    rating: 4.8,
    reviews: 45,
    isHot: true,
    installment: '0%',
    specs: {
      type: 'Over-ear',
      noiseCancelling: 'Yes',
      battery: '30 hours'
    }
  }
];

export const banners = [
  'https://cdn.tgdd.vn/2024/05/banner/800-200-800x200-14.png',
  'https://cdn.tgdd.vn/2024/05/banner/800-200-800x200-15.png',
  'https://cdn.tgdd.vn/2024/05/banner/800-200-800x200-16.png'
];
