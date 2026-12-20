(function(){
const form=document.getElementById('contact-form');if(!form)return;
const f={email:form.email,name:form.name_,msg:form.message};
const err=id=>document.getElementById('err-'+id);
const counter=document.getElementById('counter');
const MAX=100;
function upd(){const n=f.msg.value.length;counter.textContent=n+'/'+MAX;counter.classList.toggle('over',n>MAX)}
f.msg.addEventListener('input',upd);upd();
function show(k,text){err(k).textContent=text;f[k].classList.toggle('invalid',!!text);f[k].setAttribute('aria-invalid',text?'true':'false');return !text}
form.addEventListener('submit',function(e){
e.preventDefault();
const em=f.email.value.trim(),nm=f.name.value.trim(),ms=f.msg.value.trim();
let ok=true;
ok=show('name',nm?'':'Το όνομα είναι υποχρεωτικό.')&&ok;
ok=show('email',!em?'Το email είναι υποχρεωτικό.':(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)?'':'Συμπλήρωσε μια έγκυρη διεύθυνση email.'))&&ok;
ok=show('msg',!ms?'Το μήνυμα είναι υποχρεωτικό.':(f.msg.value.length>MAX?'Το μήνυμα δεν μπορεί να υπερβαίνει τους '+MAX+' χαρακτήρες (τώρα: '+f.msg.value.length+').':''))&&ok;
document.getElementById('form-error').textContent=ok?'':'Έλεγξε τα πεδία που επισημαίνονται και δοκίμασε ξανά.';
if(!ok)return;
const p=document.createElement('p');p.className='success';p.setAttribute('role','status');
p.textContent='Το μήνυμα σας στάλθηκε με επιτυχία';
form.replaceWith(p);
});
})();
