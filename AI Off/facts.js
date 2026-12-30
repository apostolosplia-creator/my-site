const facts = [
    "H μνήμη σου παγιώνεται κυρίως όταν κοιμάσαι; Όταν κάνεις ολονυχτία, ο εγκέφαλος δεν προλαβαίνει να μεταφέρει τις πληροφορίες από τη βραχυπρόθεσμη στη μακροπρόθεσμη μνήμη (αυτό γίνεται στα στάδια βαθέος ύπνου και REM). Ένας 20λεπτος υπνάκος μετά το διάβασμα αποδίδει συχνά καλύτερα από 1 ώρα έξτρα ανάγνωση.",
    "Το λεγόμενο Zeigarnik Effect (από τη Ρωσίδα ψυχολόγο Bluma Zeigarnik) αποδεικνύει πως ο εγκέφαλος θυμάται πολύ πιο έντονα τις εργασίες που άφησες μισοτελειωμένες παρά αυτές που ολοκλήρωσες; Γι' αυτό σου «κολλάει» στο μυαλό η εργασία που δεν έχεις ξεκινήσει, ενώ ξεχνάς αμέσως τι έγραψες στο μάθημα που μόλις έδωσες.",
    "Η διδασκαλία σε κάποιον άλλον (ή ακόμα και στον εαυτό σου δυνατά, γνωστή ως Feynman Technique) είναι ένας από τους πιο αποτελεσματικούς τρόπους μάθησης; Όταν προσπαθείς να εξηγήσεις ένα θέμα με απλά λόγια, εντοπίζεις αμέσως τα κενά στις γνώσεις σου.",
    "Το να μασάς τσίχλα με συγκεκριμένη γεύση την ώρα που διαβάζεις και την ίδια γεύση την ώρα που δίνεις εξετάσεις μπορεί να βοηθήσει ελαφρώς την ανάκληση της ύλης; Το φαινόμενο ονομάζεται context-dependent memory (μνήμη εξαρτώμενη από το πλαίσιο).",
    "Το πολύχρωμο διάβασμα όντως βοηθάει, αλλά μόνο αν γίνεται με μέτρο; Έρευνες δείχνουν ότι η χρήση χρώματος τραβάει την προσοχή (απομόνωση πληροφορίας), αλλά αν υπογραμμίζεις ολόκληρες παραγράφους, ο εγκέφαλος χάνει το «σήμα» και δεν ξεχωρίζει τι είναι σημαντικό.",
    "Στην Ελλάδα τα ποσοστά των νέων που εισάγονται στην τριτοβάθμια εκπαίδευση είναι από τα υψηλότερα στην ΕΕ, αλλά ταυτόχρονα έχουμε από τους μεγαλύτερους χρόνους ολοκλήρωσης σπουδών (και ένα πολύ μεγάλο ποσοστό «αιώνιων» φοιτητών που δεν διαγράφονται);",
    "Το πρόγραμμα Erasmus+ (που ξεκίνησε το 1987) έχει στείλει πάνω από 13 εκατομμύρια φοιτητές και νέους στο εξωτερικό; Μάλιστα, σύμφωνα με επίσημη έρευνα της Ευρωπαϊκής Επιτροπής, οι φοιτητές Erasmus έχουν πολύ μεγαλύτερες πιθανότητες να βρουν δουλειά πιο γρήγορα, αλλά και να παντρευτούν/κάνουν οικογένεια με άτομο άλλης εθνικότητας (υπολογίζεται ότι πάνω από 1 εκατομμύριο μωρά έχουν γεννηθεί από ζευγάρια που γνωρίστηκαν στο Erasmus!).",
    "Το πιο δημοφιλές αντικείμενο σπουδών σε όλη την Ευρώπη (σύμφωνα με τη Eurostat) είναι οι Οικονομικές Επιστήμες, η Διοίκηση Επιχειρήσεων και η Νομική, ακολουθούμενες από τη Μηχανική.",
    "Το πρώτο φοιτητικό κίνημα και «πάρτι» της ιστορίας ξεκίνησε στη Μπολόνια; Εκεί, οι φοιτητές είχαν τόση δύναμη που πλήρωναν οι ίδιοι τους καθηγητές τους — και αν ένας καθηγητής αργούσε στο μάθημα ή δεν έβγαζε την ύλη, οι φοιτητές του έβαζαν πρόστιμο!",
    "Οι τηβέννοι και τα τετράγωνα καπέλα (mortarboards) των αποφοίτων προέρχονται από τον Μεσαίωνα; Οι φοιτητές και οι καθηγητές φορούσαν βαριά μάλλινα ράσα όχι για μόδα, αλλά επειδή τα κτίρια των πανεπιστημίων δεν είχαν θέρμανση και ήταν παγωμένα όλο τον χειμώνα!"
];


