let text = document.getElementById('text');
let leaf = document.getElementById('leaf');
let hill1 = document.getElementById('hill1');
let hill4 = document.getElementById('hill4');
let hill5 = document.getElementById('hill5');

window.addEventListener('scroll', () => {
    let value = window.scrollY;

    text.style.marginTop=  value  * 2.5 + 'px';
    leaf.style.top=  value  * -1.5 + 'px';
    leaf.style.left= value * 1.5 + 'px';
    hill5.style.left= value * 1.5 + 'px';
    hill4.style.left= value * -1.5 + 'px';
    hill1.style.top= value * 1 + 'px';
});



let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
};



const radioButtons = document.querySelectorAll('input[type=radio]');


const slideShow = () => {
    for(let i =0; i<radioButtons.length; i++){
        setInterval(() => {
            console.log(i)
            }, 3000)
    }
}


slideShow();

console.log('Hello');

var emailField = document.getElementById("email_field");
var emailError = document.getElementById("email_error");

function validateEmail() {
    if (!emailField.value.match(/^[A-Za-z\._\-0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)) {
        emailError.innerHTML = "Please enter a valid email";
        emailField.style.borderBottomColor = "red";
        emailError.style.top = "120%";
        return console.log("Please enter a valid email")
    }
    emailError.innerHTML = "";
    emailField.style.borderBottomColor = "green";
    emailError.style.top = "100%";
    return true;
}