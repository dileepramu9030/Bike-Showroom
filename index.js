const logoutBtn = document.getElementById("logoutbtn");

/* LOGIN */

function loginUser(){

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "" || password === ""){
        alert("Please enter Email and Password");
        return;
    }

    localStorage.setItem("isLoggedIn","true");
    localStorage.setItem("userEmail",email);

    alert("Login Successful");

    logoutBtn.style.display = "block";
}

/* LOGOUT */

logoutBtn.addEventListener("click",()=>{

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    alert("Logged Out Successfully");

    logoutBtn.style.display = "none";
});

/* PAGE REFRESH CHECK */

window.onload = ()=>{

    const loggedIn = localStorage.getItem("isLoggedIn");

    if(loggedIn === "true"){
        logoutBtn.style.display = "block";
    }else{
        logoutBtn.style.display = "none";
    }
};

/* VIEW BIKES */

const viewBtn = document.querySelector(".btn1");

if(viewBtn){

    viewBtn.addEventListener("click",()=>{

        document.querySelector(".bike-section").scrollIntoView({
            behavior:"smooth"
        });

    });
}

/* BOOKING */

const bookingBtns = document.querySelectorAll(".btn2");

bookingBtns.forEach((btn)=>{

    btn.addEventListener("click",function(){

        const loggedIn = localStorage.getItem("isLoggedIn");

        if(loggedIn !== "true"){
            alert("Please Login First");
            return;
        }

        const bikeName =
        this.parentElement.querySelector("h3").innerText;

        alert(`Bike Booked Successfully!\n${bikeName}`);
    });

});

/* CONTACT FORM */

const contactBtn =
document.querySelector(".contact-section .btn");

if(contactBtn){

    contactBtn.addEventListener("click",()=>{

        alert("Message Sent Successfully");

    });

}