import { featuredProducts } from './productData.js';
import cartService from '../services/cartService.js';

// Lấy id sản phẩm từ URL (?id=...)
function getProductIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Lấy thông tin sản phẩm từ ID
function getProductById(id) {
    return featuredProducts[id] || null;
}

// Khởi tạo gallery ảnh
function initGallery(product) {
    const mainImage = document.getElementById('mainImage');
    const thumbnailGallery = document.getElementById('thumbnailGallery');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentImageIndex = 0;
    const images = product.images || [product.image];
    
    // Hiển thị ảnh chính đầu tiên
    mainImage.src = images[0];
    mainImage.alt = product.name;
    
    // Tạo thumbnails
    thumbnailGallery.innerHTML = images.map((img, index) => `
        <img src="${img}" alt="${product.name}" class="thumbnail${index === 0 ? ' active' : ''}" 
             onclick="changeImage(${index})">
    `).join('');
    
    // Cập nhật nút điều hướng
    updateNavButtons();
    
    // Bind events cho nút điều hướng
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        changeImage(currentImageIndex);
    });
    
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        changeImage(currentImageIndex);
    });
    
    // Hàm thay đổi ảnh (global để có thể gọi từ onclick)
    window.changeImage = function(index) {
        currentImageIndex = index;
        mainImage.src = images[index];
        
        // Cập nhật active thumbnail
        document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        
        updateNavButtons();
    };
    
    function updateNavButtons() {
        prevBtn.style.display = images.length > 1 ? 'block' : 'none';
        nextBtn.style.display = images.length > 1 ? 'block' : 'none';
    }
}

// Khởi tạo accordion cho mô tả chi tiết
function initAccordion(product) {
    const accordionContainer = document.getElementById('accordionContainer');
    
    const accordionItems = [
        {
            title: 'Mô tả sản phẩm',
            content: product.description || 'Chưa có mô tả chi tiết.'
        },
        {
            title: 'Thành phần',
            content: product.ingredients || 'Chưa có thông tin thành phần.'
        },
        {
            title: 'Hướng dẫn sử dụng',
            content: product.instructions || 'Chưa có hướng dẫn sử dụng.'
        },
        {
            title: 'Thông số kỹ thuật',
            content: generateSpecificationsText(product.specifications)
        }
    ];
    
    accordionContainer.innerHTML = accordionItems.map((item, index) => `
        <div class="accordion-item">
            <div class="accordion-title" onclick="toggleAccordionItem(${index})">
                <span>${item.title}</span>
                <span class="toggle-icon">+</span>
            </div>
            <div class="accordion-content">
                <p>${item.content}</p>
            </div>
        </div>
    `).join('');
    
    // Bind events cho accordion
    window.toggleAccordionItem = function(index) {
        const title = document.querySelectorAll('.accordion-title')[index];
        const content = document.querySelectorAll('.accordion-content')[index];
        
        // Đóng tất cả các item khác
        document.querySelectorAll('.accordion-title').forEach((t, i) => {
            if (i !== index) {
                t.classList.remove('active');
                document.querySelectorAll('.accordion-content')[i].classList.remove('active');
            }
        });
        
        // Toggle item hiện tại
        title.classList.toggle('active');
        content.classList.toggle('active');
    };
}

// Tạo text cho thông số kỹ thuật
function generateSpecificationsText(specs) {
    if (!specs) return 'Chưa có thông số kỹ thuật.';
    
    return Object.entries(specs).map(([key, value]) => {
        const label = getSpecLabel(key);
        return `<strong>${label}:</strong> ${value}`;
    }).join('<br>');
}

// Lấy label cho thông số
function getSpecLabel(key) {
    const labels = {
        weight: 'Trọng lượng',
        protein: 'Protein',
        fat: 'Chất béo',
        fiber: 'Chất xơ',
        moisture: 'Độ ẩm',
        origin: 'Xuất xứ',
        expiry: 'Hạn sử dụng',
        suitable: 'Phù hợp cho',
        volume: 'Dung tích',
        type: 'Loại',
        features: 'Tính năng',
        material: 'Chất liệu',
        size: 'Kích thước',
        color: 'Màu sắc',
        care: 'Cách chăm sóc'
    };
    return labels[key] || key;
}

// Khởi tạo quantity selector
function initQuantity() {
    const decreaseBtn = document.getElementById('decreaseBtn');
    const increaseBtn = document.getElementById('increaseBtn');
    const quantityInput = document.getElementById('quantityInput');
    
    decreaseBtn.addEventListener('click', () => {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        const currentValue = parseInt(quantityInput.value);
        quantityInput.value = currentValue + 1;
    });
    
    // Đảm bảo giá trị không âm
    quantityInput.addEventListener('change', () => {
        const value = parseInt(quantityInput.value);
        if (value < 1) {
            quantityInput.value = 1;
        }
    });
}

