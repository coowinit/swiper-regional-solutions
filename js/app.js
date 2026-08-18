(() => {
  const root = document.querySelector('#regional-solutions-swiper');
  if (!root) return;

  const swiperElement = root.querySelector('.regional-swiper');
  const prevButton = root.querySelector('.regional-prev');
  const nextButton = root.querySelector('.regional-next');
  const currentElement = root.querySelector('[data-current]');
  const totalElement = root.querySelector('[data-total]');
  const controls = root.querySelector('.regional-solutions__controls');
  const slides = root.querySelectorAll('.swiper-slide');

  // Keep placeholder links from jumping to the top during demo preview.
  root.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
  });

  const total = slides.length;
  const isSingle = total <= 1;

  // A single Region does not need pagination or navigation.
  root.classList.toggle('is-single', isSingle);
  if (controls) controls.hidden = isSingle;

  if (totalElement) totalElement.textContent = String(total).padStart(2, '0');

  if (typeof Swiper === 'undefined') {
    console.warn('Swiper was not loaded. Check the Swiper CDN connection.');
    return;
  }

  const regionalSwiper = new Swiper(swiperElement, {
    slidesPerView: 1,
    spaceBetween: 0,
    speed: 650,
    loop: false,
    watchOverflow: true,
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    navigation: {
      prevEl: prevButton,
      nextEl: nextButton,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Previous regional solution',
      nextSlideMessage: 'Next regional solution',
    },
    on: {
      init(swiper) {
        updateCounter(swiper);
      },
      slideChange(swiper) {
        updateCounter(swiper);
      },
    },
  });

  function updateCounter(swiper) {
    if (!currentElement) return;
    currentElement.textContent = String(swiper.activeIndex + 1).padStart(2, '0');
  }

})();
