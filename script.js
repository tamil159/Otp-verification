const inputs=document.querySelectorAll(".otp-box input");

inputs.forEach((input,index)=>{

input.addEventListener("input",()=>{

if(input.value.length===1 && index<inputs.length-1){

inputs[index+1].focus();

}

});

input.addEventListener("keydown",(e)=>{

if(e.key==="Backspace" && input.value==="" && index>0){

inputs[index-1].focus();

}

});

});

function verifyOTP(){

let otp="";

inputs.forEach(input=>{

otp+=input.value;

});

if(otp.length===6){

alert("OTP Verified Successfully");

}
else{

alert("Please Enter 6 Digit OTP");

}

}

let time=30;

const countdown=document.getElementById("countdown");

const resendBtn=document.getElementById("resendBtn");

const timer=setInterval(()=>{

time--;

countdown.innerHTML=time;

if(time<=0){

clearInterval(timer);

resendBtn.disabled=false;

countdown.innerHTML=0;

}

},1000);

function resendOTP(){

alert("OTP Sent Again");

location.reload();

}