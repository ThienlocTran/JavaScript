// js/utils/helpers.js

import { BREAKPOINTS, CSS_CLASSES, ERROR_MESSAGES } from './constants.js';

/**
 * Kiểm tra xem có phải thiết bị mobile không
 * @returns {boolean}
 */
export function isMobile() {
    return window.innerWidth <= BREAKPOINTS.MOBILE;
}

/**
 * Kiểm tra xem có phải thiết bị tablet không
 * @returns {boolean}
 */
export function isTablet() {
    return window.innerWidth > BREAKPOINTS.MOBILE && window.innerWidth <= BREAKPOINTS.TABLET;
}

/**
 * Kiểm tra xem có phải thiết bị desktop không
 * @returns {boolean}
 */
export function isDesktop() {
    return window.innerWidth > BREAKPOINTS.TABLET;
}

/**
 * Lấy kích thước nhóm sản phẩm dựa trên thiết bị
 * @returns {number}
 */
export function getProductGroupSize() {
    if (isMobile()) return 2;
    if (isTablet()) return 3;
    return 4;
}

/**
 * Format giá tiền theo định dạng Việt Nam
 * @param {number|string} price - Giá tiền
 * @returns {string} Giá tiền đã format
 */
export function formatPrice(price) {
    const numPrice = typeof price === 'string' ? parseInt(price.replace(/\D/g, '')) : price;
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(numPrice);
}

/**
 * Tạo ID duy nhất
 * @returns {string}
 */
export function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Debounce function để tránh gọi quá nhiều lần
 * @param {Function} func - Hàm cần debounce
 * @param {number} wait - Thời gian chờ (ms)
 * @returns {Function}
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function để giới hạn tần suất gọi
 * @param {Function} func - Hàm cần throttle
 * @param {number} limit - Giới hạn thời gian (ms)
 * @returns {Function}
 */
export function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Kiểm tra element có tồn tại không
 * @param {string} selector - CSS selector
 * @returns {boolean}
 */
export function elementExists(selector) {
    return document.querySelector(selector) !== null;
}

/**
 * Thêm class cho element
 * @param {string} selector - CSS selector
 * @param {string} className - Tên class
 */
export function addClass(selector, className) {
    const element = document.querySelector(selector);
    if (element) {
        element.classList.add(className);
    }
}

/**
 * Xóa class cho element
 * @param {string} selector - CSS selector
 * @param {string} className - Tên class
 */
export function removeClass(selector, className) {
    const element = document.querySelector(selector);
    if (element) {
        element.classList.remove(className);
    }
}

/**
 * Toggle class cho element
 * @param {string} selector - CSS selector
 * @param {string} className - Tên class
 */
export function toggleClass(selector, className) {
    const element = document.querySelector(selector);
    if (element) {
        element.classList.toggle(className);
    }
}

/**
 * Hiển thị thông báo lỗi
 * @param {string} message - Nội dung thông báo
 * @param {string} type - Loại thông báo (error, success, warning)
 */
export function showNotification(message, type = 'info') {
    // Tạo element thông báo
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style cơ bản
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Màu sắc theo loại
    const colors = {
        error: '#e74c3c',
        success: '#27ae60',
        warning: '#f39c12',
        info: '#3498db'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Thêm vào DOM
    document.body.appendChild(notification);
    
    // Tự động xóa sau 3 giây
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

/**
 * Validate email
 * @param {string} email - Email cần validate
 * @returns {boolean}
 */
export function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate số điện thoại Việt Nam
 * @param {string} phone - Số điện thoại cần validate
 * @returns {boolean}
 */
export function isValidPhone(phone) {
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    return phoneRegex.test(phone);
}

/**
 * Lấy thông tin thiết bị
 * @returns {object}
 */
export function getDeviceInfo() {
    return {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight
    };
} 