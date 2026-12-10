const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    message.textContent = "You seem to have forgotten your username and password.";
    message.className = "text-danger";
  } else if (email === "admin@example.com" && password === "password") {
    message.textContent = "Welcome back Admin!";
    message.className = "text-success";
  } else {
    message.textContent = "That email and password doesn't seem to be right. Try again.";
    message.className = "text-danger";
  }
});
