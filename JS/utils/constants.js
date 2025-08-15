// js/utils/constants.js

/**
 * Các hằng số được sử dụng trong toàn bộ ứng dụng
 */

// Slider configuration
export const SLIDER_CONFIG = {
    AUTO_PLAY_INTERVAL: 4000, // 4 giây
    TRANSITION_DURATION: 700, // 0.7 giây
    MIN_SLIDES_TO_SHOW: 1,
    MAX_SLIDES_TO_SHOW: 9
};

// Product slider configuration
export const PRODUCT_SLIDER_CONFIG = {
    DESKTOP_GROUP_SIZE: 4,
    TABLET_GROUP_SIZE: 3,
    MOBILE_GROUP_SIZE: 2,
    MIN_PRODUCTS_PER_GROUP: 1
};

// Responsive breakpoints
export const BREAKPOINTS = {
    MOBILE: 768,
    TABLET: 1024,
    DESKTOP: 1200
};

// CSS class names
export const CSS_CLASSES = {
    ACTIVE: 'active',
    DISABLED: 'disabled',
    HIDDEN: 'hidden',
    LOADING: 'loading'
};

// DOM selectors
export const SELECTORS = {
    SLIDER: '.slider',
    SLIDER_WRAPPER: '.slider-wrapper',
    SLIDE: '.slide',
    SLIDER_BTN_PREV: '.slider-btn.prev',
    SLIDER_BTN_NEXT: '.slider-btn.next',
    PRODUCT_CARD: '.product-card',
    ADD_CART_BTN: '.add-cart-btn',
    CART_COUNT: '#cart-count'
};

// API endpoints (nếu có)
export const API_ENDPOINTS = {
    PRODUCTS: '/api/products',
    CART: '/api/cart',
    ORDERS: '/api/orders'
};

// Local storage keys
export const STORAGE_KEYS = {
    CART_ITEMS: 'milkcat_cart_items',
    USER_PREFERENCES: 'milkcat_user_preferences',
    RECENT_PRODUCTS: 'milkcat_recent_products'
};

// Error messages
export const ERROR_MESSAGES = {
    ELEMENT_NOT_FOUND: 'Element not found',
    INVALID_PRODUCT_DATA: 'Invalid product data',
    NETWORK_ERROR: 'Network error occurred',
    CART_UPDATE_FAILED: 'Failed to update cart'
};

// Success messages
export const SUCCESS_MESSAGES = {
    PRODUCT_ADDED: 'Sản phẩm đã được thêm vào giỏ hàng',
    CART_UPDATED: 'Giỏ hàng đã được cập nhật',
    ORDER_PLACED: 'Đặt hàng thành công'
}; 