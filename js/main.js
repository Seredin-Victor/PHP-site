/**
 * PHP-фреймворки — основной скрипт
 * Бургер-меню + модальное окно
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    /* ===== Бургер-меню ===== */
    var burger = document.getElementById('burger');
    var nav = document.getElementById('main-nav');

    if (burger && nav) {
      burger.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('main-nav--open');
        burger.classList.toggle('burger--active', isOpen);
        burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      // Закрытие меню при клике на ссылку (мобильные)
      nav.querySelectorAll('.main-nav__link').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('main-nav--open');
          burger.classList.remove('burger--active');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* ===== Модальное окно ===== */
    var modal = document.getElementById('modal');

    if (modal) {
      var closeButtons = modal.querySelectorAll('[data-modal-close]');

      // Открытие при отправке формы подписки
      document.querySelectorAll('.subscribe-form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          modal.hidden = false;
          document.body.style.overflow = 'hidden';
        });
      });

      // Закрытие
      closeButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          modal.hidden = true;
          document.body.style.overflow = '';
        });
      });

      // Закрытие по Escape
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) {
          modal.hidden = true;
          document.body.style.overflow = '';
        }
      });
    }
  });
})();