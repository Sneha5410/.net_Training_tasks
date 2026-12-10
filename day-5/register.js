
// ==========================================
// REGISTRATION PAGE - DOM AND LOCAL STORAGE
// ==========================================

// DOM Selectors
const registerForm = document.getElementById("registerForm");

const fullNameInput = document.getElementById("fullName");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const message = document.getElementById("message");


// Display message using textContent
function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;

    // Dynamic CSS manipulation
    message.style.padding = "10px";
    message.style.borderRadius = "5px";
}


// Attribute-way event handling demonstration.
// Called by the onmouseover and onmouseout attributes in HTML.
function highlightHint(element) {
    element.style.color = "#2563eb";
}

function removeHighlight(element) {
    element.style.color = "";
}


// Property-way event handling: onchange
usernameInput.onchange = function () {
    const username = usernameInput.value.trim();

    if (username.length > 0 && username.length < 3) {
        showMessage("Username must contain at least 3 characters.", "error");
    }
};


// Keyboard event using addEventListener
passwordInput.addEventListener("keyup", function () {

    const hint = document.getElementById("passwordHint");

    // Create an HTML element dynamically
    if (!hint) {
        const newHint = document.createElement("small");
        newHint.id = "passwordHint";
        newHint.textContent = "Password should contain at least 6 characters.";
        newHint.style.display = "block";
        newHint.style.marginTop = "6px";
        newHint.style.color = "#64748b";

        passwordInput.parentElement.appendChild(newHint);
    }

    const currentHint = document.getElementById("passwordHint");

    if (passwordInput.value.length >= 6) {
        currentHint.textContent = "Password length looks good!";
        currentHint.style.color = "green";
    } else {
        currentHint.textContent = "Password should contain at least 6 characters.";
        currentHint.style.color = "red";
    }
});


// Mouse event: click to remove the password hint
passwordInput.addEventListener("dblclick", function () {

    const hint = document.getElementById("passwordHint");

    if (hint) {
        hint.remove();
    }
});


// Form event: addEventListener
registerForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Read input values
    const fullName = fullNameInput.value.trim();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;


    // Form validation
    if (!fullName || !username || !email || !password || !confirmPassword) {
        showMessage("Please fill in all fields.", "error");
        return;
    }

    if (fullName.length < 3) {
        showMessage("Full name must contain at least 3 characters.", "error");
        return;
    }

    if (username.length < 3) {
        showMessage("Username must contain at least 3 characters.", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
    }

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Password and Confirm Password do not match.", "error");
        return;
    }


    // Retrieve existing user from Local Storage
    const existingUser = localStorage.getItem("registeredUser");

    if (existingUser) {
        const userData = JSON.parse(existingUser);

        if (userData.username.toLowerCase() === username.toLowerCase()) {
            showMessage("This username is already registered.", "error");
            return;
        }
    }


    // Create user object
    const user = {
        fullName: fullName,
        username: username,
        email: email,
        password: password
    };


    // Store user details in Local Storage
    localStorage.setItem("registeredUser", JSON.stringify(user));

    // Retrieve stored details
    const storedUser = localStorage.getItem("registeredUser");
    console.log("Registered User:", JSON.parse(storedUser));


    // Demonstration of removeItem using a temporary key
    localStorage.setItem("registrationDemo", "Temporary Data");
    console.log("Demo data:", localStorage.getItem("registrationDemo"));
    localStorage.removeItem("registrationDemo");


    showMessage("Registration successful! Redirecting to Login...", "success");

    // Navigate to Login Page
    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);

});
