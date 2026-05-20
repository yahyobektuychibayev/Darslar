// lesson 56
// Live input Validation

signupForm.addEventlistener('submit', (e) =>{
    e.preventDefault()
    const inputVal = signupForm.username.value

    if (regEx.test(inputVal)) {
        Message.textContent = "Ma'lumot to'g'ri kiritildi"    
    } else {
        message.textContent = 
        "Kiritilayotgan ma'lumot 6 va 12 orasida bulishi kerak. shuningdek kichik va katta lotin harflaridan iborat bo'lishi zarur. Raqamlar ham ishtioq eshitishi mumkin."
    }
})
