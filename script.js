// бургер меню на мобилке
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');

burger.addEventListener('click', function () {
  mobileMenu.classList.toggle('hidden');
  const isOpen = !mobileMenu.classList.contains('hidden');
  burger.setAttribute('aria-expanded', isOpen);
});

// закрываем меню, когда выбрали пункт
mobileMenu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    mobileMenu.classList.add('hidden');
    burger.setAttribute('aria-expanded', false);
  });
});


// кнопки комплектации и характеристики
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    // сначала всё выключаем
    tabButtons.forEach(function (btn) {
      btn.setAttribute('aria-selected', false);
    });
    tabPanels.forEach(function (panel) {
      panel.classList.add('hidden');
    });

    // потом включаем нужную вкладку
    button.setAttribute('aria-selected', true);
    document.getElementById(button.dataset.tab).classList.remove('hidden');
  });
});


// характеристики комплектаций (GX, Лаунж, GT)
const accordionButtons = document.querySelectorAll('.accordion-btn');

accordionButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const content = document.getElementById(button.dataset.target);
    const arrow = button.querySelector('.arrow');

    content.classList.toggle('hidden');
    arrow.classList.toggle('rotate-180');

    const isOpen = !content.classList.contains('hidden');
    button.setAttribute('aria-expanded', isOpen);
  });
});


// кнопки цвета машины
const carImage = document.getElementById('car-image');
const colorButtons = document.querySelectorAll('.color-btn');

colorButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    carImage.src = button.dataset.img;
    carImage.alt = 'SOUEAST S06, ' + button.dataset.name + ' цвет';

    colorButtons.forEach(function (btn) {
      btn.classList.remove('ring-2');
      btn.setAttribute('aria-pressed', false);
    });
    button.classList.add('ring-2');
    button.setAttribute('aria-pressed', true);
  });
});


// блок в наличии
const stockPhotos = ['image/stock-1.webp', 'image/stock-2.webp', 'image/stock-3.webp', 'image/stock-4.webp'];

// заранее загружаем фото, чтобы при наведении они менялись без задержки
stockPhotos.forEach(function (src) {
  new Image().src = src;
});

document.querySelectorAll('.gallery').forEach(function (gallery) {
  const image = gallery.querySelector('.gallery-img');
  const line = gallery.querySelector('.gallery-line');
  let current = 0;

  function showPhoto(index) {
    current = index;
    image.src = stockPhotos[index];
    image.alt = 'SOUEAST S06, фото ' + (index + 1) + ' из ' + stockPhotos.length;
    line.style.left = index * 25 + '%';
  }

  // мышь: картинка делится на 4 части, фото зависит от того, над какой частью курсор
  gallery.addEventListener('pointermove', function (event) {
    if (event.pointerType !== 'mouse') return;
    const rect = gallery.getBoundingClientRect();
    const part = Math.floor((event.clientX - rect.left) / rect.width * stockPhotos.length);
    if (part !== current && part >= 0 && part < stockPhotos.length) {
      showPhoto(part);
    }
  });

  // курсор ушёл с картинки — возвращаем первое фото
  gallery.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'mouse') {
      showPhoto(0);
    }
  });

  // на мобилке фото переключаются свайпом
  let startX = 0;
  let startY = 0;
  let isTouch = false;

  gallery.addEventListener('touchstart', function (event) {
    isTouch = true;
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  });

  gallery.addEventListener('touchend', function (event) {
    const diffX = event.changedTouches[0].clientX - startX;
    const diffY = event.changedTouches[0].clientY - startY;

    // свайп считается, если палец прошёл больше 30px и больше по горизонтали, чем по вертикали
    if (Math.abs(diffX) < 30 || Math.abs(diffX) < Math.abs(diffY)) return;

    if (diffX < 0 && current < stockPhotos.length - 1) {
      showPhoto(current + 1);
    }
    if (diffX > 0 && current > 0) {
      showPhoto(current - 1);
    }
  });

  // листать фото можно кликом по картинке на веб-версии
  gallery.addEventListener('click', function () {
    if (isTouch) {
      isTouch = false; // на телефоне фото листаются только свайпом
      return;
    }
    showPhoto((current + 1) % stockPhotos.length);
  });
});


// форма заявки
const form = document.querySelector('.request-form');
const formMessage = document.querySelector('.form-message');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.replace(/\D/g, ''); 
  const agree = document.getElementById('agree').checked;

  formMessage.classList.remove('hidden');

  if (name === '' || phone.length < 11 || !agree) {
    formMessage.textContent = 'Заполните ФИО, телефон (11 цифр) и отметьте согласие';
    formMessage.classList.add('text-red-400');
    return;
  }

  formMessage.textContent = 'Спасибо! Мы перезвоним вам в ближайшее время.';
  formMessage.classList.remove('text-red-400');
  form.reset();
});


// блок сео-текст, кнопка "показать все", but why?
const moreButton = document.querySelector('.more-btn');
const seoText = document.querySelector('.seo-text');

moreButton.addEventListener('click', function () {
  seoText.classList.toggle('line-clamp-[12]');

  if (seoText.classList.contains('line-clamp-[12]')) {
    moreButton.textContent = 'Показать все';
  } else {
    moreButton.textContent = 'Скрыть';
  }
});