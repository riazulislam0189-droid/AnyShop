document.addEventListener("DOMContentLoaded", function () {
    // Add to Cart Alert
    const cartButtons = document.querySelectorAll(".add-to-cart");
    cartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const productName = this.getAttribute("data-product");
            alert(productName + " has been added to your cart!");
        });
    });

    // Login Form Validation
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Login Successful! Welcome back.");
            window.location.href = "index.html";
        });
    }

    // Signup Form Password Validation
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const pass = document.getElementById("password").value;
            const confirmPass = document.getElementById("confirmPassword").value;

            if (pass !== confirmPass) {
                alert("Passwords do not match! Please try again.");
                return;
            }
            alert("Account created successfully! Please login.");
            window.location.href = "login.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    let cartCount = 0;

    // Add to Cart with Count
    const cartButtons = document.querySelectorAll(".add-to-cart");
    cartButtons.forEach(button => {
        button.addEventListener("click", function () {
            cartCount++;
            const productName = this.getAttribute("data-product");
            alert(`"${productName}" added to cart! Total items in cart: ${cartCount}`);
        });
    });

    // Login Form Validation
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Login Successful! Welcome back.");
            window.location.href = "index.html";
        });
    }

    // Signup Form Password Validation
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const pass = document.getElementById("password").value;
            const confirmPass = document.getElementById("confirmPassword").value;

            if (pass !== confirmPass) {
                alert("Passwords do not match! Please try again.");
                return;
            }
            alert("Account created successfully! Please login.");
            window.location.href = "login.html";
        });
    }
});