// js/modules/productSliderLogic.js

import { renderProductCard } from './productCard.js';

/**
 * Tạo và quản lý một slider sản phẩm
 * @param {Object} options - Các tùy chọn cho slider
 * @param {string} options.listSelector - Selector của phần tử chứa danh sách sản phẩm
 * @param {string} options.prevSelector - Selector của nút "trước"
 * @param {string} options.nextSelector - Selector của nút "tiếp theo"
 * @param {Array<Object>} options.products - Mảng các đối tượng sản phẩm
 * @param {number} options.groupSize - Số lượng sản phẩm hiển thị trong mỗi nhóm (mặc định: 4)
 */
export function createProductSlider({
    listSelector,
    prevSelector,
    nextSelector,
    products,
    groupSize = 4
}) {
    let currentIndex = 0;
    const list = document.querySelector(listSelector);
    const prevBtn = document.querySelector(prevSelector);
    const nextBtn = document.querySelector(nextSelector);

    if (!list) {
        console.warn(`Element with selector "${listSelector}" not found.`);
        return;
    }

    // Tính tổng số nhóm có thể có
    const totalGroups = Math.ceil(products.length / groupSize);

    /**
     * Render nhóm sản phẩm hiện tại
     */
    function renderCurrentGroup() {
        const start = currentIndex * groupSize;
        const end = start + groupSize;
        const currentProducts = products.slice(start, end);
        
        list.innerHTML = currentProducts.map(renderProductCard).join('');
        
        // Cập nhật trạng thái nút
        if (prevBtn) {
            prevBtn.disabled = currentIndex === 0;
        }
        if (nextBtn) {
            nextBtn.disabled = currentIndex >= totalGroups - 1;
        }
    }

    /**
     * Di chuyển slider
     */
    function moveSlider(direction) {
        if (direction === 'next' && currentIndex < totalGroups - 1) {
            currentIndex++;
        } else if (direction === 'prev' && currentIndex > 0) {
            currentIndex--;
        }
        
        renderCurrentGroup();
    }

    // Gán event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => moveSlider('prev'));
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => moveSlider('next'));
    }

    // Render nhóm đầu tiên
    renderCurrentGroup();
}