const card1=document.getElementById('card1');
const card2=document.getElementById('card2');
const card3=document.getElementById('card3');

const text1=document.getElementById('text1');
const text2=document.getElementById('text2');
const text3=document.getElementById('text3');

const cards = document.querySelectorAll('.cards > *');

let isMoving = false;

let index = 1;

function update(){

    if(index>0 && index <facts.length-1){
        card3.style.visibility = "visible";
        card1.style.visibility = "visible";
        cards.forEach((el) => el.classList.add('afterTrans'));
        card1.classList.remove('slideRight');
        card1.classList.remove('selected');
        card2.classList.remove('slideRight');
        card2.classList.remove('slideLeft');
        card3.classList.remove('selected');
        card3.classList.remove('slideLeft');

        text1.textContent = facts[index - 1];
        text2.textContent = facts[index];
        text3.textContent = facts[index + 1];        
    }
    if(index >= facts.length-1){
        card3.style.visibility = "hidden";
        card3.classList.add('slideLeft');
        cards.forEach((el) => el.classList.add('afterTrans'));
        card1.classList.remove('selected');
        card1.classList.remove('slideRight');
        card2.classList.remove('slideRight');
        card2.classList.remove('slideLeft');
        card3.classList.remove('selected');
        // card3.classList.remove('slideLeft');

        text1.textContent = facts[index - 1];
        text2.textContent = facts[index];
        text3.textContent = facts[index + 1];         
    }
    if (index <= 0) {
        card1.style.visibility = "hidden";
        card1.classList.add('slideRight');
        cards.forEach((el) => el.classList.add('afterTrans'));
        card1.classList.remove('selected');
        // card1.classList.remove('slideRight');
        card2.classList.remove('slideRight');
        card2.classList.remove('slideLeft');
        card3.classList.remove('selected');
        card3.classList.remove('slideLeft');

        text1.textContent = facts[index - 1];
        text2.textContent = facts[index];
        text3.textContent = facts[index + 1];
    }    

}
const cardsBox = document.querySelector('.cards');
let timer = setInterval(autoChange, 7000);
let pause;

cardsBox.addEventListener('click', () => {
    clearInterval(timer);
    clearTimeout(pause); 
    pause = setTimeout(()=>{
        autoChange();
        timer = setInterval(autoChange, 12000);
    },15000)
});

function autoChange(){
    if(index < facts.length - 1){
        move(+1);
    }else{
        index = 0;
        update();
    }
}


function move(x){

    if (isMoving) return;
    isMoving = true;

    card1.style.cursor = "default";
    card3.style.cursor = "default";
    card1.classList.remove('selected');
    card2.classList.remove('slideRight');
    card2.classList.remove('slideLeft');
    card3.classList.remove('selected');
    cards.forEach((el) => el.classList.remove('afterTrans'));

    if(x>0 && index===facts.length - 2){
        card3.classList.add('selected');
        card2.classList.add('slideLeft');
        index++;   
        return;     
    }
    if (x > 0 && index < facts.length - 1) {
        card1.style.visibility = "visible";
        card1.classList.add('slideRight');
        card3.classList.add('selected');
        card2.classList.add('slideLeft');
        text1.textContent = facts[index+2];
        index++;
    }
    if(x<0 && index === 1){
        card1.classList.add('selected');
        card2.classList.add('slideRight');
        index--;        
    }

    if (x < 0 && index > 0) {
        card3.style.visibility = "visible";
        card3.classList.add('slideLeft');
        card1.classList.add('selected');
        card2.classList.add('slideRight');
        text3.textContent = facts[index-2];
        index--;
    }
}


card1.addEventListener('click', ()=> move(-1));
card3.addEventListener('click', ()=> move(+1));

card2.addEventListener('transitionend', ()=> {
    update();
    isMoving = false;
    card1.style.cursor = "pointer";
    card3.style.cursor = "pointer";
});

let start;
let end;
card2.addEventListener('pointerdown', (e)=> {
    start = e.clientX;
});
card2.addEventListener('pointerup', (e)=> {
    end = e.clientX;
    if (end - start > 0){
        move(-1);
    }else {
        move(+1);
    }
    start = null;
    end = null;
})



update();