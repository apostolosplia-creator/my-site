const menuBtn = document.querySelector('.menu-btn');
const header = document.querySelector('.header');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    header.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', menuBtn.classList.contains('active'));
});

document.addEventListener('click', (e) => {
    const isOpen = header.classList.contains('open');
    const clickedInside = header.contains(e.target) || menuBtn.contains(e.target);

    if (isOpen && !clickedInside){
        menuBtn.classList.toggle('active');
        header.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', menuBtn.classList.contains('active'));    
    }
});