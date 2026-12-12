// LIFE LINK - JAVASCRIPT

// 1. SERVICE SEARCH
const searchForm = document.querySelector("#home form");
const searchInput = document.getElementById("service");

const serviceCards = document.querySelectorAll("#services article");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const searchValue = searchInput.value.trim().toLowerCase();

  if (searchValue === "") {
    alert("Please enter a service name!");
    return;
  }

  let found = false;

  serviceCards.forEach(function (card) {
    const cardText = card.innerText.toLowerCase();

    if (cardText.includes(searchValue)) {
      card.style.display = "inline-block";
      found = true;
    } else {
      card.style.display = "none";
    }
  });

  if (found) {
    alert("Service found!");
    document.getElementById("services").scrollIntoView({
      behavior: "smooth",
    });
  } else {
    alert("Sorry! No matching service found.");
  }
});

// 2. SERVICE BUTTONS
serviceCards.forEach(function (card) {
  const button = card.querySelector("button");

  button.addEventListener("click", function () {
    const serviceName = card.querySelector("h3").innerText;

    searchInput.value = serviceName.replace(/[^\w\s]/g, "").trim();

    serviceCards.forEach(function (item) {
      item.style.display = "inline-block";
    });

    document.getElementById("home").scrollIntoView({
      behavior: "smooth",
    });
  });
});

// 3. EMERGENCY HELP
const emergencyButton = Array.from(serviceCards)
  .find((card) => card.innerText.includes("Emergency"))
  .querySelector("button");

emergencyButton.addEventListener("click", function () {
  const confirmRequest = confirm("Do you need emergency assistance?");

  if (confirmRequest) {
    alert("Your emergency request has been noted!");
  }
});

// 4. CONTACT FORM VALIDATION
const contactForm = document.querySelector("#contact form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all the fields!");
    return;
  }

  alert(
    "Thank you, " + name + "! Your message has been submitted successfully."
  );

  contactForm.reset();
});

// 5. BECOME A PROVIDER
const providerButton = Array.from(
  document.querySelectorAll("main section button")
).find((button) => button.innerText.includes("Become"));

providerButton.addEventListener("click", function () {
  alert("Welcome to LifeLink! Provider registration will be available soon.");
});

// 6. WEBSITE LOADED
console.log("LifeLink JavaScript connected successfully!");
