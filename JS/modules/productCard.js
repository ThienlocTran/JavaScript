// js/modules/productCard.js

/**
 * Render một thẻ sản phẩm
 * @param {Object} product - Dữ liệu sản phẩm
 * @returns {string} HTML của thẻ sản phẩm
 */
export function renderProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-img-container">
                <img src="${product.img}" alt="${product.name}" loading="lazy" class="product-img" data-id="${product.id}">
                <button class="quick-view-btn" data-id="${product.id}" title="Xem chi tiết">
                    👁️
                </button>
            </div>
            <p class="product-name">${product.name}</p>
            <p class="product-price">${product.price}</p>
            <button class="add-to-cart-btn" data-id="${product.id}">
                Thêm vào giỏ
            </button>
        </div>
    `;
}