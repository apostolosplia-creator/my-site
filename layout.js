const menuBtn = document.querySelector('.menu-btn');
const header = document.querySelector('.header');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    header.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', menuBtn.classList.contains('active'));
});