const header = document.querySelector("header");
const signup = document.querySelector("#signup");
const name = document.querySelector("#name");
const loginbtn = document.querySelector("#loginbtn");
signup.addEventListener("click",()=>{
    name.style.display = "block" ;
    header.innerHTML = "Sign Up" ;
})

loginbtn.addEventListener("click" , ()=>{
    name.style.display = "none" ;
    header.innerHTML = "Login" ;
})