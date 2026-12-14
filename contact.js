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

    success.classList.toggle('show', allValid);

    if (allValid) {

        // εδώ θα στέλνατε τα δεδομένα στον server, αν υπήρχε
        form.reset();
        updateCounter();
        form.classList.add('sent');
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
function colorValidatorInput(el,type){
    el.classList.remove('valid');
    el.classList.remove('inValid');
    if(el.value.trim() > ""){
        const val = typeCheck(type);
        if(val.test(el.value)){
            el.classList.add('valid');
        }
    }
}

fname_input.addEventListener('blur', ()=> colorValidatorBlur(fname_input,"name"));
lname_input.addEventListener('blur', ()=> colorValidatorBlur(lname_input, "name"));
mail_input.addEventListener('blur', ()=> colorValidatorBlur(mail_input, "mail"));

fname_input.addEventListener('input', ()=> colorValidatorInput(fname_input,"name"));
lname_input.addEventListener('input', ()=> colorValidatorInput(lname_input, "name"));
mail_input.addEventListener('input', ()=> colorValidatorInput(mail_input, "mail"));


country_input.addEventListener('blur', () => {
    country_input.classList.remove('valid', 'invalid');
    if (country_input.value !== "") {
      country_input.classList.add('valid');
    }
});
country_input.addEventListener('input', () => {
    country_input.classList.remove('valid', 'invalid');
    if (country_input.value > "") {
      country_input.classList.add('valid');
    }
});

const text = document.getElementById('myText');

text.addEventListener('blur', ()=>{
    text.classList.remove('valid', 'invalid');
    if(text.value !== ""){
        text.classList.add('valid');
    }
});
text.addEventListener('focus', ()=>{
    text.classList.remove('valid', 'invalid');
});



