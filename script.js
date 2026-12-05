const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        valid = false;
    }

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email.";
        valid = false;
    }

    if (phoneInput.value.trim() === "") {
        phoneError.textContent = "Please enter your phone number.";
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter a message.";
        valid = false;
    }

    if (
        emailInput.value.trim() !== "" &&
        !emailInput.value.includes("@")
    ) {
        emailError.textContent = "Please enter a valid email containing @.";
        valid = false;
    }

    if (valid) {
        successMessage.textContent = "Form submitted successfully!";
        form.reset();
    }
});

// Clear errors when the user begins correcting a field
nameInput.addEventListener("input", function() {
    nameError.textContent = "";
});

emailInput.addEventListener("input", function() {
    emailError.textContent = "";
});

phoneInput.addEventListener("input", function() {
    phoneError.textContent = "";
});

messageInput.addEventListener("input", function() {
    messageError.textContent = "";
});

// Bonus: Fetch data from a public API
fetch("https://uselessfacts.jsph.pl/api/v2/facts/random")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("API request failed");
        }

        return response.json();
    })
    .then(function(data) {
        document.getElementById("apiResult").textContent = data.text;
    })
    .catch(function(error) {
        document.getElementById("apiResult").textContent =
            "Unable to load the daily fact.";

        console.error(error);
    });
