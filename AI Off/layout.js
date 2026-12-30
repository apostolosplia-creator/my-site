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


document.querySelectorAll('.main > *, .main > ul > li').forEach((el,i) => el.style.setProperty('--i',i));
document.querySelectorAll('.goalCardLeft, .goalCardRight')
    .forEach((el, i) => el.style.setProperty('--i', i + 3));
const topBar = document.querySelector('.behind-menu');
 if(topBar){
    window.addEventListener('scroll', ()=> {
        topBar.classList.toggle('show', window.scrollY> 40);
    });
 }

 
 

