// main.js

import { initMainSlider, initBannerSlider } from './modules/slider.js';
import { featuredProducts, serviceProducts } from './modules/productData.js';
import { ProductSlider } from './modules/productSlider.js';
import { initFeaturedProducts } from './modules/renderFeatured.js';
import { initServiceByType } from './modules/serviceByType.js';
import { initNewsSlider } from './modules/newsSlider.js';
import cartService from './services/cartService.js';


document.addEventListener('DOMContentLoaded', () => {
    console.log('main.js loaded!');
    
    // Khởi tạo banner slider
    initBannerSlider();
    
    // Khởi tạo service products slider
    const serviceContainer = document.querySelector('.service-products .product-slider');
    if (serviceContainer) {
        new ProductSlider(serviceContainer, serviceProducts, 4);
    }

    // Khởi tạo featured products
    initFeaturedProducts();

    // Khởi tạo Sản phẩm Theo Dịch Vụ
    initServiceByType();

    // Khởi tạo hiệu ứng trôi tin tức
    const newsData = [
      {
        img: 'image/tintuc/nuoi-meo-can-chuan-bi-gi-03.jpg',
        title: '5 Lưu ý khi chăm sóc mèo con mới nhận nuôi',
        desc: 'Hướng dẫn chi tiết cách chăm sóc mèo con mới về nhà: dinh dưỡng, vệ sinh, phòng bệnh và làm quen môi trường mới...'
      },
      {
        img: 'image/tintuc/thuc-an-cho-meo-munchkin-01.jpg',
        title: 'Top 7 loại thức ăn hạt tốt nhất cho mèo năm 2024',
        desc: 'Tổng hợp các loại thức ăn hạt được chuyên gia khuyên dùng, giúp mèo phát triển khỏe mạnh, lông mượt và tăng sức đề kháng...'
      },
      {
        img: 'image/tintuc/cach-huan-luyen-meo-di-ve-sinh-dung-cho-04.jpg',
        title: 'Cách huấn luyện mèo đi vệ sinh đúng chỗ',
        desc: 'Bí quyết giúp mèo làm quen với khay cát, xử lý các vấn đề thường gặp khi mèo đi vệ sinh sai chỗ...'
      },
      {
        img: 'image/tintuc/benh-thuong-gap-o-meo-03.jpg',
        title: 'Những bệnh thường gặp ở mèo và cách phòng tránh',
        desc: 'Tổng hợp các bệnh phổ biến ở mèo, dấu hiệu nhận biết và cách phòng tránh hiệu quả cho "boss" nhà bạn...'
      },
      // Thêm nhiều tin hơn 4 để test slider
      {
        img: 'image/tintuc/meo-tam-the-01.jpg',
        title: 'Mèo tam thể: Đặc điểm và ý nghĩa phong thủy',
        desc: 'Khám phá những điều thú vị về mèo tam thể, ý nghĩa phong thủy và cách chăm sóc chúng.'
      },
      {
        img: 'image/tintuc/meo-anh-long-ngan-01.jpg',
        title: 'Mèo Anh lông ngắn: Cẩm nang nuôi và chăm sóc',
        desc: 'Tìm hiểu cách nuôi dưỡng, chăm sóc và phòng bệnh cho mèo Anh lông ngắn.'
      },
      {
        img: 'image/tintuc/meo-bi-benh-tieu-chay.jpg',
        title: 'Xử lý khi mèo bị tiêu chảy',
        desc: 'Nguyên nhân, dấu hiệu và cách xử lý khi mèo cưng bị tiêu chảy.'
      },
      {
        img: 'image/tintuc/meo-bi-rung-long.jpg',
        title: 'Nguyên nhân mèo bị rụng lông nhiều',
        desc: 'Các nguyên nhân phổ biến khiến mèo rụng lông và cách khắc phục.'
      }
    ];
    console.log('Gọi initNewsSlider', newsData);
    initNewsSlider({
      selector: '.news-slider',
      newsData,
      speed: 7000, // 7s tự động next
      pauseOnHover: true,
      loop: true
    });


    
    // Login modal đã được thay thế bằng trang đăng nhập riêng biệt
    console.log('🔧 Sử dụng trang đăng nhập riêng biệt thay vì modal');
    
    // Bind events cho login/register buttons
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    
    console.log('🔍 Tìm thấy login button:', loginBtn);
    console.log('🔍 Tìm thấy register button:', registerBtn);
    
            if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('🖱️ Click vào nút đăng nhập - Chuyển hướng đến trang đăng nhập');
                window.location.href = '../tinhnang/login.html';
            });
        }
        
        if (registerBtn) {
            registerBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('🖱️ Click vào nút đăng ký - Chuyển hướng đến trang đăng ký');
                window.location.href = '../chitiet/register.html';
            });
        }
    
    // Kiểm tra trạng thái đăng nhập và hiển thị thông tin người dùng
    checkLoginStatus();
    
    // Xử lý đăng xuất
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            checkLoginStatus();
            console.log('✅ Đã đăng xuất thành công');
        });
    }
    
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
    
    console.log('✅ MilkCat Shop đã sẵn sàng với giỏ hàng thông minh!');
    
    // Debug: Kiểm tra xem nút có tồn tại không
    setTimeout(() => {
        const loginBtn = document.querySelector('.btn-login');
        const registerBtn = document.querySelector('.btn-register');
        console.log('🔍 Debug - Login button:', loginBtn);
        console.log('🔍 Debug - Register button:', registerBtn);
        if (loginBtn) {
            console.log('🔍 Debug - Login button style:', window.getComputedStyle(loginBtn));
        }
        if (registerBtn) {
            console.log('🔍 Debug - Register button style:', window.getComputedStyle(registerBtn));
        }
    }, 1000);
    
    // Hàm kiểm tra trạng thái đăng nhập
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const userEmail = localStorage.getItem('userEmail');
        const authButtons = document.getElementById('authButtons');
        const userInfo = document.getElementById('userInfo');
        const userName = document.getElementById('userName');
        
        if (isLoggedIn && userEmail) {
            // Ẩn nút đăng nhập/đăng ký
            if (authButtons) authButtons.style.display = 'none';
            
            // Hiển thị thông tin người dùng
            if (userInfo) {
                userInfo.style.display = 'flex';
                if (userName) {
                    // Lấy tên từ email (phần trước @)
                    const name = userEmail.split('@')[0];
                    userName.textContent = name;
                }
            }
        } else {
            // Hiển thị nút đăng nhập/đăng ký
            if (authButtons) authButtons.style.display = 'flex';
            
            // Ẩn thông tin người dùng
            if (userInfo) userInfo.style.display = 'none';
        }
    }
    
    // Hàm hiển thị modal giỏ hàng
    function showCartModal() {
        console.log('🛒 Hiển thị modal giỏ hàng');
        
        // Debug: Kiểm tra dữ liệu localStorage
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        console.log('🛒 Dữ liệu giỏ hàng khi mở modal:', cart);
        console.log('🛒 Số lượng sản phẩm:', cart.length);
        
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
        console.log('🛒 goToCheckout() được gọi từ main.js');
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
        console.log('🛒 renderCartModalContent() được gọi');
        
        const cartBody = document.getElementById('cartModalBody');
        const cartTotal = document.getElementById('cartModalTotal');
        
        // Lấy giỏ hàng từ localStorage
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        console.log('🛒 Dữ liệu giỏ hàng từ localStorage:', cart);
        console.log('🛒 Số lượng sản phẩm trong giỏ hàng:', cart.length);
        
        if (cart.length === 0) {
            console.log('🛒 Giỏ hàng trống - Hiển thị thông báo trống');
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
        console.log('🛒 updateCartCount() được gọi');
        
        const cart = JSON.parse(localStorage.getItem('milkcat_cart') || '[]');
        const itemCount = cart.length; // Đếm số loại sản phẩm thay vì tổng số lượng
        console.log('🛒 Số loại sản phẩm trong giỏ hàng:', itemCount);
        
        const cartCountElement = document.getElementById('cart-count');
        console.log('🛒 Element cart-count:', cartCountElement);
        
        if (cartCountElement) {
            cartCountElement.textContent = itemCount;
            console.log('🛒 Đã cập nhật số loại sản phẩm hiển thị:', itemCount);
        } else {
            console.log('🛒 Không tìm thấy element cart-count');
        }
    }
    
    // Thêm các hàm vào global scope để có thể gọi từ onclick
    window.closeCartModal = closeCartModal;
    window.goToCheckout = goToCheckout;
    window.updateCartQuantity = updateCartQuantity;
    window.removeFromCart = removeFromCart;
});