// Render chi tiết sản phẩm
function renderProductDetail(product) {
    // Breadcrumb
    document.getElementById('categoryLink').textContent = getCategoryName(product.category);
    document.getElementById('categoryLink').href = getCategoryLink(product.category);
    document.getElementById('productName').textContent = product.name;
    
    // Thông tin sản phẩm
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('currentPrice').textContent = product.price.toLocaleString('vi-VN') + '₫';
    
    // Giá gốc và giảm giá
    if (product.originalPrice && product.originalPrice > product.price) {
        document.getElementById('originalPrice').textContent = product.originalPrice.toLocaleString('vi-VN') + '₫';
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        document.getElementById('discountBadge').textContent = `-${discount}%`;
    } else {
        document.getElementById('originalPrice').style.display = 'none';
        document.getElementById('discountBadge').style.display = 'none';
    }
    
    // Badges
    const badges = ['Bán chạy', 'Chính hãng', 'Giao hàng toàn quốc'];
    document.getElementById('productBadges').innerHTML = badges.map(badge => 
        `<span class="badge">${badge}</span>`
    ).join('');
    
    // Thông số kỹ thuật
    if (product.specifications) {
        document.getElementById('productSpecs').innerHTML = Object.entries(product.specifications)
            .map(([key, value]) => `
                <div class="spec-item">
                    <span class="spec-label">${getSpecLabel(key)}:</span>
                    <span class="spec-value">${value}</span>
                </div>
            `).join('');
    }
    
    // Khởi tạo các component
    initGallery(product);
    initAccordion(product);
    initQuantity();
    
    // Add to cart button
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        addToCart(product);
    });
    
    // Buy now button
    document.getElementById('buyNowBtn').addEventListener('click', () => {
        buyNow(product);
    });
}

// Helper functions
function getCategoryName(category) {
    const categories = {
        'thucan': 'Thức Ăn',
        'spa': 'Spa',
        'thoitrang': 'Thời Trang',
        'phukien': 'Phụ Kiện'
    };
    return categories[category] || 'Sản phẩm';
}

function getCategoryLink(category) {
    const links = {
        'thucan': '../menu/thucan.html',
        'spa': '../menu/spa.html',
        'thoitrang': '../menu/thoitrang.html',
        'phukien': '../menu/phukien.html'
    };
    return links[category] || '#';
}

// Add to cart functionality
function addToCart(product) {
    const quantity = parseInt(document.getElementById('quantityInput').value);
    
    // Sử dụng cartService để thêm vào giỏ hàng
    cartService.addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image
    }, quantity);
}

function buyNow(product) {
    const quantity = parseInt(document.getElementById('quantityInput').value);
    
    // Thêm vào giỏ hàng trước
    cartService.addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image
    }, quantity);
    
    // Hiển thị thông báo và chuyển đến trang thanh toán
    console.log(`🛒 Đã thêm ${quantity} sản phẩm "${product.name}" vào giỏ hàng và chuyển đến thanh toán`);
    
    // Chuyển đến trang thanh toán
    window.location.href = '../tinhnang/checkout.html';
}

