function submitForm(){
const name=document.getElementById('name').value;
const email=document.getElementById('email').value;
const message=document.getElementById('message').value;

fetch('http://localhost:3000/contact',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({name,email,message})
})
.then(res=>res.json())
.then(data=>alert(data.message));
}

function loadData(){
fetch('http://localhost:3000/contacts')
.then(res=>res.json())
.then(data=>{
let output="";
data.forEach(item=>{
output+=`<p>${item.name} - ${item.email} - ${item.message}</p>`;
});
document.getElementById("data").innerHTML=output;
});
}

function login(){
const user=document.getElementById('user').value;
const pass=document.getElementById('pass').value;

if(user==="admin" && pass==="1234"){
window.location.href="admin.html";
}else{
alert("Invalid Login");
}
}
