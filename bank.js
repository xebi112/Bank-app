'use strict'
const newUserName=document.querySelector("#new-user-name");
const newUserPassword=document.querySelector("#new-user-password");
const newUserEmail=document.querySelector("#new-user-email");
const registerpage=document.querySelector("#registerpage");
const loginpage=document.querySelector("#loginpage");
const singupBtn=document.querySelector("#signupBtn");
const loginLink=document.querySelector("#goLogin");
const registerlink=document.querySelector("#goregister");
const message=document.querySelector("#message");
const hideform=document.querySelector(".hidden");

/*===IF NOT INPUT===*/
singupBtn.addEventListener("click",function(e){
e.preventDefault();
   if (newUserName.value && newUserPassword.value && newUserEmail.value) {
  // Save user data
  localStorage.setItem('user', JSON.stringify({
    name: newUserName.value,
    password: newUserPassword.value,
    email: newUserEmail.value,
  }));

  // Redirect after a short delay (optional for smoother transition)
  setTimeout(() => {
   window.location.href = "Agobank-page/index.html";


  }, 500); // half a second delay
}
console.log(JSON.parse(localStorage.getItem("user")));
    
});

/*Switching forms */
loginLink.addEventListener("click",function(){
 registerpage.classList.add("hidden");
 loginpage.classList.remove("hidden")
});

registerlink.addEventListener("click",function(){
    registerpage.classList.remove("hidden");
    loginpage.classList.add("hidden")
   });

   
   