// Main initialization function
function init() {
    const productId = getProductIdFromUrl();
    
    if (!productId) {
        alert('Không tìm thấy sản phẩm!');
        window.location.href = '../menu/index.html';
        return;
    }
    
    const product = getProductById(productId);
    
    if (!product) {
        alert('Sản phẩm không tồn tại!');
        window.location.href = '../menu/index.html';
        return;
    }
    
    console.log('Loading product:', product);
    renderProductDetail(product);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    init();
    
    // Xử lý click giỏ hàng
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            console.log('🛒 Click vào giỏ hàng - Hiển thị modal giỏ hàng');
            showCartModal();
        });
    }
    
    // Cập nhật số lượng sản phẩm trên icon giỏ hàng khi trang load
    updateCartCount();
    
    // Hàm hiển thị modal giỏ hàng
    function showCartModal() {
        console.log('🛒 Hiển thị modal giỏ hàng');
        
        // Tạo modal HTML
        const modalHTML = `
            <div id="cartModal" class="cart-modal">
                <div class="cart-modal-content">
                    <div class="cart-modal-header">
                        <h3>🛒 Giỏ hàng của bạn</h3>
                        <button class="cart-modal-close" onclick="closeCartModal()">&times;</button>
                    </div>
                    <div class="cart-modal-body" id="cartModalBody">
                        <!-- Nội dung giỏ hàng sẽ được render ở đây -->
                    </div>
                    <div class="cart-modal-footer">
                        <div class="cart-total">
                            <span>Tổng cộng: </span>
                            <span id="cartModalTotal">0₫</span>
                        </div>
                        <div class="cart-actions">
                            <button class="btn btn-secondary" onclick="closeCartModal()">Tiếp tục mua sắm</button>
                            <button class="btn btn-primary" onclick="goToCheckout()">Thanh toán</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Thêm modal vào body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Thêm CSS cho modal - Thiết kế đẹp và chuyên nghiệp
        const modalCSS = `
            <style>
                .cart-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5));
                    backdrop-filter: blur(5px);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    animation: fadeIn 0.4s ease;
                }
                
                .cart-modal-content {
                    background: linear-gradient(145deg, #ffffff, #f8f9fa);
                    border-radius: 20px;
                    width: 95%;
                    max-width: 600px;
                    max-height: 85vh;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
                    animation: slideIn 0.4s ease;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                
                .cart-modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 25px 30px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    position: relative;
                }
                
                .cart-modal-header::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
                    pointer-events: none;
                }
                
                .cart-modal-header h3 {
                    margin: 0;
                    color: white;
                    font-size: 22px;
                    font-weight: 700;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
                    position: relative;
                    z-index: 1;
                }
                
                .cart-modal-close {
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    font-size: 20px;
                    cursor: pointer;
                    color: white;
                    padding: 8px;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    position: relative;
                    z-index: 1;
                }
                
                .cart-modal-close:hover {
                    background: rgba(255, 255, 255, 0.3);
                    transform: scale(1.1);
                }
                
                .cart-modal-body {
                    padding: 30px;
                    max-height: 450px;
                    overflow-y: auto;
                    background: white;
                }
                
                .cart-modal-body::-webkit-scrollbar {
                    width: 6px;
                }
                
                .cart-modal-body::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 10px;
                }
                
                .cart-modal-body::-webkit-scrollbar-thumb {
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    border-radius: 10px;
                }
                
                .cart-modal-footer {
                    padding: 25px 30px;
                    background: linear-gradient(135deg, #f8f9fa, #e9ecef);
                    border-top: 1px solid rgba(0,0,0,0.1);
                    position: relative;
                }
                
                .cart-modal-footer::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.3), transparent);
                }
                
                .cart-total {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    font-size: 20px;
                    font-weight: 700;
                    color: #2c3e50;
                    padding: 15px 20px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                }
                
                .cart-actions {
                    display: flex;
                    gap: 15px;
                    justify-content: flex-end;
                }
                
                .cart-item {
                    display: flex;
                    align-items: center;
                    padding: 20px;
                    margin-bottom: 15px;
                    background: linear-gradient(145deg, #ffffff, #f8f9fa);
                    border-radius: 15px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.08);
                    border: 1px solid rgba(0,0,0,0.05);
                    transition: all 0.3s ease;
                }
                
                .cart-item:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
                }
                
                .cart-item:last-child {
                    margin-bottom: 0;
                }
                
                .cart-item-image {
                    width: 80px;
                    height: 80px;
                    object-fit: cover;
                    border-radius: 12px;
                    margin-right: 20px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    border: 2px solid white;
                }
                
                .cart-item-info {
                    flex: 1;
                }
                
                .cart-item-name {
                    font-weight: 700;
                    color: #2c3e50;
                    margin-bottom: 8px;
                    font-size: 16px;
                    line-height: 1.4;
                }
                
                .cart-item-price {
                    color: #e74c3c;
                    font-weight: 700;
                    font-size: 18px;
                    margin-bottom: 5px;
                }
                
                .cart-item-quantity {
                    color: #7f8c8d;
                    font-size: 14px;
                    font-weight: 500;
                }
                
                .cart-item-actions {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    align-items: center;
                }
                
                .quantity-controls {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    background: white;
                    padding: 8px 12px;
                    border-radius: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .quantity-btn {
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 28px;
                    height: 28px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: 700;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
                }
                
                .quantity-btn:hover {
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                }
                
                .quantity-controls span {
                    font-weight: 700;
                    color: #2c3e50;
                    min-width: 20px;
                    text-align: center;
                }
                
                .remove-item {
                    background: linear-gradient(135deg, #ff6b6b, #ee5a52);
                    color: white;
                    border: none;
                    border-radius: 20px;
                    padding: 8px 16px;
                    font-size: 12px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 8px rgba(238, 90, 82, 0.3);
                }
                
                .remove-item:hover {
                    transform: scale(1.05);
                    box-shadow: 0 4px 15px rgba(238, 90, 82, 0.4);
                }
                
                .empty-cart {
                    text-align: center;
                    padding: 60px 30px;
                    color: #7f8c8d;
                }
                
                .empty-cart-icon {
                    font-size: 80px;
                    margin-bottom: 20px;
                    opacity: 0.6;
                }
                
                .empty-cart p {
                    font-size: 18px;
                    margin: 10px 0;
                    font-weight: 500;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideIn {
                    from { transform: translateY(-30px) scale(0.95); opacity: 0; }
                    to { transform: translateY(0) scale(1); opacity: 1; }
                }
                
                .btn {
                    padding: 12px 24px;
                    border: none;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: 700;
                    font-size: 14px;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                }
                
                .btn-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                
                .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
                }
                
                .btn-secondary {
                    background: linear-gradient(135deg, #95a5a6, #7f8c8d);
                    color: white;
                }
                
                .btn-secondary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(149, 165, 166, 0.4);
                }
                
                @media (max-width: 768px) {
                    .cart-modal-content {
                        width: 98%;
                        margin: 10px;
                    }
                    
                    .cart-modal-header {
                        padding: 20px;
                    }
                    
                    .cart-modal-body {
                        padding: 20px;
                    }
                    
                    .cart-modal-footer {
                        padding: 20px;
                    }
                    
                    .cart-item {
                        padding: 15px;
                    }
                    
                    .cart-item-image {
                        width: 60px;
                        height: 60px;
                        margin-right: 15px;
                    }
                }
            </style>
        `;
        
        // Thêm CSS vào head
        document.head.insertAdjacentHTML('beforeend', modalCSS);
        
        // Render nội dung giỏ hàng
        renderCartModalContent();
        
        // Xử lý đóng modal khi click bên ngoài
        document.getElementById('cartModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeCartModal();
            }
        });
        
        // Xử lý phím ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeCartModal();
            }
        });
    }
    
    // Hàm đóng modal giỏ hàng
    function closeCartModal() {
        const modal = document.getElementById('cartModal');
        if (modal) {
            modal.remove();
        }
    }
    
    // Hàm chuyển đến trang thanh toán
    function goToCheckout() {
        console.log('🛒 goToCheckout() được gọi từ productDetail.js');
        // Ngăn chặn việc gọi nhiều lần
        if (window.isNavigatingToCheckout) {
            console.log('🛒 Đang chuyển đến trang thanh toán, bỏ qua lần gọi này');
            return;
        }
        window.isNavigatingToCheckout = true;
        window.location.href = '../tinhnang/checkout.html';
    }
    
    // Hàm render nội dung modal giỏ hàng
    function renderCartModalContent() {
        const cartBody = document.getElementById('cartModalBody');
        const cartTotal = document.getElementById('cartModalTotal');
        
        // Lấy giỏ hàng từ localStorage
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        
        if (cart.length === 0) {
            cartBody.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p>Giỏ hàng trống</p>
                    <p>Hãy thêm sản phẩm vào giỏ hàng!</p>
                </div>
            `;
            cartTotal.textContent = '0₫';
            return;
        }
        
        // Render danh sách sản phẩm
        cartBody.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()}₫</div>
                    <div class="cart-item-quantity">Số lượng: ${item.quantity}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Xóa</button>
                </div>
            </div>
        `).join('');
        
        // Tính tổng tiền
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toLocaleString() + '₫';
    }
    
    // Hàm cập nhật số lượng sản phẩm
    function updateCartQuantity(productId, change) {
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        const itemIndex = cart.findIndex(item => item.id === productId);
        
        if (itemIndex !== -1) {
            cart[itemIndex].quantity += change;
            
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            
            localStorage.setItem('milkcat_cart', JSON.stringify(cart));
            renderCartModalContent();
            updateCartCount();
        }
    }
    
    // Hàm xóa sản phẩm khỏi giỏ hàng
    function removeFromCart(productId) {
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        const updatedCart = cart.filter(item => item.id !== productId);
        localStorage.setItem('milkcat_cart', JSON.stringify(updatedCart));
        renderCartModalContent();
        updateCartCount();
    }
    
    // Hàm cập nhật số hiển thị trên giỏ hàng
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        const itemCount = cart.length; // Đếm số loại sản phẩm thay vì tổng số lượng
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = itemCount;
        }
    }
    
    // Thêm các hàm vào global scope để có thể gọi từ onclick
    window.closeCartModal = closeCartModal;
    window.goToCheckout = goToCheckout;
    window.updateCartQuantity = updateCartQuantity;
    window.removeFromCart = removeFromCart;
});