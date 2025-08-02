function validate(event){
    event.preventDefault();
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const msgBox = document.getElementById("message");
    let message= '';
    if (email === ""){
        message ='please enter an email.';
        msgBox.style.color = 'yellow';
    }
    else if (pass.lenght < 8 === "") {
        message = 'pasword should be at least 8 characters long.';
        msgBox.style.color = 'red';
    }
    else if (age === "") {
        message = 'age must be between 12 and 50.';
        msgBox.style.color = 'red';
    }
    else {
        message = 'login successful.';
        msgBox.style.color = 'green';
    }
    msgBox.innerText= message;
}