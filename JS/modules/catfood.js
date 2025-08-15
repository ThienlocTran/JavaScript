// modules/catfood.js - Enhanced version with modern design

const products = [
  {
    id: 1,
    name: 'Hạt Cho Mèo Trưởng Thành Cat Smile Vị Cá Ngừ',
    img: '../../image/thucan/hat1.png',
    price: 69000,
    originalPrice: 120000,
    discount: 43,
    highlight: true,
    badge: 'Nổi bật',
    category: 'hat'
  },
  {
    id: 2,
    name: 'Hạt Royal Canin Kitten Cho Mèo Con',
    img: '../../image/thucan/hat14.webp',
    price: 120000,
    originalPrice: 150000,
    discount: 20,
    highlight: true,
    badge: 'Bán chạy',
    category: 'hat'
  },
  {
    id: 3,
    name: 'Hạt Whiskas Premium Thức Ăn Cao Cấp',
    img: '../../image/thucan/hat11.webp',
    price: 85000,
    originalPrice: 110000,
    discount: 23,
    highlight: false,
    badge: 'Premium',
    category: 'hat'
  },
  {
    id: 4,
    name: 'Pate Cá Ngừ Whiskas Thơm Ngon',
    img: '../../image/thucan/hat18.webp',
    price: 45000,
    originalPrice: 65000,
    discount: 31,
    highlight: false,
    badge: 'Pate',
    category: 'wet'
  },
  {
    id: 5,
    name: 'Hạt Me-O Kitten Dành Cho Mèo Con',
    img: '../../image/thucan/hat10.png',
    price: 88000,
    originalPrice: 110000,
    discount: 20,
    highlight: false,
    badge: 'Mèo con',
    category: 'kitten'
  },
  {
    id: 6,
    name: 'Hạt Nutrience Dinh Dưỡng Cao Cấp',
    img: '../../image/thucan/hat9.png',
    price: 125000,
    originalPrice: 160000,
    discount: 22,
    highlight: false,
    badge: 'Dinh dưỡng',
    category: 'functional'
  },
  {
    id: 7,
    name: 'Hạt Whiskas Cá Thu Ngon Miệng',
    img: '../../image/thucan/hat12.webp',
    price: 95000,
    originalPrice: 130000,
    discount: 27,
    highlight: false,
    badge: 'Thơm ngon',
    category: 'hat'
  },
  {
    id: 8,
    name: 'Hạt CatSeafood Hải Sản Tươi Ngon',
    img: '../../image/thucan/hat13.jpg',
    price: 99000,
    originalPrice: 140000,
    discount: 29,
    highlight: false,
    badge: 'Hải sản',
    category: 'hat'
  },
  {
    id: 9,
    name: 'Hạt Brit Care Dinh Dưỡng Cao',
    img: '../../image/thucan/hat15.webp',
    price: 135000,
    originalPrice: 180000,
    discount: 25,
    highlight: false,
    badge: 'Cao cấp',
    category: 'functional'
  },
  {
    id: 10,
    name: 'Pate Whiskas Vị Gà Nướng Thơm Lừng',
    img: '../../image/thucan/hat16.webp',
    price: 42000,
    originalPrice: 60000,
    discount: 30,
    highlight: false,
    badge: 'Gà nướng',
    category: 'wet'
  }
];

// Format price to Vietnamese currency
function formatPrice(price) {
  return price.toLocaleString('vi-VN') + 'đ';
}

