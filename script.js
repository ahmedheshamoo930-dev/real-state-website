const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    if(name && email && message){
        formMessage.style.color = "green";
        formMessage.textContent = `شكراً ${name}، تم إرسال رسالتك بنجاح!`;
        form.reset();
    } else {
        formMessage.style.color = "red";
        formMessage.textContent = "يرجى ملء جميع الحقول!";
    }
});