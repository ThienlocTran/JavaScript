// js/modules/slider.js

import { SLIDER_CONFIG } from '../utils/constants.js';

// Biến toàn cục cho slider chính
let currentSlide = 0;
let slideInterval; // Biến để lưu trữ ID của setInterval
let isAutoPlaying = true; // Trạng thái tự động chuyển slide

/**
 * Tạo thời gian ngẫu nhiên từ 3-5 giây
 * @returns {number} Thời gian tính bằng milliseconds
 */
function getRandomInterval() {
    const minTime = 3000; // 3 giây
    const maxTime = 5000; // 5 giây
    return Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
}

/**
 * Hiển thị slide tại chỉ mục được cung cấp và cập nhật biến currentSlide.
 * @param {number} idx - Chỉ mục của slide cần hiển thị.
 */
function showSlide(idx) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return; // Đảm bảo có slides để thao tác

    // Ẩn tất cả slides
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        slide.style.zIndex = '1';
    });

    // Hiển thị slide hiện tại
    if (slides[idx]) {
        slides[idx].classList.add('active');
        slides[idx].style.zIndex = '2';
        currentSlide = idx;
    }

    // Cập nhật trạng thái nút điều khiển
    updateNavigationButtons();
}

/**
 * Cập nhật trạng thái nút điều khiển
 */
function updateNavigationButtons() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (prevBtn) {
        prevBtn.classList.toggle('disabled', currentSlide === 0);
    }
    
    if (nextBtn) {
        nextBtn.classList.toggle('disabled', currentSlide === slides.length - 1);
    }
}

/**
 * Chuyển đến slide tiếp theo.
 */
function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    let idx = (currentSlide + 1) % slides.length;
    showSlide(idx);
}

/**
 * Chuyển đến slide trước đó.
 */
function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    let idx = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(idx);
}

/**
 * Chuyển đến slide cụ thể
 * @param {number} slideIndex - Chỉ mục slide cần chuyển đến
 */
function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.slide');
    if (slideIndex >= 0 && slideIndex < slides.length) {
        showSlide(slideIndex);
    }
}

/**
 * Bắt đầu tự động chuyển slide với thời gian cố định 4 giây.
 */
function startSlider() {
    stopSlider(); // Dừng bất kỳ interval nào đang chạy để tránh trùng lặp
    
    slideInterval = setInterval(() => {
        nextSlide();
    }, 4000); // Cố định 4 giây thay vì random
}

/**
 * Dừng tự động chuyển slide.
 */
function stopSlider() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

/**
 * Xử lý sự kiện click nút điều khiển - KHÔNG dừng auto play
 * @param {string} direction - Hướng chuyển ('prev' hoặc 'next')
 */
function handleNavigationClick(direction) {
    // Chỉ chuyển slide, KHÔNG dừng auto play
    if (direction === 'prev') {
        prevSlide();
    } else if (direction === 'next') {
        nextSlide();
    }
}

/**
 * Khởi tạo slider chính: hiển thị slide đầu tiên, bắt đầu tự động chuyển slide
 * và thiết lập các trình nghe sự kiện cho các nút điều hướng.
 */
export function initMainSlider() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const sliderWrapper = document.querySelector('.slider-wrapper');

    if (slides.length > 0) {
        showSlide(0); // Hiển thị slide đầu tiên khi khởi tạo
        startSlider(); // Bắt đầu tự động chuyển slide

        // Event listeners cho nút prev/next - KHÔNG dừng auto play
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                handleNavigationClick('next');
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                handleNavigationClick('prev');
            });
        }

        // KHÔNG có mouseenter/mouseleave events để dừng auto play

        // Thêm keyboard navigation - KHÔNG dừng auto play
        document.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') {
                handleNavigationClick('prev');
            } else if (event.key === 'ArrowRight') {
                handleNavigationClick('next');
            }
        });

        // Thêm touch/swipe support cho mobile - KHÔNG dừng auto play
        let touchStartX = 0;
        let touchEndX = 0;

        if (sliderWrapper) {
            sliderWrapper.addEventListener('touchstart', (event) => {
                touchStartX = event.changedTouches[0].screenX;
            });

            sliderWrapper.addEventListener('touchend', (event) => {
                touchEndX = event.changedTouches[0].screenX;
                handleSwipe();
            });
        }

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next slide
                    handleNavigationClick('next');
                } else {
                    // Swipe right - prev slide
                    handleNavigationClick('prev');
                }
            }
        }
    }
}

// Banner slider logic cho .main-banner
export function initBannerSlider() {
  const slides = document.querySelectorAll('.main-banner .banner-slide');
  const prevBtn = document.querySelector('.main-banner .banner-slider-btn.prev');
  const nextBtn = document.querySelector('.main-banner .banner-slider-btn.next');
  const wrapper = document.querySelector('.main-banner .banner-slider-wrapper');
  let current = 0;
  let timer = null;

  function showSlide(idx) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
    });
    current = idx;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((current - 1 + slides.length) % slides.length);
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => {
      nextSlide();
    }, getRandomInterval());
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  function getRandomInterval() {
    return Math.floor(Math.random() * 2000) + 3000; // 3-5s
  }

  // Event listeners
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAuto(); });
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAuto);
    wrapper.addEventListener('mouseleave', startAuto);
  }

  // Init
  showSlide(0);
  startAuto();
}
