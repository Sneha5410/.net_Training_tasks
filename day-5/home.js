
// ==========================================
// HOME PAGE - SESSION STORAGE AND LOGOUT
// ==========================================

// Retrieve logged-in user session
const loginSession = sessionStorage.getItem("loggedInUser");


// Prevent unauthorized access
if (!loginSession) {

    window.location.replace("login.html");

} else {

    // Convert stored JSON into object
    const sessionUser = JSON.parse(loginSession);

    // Retrieve registered user details
    const storedUser = localStorage.getItem("registeredUser");

    if (!storedUser) {

        sessionStorage.removeItem("loggedInUser");
        window.location.replace("login.html");

    } else {

        const user = JSON.parse(storedUser);

        // Confirm that session belongs to the registered user
        if (sessionUser.username !== user.username) {

            sessionStorage.removeItem("loggedInUser");
            window.location.replace("login.html");

        } else {

            // DOM Selectors
            const welcomeMessage = document.getElementById("welcomeMessage");
            const displayName = document.getElementById("displayName");
            const displayUsername = document.getElementById("displayUsername");
            const displayEmail = document.getElementById("displayEmail");
            const homeMessage = document.getElementById("homeMessage");

            // Display personalized information using textContent
            welcomeMessage.textContent = "Welcome, " + user.fullName + "!";
            displayName.textContent = user.fullName;
            displayUsername.textContent = user.username;
            displayEmail.textContent = user.email;

            // DOM manipulation using innerHTML
            // This is a fixed, trusted HTML template.
            homeMessage.innerHTML = "<strong>Your login session is active.</strong>";

            // Dynamic CSS manipulation
            welcomeMessage.style.color = "#2563eb";

            // Mouse event using addEventListener
            welcomeMessage.addEventListener("mouseenter", function () {
                welcomeMessage.style.color = "#16a34a";
            });

            welcomeMessage.addEventListener("mouseleave", function () {
                welcomeMessage.style.color = "#2563eb";
            });

            console.log("Home page loaded for:", user.fullName);
        }
    }
}


// Logout functionality
const logoutButton = document.getElementById("logoutBtn");

logoutButton.addEventListener("click", function () {

    // Remove only the login session
    sessionStorage.removeItem("loggedInUser");

    // Confirm session is removed
    console.log(
        "Session after logout:",
        sessionStorage.getItem("loggedInUser")
    );

    // Redirect to login
    window.location.replace("login.html");

});


// Extra browser storage demonstrations:
//
// sessionStorage.clear();
// Clears ALL session storage data for this website.
// Do not use it during normal logout if other session data is needed.
//
// localStorage.clear();
// Clears ALL local storage data for this website,
// including registeredUser. Do not use it during normal logout.
