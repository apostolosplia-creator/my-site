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



const name_lastName_regex = /^[A-Z][a-z]+$/;
const mail_regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const name_typing_regex = /^[A-Z][a-z]*$/;
const mail_typing_regex = /^[^\s@]+(?:@[^\s@.]*(?:\.[^\s@.]*)?)?$/

function checkValue(value, type) {
    if (value === "") {
        return false;
    }

    if (type === "email") {
        return mail_regex.test(value) || mail_typing_regex.test(value);
    }

    if (type === "text") {
        return name_lastName_regex.test(value) || name_typing_regex.test(value);
    }

    return false;
}

function validateField(el, errorId, type) {
    
    const isValid = checkValue(el.value, type);
    
    if (isValid) {
        el.classList.add("valid");
        el.classList.remove("inValid"); 
    } else {
        el.classList.add("inValid");
        el.classList.remove("valid");
    }
}

function finalCheckMail(el){
    if (el.value.length === 0){
            el.classList.remove("inValid");
            el.classList.remove("valid");
        return;
    }

    const isValid = mail_regex.test(el.value);
    if (isValid) {
        el.classList.add("valid");
        el.classList.remove("inValid");
    } else {
        el.classList.add("inValid");
        el.classList.remove("valid");
    }
}

function finalCheckName(el){
    if (el.value.length === 0){
            el.classList.remove("inValid");
            el.classList.remove("valid");
        return;
    }



    const isValid = name_lastName_regex.test(el.value);
    if (isValid) {
        el.classList.add("valid");
        el.classList.remove("inValid");
    } else {
        el.classList.add("inValid");
        el.classList.remove("valid");
    }
}

function textareaCheck(el){
    el.classList.remove("inValid");
    el.classList.remove("valid");
    if (el.value.length != 0){
        if (el.value.length > 1) {
            el.classList.add("valid");
        }
        else {
            el.classList.add("inValid");
        }
    }
}

    // const isValid = checkValue(el.value,type);
    // if (isValid) {
    //     el.classList.add('valid');
    //     el.classList.remove('inValid');
    // }
    // else {
    //     el.classList.add('inValid');
    //     el.classList.remove('valid');
    // }

function getOrCreateFocusBox(el) {
    const parent = el.parentElement;
    let box = parent.querySelector(".focus-guide-box");

    if (!box) {
        box = document.createElement("div");
        box.className = "focus-guide-box";
        box.setAttribute("role", "status");
        parent.appendChild(box);
    }
    return box;
}

function openFocusBox(el, htmlContent) {
    const box = getOrCreateFocusBox(el);
    box.innerHTML = htmlContent;
    box.classList.add("is-open");
}

function closeFocusBox(el) {
    const box = el.parentElement.querySelector(".focus-guide-box");
    if (box) {
        box.classList.remove("is-open");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const fields = [
        { el: document.getElementById("firstName"), type: "text" },
        { el: document.getElementById("lastName"), type: "text" },
        { el: document.getElementById("countryy"), type: "text" },
        { el: document.getElementById("mail"), type: "email" }
    ];

    fields.forEach(({ el, type }) => {
        if (!el) return;
        if (type === "text"){
            el.addEventListener("focus", () => {
                openFocusBox(el, 
                    `<ul>
                        <li>Κεφαλαιο γραμμα</li>
                        <li>μικρο γραμμα επειτα</li>
                    </ul>`
                );
            });
        }else if (type === "email"){
            el.addEventListener("focus", () => {
                openFocusBox(el, 
                    `<ul>
                        <li>name@example.com</li>
                    </ul>`
                );
            });
        }
            

        el.addEventListener("input", () => {
            openFocusBox(el, `<p>Τρέχουσα τιμή: ${el.value}</p>`);
        });

        el.addEventListener("blur", () => {
            closeFocusBox(el);
        });
    });
});    




