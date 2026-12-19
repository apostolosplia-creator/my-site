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




const showPrompt = document.querySelector('.prompt-show');
const myP = document.querySelector('.prompt');

let i = true;

showPrompt.addEventListener('click', ()=> {
    if(i){
        myP.style.display = "block";
        showPrompt.innerHTML = "...Λιγοτερα";
        i = false;
    }else{
        myP.style.display = "none";
        showPrompt.innerHTML = "...Δες το prompt"
        i = true;
    }

});