
// ==========================================
// LOGIN PAGE - LOCAL STORAGE AND EVENTS
// ==========================================

// DOM Selectors
const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("username");
const loginPassword = document.getElementById("password");
const loginMessage = document.getElementById("message");


// Display login messages
function displayLoginMessage(text, type) {
    loginMessage.textContent = text;
    loginMessage.className = "message " + type;
}


// Property-way event handling: onchange
loginUsername.onchange = function () {
    loginUsername.value = loginUsername.value.trim();
};


// Keyboard event
loginPassword.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        console.log("Enter key pressed in password field.");
    }
});


// Form event using addEventListener
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Read input values
    const username = loginUsername.value.trim();
    const password = loginPassword.value;


    // Validate inputs
    if (!username || !password) {
        displayLoginMessage("Please enter username and password.", "error");
        return;
    }


    // Retrieve registered user from Local Storage
    const storedUser = localStorage.getItem("registeredUser");

    if (!storedUser) {
        displayLoginMessage("No registered account found. Please register first.", "error");
        return;
    }


    // Convert JSON string into JavaScript object
    const user = JSON.parse(storedUser);


    // Check login credentials
    if (
        username.toLowerCase() === user.username.toLowerCase() &&
        password === user.password
    ) {

        // Store login session in Session Storage
        sessionStorage.setItem("loggedInUser", JSON.stringify({
            username: user.username
        }));

        // Retrieve session
        const loginSession = sessionStorage.getItem("loggedInUser");
        console.log("Login Session:", JSON.parse(loginSession));

        displayLoginMessage("Login successful! Redirecting...", "success");

        // Navigate to Home Page
        setTimeout(function () {
            window.location.href = "home.html";
        }, 1000);

    } else {

        displayLoginMessage("Invalid username or password.", "error");
    }

});
