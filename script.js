// =========================================================
// BYKEE – small bits of interactivity
// =========================================================

// 1. Open / close the menu on phones when ☰ is clicked
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the phone menu after a link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// 2. Let the user pick a ride type (Bike, Keke, Car)
const rideChoices = document.querySelectorAll(".ride-choice");

rideChoices.forEach(function (choice) {
  choice.addEventListener("click", function () {
    // Remove "active" from all buttons, then add it to the one clicked
    rideChoices.forEach(function (c) { c.classList.remove("active"); });
    choice.classList.add("active");
  });
});

// 3. Show a pretend fare when the form is submitted
//    (A real app would ask a server and a map service for the distance.)
const bookingForm = document.getElementById("bookingForm");
const fareResult = document.getElementById("fareResult");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const pickup = document.getElementById("pickup").value;
  const destination = document.getElementById("destination").value;
  const selected = document.querySelector(".ride-choice.active");

  const ratePerKm = Number(selected.dataset.rate);
  const rideName = selected.dataset.name;

  // Make up a distance between 2 and 15 km for the demo
  const distanceKm = Math.floor(Math.random() * 14) + 2;
  const price = 300 + distanceKm * ratePerKm; // base fare + distance cost

  fareResult.textContent =
    rideName + " from " + pickup + " to " + destination +
    ": about ₦" + price.toLocaleString() + " (" + distanceKm + " km)";
});

// 4. Put the current year in the footer automatically
document.getElementById("year").textContent = new Date().getFullYear();
