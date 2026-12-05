
const loginBtn = document.querySelector(".login-btn");
const overlay = document.getElementById("authOverlay");
const closeBtn = document.getElementById("closeAuth");

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const message = document.getElementById("authMessage");

let isSignup = false;

function getUsers() {
    return JSON.parse(localStorage.getItem("shopEasyUsers")) || [];
}


loginBtn.addEventListener("click", () => {

    if (localStorage.getItem("shopEasyCurrentUser")) {
        if (confirm("Do you want to logout?")) {
            localStorage.removeItem("shopEasyCurrentUser");
            loginBtn.textContent = "Login";
            alert("Logged out successfully!");
        }
        return;
    }

    overlay.classList.add("active");
});


closeBtn.addEventListener("click", () => {
    overlay.classList.remove("active");
});

overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        overlay.classList.remove("active");
    }
});


authSwitch.addEventListener("click", (e) => {
    if (e.target.id !== "switchAuth") return;

    e.preventDefault();
    isSignup = !isSignup;

    updateForm();
});

function updateForm() {

    nameInput.hidden = !isSignup;
    confirmInput.hidden = !isSignup;

    authTitle.textContent = isSignup
        ? "Create Account"
        : "Welcome Back!";

    authSubtitle.textContent = isSignup
        ? "Join ShopEasy Fashion"
        : "Login to your ShopEasy account";

    authSubmit.textContent = isSignup ? "Sign Up" : "Login";

    authSwitch.innerHTML = isSignup
        ? 'Already have an account? <a href="#" id="switchAuth">Login</a>'
        : 'Don\'t have an account? <a href="#" id="switchAuth">Sign Up</a>';

    message.textContent = "";
    authForm.reset();
}


authForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const users = getUsers();

    if (isSignup) {

        const name = nameInput.value.trim();
        const confirmPassword = confirmInput.value;

        if (!name) {
            message.textContent = "Enter your name!";
            return;
        }

        if (password.length < 6) {
            message.textContent = "Password must be at least 6 characters!";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        if (users.some(user => user.email === email)) {
            message.textContent = "Email already registered!";
            return;
        }

        users.push({ name, email, password });

        localStorage.setItem("shopEasyUsers", JSON.stringify(users));

        alert("Account created successfully! Please login.");

        isSignup = false;
        updateForm();

    } else {

        const user = users.find(user =>
            user.email === email && user.password === password
        );

        if (!user) {
            message.textContent = "Invalid email or password!";
            return;
        }

        localStorage.setItem(
            "shopEasyCurrentUser",
            JSON.stringify({
                name: user.name,
                email: user.email
            })
        );

        loginBtn.textContent = "Logout";

        alert("Welcome to ShopEasy, " + user.name + "!");

        overlay.classList.remove("active");
        authForm.reset();
    }
});


const currentUser = JSON.parse(
    localStorage.getItem("shopEasyCurrentUser")
);

if (currentUser) {
    loginBtn.textContent = "Logout";
}
