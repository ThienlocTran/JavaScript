/**
 * Cart Service - Quản lý giỏ hàng thông minh
 */
class CartService {
    constructor() {
        this.cart = this.loadCart();
        this.init();
    }

    // Khởi tạo giỏ hàng
    init() {
        this.updateCartCount();
        // Không tự động bind events để tránh xung đột với main.js
        // this.bindEvents();
    }

    // Load giỏ hàng từ localStorage
    loadCart() {
        const savedCart = localStorage.getItem('milkcat_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Lưu giỏ hàng vào localStorage
    saveCart() {
        localStorage.setItem('milkcat_cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    // Thêm sản phẩm vào giỏ hàng
    addToCart(product, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                originalPrice: product.originalPrice,
                image: product.image,
                quantity: quantity,
                addedAt: new Date().toISOString()
            });
        }

        this.saveCart();
        this.showAddToCartNotification(product.name);
    }

    // Xóa sản phẩm khỏi giỏ hàng
    removeFromCart(productId) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            this.cart = this.cart.filter(item => item.id !== productId);
            this.saveCart();
            this.updateCartModal();
            this.showNotification(`Đã xóa "${item.name}" khỏi giỏ hàng`, 'success');
        }
    }

    // Cập nhật số lượng sản phẩm
    updateQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            // Validate quantity
            if (newQuantity <= 0) {
                this.removeFromCart(productId);
                return;
            }
            
            if (newQuantity > 99) {
                newQuantity = 99;
                this.showNotification('Số lượng tối đa là 99 sản phẩm!', 'warning');
            }
            
            // Cập nhật số lượng
            item.quantity = newQuantity;
            this.saveCart();
            this.updateCartModal();
            
            // Hiển thị thông báo cập nhật
            this.showNotification(`Đã cập nhật số lượng "${item.name}" thành ${newQuantity}`, 'success');
        }
    }

    // Đếm số loại sản phẩm (không phải tổng số lượng)
    getCartItemCount() {
        return this.cart.length;
    }

    // Tính tổng tiền
    getTotalAmount() {
        return this.cart.reduce((total, item) => {
            const price = item.originalPrice || item.price;
            return total + (price * item.quantity);
        }, 0);
    }

    // Tính tổng tiền sau giảm giá
    getDiscountedTotal() {
        return this.cart.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }

    // Cập nhật số hiển thị trên giỏ hàng
    updateCartCount() {
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = this.getCartItemCount();
            
            // Thêm hiệu ứng bounce khi có sản phẩm
            if (this.getCartItemCount() > 0) {
                cartCountElement.classList.add('bounce');
                setTimeout(() => {
                    cartCountElement.classList.remove('bounce');
                }, 300);
            }
        }
    }

    // Bind events
    bindEvents() {
        // Click vào giỏ hàng để mở modal
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                this.showCartModal();
            });
        }

        // Click bên ngoài để đóng modal
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cart-modal-overlay')) {
                this.hideCartModal();
            }
        });

        // Bind events cho cart modal buttons (sử dụng event delegation)
        document.addEventListener('click', (e) => {
            // Nút "Tiếp tục mua"
            if (e.target.id === 'continueShoppingBtn') {
                this.hideCartModal();
            }
            
            // Nút "Thanh toán"
            if (e.target.id === 'checkoutBtn') {
                this.checkout();
            }
            
            // Nút đóng modal
            if (e.target.classList.contains('cart-close-btn')) {
                this.hideCartModal();
            }
        });
    }

    // Hiển thị thông báo thêm vào giỏ hàng
    showAddToCartNotification(productName) {
        // Tạo notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">✅</span>
                <span class="notification-text">Đã thêm "${productName}" vào giỏ hàng!</span>
            </div>
        `;

        // Thêm styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(90deg, #ff512f 0%, #dd2476 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(255,126,95,0.3);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: 'Poppins', Arial, sans-serif;
            font-weight: 600;
        `;

        document.body.appendChild(notification);

        // Hiển thị notification
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Tự động ẩn sau 3 giây
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Hiển thị modal giỏ hàng
    showCartModal() {
        // Tạo modal nếu chưa có
        if (!document.querySelector('.cart-modal-overlay')) {
            this.createCartModal();
        }

        const modal = document.querySelector('.cart-modal-overlay');
        modal.style.display = 'flex';
        this.updateCartModal();
    }

    // Ẩn modal giỏ hàng
    hideCartModal() {
        const modal = document.querySelector('.cart-modal-overlay');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    // Tạo modal giỏ hàng
    createCartModal() {
        const modalHTML = `
            <div class="cart-modal-overlay">
                <div class="cart-modal">
                    <div class="cart-modal-header">
                        <h3>Giỏ hàng của bạn</h3>
                        <button class="cart-close-btn">&times;</button>
                    </div>
                    <div class="cart-modal-content">
                        <div class="cart-items" id="cartItems">
                            <!-- Cart items will be rendered here -->
                        </div>
                        <div class="cart-summary" id="cartSummary">
                            <!-- Cart summary will be rendered here -->
                        </div>
                    </div>
                    <div class="cart-modal-footer">
                        <button class="btn btn-secondary" id="continueShoppingBtn">Tiếp tục mua</button>
                        <button class="btn btn-primary" id="checkoutBtn">Thanh toán</button>
                    </div>
                </div>
            </div>
        `;

        // Thêm styles
        const style = document.createElement('style');
        style.textContent = `
            .cart-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                display: none;
                justify-content: center;
                align-items: center;
                z-index: 1000;
            }

            .cart-modal {
                background: white;
                border-radius: 20px;
                width: 90%;
                max-width: 600px;
                max-height: 80vh;
                overflow: hidden;
                box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            }

            .cart-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                border-bottom: 1px solid #eee;
                background: #fff7f2;
            }

            .cart-modal-header h3 {
                margin: 0;
                color: #333;
                font-size: 1.2rem;
                font-weight: 700;
            }

            .cart-close-btn {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #666;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s;
            }

            .cart-close-btn:hover {
                background: #ff7e5f;
                color: white;
            }

            .cart-modal-content {
                padding: 20px;
                max-height: 400px;
                overflow-y: auto;
            }

            .cart-item {
                display: flex;
                align-items: center;
                padding: 15px 0;
                border-bottom: 1px solid #eee;
                position: relative;
            }

            .cart-item:last-child {
                border-bottom: none;
            }

            .cart-item-image {
                width: 60px;
                height: 60px;
                border-radius: 8px;
                object-fit: cover;
                margin-right: 15px;
            }

            .cart-item-info {
                flex: 1;
            }

            .cart-item-name {
                font-weight: 600;
                color: #333;
                margin-bottom: 5px;
            }

            .cart-item-price {
                color: #ff7e5f;
                font-weight: 600;
            }

            .cart-item-quantity {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-top: 5px;
            }

            .quantity-btn {
                background: #ff7e5f;
                color: white;
                border: none;
                width: 28px;
                height: 28px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 16px;
                font-weight: bold;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
                user-select: none;
            }

            .quantity-btn:hover {
                background: #dd2476;
                transform: scale(1.1);
            }

            .quantity-btn:active {
                transform: scale(0.95);
            }

            .quantity-input {
                width: 50px;
                text-align: center;
                border: 2px solid #ddd;
                border-radius: 6px;
                padding: 4px;
                font-size: 14px;
                font-weight: 600;
                transition: border-color 0.3s ease;
            }

            .quantity-input:focus {
                outline: none;
                border-color: #ff7e5f;
                box-shadow: 0 0 0 2px rgba(255, 126, 95, 0.2);
            }

            .cart-item-total {
                font-weight: 700;
                color: #dd2476;
                margin-left: 15px;
                font-size: 16px;
            }

            .remove-item-btn {
                background: #ff4757;
                color: white;
                border: none;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 16px;
                font-weight: bold;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-left: 10px;
                transition: all 0.3s ease;
                opacity: 0.7;
            }

            .remove-item-btn:hover {
                background: #ff3742;
                opacity: 1;
                transform: scale(1.1);
            }

            .remove-item-btn:active {
                transform: scale(0.95);
            }

            .cart-summary {
                margin-top: 20px;
                padding-top: 20px;
                border-top: 2px solid #eee;
            }

            .summary-row {
                display: flex;
                justify-content: space-between;
                margin-bottom: 10px;
            }

            .summary-label {
                color: #666;
            }

            .summary-value {
                font-weight: 600;
                color: #333;
            }

            .summary-total {
                font-size: 1.2rem;
                color: #dd2476;
                font-weight: 700;
            }

            .cart-modal-footer {
                display: flex;
                gap: 15px;
                padding: 20px;
                border-top: 1px solid #eee;
                background: #fff7f2;
            }

            .btn {
                flex: 1;
                padding: 12px 20px;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
            }

            .btn-secondary {
                background: #f0f0f0;
                color: #666;
            }

            .btn-primary {
                background: linear-gradient(90deg, #ff512f 0%, #dd2476 100%);
                color: white;
            }

            .btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(255,126,95,0.3);
            }

            .cart-count.bounce {
                animation: bounce 0.3s ease;
            }

            @keyframes bounce {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.2); }
            }

            .empty-cart {
                text-align: center;
                padding: 40px 20px;
                color: #666;
            }

            .empty-cart-icon {
                font-size: 48px;
                margin-bottom: 15px;
            }
        `;

        document.head.appendChild(style);
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Bind close button
        const closeBtn = document.querySelector('.cart-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.hideCartModal();
            });
        }
    }

    // Cập nhật nội dung modal giỏ hàng
    updateCartModal() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartSummaryContainer = document.getElementById('cartSummary');

        if (!cartItemsContainer || !cartSummaryContainer) return;

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p>Giỏ hàng trống</p>
                    <p>Hãy thêm sản phẩm vào giỏ hàng!</p>
                </div>
            `;
            cartSummaryContainer.innerHTML = '';
        } else {
            // Render cart items
            cartItemsContainer.innerHTML = this.cart.map(item => `
                <div class="cart-item" data-product-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${item.price.toLocaleString()}₫</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus-btn" data-product-id="${item.id}" data-action="decrease">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" 
                                   data-product-id="${item.id}" min="1" max="99">
                            <button class="quantity-btn plus-btn" data-product-id="${item.id}" data-action="increase">+</button>
                        </div>
                    </div>
                    <div class="cart-item-total">${(item.price * item.quantity).toLocaleString()}₫</div>
                    <button class="remove-item-btn" data-product-id="${item.id}" title="Xóa sản phẩm">×</button>
                </div>
            `).join('');

            // Bind events cho các nút quantity
            this.bindQuantityEvents();

            // Render cart summary
            const totalAmount = this.getTotalAmount();
            const discountedTotal = this.getDiscountedTotal();
            const savings = totalAmount - discountedTotal;

            cartSummaryContainer.innerHTML = `
                <div class="summary-row">
                    <span class="summary-label">Tạm tính:</span>
                    <span class="summary-value">${totalAmount.toLocaleString()}₫</span>
                </div>
                ${savings > 0 ? `
                <div class="summary-row">
                    <span class="summary-label">Tiết kiệm:</span>
                    <span class="summary-value" style="color: #25d366;">-${savings.toLocaleString()}₫</span>
                </div>
                ` : ''}
                <div class="summary-row summary-total">
                    <span class="summary-label">Tổng cộng:</span>
                    <span class="summary-value">${discountedTotal.toLocaleString()}₫</span>
                </div>
            `;
        }
    }

    // Bind events cho các nút quantity
    bindQuantityEvents() {
        // Nút giảm số lượng
        const minusBtns = document.querySelectorAll('.minus-btn');
        minusBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(btn.getAttribute('data-product-id'));
                const item = this.cart.find(item => item.id === productId);
                if (item && item.quantity > 1) {
                    this.updateQuantity(productId, item.quantity - 1);
                } else if (item && item.quantity === 1) {
                    // Hiển thị confirm dialog trước khi xóa
                    if (confirm('Bạn có muốn xóa sản phẩm này khỏi giỏ hàng?')) {
                        this.removeFromCart(productId);
                    }
                }
            });
        });

        // Nút tăng số lượng
        const plusBtns = document.querySelectorAll('.plus-btn');
        plusBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(btn.getAttribute('data-product-id'));
                const item = this.cart.find(item => item.id === productId);
                if (item) {
                    this.updateQuantity(productId, item.quantity + 1);
                }
            });
        });

        // Input số lượng
        const quantityInputs = document.querySelectorAll('.quantity-input');
        quantityInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const productId = parseInt(e.target.getAttribute('data-product-id'));
                let newQuantity = parseInt(e.target.value);
                
                // Validate input
                if (isNaN(newQuantity) || newQuantity < 1) {
                    newQuantity = 1;
                } else if (newQuantity > 99) {
                    newQuantity = 99;
                }
                
                this.updateQuantity(productId, newQuantity);
            });

            // Prevent non-numeric input
            input.addEventListener('keypress', (e) => {
                if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                }
            });
        });

        // Nút xóa sản phẩm
        const removeBtns = document.querySelectorAll('.remove-item-btn');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(btn.getAttribute('data-product-id'));
                if (confirm('Bạn có muốn xóa sản phẩm này khỏi giỏ hàng?')) {
                    this.removeFromCart(productId);
                }
            });
        });
    }

    // Thanh toán
    checkout() {
        console.log('🛒 checkout() được gọi từ CartService');
        // Ngăn chặn việc gọi nhiều lần
        if (window.isNavigatingToCheckout) {
            console.log('🛒 Đang chuyển đến trang thanh toán, bỏ qua lần gọi này');
            return;
        }
        window.isNavigatingToCheckout = true;
        
        if (this.cart.length === 0) {
            this.showNotification('Giỏ hàng trống!', 'warning');
            return;
        }
        
        // Chuyển đến trang thanh toán
        window.location.href = '../tinhnang/checkout.html';
    }

    // Hiển thị form thanh toán
    showCheckoutForm() {
        const totalAmount = this.getDiscountedTotal();
        
        const checkoutHTML = `
            <div class="checkout-overlay" id="checkoutOverlay">
                <div class="checkout-modal">
                    <div class="checkout-header">
                        <h2>Thanh Toán</h2>
                        <button class="checkout-close" id="checkoutClose">&times;</button>
                    </div>
                    
                    <div class="checkout-content">
                        <div class="order-summary">
                            <h3>Thông Tin Đơn Hàng</h3>
                            <div class="order-items">
                                ${this.cart.map(item => `
                                    <div class="order-item">
                                        <img src="${item.image}" alt="${item.name}" class="order-item-image">
                                        <div class="order-item-info">
                                            <div class="order-item-name">${item.name}</div>
                                            <div class="order-item-quantity">Số lượng: ${item.quantity}</div>
                                            <div class="order-item-price">${(item.price * item.quantity).toLocaleString()}₫</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="order-total">
                                <span>Tổng cộng:</span>
                                <span class="total-amount">${totalAmount.toLocaleString()}₫</span>
                            </div>
                        </div>
                        
                        <div class="customer-info">
                            <h3>Thông Tin Khách Hàng</h3>
                            <form id="checkoutForm">
                                <div class="form-group">
                                    <label for="customerName">Họ tên *</label>
                                    <input type="text" id="customerName" required>
                                </div>
                                <div class="form-group">
                                    <label for="customerPhone">Số điện thoại *</label>
                                    <input type="tel" id="customerPhone" required>
                                </div>
                                <div class="form-group">
                                    <label for="customerEmail">Email</label>
                                    <input type="email" id="customerEmail">
                                </div>
                                <div class="form-group">
                                    <label for="customerAddress">Địa chỉ giao hàng *</label>
                                    <textarea id="customerAddress" rows="3" required></textarea>
                                </div>
                                <div class="form-group">
                                    <label for="customerNote">Ghi chú</label>
                                    <textarea id="customerNote" rows="2"></textarea>
                                </div>
                            </form>
                        </div>
                        
                        <div class="payment-method">
                            <h3>Phương Thức Thanh Toán</h3>
                            <div class="payment-options">
                                <label class="payment-option">
                                    <input type="radio" name="paymentMethod" value="cod" checked>
                                    <span class="payment-label">
                                        <span class="payment-icon">💵</span>
                                        Thanh toán khi nhận hàng (COD)
                                    </span>
                                </label>
                                <label class="payment-option">
                                    <input type="radio" name="paymentMethod" value="bank">
                                    <span class="payment-label">
                                        <span class="payment-icon">🏦</span>
                                        Chuyển khoản ngân hàng
                                    </span>
                                </label>
                                <label class="payment-option">
                                    <input type="radio" name="paymentMethod" value="momo">
                                    <span class="payment-label">
                                        <span class="payment-icon">💜</span>
                                        Ví MoMo
                                    </span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="checkout-footer">
                        <button class="btn-secondary" id="cancelCheckout">Hủy</button>
                        <button class="btn-primary" id="confirmOrder">Xác Nhận Đặt Hàng</button>
                    </div>
                </div>
            </div>
        `;

        // Thêm CSS cho checkout
        const checkoutCSS = `
            <style>
                .checkout-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 2000;
                }
                
                .checkout-modal {
                    background: white;
                    border-radius: 12px;
                    max-width: 800px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                }
                
                .checkout-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 20px;
                    border-bottom: 1px solid #eee;
                }
                
                .checkout-header h2 {
                    margin: 0;
                    color: #333;
                }
                
                .checkout-close {
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #666;
                }
                
                .checkout-content {
                    padding: 20px;
                }
                
                .order-summary, .customer-info, .payment-method {
                    margin-bottom: 30px;
                }
                
                .order-summary h3, .customer-info h3, .payment-method h3 {
                    margin-bottom: 15px;
                    color: #333;
                    font-size: 18px;
                }
                
                .order-items {
                    max-height: 200px;
                    overflow-y: auto;
                    border: 1px solid #eee;
                    border-radius: 8px;
                    padding: 10px;
                }
                
                .order-item {
                    display: flex;
                    align-items: center;
                    padding: 10px;
                    border-bottom: 1px solid #f5f5f5;
                }
                
                .order-item:last-child {
                    border-bottom: none;
                }
                
                .order-item-image {
                    width: 50px;
                    height: 50px;
                    object-fit: cover;
                    border-radius: 6px;
                    margin-right: 15px;
                }
                
                .order-item-info {
                    flex: 1;
                }
                
                .order-item-name {
                    font-weight: 600;
                    margin-bottom: 5px;
                }
                
                .order-item-quantity {
                    font-size: 14px;
                    color: #666;
                }
                
                .order-item-price {
                    font-weight: 600;
                    color: #ff7e5f;
                }
                
                .order-total {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 15px 0;
                    border-top: 2px solid #eee;
                    margin-top: 15px;
                    font-weight: 600;
                    font-size: 18px;
                }
                
                .total-amount {
                    color: #ff7e5f;
                    font-size: 20px;
                }
                
                .form-group {
                    margin-bottom: 15px;
                }
                
                .form-group label {
                    display: block;
                    margin-bottom: 5px;
                    font-weight: 600;
                    color: #333;
                }
                
                .form-group input, .form-group textarea {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 6px;
                    font-size: 14px;
                }
                
                .form-group textarea {
                    resize: vertical;
                }
                
                .payment-options {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                
                .payment-option {
                    display: flex;
                    align-items: center;
                    padding: 15px;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                
                .payment-option:hover {
                    border-color: #ff7e5f;
                    background: #fff7f2;
                }
                
                .payment-option input[type="radio"] {
                    margin-right: 10px;
                }
                
                .payment-label {
                    display: flex;
                    align-items: center;
                    font-weight: 500;
                }
                
                .payment-icon {
                    margin-right: 10px;
                    font-size: 18px;
                }
                
                .checkout-footer {
                    display: flex;
                    justify-content: space-between;
                    padding: 20px;
                    border-top: 1px solid #eee;
                    gap: 15px;
                }
                
                .btn-secondary, .btn-primary {
                    padding: 12px 24px;
                    border: none;
                    border-radius: 6px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                
                .btn-secondary {
                    background: #f5f5f5;
                    color: #666;
                }
                
                .btn-secondary:hover {
                    background: #e5e5e5;
                }
                
                .btn-primary {
                    background: linear-gradient(90deg, #ff512f 0%, #dd2476 100%);
                    color: white;
                    flex: 1;
                }
                
                .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(255, 126, 95, 0.3);
                }
                
                @media (max-width: 768px) {
                    .checkout-modal {
                        width: 95%;
                        margin: 10px;
                    }
                    
                    .checkout-footer {
                        flex-direction: column;
                    }
                }
            </style>
        `;

        // Thêm HTML và CSS vào trang
        document.head.insertAdjacentHTML('beforeend', checkoutCSS);
        document.body.insertAdjacentHTML('beforeend', checkoutHTML);

        // Bind events
        this.bindCheckoutEvents();
    }

    // Bind events cho checkout form
    bindCheckoutEvents() {
        const closeBtn = document.getElementById('checkoutClose');
        const cancelBtn = document.getElementById('cancelCheckout');
        const confirmBtn = document.getElementById('confirmOrder');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.hideCheckoutForm();
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.hideCheckoutForm();
            });
        }

        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                this.processOrder();
            });
        }

        // Đóng khi click bên ngoài
        const overlay = document.getElementById('checkoutOverlay');
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.hideCheckoutForm();
                }
            });
        }
    }

    // Ẩn form thanh toán
    hideCheckoutForm() {
        const overlay = document.getElementById('checkoutOverlay');
        if (overlay) {
            overlay.remove();
        }
    }

    // Xử lý đặt hàng
    processOrder() {
        const form = document.getElementById('checkoutForm');
        if (!form) return;

        // Validate form
        const customerName = document.getElementById('customerName').value.trim();
        const customerPhone = document.getElementById('customerPhone').value.trim();
        const customerAddress = document.getElementById('customerAddress').value.trim();

        if (!customerName || !customerPhone || !customerAddress) {
            this.showNotification('Vui lòng điền đầy đủ thông tin bắt buộc!', 'error');
            return;
        }

        // Lấy thông tin đơn hàng
        const orderData = {
            customer: {
                name: customerName,
                phone: customerPhone,
                email: document.getElementById('customerEmail').value.trim(),
                address: customerAddress,
                note: document.getElementById('customerNote').value.trim()
            },
            items: this.cart,
            total: this.getDiscountedTotal(),
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            orderDate: new Date().toISOString()
        };

        // Hiển thị thông báo thành công
        this.showOrderSuccess(orderData);
        
        // Xóa giỏ hàng
        this.clearCart();
        
        // Ẩn form thanh toán
        this.hideCheckoutForm();
        
        // Ẩn modal giỏ hàng
        this.hideCartModal();
    }

    // Hiển thị thông báo đặt hàng thành công
    showOrderSuccess(orderData) {
        const successHTML = `
            <div class="order-success-overlay" id="orderSuccessOverlay">
                <div class="order-success-modal">
                    <div class="success-icon">✅</div>
                    <h2>Đặt Hàng Thành Công!</h2>
                    <p>Cảm ơn bạn đã đặt hàng tại MilkCat Shop</p>
                    
                    <div class="order-details">
                        <h3>Thông Tin Đơn Hàng</h3>
                        <div class="order-info">
                            <p><strong>Mã đơn hàng:</strong> #${Date.now()}</p>
                            <p><strong>Khách hàng:</strong> ${orderData.customer.name}</p>
                            <p><strong>Số điện thoại:</strong> ${orderData.customer.phone}</p>
                            <p><strong>Tổng tiền:</strong> ${orderData.total.toLocaleString()}₫</p>
                            <p><strong>Phương thức thanh toán:</strong> ${this.getPaymentMethodName(orderData.paymentMethod)}</p>
                        </div>
                    </div>
                    
                    <div class="success-actions">
                        <button class="btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()">Đóng</button>
                        <button class="btn-primary" onclick="window.print()">In Đơn Hàng</button>
                    </div>
                </div>
            </div>
        `;

        const successCSS = `
            <style>
                .order-success-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 3000;
                }
                
                .order-success-modal {
                    background: white;
                    border-radius: 12px;
                    padding: 30px;
                    max-width: 500px;
                    width: 90%;
                    text-align: center;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                }
                
                .success-icon {
                    font-size: 60px;
                    margin-bottom: 20px;
                }
                
                .order-success-modal h2 {
                    color: #25d366;
                    margin-bottom: 10px;
                }
                
                .order-success-modal p {
                    color: #666;
                    margin-bottom: 20px;
                }
                
                .order-details {
                    text-align: left;
                    margin: 20px 0;
                    padding: 15px;
                    background: #f9f9f9;
                    border-radius: 8px;
                }
                
                .order-details h3 {
                    margin-bottom: 10px;
                    color: #333;
                }
                
                .order-info p {
                    margin: 5px 0;
                    font-size: 14px;
                }
                
                .success-actions {
                    display: flex;
                    gap: 10px;
                    justify-content: center;
                    margin-top: 20px;
                }
            </style>
        `;

        document.head.insertAdjacentHTML('beforeend', successCSS);
        document.body.insertAdjacentHTML('beforeend', successHTML);
    }

    // Lấy tên phương thức thanh toán
    getPaymentMethodName(method) {
        const methods = {
            'cod': 'Thanh toán khi nhận hàng (COD)',
            'bank': 'Chuyển khoản ngân hàng',
            'momo': 'Ví MoMo'
        };
        return methods[method] || method;
    }

    // Hiển thị thông báo
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 4000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        switch (type) {
            case 'success':
                notification.style.background = '#25d366';
                break;
            case 'error':
                notification.style.background = '#ff4444';
                break;
            case 'warning':
                notification.style.background = '#ffaa00';
                break;
            default:
                notification.style.background = '#25d366';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Xóa toàn bộ giỏ hàng
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartModal();
    }
}

// Tạo instance global
const cartService = new CartService();

export default cartService; 