document.getElementById("myForm").addEventListener("submit", function(event){
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");
    if(name === ""){
        message.innerHTML = "Please enter your name";
        message.style.color = "red";
        return;
    }
    if(email === ""){
        message.innerHTML = "Please enter your email";
        message.style.color = "red";
        return;
    }
    if(!email.includes("@")){
        message.innerHTML = "Please enter a valid email";
        message.style.color = "red";
        return;
    }
    if(password.length < 6){
        message.innerHTML = "Password must be at least 6 characters";
        message.style.color = "red";
        return;
    }
    message.innerHTML = "Form Submitted Successfully";
    message.style.color = "green";
});