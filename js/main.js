function showMessage(form, msg, type) {
    const box = form.querySelector(".form-message");
    if (!box) return;
    box.textContent = msg;
    box.className = "form-message " + type;
}



const booking = document.getElementById("bookingForm");

if (booking) {
    booking.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = booking.querySelector("input[type='text']").value.trim();
        const email = booking.querySelector("input[type='email']").value.trim();
        const movie = booking.querySelectorAll("select")[0].value;
        const date = booking.querySelector("input[type='date']").value;
        const time = booking.querySelectorAll("select")[1].value;
        const seats = booking.querySelector("input[type='number']").value;

        if (!name || !email || !date || !seats) {
            alert("Please fill in all fields.");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email.");
            return;
        }

        if (parseInt(seats) < 1 || parseInt(seats) > 10) {
            alert("Please enter between 1 and 10 seats.");
            return;
        }

        alert("Booking confirmed!\n\nMovie: " + movie + "\nDate: " + date + "\nTime: " + time + "\nSeats: " + seats + "\n\nThank you, " + name + "!");
        booking.reset();
    });
}



const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        const query = this.value.toLowerCase();
        const cards = document.querySelectorAll(".game-card");
        cards.forEach(function(card) {
            const name = card.getAttribute("data-name") || "";
            card.style.display = name.includes(query) ? "" : "none";
        });
    });
}

document.querySelectorAll(".book-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        const card = btn.closest(".game-card");
        const gameName = card ? card.getAttribute("data-name") : "this game";
        const formatted = gameName.replace(/\b\w/g, c => c.toUpperCase());
        alert("Booking confirmed for: " + formatted + "\n\nThank you! Our team will contact you shortly.");
    });
});

document.querySelectorAll(".details-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        const card = btn.closest(".game-card");
        const gameName = card ? card.getAttribute("data-name") : "this game";
        const formatted = gameName.replace(/\b\w/g, c => c.toUpperCase());
        alert(formatted + "\n\nAvailable daily from 10:00 AM to 11:00 PM.\nFor group bookings of 5+ please contact the front desk.");
    });
});



const signup = document.getElementById("signupForm");

if (signup) {
    signup.addEventListener("submit", function(e) {
        e.preventDefault();

        let username = signup.username.value.trim();
        let email = signup.email.value.trim();
        let password = signup.password.value;
        let confirm = signup.confirmPassword.value;
        let age = signup.age.value;
        let gender = signup.gender.value;

        if (!username || !email || !password || !confirm || !age || !gender) {
            showMessage(signup, "Please fill all fields.", "error");
            return;
        }

        if (!email.includes("@")) {
            showMessage(signup, "Invalid email.", "error");
            return;
        }

        if (password.length < 6) {
            showMessage(signup, "Password must be at least 6 characters.", "error");
            return;
        }

        if (password !== confirm) {
            showMessage(signup, "Passwords do not match.", "error");
            return;
        }

        let users = [];
        try {
            users = JSON.parse(localStorage.getItem("users")) || [];
        } catch (err) {
            users = [];
        }

        if (users.some(u => u.email === email)) {
            showMessage(signup, "Email already exists.", "error");
            return;
        }

        users.push({ username, email, password });
        localStorage.setItem("users", JSON.stringify(users));

        showMessage(signup, "Account created successfully!", "success");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    });
}



const login = document.getElementById("loginForm");

if (login) {
    login.addEventListener("submit", function(e) {
        e.preventDefault();

        let email = login.email.value.trim();
        let password = login.password.value;

        if (!email || !password) {
            showMessage(login, "Please enter all fields.", "error");
            return;
        }

        let users = [];
        try {
            users = JSON.parse(localStorage.getItem("users")) || [];
        } catch (err) {
            users = [];
        }

        if (users.length === 0) {
            showMessage(login, "No account found. Please sign up.", "error");
            return;
        }

        let user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            showMessage(login, "Incorrect email or password.", "error");
            return;
        }

        // Save logged-in user to localStorage and cookie
        localStorage.setItem("loggedInUser", user.username);
        document.cookie = "user=" + user.username + "; path=/";

        showMessage(login, "Login successful!", "success");

        setTimeout(() => {
            window.location.href = "HTML/home.html";
        }, 1500);
    });
}



const theme = document.getElementById("theme-style");
const buttons = document.querySelectorAll(".theme-toggle");

let mode = localStorage.getItem("mode") || "light";

if (theme) {
    if (mode === "dark") {
        theme.href = theme.dataset.dark;
    } else {
        theme.href = theme.dataset.light;
    }
}

buttons.forEach(function(btn) {
    btn.onclick = function() {
        if (mode === "light") {
            theme.href = theme.dataset.dark;
            localStorage.setItem("mode", "dark");
            mode = "dark";
        } else {
            theme.href = theme.dataset.light;
            localStorage.setItem("mode", "light");
            mode = "light";
        }
    };
});
