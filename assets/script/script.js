const burger = document.querySelector(".top-bar__burger");
const burgerIcon = document.querySelector(".top-bar__burger-icon");
const menu = document.querySelector(".top-bar__menu");
const menuLinks = document.querySelectorAll(".top-bar__link");
const reviewsTrack = document.querySelector(".reviews__track");
const reviewCards = document.querySelectorAll(".review-card");
const reviewDots = document.querySelectorAll(".reviews__dot");
const newsletterForm = document.querySelector(".newsletter-form");
const newsletterInput = document.querySelector(".newsletter-form__input");
const newsletterError = document.querySelector(".newsletter-form__error");

function openMenu() {
  menu.hidden = false;
  document.body.classList.add("page--menu-open");
  burgerIcon.src = "./assets/images/icon-close.svg";
}

function closeMenu() {
  menu.hidden = true;
  document.body.classList.remove("page--menu-open");
  burgerIcon.src = "./assets/images/icon-hamburger.svg";
}

burger.addEventListener("click", () => {
  if (menu.hidden) {
    openMenu();
  } else {
    closeMenu();
  }
});

menuLinks.forEach((menuLink) => {
  menuLink.addEventListener("click", closeMenu);
});

document.body.addEventListener("click", (e) => {
  if (e.target === document.body) {
    closeMenu();
  }
});

function getCardStep() {
  return reviewCards[1].offsetLeft - reviewCards[0].offsetLeft;
}

function updateDots() {
  const activeIndex = Math.round(reviewsTrack.scrollLeft / getCardStep());

  reviewDots.forEach((dot) => {
    dot.classList.remove("reviews__dot--active");
  });

  reviewDots[activeIndex].classList.add("reviews__dot--active");
}

reviewDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    reviewsTrack.scrollLeft = index * getCardStep();
  });
});

reviewsTrack.addEventListener("scroll", updateDots);

reviewsTrack.scrollTo({ left: getCardStep(), behavior: "instant" });
updateDots();

function showError() {
  newsletterError.hidden = false;
  newsletterInput.classList.add("newsletter-form__input--error");
}

function hideError() {
  newsletterError.hidden = true;
  newsletterInput.classList.remove("newsletter-form__input--error");
}

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (newsletterInput.validity.valid) {
    hideError();
    newsletterForm.reset();
  } else {
    showError();
  }
});

newsletterInput.addEventListener("input", hideError);
