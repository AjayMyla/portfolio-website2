// Dark mode
const toggle = document.getElementById("toggleMode");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// EmailJS init
(function () {
    emailjs.init("uEICF3Li9R2z9Sgye"); // replace
})();

// Form send
const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
        .then(() => {
            status.innerText = "✅ Message sent successfully!";
            form.reset();
        })
        .catch(() => {
            status.innerText = "❌ Failed to send message.";
        });
});