// Create product card HTML
function createProductCard(product) {
  return `
    <div class="product-card" data-id="${product.id}" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.img}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        ${product.discount ? `<div class="discount-badge">-${product.discount}%</div>` : ''}
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">
          <span class="current-price">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
          ${product.discount ? `<span class="discount-percent">-${product.discount}%</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
            <span class="cart-icon">🛒</span> Thêm vào giỏ
          </button>
          <button class="quick-view-btn" onclick="quickView(${product.id})" title="Xem nhanh">
            👁️
          </button>
        </div>
      </div>
    </div>
  `;
}

// Render products to grid
function renderProducts() {
  const highlightGrid = document.querySelector('.catfood-product-grid.highlight-grid');
  const productGrid = document.getElementById('catfood-product-grid');
  
  if (!highlightGrid || !productGrid) return;

  // Filter and render highlight products
  const highlights = products.filter(p => p.highlight);
  highlightGrid.innerHTML = highlights.map(createProductCard).join('');
  
  // Filter and render normal products
  const normals = products.filter(p => !p.highlight);
  productGrid.innerHTML = normals.map(createProductCard).join('');

  // Add entrance animations
  setTimeout(() => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
      card.style.animation = `fadeInUp 0.5s ease ${index * 0.08}s both`;
    });
  }, 100);
}

// Add product to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const button = event.target.closest('.add-to-cart-btn');
  const originalHTML = button.innerHTML;
  
  // Visual feedback
  button.innerHTML = '<span class="cart-icon">✅</span> Đã thêm!';
  button.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
  button.disabled = true;
  
  // Update cart count in header
  updateCartCount();
  
  // Add to cart logic (localStorage or sessionStorage)
  addToCartStorage(product);
  
  // Reset button after 2 seconds
  setTimeout(() => {
    button.innerHTML = originalHTML;
    button.style.background = '';
    button.disabled = false;
  }, 2000);
  
  // Show notification
  showNotification(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

// Quick view product details
function quickView(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  // Create modal or alert (simplified version)
  const details = `
🐱 ${product.name}
💰 Giá: ${formatPrice(product.price)}
${product.originalPrice ? `🏷️ Giá gốc: ${formatPrice(product.originalPrice)}` : ''}
${product.discount ? `🎯 Giảm giá: ${product.discount}%` : ''}
🏷️ Loại: ${product.badge}
  `;
  
  alert(details);
}

// Update cart count in header
function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    // Đếm số loại sản phẩm thực tế từ localStorage
    const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
    const itemCount = cart.length;
    cartCount.textContent = itemCount;
    
    // Add bounce animation
    cartCount.style.animation = 'bounce 0.6s ease';
    setTimeout(() => {
      cartCount.style.animation = '';
    }, 600);
  }
}

// Add to cart storage (localStorage)
function addToCartStorage(product) {
  let cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      quantity: 1
    });
  }
  
  localStorage.setItem('milkcat_cart', JSON.stringify(cart));
}

// Show notification
function showNotification(message) {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create new notification
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-icon">✅</span>
      <span class="notification-text">${message}</span>
    </div>
  `;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(39, 174, 96, 0.3);
    z-index: 10000;
    animation: slideInRight 0.4s ease, slideOutRight 0.4s ease 2.6s;
  `;
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}

// Filter products by category
function filterProducts(category) {
  const cards = document.querySelectorAll('.product-card');
  
  cards.forEach((card, index) => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'block';
      card.style.animation = `fadeInUp 0.4s ease ${index * 0.05}s both`;
    } else {
      card.style.display = 'none';
    }
  });
}

// Add CSS animations and styles
function addCustomStyles() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes bounce {
      0%, 20%, 53%, 80%, 100% {
        transform: translate3d(0,0,0);
      }
      40%, 43% {
        transform: translate3d(0,-8px,0);
      }
      70% {
        transform: translate3d(0,-4px,0);
      }
      90% {
        transform: translate3d(0,-2px,0);
      }
    }
    
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    @keyframes slideOutRight {
      from {
        opacity: 1;
        transform: translateX(0);
      }
      to {
        opacity: 0;
        transform: translateX(100px);
      }
    }
    
    .product-card {
      animation: fadeInUp 0.6s ease both;
    }
    
    .cart-icon {
      display: inline-block;
      transition: transform 0.3s ease;
    }
    
    .add-to-cart-btn:hover .cart-icon {
      transform: scale(1.2);
    }
    
    .notification-content {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .notification-icon {
      font-size: 1.2rem;
    }
    
    .notification-text {
      font-weight: 600;
    }
  `;
  document.head.appendChild(style);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Add custom styles
  addCustomStyles();
  
  // Render products
  renderProducts();
  
  // Add click handlers for service categories
  const serviceBlocks = document.querySelectorAll('.service-block');
  serviceBlocks.forEach((block, index) => {
    block.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Smooth scroll to products section
      const catfoodSection = document.querySelector('.catfood-section');
      if (catfoodSection) {
        catfoodSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
      
      // Filter products based on category
      const categories = ['hat', 'wet', 'kitten', 'functional'];
      const category = categories[index] || 'all';
      
      setTimeout(() => {
        filterProducts(category);
      }, 800);
    });
  });
});

// Export functions for potential use in other modules
window.catfoodModule = {
  products,
  renderProducts,
  addToCart,
  quickView,
  filterProducts
}; 