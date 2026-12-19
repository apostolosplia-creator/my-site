const form = document.querySelector('.form-grid');
const success = form.querySelector('.success');
const fields = form.querySelectorAll('input, textarea');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    fields.forEach((field) => {
        const valid = field.checkValidity() && field.value.trim() !== '';
        field.classList.toggle('invalid', !valid);
        if (!valid) allValid = false;
    });
    if(inp1 && inp2 && inp3 && inp4 && inp5){
        success.classList.toggle('show', allValid);
    
        if (allValid) {
    
            // εδώ θα στέλνατε τα δεδομένα στον server, αν υπήρχε
            form.reset();
            updateCounter();
            form.classList.add('sent');
        }

    }
});

const textarea = form.querySelector('.Utext');
const counter = form.querySelector('.counter');
const max = textarea.maxLength;

function updateCounter(){
    const len = textarea.value.length;
    counter.textContent = `${len} / ${max}`;
    counter.classList.toggle('limit', len >= max);    
}

textarea.addEventListener('input', updateCounter);

let inp1 = false;
let inp2 = false;
let inp3 = false;
let inp4 = false;
let inp5 = false;

const fname_input = document.getElementById('firstName');
const lname_input = document.getElementById('lastName');
const country_input = document.getElementById('country');
const mail_input = document.getElementById('mail');

function openClose_guide_box(err_id){
    const box = document.getElementById(err_id);
    box.classList.toggle('is-open');
}

fname_input.addEventListener('focus', ()=> openClose_guide_box('err-first'));
lname_input.addEventListener('focus', ()=> openClose_guide_box('err-last'));
mail_input.addEventListener('focus', ()=> openClose_guide_box('err-email'));

fname_input.addEventListener('blur', ()=> openClose_guide_box('err-first'));
lname_input.addEventListener('blur', ()=> openClose_guide_box('err-last'));
mail_input.addEventListener('blur', ()=> openClose_guide_box('err-email'));

const name_lastName_regex = /^[A-Z][a-z]+$/;
const mail_regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function typeCheck(type){
    
    if(type === "name"){
        return name_lastName_regex;
    }
    if(type === "mail"){
        return mail_regex;
    }
}

function colorValidatorBlur(el,type){
    el.classList.remove('valid');
    el.classList.remove('inValid');
    if(el.value.trim() > ""){
        const val = typeCheck(type);
        if(val.test(el.value)){
            el.classList.add('valid');
        }
        else {
            el.classList.add('inValid');
        }
    }
}
function colorValidatorInput(el,type,inp){
    el.classList.remove('valid');
    el.classList.remove('inValid');
    if(inp === "i1"){
        inp1 = false;
    }else if (inp === "i2"){
        inp2 = false;
    }else if(inp === "i3") {
        inp3 = false;
    }
    if(el.value.trim() > ""){
        const val = typeCheck(type);
        if(val.test(el.value)){
            el.classList.add('valid');
            if(inp === "i1"){
                inp1 = true;
            }else if (inp === "i2"){
                inp2 = true;
            }else if(inp === "i3") {
                inp3 = true;
            }
           
        }
    }
}

fname_input.addEventListener('blur', ()=> colorValidatorBlur(fname_input,"name", "i1"));
lname_input.addEventListener('blur', ()=> colorValidatorBlur(lname_input, "name", "i2"));
mail_input.addEventListener('blur', ()=> colorValidatorBlur(mail_input, "mail", "i3"));

fname_input.addEventListener('input', ()=> colorValidatorInput(fname_input,"name", "i1"));
lname_input.addEventListener('input', ()=> colorValidatorInput(lname_input, "name", "i2"));
mail_input.addEventListener('input', ()=> colorValidatorInput(mail_input, "mail", "i3"));


country_input.addEventListener('blur', () => {
    country_input.classList.remove('valid', 'invalid');
    inp4 = false;
    if (country_input.value !== "") {
      country_input.classList.add('valid');
      inp4 = true;
    }
});
country_input.addEventListener('input', () => {
    country_input.classList.remove('valid', 'invalid');
    inp4 = false;
    if (country_input.value > "") {
      country_input.classList.add('valid');
      inp4 = true;
    }
});

const text = document.getElementById('myText');

text.addEventListener('blur', ()=>{
    text.classList.remove('valid', 'invalid');
    if(text.value !== ""){
        text.classList.add('valid');
        inp5 = true;
    }
});
text.addEventListener('focus', ()=>{
    text.classList.remove('valid', 'invalid');
    inp5 = false;
});





