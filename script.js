
// GROUP 6 MULTI PURPOSE
// Website functionality

document.addEventListener("DOMContentLoaded", function () {

  // Update footer year automatically
  const year = document.querySelector(".footer-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Welcome message
  console.log("Welcome to Group 6 Multi Purpose!");

  // WhatsApp quotation button
  const whatsappButtons = document.querySelectorAll(".whatsapp-btn");

  whatsappButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const phone = "267XXXXXXXX";
      const message = encodeURIComponent(
        "Hello Group 6 Multi Purpose. I would like to request a quotation."
      );

      if (phone.includes("X")) {
        alert("WhatsApp contact number will be added soon.");
        return;
      }

      window.open(
        "https://wa.me/" + phone + "?text=" + message,
        "_blank"
      );
    });
  });

});
