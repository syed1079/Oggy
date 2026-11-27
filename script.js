const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Form validation is intentionally not included.
// Build your own validation logic here as a practice exercise.


const userName = document.getElementById("name");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameValue = userName.value.trim();
  const emailValue = email.value.trim();
  const subjectValue = subject.value.trim();
  const messageValue = message.value.trim();


  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  contactForm.querySelectorAll(".error-message").forEach((error) => {
    error.remove();
  });

  contactForm.querySelectorAll(".is-invalid").forEach((field) => {
    field.classList.remove("is-invalid");
  });


  function showError(input, errorText) {
    const field = input.closest(".form-field");

    const error = document.createElement("small");
    error.className = "error-message";
    error.textContent = errorText;

    field.appendChild(error);
    input.classList.add("is-invalid");
  }


  let isValid = true;

  if (nameValue === "") {
    showError(userName, "Name is required");
    isValid = false;
  } else if (nameValue.length < 3) {
    showError(userName, "Name must be at least 3 characters");
    isValid = false;
  }

  if (emailValue === "") {
    showError(email, "Email is required");
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    showError(email, "Please enter a valid email");
    isValid = false;
  }

  if (subjectValue === "") {
    showError(subject, "Subject is required");
    isValid = false;
  }

  if (messageValue === "") {
    showError(message, "Message is required");
    isValid = false;
  } else if (messageValue.length < 10) {
    showError(message, "Message must be at least 10 characters");
    isValid = false;
  }

  if (isValid) {
    alert("Your message has been submitted successfully!");
    contactForm.reset();
  }
});
