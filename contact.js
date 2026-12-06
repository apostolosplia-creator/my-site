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

