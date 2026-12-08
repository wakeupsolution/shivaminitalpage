
const form = document.getElementById("notifyForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;

  // Connect your backend or email service here.
  message.textContent =
    "Thank you! Email notification backend is not connected yet.";

  console.log("Subscriber:", email);
  form.reset();
});
