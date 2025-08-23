const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const sidebarContent = document.getElementById("sidebarContent");
const sidebarClose = document.getElementById("sidebarClose");

sidebarToggle.addEventListener("click", () => {
  sidebarOverlay.classList.remove("opacity-0", "pointer-events-none");
  sidebarOverlay.classList.add("opacity-100");
  sidebarContent.classList.remove("-translate-x-full");
  sidebarContent.classList.add("translate-x-0");
});

sidebarClose.addEventListener("click", () => {
  sidebarOverlay.classList.remove("opacity-100");
  sidebarOverlay.classList.add("opacity-0", "pointer-events-none");
  sidebarContent.classList.remove("translate-x-0");
  sidebarContent.classList.add("-translate-x-full");
});

// Close when clicking outside
sidebarOverlay.addEventListener("click", (e) => {
  if (e.target === sidebarOverlay) {
    sidebarClose.click();
  }
});

/*================ EMAIL JS ================== */
const contactForm = document.getElementById("contact-form"),
  contactMessage = document.getElementById("contact-message");
// contactMessage.textContent = "Message sent successfully ✅";

const sendEmail = (e) => {
  e.preventDefault();

  // serviceID - templateID - #form - publicKey
  emailjs
    .sendForm(
      "service_d5pfhwb",
      "template_mai17sj",
      "#contact-form",
      "XpbsMG6IqDf25vOe3"
    )
    .then(() => {
      //Show sent message
      contactMessage.textContent = 'Message sent successfully ✅';

      // Remove message after five seconds
      setTimeout(() => {
        contactMessage.textContent = "";
      }, 5000);

      //clear input fields
      contactForm.reset()
    }, () => {
      //Show error message 
      contactMessage.textContent = 'Message not sent (service error) ❌'
    })
}

contactForm.addEventListener("submit", sendEmail);
