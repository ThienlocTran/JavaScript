// modules/productSlider.js

export class ProductSlider {
    constructor(container, products, groupSize = 4) {
        this.container = container;
        this.products = products;
        this.groupSize = groupSize;
        this.currentIndex = 0;
        this.totalGroups = Math.ceil(products.length / groupSize);
        
        // Sửa selector này để luôn lấy đúng .product-list
        this.list = container.querySelector('.product-list');
        this.prevBtn = container.querySelector('.slider-btn.prev');
        this.nextBtn = container.querySelector('.slider-btn.next');
        
        this.init();
    }
    
    init() {
        this.renderProducts();
        this.setupEventListeners();
        this.updateButtons();
    }
    
    renderProducts() {
        this.list.innerHTML = '';
        
        this.products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <p class="product-name">${product.name}</p>
                <p class="product-price">${product.price}</p>
                <button class="add-cart-btn">Thêm vào giỏ</button>
            `;
            this.list.appendChild(productCard);
        });
    }
    
    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
    }
    
    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateSlider();
        }
    }
    
    next() {
        if (this.currentIndex < this.totalGroups - 1) {
            this.currentIndex++;
            this.updateSlider();
        }
    }
    
    updateSlider() {
        const translateX = -this.currentIndex * (200 + 32) * this.groupSize;
        this.list.style.transform = `translateX(${translateX}px)`;
        this.updateButtons();
    }
    
    updateButtons() {
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex === this.totalGroups - 1;
    }
} 