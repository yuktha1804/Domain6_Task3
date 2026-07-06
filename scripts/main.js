const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        toggleBtn.textContent = "☀️ Light Mode";
        toggleBtn.setAttribute("aria-pressed", "true");
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
        toggleBtn.setAttribute("aria-pressed", "false");
    }
});
// Contact Form Validation

const form = document.getElementById("contact-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const userMessage = document.getElementById("message").value.trim();

    if (name === "" || email === "" || userMessage === "") {
        message.textContent = "⚠️ Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "⚠️ Please enter a valid email address.";
        message.style.color = "red";
        return;
    }

    message.textContent = "✅ Message sent successfully!";
    message.style.color = "green";

    form.reset();
});
// Modal Popup

const infoBtn = document.getElementById("info-btn");
const modal = document.getElementById("info-modal");
const closeBtn = document.getElementById("close-modal");

modal.style.display = "none";

infoBtn.addEventListener("click", function () {
    modal.style.display = "block";
    modal.setAttribute("aria-hidden", "false");
});

closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
});