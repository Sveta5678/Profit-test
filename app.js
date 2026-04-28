const burgerElement = document.querySelector(".burger-menu");
const boxElement = document.querySelector(".header__box");

burgerElement.addEventListener("click", function () {
  boxElement.classList.toggle("open");
  burgerElement.classList.toggle("open");

  if (burgerElement.classList.contains("open")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
});

const links = document.querySelectorAll(".header__link");

links.forEach((link) => {
  link.addEventListener("click", function () {
    boxElement.classList.remove("open");
    burgerElement.classList.remove("open");
    document.body.style.overflow = "";
  });
});
