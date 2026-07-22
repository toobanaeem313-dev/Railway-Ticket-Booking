let btn= document.getElementById("btn")
let status=document.getElementById("status")
btn.addEventListener("click",function(){
    status.innerHTML="";
    btn.disabled=true;

    Avail()
    .then(Seats)
    .then(Details)
    .then(payment)
    .then(Ticket)
    .then(Email)
    .then(()=>{
        let ticketno = (Math.floor(Math.random()*(10000-1+1)+1))
        status.innerHTML="Booking Successful... <br>"
        status.innerHTML+=`your Ticket No is ${ticketno}<br>`
        btn.disabled=false
    })
    .catch((error)=>{
        status.innerHTML =error;
        btn.disabled=false;
    })

})

function Avail(){
let p1=new Promise((resolve,reject)=>{
    status.innerHTML +="Checking Train Availablilty..... <br>"
    setTimeout(() => {
        resolve()
    }, 2000);

})
return p1;
}
function Seats(){
let p2=new Promise((resolve,reject)=>{
    status.innerHTML +="Checking Available Seats.... <br>"
    setTimeout(() => {
        resolve()
    }, 2000);

})
return p2;
}
function Details(){
let p3=new Promise((resolve,reject)=>{
    status.innerHTML +="Verifying Passenger Details..... <br>"
    setTimeout(() => {
        resolve()
    }, 2000);

})
return p3;
}
function payment(){
let p4=new Promise((resolve,reject)=>{
    status.innerHTML +="Processing Payment..... <br>"
    setTimeout(() => {
        resolve()
    }, 2000);

})
return p4;
}
function Ticket(){
let p5=new Promise((resolve,reject)=>{
    status.innerHTML +="Generating Ticket.... <br>"
    setTimeout(() => {
        resolve()
    }, 2000);

})
return p5;
}
function Email(){
let p6=new Promise((resolve,reject)=>{
    status.innerHTML +="Sending Ticket by Email.... <br>"
    setTimeout(() => {
       let success=Math.random()>0.5;
       if(success){
         resolve()
       }
       else{
        reject(" Booking Failed.... <br>")
     }
    }, 2000);

})
return p6;
}
