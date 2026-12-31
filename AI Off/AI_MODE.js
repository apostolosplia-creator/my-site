const showPrompt = document.querySelector('.prompt-show');
const myP = document.querySelector('.prompt');

let i = true;

showPrompt.addEventListener('click', ()=> {
    if(i){
        myP.style.display = "block";
        showPrompt.innerHTML = "Κλείσε το prompt";
        i = false;
    }else{
        myP.style.display = "none";
        showPrompt.innerHTML = "Δες το prompt"
        i = true;
    }

});