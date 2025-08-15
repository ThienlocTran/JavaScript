// JS/modules/renderFeatured.js
import { featuredProducts } from './productData.js';
import { renderProductCard } from './productCard.js';
import cartService from '../services/cartService.js';

const categories = [
  { key: 'thucan', label: 'Thức Ăn' },
  { key: 'spa', label: 'Spa' },
  { key: 'thoitrang', label: 'Thời Trang' },
  { key: 'phukien', label: 'Phụ Kiện' }
];

let currentCategory = 'thucan';
let currentPage = 0;
const PRODUCTS_PER_PAGE = 4;

// Helper functions
function formatPrice(price) {
  return price.toLocaleString('vi-VN') + '₫';
}

// Convert object to array for filtering
function getProductsArray() {
  return Object.values(featuredProducts);
}

// Navigate to product detail
window.navigateToProductDetail = function(productId) {
              window.location.href = `../../html/chitiet/product-detail.html?id=${productId}`;
};

export function initFeaturedProducts() {
  console.log('initFeaturedProducts chạy');
  console.log('featuredProducts:', featuredProducts);
  const featuredSection = document.querySelector('.featured-products');
  if (!featuredSection) return;

  const filterContainer = featuredSection.querySelector('.category-filters');
  const productList = featuredSection.querySelector('.product-list');
  const prevBtn = featuredSection.querySelector('.slider-btn.prev');
  const nextBtn = featuredSection.querySelector('.slider-btn.next');
  const slider = featuredSection.querySelector('.product-slider');

  function renderFilters() {
    filterContainer.innerHTML = categories.map(cat =>
      `<button class="filter-btn${cat.key === currentCategory ? ' active' : ''}" data-category="${cat.key}">${cat.label}</button>`
    ).join('');
  }

  function renderProducts(category, page = 0) {
    const productsArray = getProductsArray();
    const filtered = productsArray.filter(p => p.category === category);
    const start = page * PRODUCTS_PER_PAGE;
    const end = start + PRODUCTS_PER_PAGE;
    const pageProducts = filtered.slice(start, end);
    
    console.log(`Rendering ${category} page ${page}:`, pageProducts);
    
    productList.innerHTML = pageProducts.map(product => {
      return `
        <div class="product-card" data-id="${product.id}">
          <div class="product-img-container">
            <img src="${product.image}" alt="${product.name}" loading="lazy" class="product-img" data-id="${product.id}">
            <button class="quick-view-btn" data-id="${product.id}" title="Xem chi tiết">
              👁️
            </button>
          </div>
          <p class="product-name">${product.name}</p>
          <p class="product-price">${formatPrice(product.price)}</p>
          <button class="add-to-cart-btn" data-id="${product.id}">
            Thêm vào giỏ
          </button>
        </div>
      `;
    }).join('');
    
    // Add event listeners for product interactions
    addProductEventListeners();
    
    // Update navigation buttons
    updateSliderButtons(category, page);
    
    // Add entrance animations
    setTimeout(() => {
      const cards = productList.querySelectorAll('.product-card');
      cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
      });
    }, 100);
  }

  function addProductEventListeners() {
    // Click on product image to go to detail page
    const productImages = productList.querySelectorAll('.product-img');
    productImages.forEach(img => {
      img.addEventListener('click', (e) => {
        const productId = e.target.dataset.id;
        navigateToProductDetail(productId);
      });
    });

    // Click on quick view button to go to detail page
    const quickViewBtns = productList.querySelectorAll('.quick-view-btn');
    quickViewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering image click
        const productId = e.target.dataset.id;
        navigateToProductDetail(productId);
      });
    });

    // Click on add to cart button
    const addToCartBtns = productList.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = e.target.dataset.id;
        const product = featuredProducts[productId];
        if (product) {
          // Sử dụng cartService để thêm vào giỏ hàng
          cartService.addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.image
          }, 1);
        }
      });
    });
  }

  function updateSliderButtons(category, page) {
    const productsArray = getProductsArray();
    const filtered = productsArray.filter(p => p.category === category);
    const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
    prevBtn.disabled = page === 0;
    nextBtn.disabled = page >= totalPages - 1;
    
    console.log(`Navigation: page ${page + 1}/${totalPages}, prev: ${!prevBtn.disabled}, next: ${!nextBtn.disabled}`);
  }

  renderFilters();
  renderProducts(currentCategory, currentPage);

  // Filter click
  filterContainer.addEventListener('click', e => {
    if (e.target.classList.contains('filter-btn')) {
      filterContainer.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.dataset.category;
      currentPage = 0; // Reset to first page when switching category
      renderProducts(currentCategory, currentPage);
    }
  });

  // Slider buttons
  prevBtn.addEventListener('click', () => {
    const productsArray = getProductsArray();
    const filtered = productsArray.filter(p => p.category === currentCategory);
    if (currentPage > 0) {
      currentPage--;
      renderProducts(currentCategory, currentPage);
    }
  });
  
  nextBtn.addEventListener('click', () => {
    const productsArray = getProductsArray();
    const filtered = productsArray.filter(p => p.category === currentCategory);
    const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
    if (currentPage < totalPages - 1) {
      currentPage++;
      renderProducts(currentCategory, currentPage);
    }
  });

  // Auto slide
  let autoTimer = null;
  function startAutoSlide() {
    stopAutoSlide();
    autoTimer = setInterval(() => {
      const productsArray = getProductsArray();
      const filtered = productsArray.filter(p => p.category === currentCategory);
      const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
      if (currentPage < totalPages - 1) {
        currentPage++;
      } else {
        currentPage = 0;
      }
      renderProducts(currentCategory, currentPage);
    }, 3000);
  }
  function stopAutoSlide() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }
  slider.addEventListener('mouseenter', stopAutoSlide);
  slider.addEventListener('mouseleave', startAutoSlide);
  startAutoSlide();
} 