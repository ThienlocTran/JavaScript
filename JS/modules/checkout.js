/**
 * Checkout Module - Xử lý trang thanh toán
 */
import cartService from '../services/cartService.js';

class CheckoutModule {
    constructor() {
        this.cart = cartService.cart;
        this.init();
    }

    // Khởi tạo
    init() {
        this.loadOrderSummary();
        this.bindEvents();
        this.updateCartCount();
    }

    // Cập nhật số hiển thị trên giỏ hàng
    updateCartCount() {
        cartService.updateCartCount();
    }

    // Load thông tin đơn hàng
    loadOrderSummary() {
        if (this.cart.length === 0) {
            this.showEmptyCart();
            return;
        }

        this.renderOrderItems();
        this.renderOrderTotal();
        this.renderSummaryDetails();
    }

    // Hiển thị giỏ hàng trống
    showEmptyCart() {
        const orderItemsContainer = document.getElementById('orderItems');
        const orderTotalContainer = document.getElementById('orderTotal');
        const summaryDetailsContainer = document.getElementById('summaryDetails');

        if (orderItemsContainer) {
            orderItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p>Giỏ hàng trống</p>
                    <p>Hãy thêm sản phẩm vào giỏ hàng!</p>
                    <a href="index.html" class="btn btn-primary">Tiếp tục mua sắm</a>
                </div>
            `;
        }

        if (orderTotalContainer) {
            orderTotalContainer.innerHTML = '';
        }

        if (summaryDetailsContainer) {
            summaryDetailsContainer.innerHTML = '';
        }
    }

    // Render danh sách sản phẩm
    renderOrderItems() {
        const orderItemsContainer = document.getElementById('orderItems');
        if (!orderItemsContainer) return;

        orderItemsContainer.innerHTML = this.cart.map(item => `
            <div class="order-item">
                <img src="${item.image}" alt="${item.name}" class="order-item-image">
                <div class="order-item-info">
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-quantity">Số lượng: ${item.quantity}</div>
                    <div class="order-item-price">${(item.price * item.quantity).toLocaleString()}₫</div>
                </div>
            </div>
        `).join('');
    }

    // Render tổng tiền đơn hàng
    renderOrderTotal() {
        const orderTotalContainer = document.getElementById('orderTotal');
        if (!orderTotalContainer) return;

        const totalAmount = this.getTotalAmount();
        const discountedTotal = this.getDiscountedTotal();
        const savings = totalAmount - discountedTotal;

        orderTotalContainer.innerHTML = `
            <div class="total-row">
                <span>Tạm tính:</span>
                <span>${totalAmount.toLocaleString()}₫</span>
            </div>
            ${savings > 0 ? `
            <div class="total-row">
                <span>Tiết kiệm:</span>
                <span style="color: #25d366;">-${savings.toLocaleString()}₫</span>
            </div>
            ` : ''}
            <div class="total-row final">
                <span>Tổng cộng:</span>
                <span>${discountedTotal.toLocaleString()}₫</span>
            </div>
        `;
    }

    // Render chi tiết tóm tắt
    renderSummaryDetails() {
        const summaryDetailsContainer = document.getElementById('summaryDetails');
        if (!summaryDetailsContainer) return;

        const totalAmount = this.getTotalAmount();
        const discountedTotal = this.getDiscountedTotal();
        const savings = totalAmount - discountedTotal;
        const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);

        summaryDetailsContainer.innerHTML = `
            <div class="summary-row">
                <span>Số sản phẩm:</span>
                <span>${totalItems}</span>
            </div>
            <div class="summary-row">
                <span>Loại sản phẩm:</span>
                <span>${this.cart.length}</span>
            </div>
            <div class="summary-row">
                <span>Tạm tính:</span>
                <span>${totalAmount.toLocaleString()}₫</span>
            </div>
            ${savings > 0 ? `
            <div class="summary-row">
                <span>Tiết kiệm:</span>
                <span style="color: #25d366;">-${savings.toLocaleString()}₫</span>
            </div>
            ` : ''}
            <div class="summary-row">
                <span>Tổng cộng:</span>
                <span>${discountedTotal.toLocaleString()}₫</span>
            </div>
        `;
    }

    // Tính tổng tiền gốc
    getTotalAmount() {
        return cartService.getTotalAmount();
    }

    // Tính tổng tiền sau giảm giá
    getDiscountedTotal() {
        return cartService.getDiscountedTotal();
    }

    // Bind events
    bindEvents() {
        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleCheckout();
            });
        }

        // Bind cart button
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }
    }

    // Xử lý thanh toán
    async handleCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('Giỏ hàng trống!', 'warning');
            return;
        }

        // Validate form
        if (!this.validateForm()) {
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            // Simulate API call
            await this.simulateOrderProcessing();

            // Get form data
            const formData = this.getFormData();

            // Show success
            this.showOrderSuccess(formData);

            // Clear cart
            this.clearCart();

        } catch (error) {
            this.showNotification('Có lỗi xảy ra, vui lòng thử lại!', 'error');
        } finally {
            this.setLoadingState(false);
        }
    }

    // Validate form
    validateForm() {
        const customerName = document.getElementById('customerName').value.trim();
        const customerPhone = document.getElementById('customerPhone').value.trim();
        const customerEmail = document.getElementById('customerEmail').value.trim();
        const customerAddress = document.getElementById('customerAddress').value.trim();
        
        // Clear previous errors
        this.clearErrors();
        
        // Validate tất cả các trường trước khi hiển thị lỗi
        let isValid = true;
        const errors = {};
        
        // Kiểm tra họ tên
        if (!customerName) {
            errors.customerName = 'Vui lòng nhập họ tên';
            isValid = false;
        }
        
        // Kiểm tra số điện thoại
        if (!customerPhone) {
            errors.customerPhone = 'Vui lòng nhập số điện thoại';
            isValid = false;
        } else if (!this.isValidPhone(customerPhone)) {
            errors.customerPhone = 'Số điện thoại không hợp lệ';
            isValid = false;
        }
        
        // Kiểm tra email (nếu có nhập)
        if (customerEmail && !this.isValidEmail(customerEmail)) {
            errors.customerEmail = 'Email không hợp lệ';
            isValid = false;
        }
        
        // Kiểm tra địa chỉ
        if (!customerAddress) {
            errors.customerAddress = 'Vui lòng nhập địa chỉ giao hàng';
            isValid = false;
        }
        
        // Hiển thị tất cả lỗi cùng lúc
        Object.keys(errors).forEach(field => {
            this.showFieldError(field, errors[field]);
        });
        
        return isValid;
    }

    // Show field error
    showFieldError(fieldName, message) {
        const errorElement = document.getElementById(fieldName + 'Error');
        const formGroup = errorElement.parentElement;
        
        formGroup.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    // Clear all errors
    clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const formGroups = document.querySelectorAll('.form-group');
        
        errorElements.forEach(element => {
            element.style.display = 'none';
            element.textContent = '';
        });
        
        formGroups.forEach(group => {
            group.classList.remove('error');
        });
    }

    // Validate email
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Validate phone
    isValidPhone(phone) {
        const phoneRegex = /^[0-9]{10,11}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    // Get form data
    getFormData() {
        return {
            customer: {
                name: document.getElementById('customerName').value.trim(),
                phone: document.getElementById('customerPhone').value.trim(),
                email: document.getElementById('customerEmail').value.trim(),
                address: document.getElementById('customerAddress').value.trim(),
                note: document.getElementById('customerNote').value.trim()
            },
            items: this.cart,
            total: this.getDiscountedTotal(),
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            orderDate: new Date().toISOString()
        };
    }

    // Set loading state
    setLoadingState(loading) {
        const submitBtn = document.getElementById('confirmOrderBtn');
        if (submitBtn) {
            if (loading) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            } else {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        }
    }

    // Simulate order processing
    simulateOrderProcessing() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, 2000);
        });
    }

    // Show order success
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
                        <button class="btn btn-secondary" onclick="window.location.href='index.html'">Về trang chủ</button>
                        <button class="btn btn-primary" onclick="window.print()">In Đơn Hàng</button>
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

    // Get payment method name
    getPaymentMethodName(method) {
        const methods = {
            'cod': 'Thanh toán khi nhận hàng (COD)',
            'bank': 'Chuyển khoản ngân hàng',
            'momo': 'Ví MoMo'
        };
        return methods[method] || method;
    }

    // Show notification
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

    // Clear cart
    clearCart() {
        cartService.clearCart();
    }
}

// Initialize checkout module
document.addEventListener('DOMContentLoaded', function() {
    new CheckoutModule();
    
    // Xử lý click giỏ hàng
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            console.log('🛒 Click vào giỏ hàng - Hiển thị modal giỏ hàng');
            showCartModal();
        });
    }
    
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
        console.log('🛒 goToCheckout() được gọi từ checkout.js');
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
