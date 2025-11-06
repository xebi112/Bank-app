'use strict'
const transferName=document.querySelector("#transfer-name");
const transferAmount=document.querySelector("#transfer-amount");
const transferArrow=document.querySelector("#transfer-arrow");
const transferList = document.querySelector("#transaction-list");
const errormesg=document.querySelector("#err-mesg");
let balances=document.querySelector("#balances");

let balanceValue = 5200.00; // number only

transferArrow.addEventListener("click",function(e){
    e.preventDefault()
    let transferN=transferName.value.trim()
    let transferA=Number(transferAmount.value)
    if(!transferA || !transferN){
        errormesg.textContent="⚠️Please Fill fields"
        errormesg.style.color="red"
        setTimeout(() => {
            errormesg.textContent = "";
          }, 1000);
        return 
    }
    
if( transferA > balanceValue){
  errormesg.textContent="⚠️Balance too low for this transfer"
   errormesg.style.color="red"
 setTimeout(()=>{
   errormesg.textContent=""
 },2000);
  return
}

  
if( transferA < balanceValue){
  errormesg.textContent="✅Transfer Succesful"
   errormesg.style.color="green"
 setTimeout(()=>{
   errormesg.textContent="";
 },2000);
  
}

let li=document.createElement("li");
li.innerHTML =`
<div class="text">
<h5>sent ₵${transferA.toFixed(2)} to ${transferN}</h5>

<button class="del-btn">&times;</button>
</div>
`

const delBtn=li.querySelector(".del-btn");
delBtn.addEventListener("click", function() {
    li.remove(); 
  });
  
transferName.value="";
transferAmount.value="";
transferList.prepend(li);

balanceValue-=transferA;
balances.textContent=`Balance:  ₵${balanceValue}.00`
});
//===FOR LOAN SYDE===
let loanArrow2 = document.querySelector("#loan-arrow2");
let loanMessage = document.querySelector("#loan-msg");
let loanAmount = document.querySelector("#loan-amount");
let loanReason = document.querySelector("#loan-reason");
let loan = document.querySelector("#loan");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector("#close-modal");

// Function to show modal
function showLoanModal(amount, reason) {
  if (!amount || !reason) {
    modal.style.display = "none";
  } else {
    modal.style.display = "flex";
  }
}

// Event listener for loan request
loanArrow2.addEventListener("click", function (e) {
  e.preventDefault();

  let checkLoan = loanAmount.value.trim();
  let reasonValue = loanReason.value;
  

  if (!checkLoan || !reasonValue) {
    loanMessage.textContent = "⚠️ Please enter amount and reason";
    loanMessage.style.color = "red";
    setTimeout(() => {
      loanMessage.textContent = "";
    }, 1500);
    return;
  }
   const preloader = document.getElementById("preloader");
   preloader.classList.remove("hidden");
setTimeout(() => {
  
   preloader.classList.add("hidden");
},2000)
  // Update loan value after delay
  setTimeout(() => {
    loan.textContent = `Loan: ₵${checkLoan}.00`;
    showLoanModal(checkLoan, reasonValue); // shows modal 
  }, 3000);
  loanAmount.value=""
});

// Close modal
closeModal.addEventListener("click", function () {
  modal.style.display = "none";
});

let userPass = [
  { pin: 7777 }
];

let logOutPin = document.querySelector("#form-log-out-pin");
let page = document.querySelector("#page");
let logouterrmesg = document.querySelector("#logouterrmesg");
let logout = document.querySelector("#log-out");

logOutPin.addEventListener("click", function (e) {
  e.preventDefault();

  // Convert input to number
  const enteredPin = Number(logout.value);

  if (enteredPin === userPass[0].pin) {
    // ✅ Hide page when PIN is correct
    page.style.display = "none";
    page.style.opacity=0
  } else {
    // ❌ Show error message
    logouterrmesg.textContent = "💢Incorrect Pin";
    logouterrmesg.style.color = "red";
    setTimeout(() => logouterrmesg.textContent = "", 1500);
  }

  // clear the input
  logout.value = "";
});

window.addEventListener("DOMContentLoaded", () => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const welcomeText = document.querySelector("header h3");

  if (userData && userData.name) {
    welcomeText.textContent = `Welcome, ${userData.name} `;
  } else {
    // If no user data found, send back to login
    window.location.href = "../disagobank/index.html";
  }
});


window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");
  
  // Delay optional — makes it feel smoother
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 1000); // hide after 1 second
});

