document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      document.getElementById("result").textContent =
        `Thank you, ${name}. Your message has been recorded in this demo.`;
      form.reset();
    });
  }
});
