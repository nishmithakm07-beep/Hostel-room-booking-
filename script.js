function login(){

let id =
document.getElementById("studentId").value;

let pass =
document.getElementById("password").value;

if(id !== "" && pass !== ""){

document.getElementById("loginPage").style.display="none";

document.getElementById("dashboard").style.display="block";

}
else{
alert("Please enter Student ID and Password");
}

}

function checkAvailability(){

let room =
document.getElementById("roomType").value;

let status =
document.getElementById("availability");

if(room==="Single"){
status.innerHTML="✅ 12 Rooms Available";
status.style.color="lightgreen";
}
else if(room==="Double"){
status.innerHTML="✅ 18 Rooms Available";
status.style.color="lightgreen";
}
else if(room==="Triple"){
status.innerHTML="⚠ Only 3 Rooms Left";
status.style.color="yellow";
}
else if(room==="Deluxe"){
status.innerHTML="⭐ 5 Premium Rooms Available";
status.style.color="cyan";
}

}

function bookRoom(){

alert(
"🎉 Booking Submitted Successfully!\n\nQR Receipt Generated."
);

}

document
.getElementById("modeToggle")
.addEventListener("change",function(){

document.body.classList.toggle("dark");

});
