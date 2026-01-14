function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if (user === "" || pass === "") {
        alert("Fill all fields");
        return;
    }
localStorage.setItem(user, pass);
alert("Registration Successful");
}
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
    let storedPass = localStorage.getItem(user);
    if (storedPass === pass) {
        localStorage.setItem("loggedIn", user);
        alert("Login Successful");
    } else {
        alert("Invalid Credentials"); }
}
function secured() {
    let user = localStorage.getItem("loggedIn");
    if (user)   {
    document.getElementById("message").innerText =
   "Welcome " + user + ", this is a secured page";
 } 
else 
 {
    document.getElementById("message").innerText =
   "Access Denied! Please login again";
    }
}
function logout() {
    localStorage.removeItem("loggedIn");
    document.getElementById("message").innerText =
        "Logged out successfully";
}
