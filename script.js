const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "მენიუს გახსნა" : "მენიუს დახურვა");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "მენიუს გახსნა");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const bookingForm = document.querySelector(".booking-form");
const formStatus = document.querySelector(".form-status");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.add("is-success");
  formStatus.textContent = "ჩაწერა";
});
