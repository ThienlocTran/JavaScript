// JS/modules/serviceByType.js
import { serviceProducts } from './productData.js';
import { renderProductCard } from './productCard.js';
import cartService from '../services/cartService.js';

// Dữ liệu mẫu cho 4 dịch vụ
const serviceData = {
    thucan: {
        title: 'Thức Ăn Cho Mèo',
        subtitle: 'Dinh dưỡng chất lượng cao',
        products: [0, 1, 2, 3, 4, 5] // 6 sản phẩm thức ăn
    },
    spa: {
        title: 'Dịch Vụ Spa',
        subtitle: 'Chăm sóc toàn diện',
        products: [6, 7, 8, 9] // 4 sản phẩm spa
    },
    thoitrang: {
        title: 'Thời Trang Mèo',
        subtitle: 'Phong cách độc đáo',
        products: [10, 11, 12, 13] // 4 sản phẩm thời trang
    },
    phukien: {
        title: 'Phụ Kiện Mèo',
        subtitle: 'Tiện ích đa dạng',
        products: [14, 15, 16, 17] // 4 sản phẩm phụ kiện
    }
};

let currentService = 'thucan';
let currentPage = 0;
const PRODUCTS_PER_PAGE = 4;

// Navigate to product detail
window.navigateToProductDetail = function(productId) {
                window.location.href = `../../html/chitiet/product-detail.html?id=${productId}`;
};

export function initServiceByType() {
    console.log('initServiceByType chạy');
    const serviceSection = document.querySelector('.service-by-type');
    if (!serviceSection) {
        console.log('❌ Không tìm thấy .service-by-type');
        return;
    }

    const serviceButtons = serviceSection.querySelectorAll('.service-tab');
    const productList = serviceSection.querySelector('.service-product-list');
    const prevBtn = serviceSection.querySelector('.slider-btn.prev');
    const nextBtn = serviceSection.querySelector('.slider-btn.next');

    console.log('✅ Tìm thấy elements:', {
        serviceButtons: serviceButtons.length,
        productList: !!productList,
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn
    });

    function renderServiceProducts(serviceKey, page = 0) {
        const service = serviceData[serviceKey];
        const allProducts = service.products.map(id => serviceProducts[id]).filter(Boolean);
        
        // Tính toán sản phẩm cho trang hiện tại
        const start = page * PRODUCTS_PER_PAGE;
        const end = start + PRODUCTS_PER_PAGE;
        const pageProducts = allProducts.slice(start, end);
        
        console.log(`Rendering ${serviceKey} page ${page}:`, pageProducts);
        
        if (pageProducts.length === 0) {
            productList.innerHTML = `
                <div class="no-products">
                    <p>Chưa có sản phẩm cho dịch vụ này</p>
                </div>
            `;
            return;
        }

        productList.innerHTML = pageProducts.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-img-container">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" class="product-img" data-id="${product.id}">
                    <button class="quick-view-btn" data-id="${product.id}" title="Xem chi tiết">
                        👁️
                    </button>
                </div>
                <p class="product-name">${product.name}</p>
                <p class="product-price">${product.price.toLocaleString('vi-VN')}₫</p>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    Thêm vào giỏ
                </button>
            </div>
        `).join('');

        // Add event listeners for product interactions
        addProductEventListeners();
        
        // Update navigation buttons
        updateNavButtons(serviceKey, page);
    }

    function updateNavButtons(serviceKey, page) {
        const service = serviceData[serviceKey];
        const allProducts = service.products.map(id => serviceProducts[id]).filter(Boolean);
        const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
        
        prevBtn.disabled = page === 0;
        nextBtn.disabled = page >= totalPages - 1;
        
        console.log(`Navigation: page ${page + 1}/${totalPages}, prev: ${!prevBtn.disabled}, next: ${!nextBtn.disabled}`);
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
                const product = serviceProducts[productId];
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

    function bindServiceEvents() {
        serviceButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                serviceButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                currentService = btn.dataset.service;
                currentPage = 0; // Reset to first page when switching service
                console.log('Switching to service:', currentService);
                renderServiceProducts(currentService, currentPage);
            });
        });
    }

    function bindNavigationEvents() {
        // Previous button
        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) {
                currentPage--;
                renderServiceProducts(currentService, currentPage);
            }
        });

        // Next button
        nextBtn.addEventListener('click', () => {
            const service = serviceData[currentService];
            const allProducts = service.products.map(id => serviceProducts[id]).filter(Boolean);
            const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
            
            if (currentPage < totalPages - 1) {
                currentPage++;
                renderServiceProducts(currentService, currentPage);
            }
        });
    }

    // Initialize
    console.log('Initializing service products...');
    renderServiceProducts(currentService, currentPage);
    bindServiceEvents();
    bindNavigationEvents();
    
    console.log('✅ ServiceByType initialized successfully');
} 