console.log('newsSlider.js loaded!');
// newsSlider.js
// Hiệu ứng trôi tin tức tự động, dừng khi hover, hỗ trợ nút điều hướng, chỉ hiển thị 4 tin 1 lần, mỗi lần trượt 1 tấm, lặp vô hạn

export function initNewsSlider({
  selector = '.news-slider',
  newsData = [],
  speed = 1000, // ms mỗi lần auto next
  pauseOnHover = true,
  loop = true
} = {}) {
  console.log('initNewsSlider chạy!', {selector, newsDataLength: newsData.length});
  const slider = document.querySelector(selector);
  if (!slider) { console.log('Không tìm thấy slider:', selector); return; }
  const list = slider.querySelector('.news-list');
  const prevBtn = slider.querySelector('.slider-btn.prev');
  const nextBtn = slider.querySelector('.slider-btn.next');
  if (!list) { console.log('Không tìm thấy .news-list'); return; }

  const VISIBLE_COUNT = 4;
  let currentIndex = 0;
  let autoTimer = null;
  let isPaused = false;
  let isAnimating = false;

  function renderCards(noTransition = false) {
    list.innerHTML = '';
    const total = newsData.length;
    for (let i = 0; i < VISIBLE_COUNT; i++) {
      const idx = (currentIndex + i) % total;
      list.appendChild(createCard(newsData[idx]));
    }
    setListWidth();
    setTranslate(0, noTransition);
    // Gán sự kiện click cho từng news-card
    const cards = list.querySelectorAll('.news-card');
    cards.forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        window.location.href = 'html/tintuc.html';
      });
    });
  }

  function createCard(news) {
    if (!news) { console.log('news bị undefined!'); return document.createElement('div'); }
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
      <div class="news-img-wrap">
        <img src="${news.img}" alt="${news.title}" class="news-img">
      </div>
      <div class="news-content">
        <h3 class="news-headline">${news.title}</h3>
        <div class="news-desc">${news.desc}</div>
      </div>
    `;
    return card;
  }

  function setListWidth() {
    const card = list.querySelector('.news-card');
    if (card) {
      const cardWidth = card.offsetWidth;
      list.style.width = (cardWidth + 32) * VISIBLE_COUNT + 'px';
    }
  }

  function setTranslate(px, noTransition = false) {
    list.style.transition = noTransition ? 'none' : 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    list.style.transform = `translateX(${px}px)`;
  }

  function slide(direction = 1) {
    if (isAnimating) return;
    isAnimating = true;
    const card = list.querySelector('.news-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 32;
    // Thêm card mới vào cuối hoặc đầu, animate, rồi remove card thừa
    if (direction === 1) {
      // Thêm card tiếp theo vào cuối
      const nextIdx = (currentIndex + VISIBLE_COUNT) % newsData.length;
      list.appendChild(createCard(newsData[nextIdx]));
      setListWidth();
      setTranslate(0, true); // reset về 0
      setTimeout(() => {
        list.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
        list.style.transform = `translateX(${-cardWidth}px)`;
      }, 10);
      setTimeout(() => {
        // Xoá card đầu, reset lại vị trí
        list.removeChild(list.firstElementChild);
        setTranslate(0, true);
        currentIndex = (currentIndex + 1) % newsData.length;
        isAnimating = false;
      }, 510);
    } else if (direction === -1) {
      // Thêm card trước vào đầu
      const prevIdx = (currentIndex - 1 + newsData.length) % newsData.length;
      const firstCard = createCard(newsData[prevIdx]);
      list.insertBefore(firstCard, list.firstElementChild);
      setListWidth();
      setTranslate(-cardWidth, true);
      setTimeout(() => {
        list.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
        list.style.transform = `translateX(0px)`;
      }, 10);
      setTimeout(() => {
        // Xoá card cuối
        list.removeChild(list.lastElementChild);
        setTranslate(0, true);
        currentIndex = (currentIndex - 1 + newsData.length) % newsData.length;
        isAnimating = false;
      }, 510);
    }
  }

  function startAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (!isPaused) slide(1);
    }, speed);
  }
  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }

  if (pauseOnHover) {
    slider.addEventListener('mouseenter', () => { isPaused = true; });
    slider.addEventListener('mouseleave', () => { isPaused = false; });
  }

  prevBtn.addEventListener('click', () => slide(-1));
  nextBtn.addEventListener('click', () => slide(1));
  window.addEventListener('resize', () => {
    renderCards(true);
  });

  // Fill sẵn 4 tấm đầu khi load, không hiệu ứng
  renderCards(true);
  // Sau đó mới bắt đầu auto-slide
  setTimeout(() => {
    startAuto();
  }, 100);
} 